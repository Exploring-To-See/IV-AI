// Claude provider (Node only): every office step is one Messages API call with a
// structured output (prompts.mjs), so the harness gets typed data it can verify.
// Each call carries a route from the model router (models.mjs): which Claude family
// and which effort. Ishu (the CEO) always runs on Opus at high effort.
// Refusals: server-side fallbacks ("default") are on; a final refusal stops the step.
//
// No model ids or prices are written into this repo (house rule): families resolve to
// the newest model at boot (resolveModel), prices come from the operator's settings.

import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { SPECS } from './prompts.mjs';

// The newest model of a family the key can use (Models API), e.g. resolveModel(c, 'opus').
export async function resolveModel(client, family = 'opus') {
  const anthropic = client || new Anthropic();
  let best = null;
  const re = new RegExp(family, 'i');
  for await (const m of anthropic.models.list()) {
    if (!re.test(m.id)) continue;
    if (!best || new Date(m.created_at) > new Date(best.created_at)) best = m;
  }
  if (!best) throw new Error(`No ${family} model is available to this API key`);
  return best.id;
}

// models: { opus, sonnet, haiku } -> model ids; prices: { opus: [in, out], ... } $ per million tokens.
// The single-model form ({ model, prices: [in, out] }) still works.
export function createClaudeProvider({ apiKey, models, prices, model, client } = {}) {
  if (model && !models) models = { opus: model, sonnet: model, haiku: model };
  if (Array.isArray(prices)) prices = { opus: prices, sonnet: prices, haiku: prices };
  if (!models?.opus) throw new Error('createClaudeProvider needs models (at least opus) from OFFICE_MODEL_* or resolveModel()');
  for (const f of Object.keys(models)) {
    const p = prices?.[f];
    if (!Array.isArray(p) || p.length !== 2 || !p.every((x) => Number.isFinite(x) && x > 0)) {
      throw new Error(`createClaudeProvider needs prices for ${f} [inputPerMTok, outputPerMTok] so the budget breaker works`);
    }
  }
  const anthropic = client || new Anthropic(apiKey ? { apiKey } : {});
  const pick = (route) => {
    const fam = String(route?.text || 'claude:sonnet').split(':')[1];
    const f = models[fam] ? fam : models.sonnet ? 'sonnet' : 'opus';
    return { family: f, id: models[f], price: prices[f] };
  };
  const meter = (u = {}, price) => {
    const inputTokens = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
    const outputTokens = u.output_tokens || 0;
    const costUsd = ((u.input_tokens || 0) * price[0] + (u.cache_creation_input_tokens || 0) * price[0] * 1.25
      + (u.cache_read_input_tokens || 0) * price[0] * 0.1 + outputTokens * price[1]) / 1e6;
    return { inputTokens, outputTokens, costUsd };
  };

  async function run(op, args) {
    const spec = SPECS[op](args);
    const m = pick(args.route);
    const effort = args.route?.effort || spec.effort;
    // Model-visible means logged: the harness records exactly what this call shows the model.
    const seen = { system: spec.system, user: spec.user, model: m.family, effort };
    const base = { model: m.id, max_tokens: spec.maxTokens || 16000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', system: spec.system, messages: [{ role: 'user', content: spec.user }] };
    if (!spec.schema) {
      const res = await anthropic.beta.messages.create({ ...base, output_config: { effort } });
      const usage = { ...meter(res.usage, m.price), model: m.family };
      if (res.stop_reason === 'refusal') return { reply: 'I cannot help with that one.', usage, seen };
      return { reply: res.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim() || '…', usage, seen };
    }
    const res = await anthropic.beta.messages.parse({ ...base, output_config: { effort, format: betaZodOutputFormat(spec.schema) } });
    const usage = { ...meter(res.usage, m.price), model: m.family };
    if (res.stop_reason === 'refusal') throw new Error('the model declined this step');
    if (res.stop_reason === 'max_tokens') throw new Error('the answer was cut off (max_tokens)');
    if (!res.parsed_output) throw new Error('the answer did not match the expected format');
    return { ...res.parsed_output, usage, seen };
  }

  const provider = { name: 'claude', model: models.opus, models };
  for (const op of Object.keys(SPECS)) provider[op] = (args) => run(op, args);
  const deliver = provider.deliver;
  provider.deliver = async (args) => { const o = await deliver(args); return { summary: o.summary, nextSteps: o.next_steps, usage: o.usage, seen: o.seen }; };
  return provider;
}
