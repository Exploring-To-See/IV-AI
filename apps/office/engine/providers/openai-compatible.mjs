// Free and open models through OpenAI-compatible chat endpoints: Google AI Studio
// (Gemini free tier), OpenRouter (open-weight models, some free) and Ollama on the
// IV-AI server. One small HTTP client, the same prompts and schemas as Claude
// (prompts.mjs); the JSON reply is validated with zod and retried once if it does not fit.
// Model names and endpoints come from settings (house rule: no model ids in files).

import { z } from 'zod';
import { SPECS } from './prompts.mjs';

// OpenAI-compatible base URLs (each provider's docs; the operator can override any with
// OFFICE_<ID>_URL, e.g. OFFICE_ZAI_URL, if a provider moves its endpoint).
export const ENDPOINTS = {
  'google-ai-studio': 'https://generativelanguage.googleapis.com/v1beta/openai',
  'google-ai-paid': 'https://generativelanguage.googleapis.com/v1beta/openai',
  openrouter: 'https://openrouter.ai/api/v1',
  zai: 'https://api.z.ai/api/paas/v4',
  groq: 'https://api.groq.com/openai/v1',
  moonshot: 'https://api.moonshot.ai/v1',
  deepseek: 'https://api.deepseek.com/v1',
  openai: 'https://api.openai.com/v1',
  ollama: 'http://127.0.0.1:11434/v1',
};

export function createOpenAICompatProvider({ name, baseUrl, apiKey, model, prices = [0, 0], fetchImpl = globalThis.fetch, timeoutMs = 120000 } = {}) {
  if (!baseUrl || !model) throw new Error(`${name || 'open model'}: baseUrl and model are required`);
  async function complete(messages, json) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetchImpl(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}) },
        body: JSON.stringify({ model, messages, ...(json ? { response_format: { type: 'json_object' } } : {}) }),
      });
      if (!res.ok) throw new Error(`${name}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
      const body = await res.json();
      const u = body.usage || {};
      const usage = { inputTokens: u.prompt_tokens || 0, outputTokens: u.completion_tokens || 0, costUsd: ((u.prompt_tokens || 0) * prices[0] + (u.completion_tokens || 0) * prices[1]) / 1e6, model: name };
      return { text: body.choices?.[0]?.message?.content || '', usage };
    } finally { clearTimeout(t); }
  }
  async function run(op, args) {
    const spec = SPECS[op](args);
    if (!spec.schema) {
      const { text, usage } = await complete([{ role: 'system', content: spec.system }, { role: 'user', content: spec.user }], false);
      return { reply: text.trim() || '…', usage, seen: { system: spec.system, user: spec.user, model: name } };
    }
    const shape = JSON.stringify(z.toJSONSchema(spec.schema));
    const messages = [
      { role: 'system', content: `${spec.system}\n\nReply with ONE JSON object only, no prose, matching this JSON Schema:\n${shape}` },
      { role: 'user', content: spec.user },
    ];
    let last = '';
    for (let attempt = 0; attempt < 2; attempt++) {
      const { text, usage } = await complete(messages, true);
      let parsed = null;
      try { parsed = spec.schema.safeParse(JSON.parse(text.replace(/^```(json)?|```$/g, '').trim())); } catch { parsed = null; }
      if (parsed?.success) return { ...parsed.data, usage, seen: { system: messages[0].content, user: messages.slice(1).map((x) => `${x.role}: ${x.content}`).join('\n\n'), model: name } };
      last = parsed?.error?.message || 'not valid JSON';
      messages.push({ role: 'assistant', content: text }, { role: 'user', content: `That did not match the schema (${last.slice(0, 300)}). Reply again with the JSON object only.` });
    }
    throw new Error(`${name}: the answer did not match the expected format`);
  }
  const provider = { name, model };
  for (const op of Object.keys(SPECS)) provider[op] = (args) => run(op, args);
  const deliver = provider.deliver;
  provider.deliver = async (args) => { const o = await deliver(args); return { summary: o.summary, nextSteps: o.next_steps, usage: o.usage, seen: o.seen }; };
  return provider;
}
