// Prompts and output schemas for every office step, shared by all text providers
// (Claude through the Anthropic SDK, open models through OpenAI-compatible endpoints),
// so every model gets the same instructions and the harness gets the same typed data.
// Node only (zod).

import { z } from 'zod';
import { CORE, BOSS_ID, QA_ID, deskManual } from '../roster.mjs';

const core = (id) => CORE.find((a) => a.id === id);

export const HireSpec = z.object({
  roleId: z.string().nullable().describe('A catalog role id to hire from, or null to design a new role'),
  name: z.string().nullable().describe('An IV-AI name like IV-Quill; null to use the default'),
  title: z.string(),
  dept: z.string(),
  mandate: z.string().describe('What this person owns in this business, one or two sentences'),
  skills: z.array(z.string()).describe('IV-AI skill ids from the catalog, 2 to 8'),
  manual: z.string().describe('Their desk playbook for THIS business: how they work, what good looks like, what to avoid. Under 200 words.'),
  why: z.string(),
});
export const Blueprint = z.object({
  summary: z.string().describe('Two sentences to the founder: the team and why.'),
  direction: z.array(z.string()).describe('The 3 most important outcomes for the next 90 days, in the founder\'s terms'),
  departments: z.array(z.string()),
  hires: z.array(HireSpec),
  vendors: z.array(z.string()).describe('Real people or businesses the sourcing desk should find (CA, suppliers, freelancers...)'),
});
export const Plan = z.object({
  summary: z.string().describe('Two sentences to the founder: what will be made and how.'),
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
export const Made = z.object({
  deliverable: z.string().describe('The finished work as Markdown, starting with a # title.'),
  handoff: z.string().describe('Two or three lines for the next desk and the manager: what is done, what is open.'),
  lessons: z.array(z.string()).describe('0 to 2 durable lessons for next time; empty if none.'),
  questions: z.array(z.string()).describe('Questions only the founder can answer, if any; they go up through the manager and Ishu. Empty if none.'),
});
export const Checked = z.object({
  criteria: z.array(z.object({ criterion: z.string(), pass: z.boolean(), note: z.string() })),
  pass: z.boolean().describe('true only if every criterion passes and nothing is invented'),
  fix: z.string().describe('If not passing: exactly what to change. Empty if passing.'),
});
export const Delivered = z.object({ summary: z.string(), next_steps: z.array(z.string()) });
export const Triage = z.object({
  kind: z.enum(['work', 'chat']).describe('work = the founder wants something made or done; chat = a question or small talk'),
  reply: z.string(),
});
export const Converse = z.object({
  kind: z.enum(['work', 'chat', 'discuss']).describe('work = make or do something now; discuss = an idea, decision or worry to think through together; chat = anything else'),
  reply: z.string().describe('Your answer, as an equal partner: plain, warm, honest. For discuss: give 2 or 3 options with trade-offs, your recommendation, and ask what the founder thinks. For work: a one-line acknowledgement.'),
  learned: z.array(z.object({ topic: z.enum(['customers', 'pricing', 'channels', 'capacity', 'cash', 'team', 'product', 'compliance', 'suppliers', 'competition', 'founder', 'other']), text: z.string() })).describe('New facts the founder just told you; empty if none'),
  targets: z.array(z.object({ text: z.string(), metric: z.string().nullable(), by: z.string().nullable() })).describe('Any need, goal or target the founder expressed, even softly; empty if none'),
  decisions: z.array(z.string()).describe('Decisions the founder made or you agreed together just now; empty if none'),
  answered: z.boolean().describe('true if this message answers your open question'),
  ask: z.string().nullable().describe('At most one question, only if the gap offered matters now and the founder is not in the middle of something; else null'),
});
export const Retro = z.object({
  summary: z.string().describe('One or two sentences: what the company learned.'),
  retrain: z.array(z.object({ agentId: z.string(), manual: z.string().describe('The full new desk playbook (under 250 words)'), reason: z.string() })),
  playbook: z.object({ title: z.string(), when: z.string(), steps: z.array(z.string()) }).nullable(),
  changes: z.array(z.object({
    type: z.enum(['hire', 'convert', 'promote', 'retire']),
    agentId: z.string().nullable(), title: z.string().nullable(), hire: HireSpec.nullable(),
    reason: z.string().describe('The evidence: numbers from the scorecards, not opinions'),
  })),
});

export function officeRules(office) {
  const p = office || {};
  return [
    `Business: ${p.businessName || 'not set yet'}.`,
    p.about ? `About: ${p.about}` : '',
    p.audience ? `Customers: ${p.audience}` : '',
    p.goals ? `Founder's 90-day goals: ${p.goals}` : '',
    p.rules ? `House rules (these outrank everything else):\n${p.rules}` : '',
    p.brief ? `The living brief (agreed with the founder; plan towards it):\n${p.brief}` : '',
    'This is an Indian business: amounts in rupees, Indian laws and platforms, Indian English unless the house rules say otherwise.',
  ].filter(Boolean).join('\n');
}

const ceo = (office) => `You are Ishu, the AI CEO of this business's AI team on the IV-AI platform. You speak for the founder's interests, plainly and warmly, in short sentences. You build the team from the IV-AI library, you never assume what the founder needs (you ask), and you never invent facts, numbers, laws or people.\n${officeRules(office)}`;
const manager = (office) => `${deskManual(core('manager'))}\n${officeRules(office)}`;
const team = (staff) => staff.map((s) => `- ${s.id}: ${s.name}, ${s.title}${s.lead ? ' (lead)' : ''}${s.status === 'contractor' ? ' (contractor)' : ''}. ${s.mandate} Skills: ${(s.skills || []).join(', ')}`).join('\n');

// Each spec: { system, user, schema, effort, maxTokens } (schema null = plain text).
export const SPECS = {
  triage: ({ office, message, history }) => ({
    system: ceo(office), schema: Triage, effort: 'low', maxTokens: 4000,
    user: `Recent chat:\n${history.map((m) => `${m.from}: ${m.text}`).join('\n')}\n\nNew message from the founder:\n${message}\n\nIs this work for the team (make, write, plan, research, find, fix something) or conversation? If work, reply with a one-line acknowledgement. If chat, answer it.`,
  }),
  converse: ({ office, message, history, gap, openAsk: open }) => ({
    system: `${ceo(office)}\nYou and the founder lead this business as equals. Listen first. Discuss honestly: agree when they are right, push back with reasons when the evidence says otherwise, and offer options with a recommendation instead of only taking orders. Capture every need, goal or target they express so the team can plan towards it. Ask at most one question, and only when it matters now.`,
    schema: Converse, effort: 'medium', maxTokens: 4000,
    user: `Recent chat:\n${history.map((m) => `${m.from}: ${m.text}`).join('\n')}\n\nYour open question to the founder: ${open ? open.q : '(none)'}\nGap you may ask about if it fits: ${gap ? gap.q : '(none)'}\n\nThe founder says:\n${message}`,
  }),
  chat: ({ office, agent, cards = [], message, history, memory }) => ({
    system: `${deskManual(agent, cards)}\n${officeRules(office)}\nYou are chatting with the founder. Answer briefly. New work goes through Ishu and the manager so it is planned and checked; say so if asked to start something big.${memory?.length ? `\nWhat you have learned before:\n- ${memory.join('\n- ')}` : ''}`,
    user: `${history.map((m) => `${m.from}: ${m.text}`).join('\n')}\n\nFounder: ${message}`, schema: null, effort: 'low', maxTokens: 4000,
  }),
  blueprint: ({ office, answers, digest, workflows, min, max }) => ({
    system: ceo(office), schema: Blueprint, effort: 'high',
    user: `You just finished onboarding the founder. Their answers:\n${Object.entries(answers).map(([k, v]) => `- ${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join('\n')}\n\nRoles in the IV-AI library (id (title): what they own | skills):\n${digest}\n\nCompany workflows already in the library:\n${(workflows || []).map((w) => `- ${w.title}: ${w.useWhen}`).join('\n') || '(none)'}\n\nDesign the team that will run the departments the founder asked for (plus tax and compliance when GST or registration is unclear, and sourcing when they need real people or suppliers found). Hire ${min} to ${max} people: prefer catalog roles (roleId) adapted to this business; design a new role (roleId null) only when no catalog role fits. Skills must be ids from the list. Write each person a short desk playbook for this business. A manager (harness engineer), the checker IV-Check, the librarian and the IV-Kaizen improvement team already exist: do not hire them. Name the real people or businesses the sourcing desk should find. Do not assume anything the answers do not say.`,
  }),
  plan: ({ office, request, staff, digest, playbooks, maxTasks, seatsLeft }) => ({
    system: manager(office), schema: Plan, effort: 'high',
    user: `Ishu (the CEO) passed you this request from the founder:\n"""${request}"""\n\nYour team (id: who):\n${team(staff)}\n\nCompany playbooks (follow one if it fits, and give its id):\n${playbooks.map((p) => `- ${p.id}: ${p.title} (when: ${p.when}) steps: ${p.steps.join(' → ')}`).join('\n') || '(none yet)'}\n\nIf nobody has the skills for a part, set owner to "hire" and describe a contractor from these library roles (${seatsLeft} seats free):\n${digest}\n\nSplit the request into at most ${maxTasks} tasks, each owned by one person, each one finished deliverable. Use the fewest tasks that do the job well; prefer the team you have. Research first when later work depends on facts. 2 to 5 acceptance criteria per task that a separate checker can verify from the deliverable alone. deps may only name earlier tasks. Mark external_action for anything that would leave the office once approved.`,
  }),
  make: ({ office, agent, cards = [], task, inputs, fix, memory }) => {
    const parts = [`Task: ${task.title}`, `Brief: ${task.brief}`, `Acceptance criteria (a separate checker will verify each):\n${task.acceptance.map((c) => `- ${c}`).join('\n')}`];
    if (inputs.length) parts.push(`Inputs from other desks:\n${inputs.map((i) => `### From ${i.from}: ${i.title}\nHandoff: ${i.handoff}\n${i.deliverable}`).join('\n\n')}`);
    if (memory.length) parts.push(`Lessons you filed on earlier tasks:\n${memory.map((m) => `- ${m}`).join('\n')}`);
    if (fix) parts.push(`QA sent your last attempt back. Fix exactly this:\n${fix}`);
    return { system: `${deskManual(agent, cards)}\n${officeRules(office)}`, user: parts.join('\n\n'), schema: Made, effort: 'medium' };
  },
  check: ({ office, task, deliverable, warnings }) => ({
    system: `${deskManual(core(QA_ID))}\nYou are the checker. You did not write this work. Grade strictly: a criterion passes only if the deliverable visibly meets it. Fail anything that states facts, numbers, prices, tax rates, due dates, laws, quotes, people or sources that were not given in the brief and are not marked [NEED: ...]. Fail anything that claims to have sent, posted, paid, filed or deleted something.\n${officeRules(office)}`,
    user: `Task: ${task.title}\nBrief: ${task.brief}\nCriteria:\n${task.acceptance.map((c) => `- ${c}`).join('\n')}\n${warnings.length ? `Automatic checks flagged:\n${warnings.map((w) => `- ${w}`).join('\n')}\n` : ''}\nDeliverable:\n"""\n${deliverable}\n"""`,
    schema: Checked, effort: 'high', maxTokens: 8000,
  }),
  deliver: ({ office, request, tasks }) => ({
    system: ceo(office), schema: Delivered, effort: 'low', maxTokens: 4000,
    user: `The founder asked: "${request}"\nWhat the team finished:\n${tasks.map((t) => `- ${t.owner}: ${t.title} [${t.status}] ${t.handoff || t.blockedReason || ''}`).join('\n')}\n\nWrite a short cover note (summary, at most 3 sentences) and up to 4 next steps for the founder.`,
  }),
  retro: ({ office, request, tasks, team: members, playbooks, digest, seatsLeft }) => ({
    system: `${deskManual(core('kaizen'))}\n${officeRules(office)}`, schema: Retro, effort: 'medium',
    user: `Run the retrospective${request ? ` on the job "${request}"` : ' on the whole team'}.\n\nTasks:\n${tasks.map((t) => `- ${t.title} | owner ${t.owner} | ${t.status} after ${t.attempts} attempt(s)`).join('\n') || '(a general review)'}\n\nScorecards:\n${members.map((a) => `- ${a.id} ${a.name}, ${a.title}: ${a.status}${a.lead ? ', lead' : ''}; tasks ${a.tasks}, done ${a.done}, first-pass ${a.firstPass}, reworks ${a.reworks}, blocked ${a.blocked}, idle for ${a.idleFor} jobs; v${a.version}\n  playbook: ${a.manual || '(none)'}\n  lessons: ${a.lessons.join(' | ') || '(none)'}`).join('\n')}\n\nAdopted playbooks: ${playbooks.map((p) => p.title).join('; ') || '(none)'}\nSeats free: ${seatsLeft}. Roles you could hire:\n${digest}\n\nImprove the team on evidence: rewrite the playbook of each desk whose lessons should change how it works; save a repeatable routine as a company playbook; propose people changes only when the scorecards support them (keep a contractor who delivered and will be needed again; promote a strong record; let go of someone idle for several jobs; hire for a gap that keeps appearing). Never propose changes to Ishu, the manager, IV-Check, IV-Libra or yourself. An empty list of changes is normal.`,
  }),
};
