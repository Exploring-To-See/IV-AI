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
import { CORE, BOSS_ID, QA_ID, deskManual } from '../roster.mjs';

const coreAgent = (id) => CORE.find((a) => a.id === id);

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

const HireSpec = z.object({
  roleId: z.string().nullable().describe('A catalog role id to hire from, or null to design a new role'),
  name: z.string().nullable().describe('An IV-AI name like IV-Quill; null to use the default'),
  title: z.string(),
  dept: z.string(),
  mandate: z.string().describe('What this person owns in this business, one or two sentences'),
  skills: z.array(z.string()).describe('IV-AI skill ids from the catalog, 2 to 8'),
  manual: z.string().describe('Their desk playbook for THIS business: how they work, what good looks like, what to avoid. Under 200 words.'),
  why: z.string(),
});
const Org = z.object({
  summary: z.string().describe('Two sentences to the owner: the team and why.'),
  hires: z.array(HireSpec),
});
const Plan = z.object({
  summary: z.string().describe('Two sentences to the owner: what will be made and how.'),
  playbookId: z.string().nullable().describe('Id of an adopted company playbook this follows, or null'),
  tasks: z.array(z.object({
    key: z.string().describe('Short id like k1, k2'),
    title: z.string(),
    owner: z.string().describe('The id of the team member who owns it, or "hire" if nobody on the team has the skills'),
    hire: HireSpec.nullable().describe('Only when owner is "hire": the contractor to bring in for this job'),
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
const Retro = z.object({
  summary: z.string().describe('One or two sentences: what the company learned from this job.'),
  retrain: z.array(z.object({
    agentId: z.string(),
    manual: z.string().describe('The full new desk playbook (under 250 words): keep what works, add the lessons as concrete rules'),
    reason: z.string(),
  })).describe('Only desks whose lessons should change how they work'),
  playbook: z.object({ title: z.string(), when: z.string().describe('Comma-separated words that signal a request this playbook fits'), steps: z.array(z.string()) })
    .nullable().describe('A repeatable company routine worth saving from this job, or null'),
  changes: z.array(z.object({
    type: z.enum(['hire', 'convert', 'promote', 'retire']),
    agentId: z.string().nullable(),
    title: z.string().nullable().describe('New title for a promotion'),
    hire: HireSpec.nullable(),
    reason: z.string().describe('The evidence: numbers from the scorecards, not opinions'),
  })).describe('Org changes for the owner to approve. Propose only what the evidence supports; an empty list is normal.'),
});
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

  const boss = coreAgent(BOSS_ID);
  const bossSystem = (office) => `You are ${boss.name}, the owner's clone who runs IV-AI Office: a company of AI agents working for this business, which you design, staff and improve like a real company. You hire from the IV-AI library (roles and skills built from real work), you change the team only on evidence, and you speak for the owner's interests, plainly and warmly, in short sentences.\n${officeRules(office)}`;
  const teamList = (staff) => staff.map((s) => `- ${s.id}: ${s.name}, ${s.title}${s.lead ? ' (lead)' : ''}. ${s.mandate} Skills: ${(s.skills || []).join(', ')}`).join('\n');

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
    async chat({ office, agent, cards = [], message, history, memory }) {
      const res = await anthropic.beta.messages.create({
        model, max_tokens: 4000,
        betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
        system: `${deskManual(agent, cards)}\n${officeRules(office)}\nYou are chatting with the owner. Answer briefly. New work must go through Ishu (the boss) so it is planned and checked; say so if they ask you to start something big.${memory?.length ? `\nWhat you have learned before:\n- ${memory.join('\n- ')}` : ''}`,
        messages: [{ role: 'user', content: `${history.map((m) => `${m.from}: ${m.text}`).join('\n')}\n\nOwner: ${message}` }],
        output_config: { effort: 'low' },
      });
      const usage = meter(res.usage);
      if (res.stop_reason === 'refusal') return { reply: 'I cannot help with that one.', usage };
      const reply = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
      return { reply: reply || '…', usage };
    },
    async designOrg({ office, request, digest, workflows, min, max }) {
      return structured({
        system: bossSystem(office),
        user: `Design the starting team for this business.${request ? `\nIts first request: """${request}"""` : ''}\n\nRoles in the IV-AI library (id (title): what they own | their skills):\n${digest}\n\nCompany workflows already in the library:\n${workflows.map((w) => `- ${w.title}: ${w.useWhen}`).join('\n') || '(none)'}\n\nHire ${min} to ${max} people: the roles this business will use most in its first month, nothing speculative. Prefer a catalog role (roleId) and adapt its mandate, skills and playbook to this business; design a new role (roleId null) only when no catalog role fits. Skills must be ids from the lists above. Write each person a short desk playbook specific to this business.`,
        schema: Org, effort: 'high',
      });
    },
    async plan({ office, request, staff, digest, playbooks, maxTasks, seatsLeft }) {
      return structured({
        system: bossSystem(office),
        user: `The owner asked:\n"""${request}"""\n\nYour team (id: who):\n${teamList(staff)}\n\nCompany playbooks you adopted (follow one if it fits, and give its id):\n${playbooks.map((p) => `- ${p.id}: ${p.title} (when: ${p.when}) steps: ${p.steps.join(' → ')}`).join('\n') || '(none yet)'}\n\nIf nobody on the team has the skills for a part of this, set owner to "hire" and describe a contractor from these library roles (${seatsLeft} seats free):\n${digest}\n\nSplit the request into at most ${maxTasks} tasks, each owned by one person, each one finished deliverable. Use the fewest tasks that do the job well; prefer the team you have. Put research first when later work depends on facts. Give each task 2 to 5 acceptance criteria that a separate checker can verify from the deliverable alone. deps may only name earlier tasks. Mark external_action for anything that would leave the office once approved.`,
        schema: Plan, effort: 'high',
      });
    },
    async retro({ office, request, tasks, team, playbooks, digest, seatsLeft }) {
      return structured({
        system: bossSystem(office),
        user: `Run the retrospective${request ? ` on the job "${request}"` : ' on the whole team'}.\n\nTasks:\n${tasks.map((t) => `- ${t.title} | owner ${t.owner} | ${t.status} after ${t.attempts} attempt(s)`).join('\n') || '(no job, a general review)'}\n\nTeam scorecards (id, status, tasks, done, passed QA first time, reworks, blocked, requests since last work, playbook version):\n${team.map((a) => `- ${a.id} ${a.name}, ${a.title}: ${a.status}${a.lead ? ', lead' : ''}; tasks ${a.tasks}, done ${a.done}, first-pass ${a.firstPass}, reworks ${a.reworks}, blocked ${a.blocked}, idle for ${a.idleFor}; v${a.version}\n  playbook: ${a.manual || '(none)'}\n  lessons this job: ${a.lessons.join(' | ') || '(none)'}`).join('\n')}\n\nAdopted playbooks: ${playbooks.map((p) => p.title).join('; ') || '(none)'}\nSeats free: ${seatsLeft}. Roles you could hire:\n${digest}\n\nImprove the company like a good manager: rewrite the playbook of each desk whose lessons should change how it works; save this job's plan as a company playbook only if it will clearly repeat; propose org changes only on evidence (keep a contractor who delivered and will be needed again; promote someone with a strong record; let go of someone with no work for several jobs; hire for a gap that keeps appearing). Never propose changes to Ishu, IV-Check or IV-Libra.`,
        schema: Retro, effort: 'high',
      });
    },
    async make({ office, agent, cards = [], task, inputs, fix, memory }) {
      const parts = [
        `Task: ${task.title}`, `Brief: ${task.brief}`,
        `Acceptance criteria (a separate checker will verify each):\n${task.acceptance.map((c) => `- ${c}`).join('\n')}`,
      ];
      if (inputs.length) parts.push(`Inputs from other desks:\n${inputs.map((i) => `### From ${i.from}: ${i.title}\nHandoff: ${i.handoff}\n${i.deliverable}`).join('\n\n')}`);
      if (memory.length) parts.push(`Lessons you filed on earlier tasks:\n${memory.map((m) => `- ${m}`).join('\n')}`);
      if (fix) parts.push(`QA sent your last attempt back. Fix exactly this:\n${fix}`);
      return structured({ system: `${deskManual(agent, cards)}\n${officeRules(office)}`, user: parts.join('\n\n'), schema: Made, effort: 'medium' });
    },
    async check({ office, task, deliverable, warnings }) {
      const qa = coreAgent(QA_ID);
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
