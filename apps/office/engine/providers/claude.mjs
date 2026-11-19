// Claude provider (Node only): every office step is one Messages API call with a
// structured output, so the harness gets typed data it can verify, never free text
// it has to guess at. The harness owns the loop; Claude fills each step.
//   plan    -> the boss splits a request into tasks for the desks
//   make    -> a desk writes its deliverable (maker)
//   check   -> IV-Check grades it against the acceptance criteria (checker, separate call)
//   deliver -> the boss writes the cover note
//   triage / chat -> conversation
// Refusals: server-side fallbacks ("default") are on; a final refusal stops the task.

import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';
import { WORK_DESKS, agentById, deskManual } from '../roster.mjs';

// No model ids or prices are written into this repo (house rule). The model comes from
// OFFICE_MODEL or, if unset, from the Models API (newest Opus the key can use); prices
// ($ per million tokens) come from OFFICE_PRICE_IN / OFFICE_PRICE_OUT, taken from
// Anthropic's pricing page. They drive the spend meter and the budget breaker.
export async function resolveModel(client) {
  const anthropic = client || new Anthropic();
  let best = null;
  for await (const m of anthropic.models.list()) {
    if (!/opus/i.test(m.id)) continue;
    if (!best || new Date(m.created_at) > new Date(best.created_at)) best = m;
  }
  if (!best) throw new Error('No Opus model is available to this API key; set OFFICE_MODEL');
  return best.id;
}

const Plan = z.object({
  summary: z.string().describe('Two sentences to the owner: what will be made and how.'),
  tasks: z.array(z.object({
    key: z.string().describe('Short id like k1, k2'),
    title: z.string(),
    dept: z.enum(WORK_DESKS.map((a) => a.id)),
    brief: z.string().describe('Everything the desk needs: goal, audience, constraints, inputs.'),
    acceptance: z.array(z.string()).describe('2 to 5 testable criteria a separate checker can verify from the text alone.'),
    deps: z.array(z.string()).describe('Keys of EARLIER tasks whose output this task needs.'),
    external_action: z.string().nullable().describe('If the work, once approved, would leave the office (send, post, publish, pay, generate paid media), the action in one line; else null.'),
  })),
});
const Made = z.object({
  deliverable: z.string().describe('The finished work as Markdown, starting with a # title.'),
  handoff: z.string().describe('Two or three lines for the next desk and the boss: what is done, what is open.'),
  lessons: z.array(z.string()).describe('0 to 2 durable lessons for next time; empty if none.'),
});
const Checked = z.object({
  criteria: z.array(z.object({ criterion: z.string(), pass: z.boolean(), note: z.string() })),
  pass: z.boolean().describe('true only if every criterion passes and nothing is invented'),
  fix: z.string().describe('If not passing: exactly what to change. Empty if passing.'),
});
const Delivered = z.object({ summary: z.string(), next_steps: z.array(z.string()) });
const Triage = z.object({
  kind: z.enum(['work', 'chat']).describe('work = the owner wants something made or done; chat = a question or small talk'),
  reply: z.string(),
});

function officeRules(office) {
  const p = office || {};
  return [
    `Business: ${p.businessName || 'not set yet'}.`,
    p.about ? `About: ${p.about}` : '',
    p.audience ? `Customers: ${p.audience}` : '',
    p.voice ? `Voice: ${p.voice}` : '',
    p.rules ? `House rules (these outrank everything else):\n${p.rules}` : '',
  ].filter(Boolean).join('\n');
}

export function createClaudeProvider({ apiKey, model, prices, client } = {}) {
  if (!model) throw new Error('createClaudeProvider needs a model (OFFICE_MODEL or resolveModel())');
  if (!Array.isArray(prices) || prices.length !== 2 || !prices.every((p) => Number.isFinite(p) && p > 0)) {
    throw new Error('createClaudeProvider needs prices [inputPerMTok, outputPerMTok] so the budget breaker works');
  }
  const anthropic = client || new Anthropic(apiKey ? { apiKey } : {});
  const price = prices;

  async function structured({ system, user, schema, effort, maxTokens = 16000 }) {
    const res = await anthropic.beta.messages.parse({
      model,
      max_tokens: maxTokens,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system,
      messages: [{ role: 'user', content: user }],
      output_config: { effort, format: betaZodOutputFormat(schema) },
    });
    const usage = meter(res.usage);
    if (res.stop_reason === 'refusal') throw new Error('the model declined this step');
    if (res.stop_reason === 'max_tokens') throw new Error('the answer was cut off (max_tokens)');
    if (!res.parsed_output) throw new Error('the answer did not match the expected format');
    return { ...res.parsed_output, usage };
  }

  function meter(u = {}) {
    const inputTokens = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
    const outputTokens = u.output_tokens || 0;
    const costUsd = ((u.input_tokens || 0) * price[0] + (u.cache_creation_input_tokens || 0) * price[0] * 1.25
      + (u.cache_read_input_tokens || 0) * price[0] * 0.1 + outputTokens * price[1]) / 1e6;
    return { inputTokens, outputTokens, costUsd };
  }

  const boss = agentById('boss');
  const bossSystem = (office) => `You are ${boss.name}, the owner's clone who runs IV-AI Office, an office of AI agents working for this business. You speak for the owner's interests, plainly and warmly, in short sentences.\n${officeRules(office)}`;

  return {
    name: 'claude',
    model,
    async triage({ office, message, history }) {
      return structured({
        system: bossSystem(office),
        user: `Recent chat:\n${history.map((m) => `${m.from}: ${m.text}`).join('\n')}\n\nNew message from the owner:\n${message}\n\nDecide: is this work for the office (make, write, plan, research, fix something) or conversation? If work, reply with a one-line acknowledgement. If chat, answer it.`,
        schema: Triage, effort: 'low', maxTokens: 4000,
      });
    },
    async chat({ office, agent, message, history, memory }) {
      const res = await anthropic.beta.messages.create({
        model, max_tokens: 4000,
        betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
        system: `${deskManual(agent)}\n${officeRules(office)}\nYou are chatting with the owner. Answer briefly. New work must go through Ishu (the boss) so it is planned and checked; say so if they ask you to start something big.${memory?.length ? `\nWhat you have learned before:\n- ${memory.join('\n- ')}` : ''}`,
        messages: [{ role: 'user', content: `${history.map((m) => `${m.from}: ${m.text}`).join('\n')}\n\nOwner: ${message}` }],
        output_config: { effort: 'low' },
      });
      const usage = meter(res.usage);
      if (res.stop_reason === 'refusal') return { reply: 'I cannot help with that one.', usage };
      const reply = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
      return { reply: reply || '…', usage };
    },
    async plan({ office, request, desks, maxTasks }) {
      return structured({
        system: bossSystem(office),
        user: `The owner asked:\n"""${request}"""\n\nDesks you can hire (id: what they do):\n${desks.map((d) => `- ${d.id} (${d.name}): ${d.does}`).join('\n')}\n\nSplit the request into at most ${maxTasks} tasks, each owned by one desk, each one finished deliverable. Use the fewest tasks that do the job well. Put research first when later work depends on facts. Give each task 2 to 5 acceptance criteria that a separate checker can verify from the deliverable alone. deps may only name earlier tasks. Mark external_action for anything that would leave the office once approved.`,
        schema: Plan, effort: 'high',
      });
    },
    async make({ office, agent, task, inputs, fix, memory }) {
      const parts = [
        `Task: ${task.title}`, `Brief: ${task.brief}`,
        `Acceptance criteria (a separate checker will verify each):\n${task.acceptance.map((c) => `- ${c}`).join('\n')}`,
      ];
      if (inputs.length) parts.push(`Inputs from other desks:\n${inputs.map((i) => `### From ${i.from}: ${i.title}\nHandoff: ${i.handoff}\n${i.deliverable}`).join('\n\n')}`);
      if (memory.length) parts.push(`Lessons you filed on earlier tasks:\n${memory.map((m) => `- ${m}`).join('\n')}`);
      if (fix) parts.push(`QA sent your last attempt back. Fix exactly this:\n${fix}`);
      return structured({ system: `${deskManual(agent)}\n${officeRules(office)}`, user: parts.join('\n\n'), schema: Made, effort: 'medium' });
    },
    async check({ office, task, deliverable, warnings }) {
      const qa = agentById('qa');
      return structured({
        system: `${deskManual(qa)}\nYou are the checker. You did not write this work. Grade strictly: a criterion passes only if the deliverable visibly meets it. Fail anything that states facts, numbers, prices, quotes or sources that were not given in the brief and are not marked [NEED: ...]. Fail anything that claims to have sent, posted, paid or deleted something.\n${officeRules(office)}`,
        user: `Task: ${task.title}\nBrief: ${task.brief}\nCriteria:\n${task.acceptance.map((c) => `- ${c}`).join('\n')}\n${warnings.length ? `Automatic checks flagged:\n${warnings.map((w) => `- ${w}`).join('\n')}\n` : ''}\nDeliverable:\n"""\n${deliverable}\n"""`,
        schema: Checked, effort: 'high', maxTokens: 8000,
      });
    },
    async deliver({ office, request, tasks }) {
      const out = await structured({
        system: bossSystem(office),
        user: `The owner asked: "${request}"\nWhat the desks finished:\n${tasks.map((t) => `- ${t.owner}: ${t.title} [${t.status}] ${t.handoff || t.blockedReason || ''}`).join('\n')}\n\nWrite a short cover note (summary, at most 3 sentences) and up to 4 next steps for the owner.`,
        schema: Delivered, effort: 'low', maxTokens: 4000,
      });
      return { summary: out.summary, nextSteps: out.next_steps, usage: out.usage };
    },
  };
}
