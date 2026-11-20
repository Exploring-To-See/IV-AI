// Demo provider: runs the whole company with no API key and no spend, so anyone can
// watch the harness and the living org work. It designs the team by matching the
// business profile to the catalog roles' "hire when" words, plans requests onto staff
// (bringing in a contractor when nobody fits), and runs the retrospective with plain
// rules: retrain with lessons, adopt a playbook, keep good contractors, promote steady
// performers, let idle people go. Outputs are labelled samples and never invent numbers.
// One task per request is scripted to fail its first QA check, to show the rework loop.

import { draftBlueprint } from '../onboarding.mjs';
import { isPaid } from '../models.mjs';
import { classify, detectTargets, detectDecisions } from '../brief.mjs';

// When the demo stands in for a paid model, it reports token usage like a real call would
// (no money moves in the demo; the harness prices it with the example rates).
const usageFor = (route, out) => (route && isPaid(route.text) ? { inputTokens: 6000, outputTokens: Math.max(400, Math.round(String(out).length / 4)) } : undefined);

const WORK_VERBS = /^(please\s+)?(make|write|create|plan|draft|build|prepare|research|design|find|analy[sz]e|launch|set up|setup|run|produce|organi[sz]e|fix|improve|review|audit|hire|price|grow|get|start|help me|can you|could you|i need|we need)\b/i;
const DEFAULT_TEAM = ['copywriter', 'social-strategist', 'front-desk', 'finance', 'researcher'];

function short(text, n = 90) {
  const s = String(text).replace(/\s+/g, ' ').trim();
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}

function scoreRoles(roles, text) {
  const t = ` ${String(text).toLowerCase()} `;
  return roles.map((r) => ({ r, score: (r.hireWhen || []).filter((w) => t.includes(String(w).toLowerCase())).length }))
    .filter((x) => x.score > 0).sort((a, b) => b.score - a.score).map((x) => x.r);
}

const BODY = {
  researcher: (r) => `## Who this is for\nThe people most likely to say yes to "${short(r, 60)}": describe them in your own words and I will sharpen it. [NEED: your best three customers today]\n\n## Alternatives they use now\n- Doing nothing and living with the problem\n- A bigger, slower provider\n- A cheaper do-it-yourself route\n\n## The opening\nWin on speed and a personal touch; say it in one line on every channel.`,
  copywriter: (r) => `## The line\nOne promise for "${short(r, 50)}", in the customer's words.\n\n## Copy\n- **Headline:** what changes for them, in under ten words\n- **Subline:** how, in one sentence\n- **Call to action:** one verb, one next step\n\n## Captions\n1. A short story and one ask\n2. Behind the scenes and why you do it this way\n3. A customer's words, with their permission`,
  'social-strategist': () => `## Calendar\nMonday hook, Wednesday how-to, Friday proof; the offer goes out once the first three are live.\n\n## Formats\n- Reels: one idea each, text on screen under six words\n- Carousels: problem, three steps, the ask\n- Stories: polls and behind the scenes\n\n## What to watch\nSaves and shares first, then replies. [NEED: your current follower count]`,
  designer: () => `## Direction\nWarm, clear, confident. One accent colour on a calm base; one typeface family in two weights.\n\n## Main asset layout\nHeadline top third, subject centre, call to action in the bottom safe zone.\n\n## Needs approval\nHero images from a paid image model are a proposal; free option: your own phone photos with the same layout.`,
  'video-editor': () => `## Script 1\n**Hook:** "You are doing this the hard way." Then show the old way and yours.\n\n## Script 2\n**Hook:** "Three things nobody tells you." One per beat.\n\n## Shot list\nPhone, vertical, natural light, close-ups of hands and product, one wide shot per script.`,
  'front-desk': () => `## Triage rules\n- Price questions: send the price reply\n- Booking: send the booking link\n- Complaints: flag for a person\n\n## Reply drafts\n"Thanks for reaching out! Here is how it works…" (one per common enquiry)\n\n## Hand-off\nAnything the drafts do not cover goes to the owner with a one-line summary.`,
  sales: () => `## Proposal outline\n1. Their problem in their words\n2. What you will do, in three steps\n3. What it costs and what they get [NEED: your price]\n4. Next step and date\n\n## Outreach sequence\n- Day 1: a short personal note with one useful idea\n- Day 4: a relevant example\n- Day 9: a direct ask for a call`,
  finance: () => `## Cost lines\n| Line | Monthly |\n|---|---|\n| Ingredients and stock | [NEED: supplier invoices] |\n| People | [NEED: hours and rates] |\n| Marketing | [NEED: planned spend] |\n\n## Pricing options\n- **Simple:** one price, easy to sell.\n- **Tiered:** three levels, more to explain.\n\nNo figures are invented; fill the [NEED] cells.`,
  people: () => `## Role outcomes\nWithin 90 days the person owns one process end to end and has improved it.\n\n## Interview questions\n1. Tell me about a process you made simpler.\n2. A time you missed a deadline, and what you changed.\n3. How would you learn our work in a week?\n\n## First week\nDay 1 tools and people, days 2 to 4 shadowing, day 5 a first small win.`,
  support: () => `## FAQ\n1. How do I order?\n2. How long does it take?\n3. Can I change my order?\n4. How do refunds work? [NEED: your refund policy]\n5. Who do I talk to?\n\n## Macros\nLate order, wrong item, how-to question.\n\n## Escalation\nAnything about money or safety goes to a person the same day.`,
  legal: () => `## Claims to verify\nEvery "best", "guaranteed", "fresh daily" or number in your copy.\n\n## Risks\n| Risk | Fix |\n|---|---|\n| Unproven claim | reword or add proof |\n| No privacy note | add a short policy |\n\nThis is a draft for a lawyer to review, not legal advice.`,
  data: () => `## North-star metric\nCustomers who come back within a month.\n\n## KPI tree\n- Reach, then enquiries, then orders, then repeat orders\n\n## Tracking plan\n| Event | When |\n|---|---|\n| enquiry_submitted | a message comes in |\n| order_placed | a customer pays |`,
};
const GENERIC = (r, agent) => `## What ${agent.name} will do\nThe ${agent.title.toLowerCase()} part of "${short(r, 60)}", using ${agent.skills.slice(0, 3).join(', ') || 'the desk playbook'}.\n\n## Steps\n1. Confirm the goal and the audience\n2. Draft the piece\n3. Check it against the criteria\n\n## Open questions\n[NEED: anything only the owner knows]`;

const ACCEPT = (role) => [
  `Covers the ${String(role || 'desk').toLowerCase()} part of the request`,
  'Ready to use without rewriting',
  'Every number is sourced or marked [NEED: ...]',
];
const EXTERNAL = {
  copywriter: 'Publish the copy on your website and social accounts',
  'social-strategist': 'Post the campaign on your social accounts',
  sales: 'Send the outreach sequence to your lead list',
  'front-desk': 'Send the reply drafts to waiting customers',
  people: 'Publish the job post',
  'video-editor': 'Render the reels with paid voice and video models',
  designer: 'Generate the hero images with a paid image model',
};

export function createDemoProvider() {
  return {
    name: 'demo',
    // Ishu as an equal partner: classify, capture targets and decisions, take the answer to
    // an open question as a fact, discuss ideas with options, ask one gap question when it fits.
    async converse({ message, gap, openAsk: open }) {
      const kind = classify(message);
      const targets = detectTargets(message);
      const decisions = detectDecisions(message);
      const answered = !!open && kind !== 'work';
      const learned = answered ? [{ topic: open.topic, text: short(message, 200) }] : [];
      let reply;
      if (kind === 'work') reply = 'Got it. I am briefing IV-Manager now; watch the floor.';
      else if (kind === 'discuss') reply = `Let us think it through together. I see three ways: (1) test it small for two weeks and measure, (2) go all in now, (3) park it and focus on our current targets. My recommendation is (1): it costs little and gives us evidence. What do you think? (Demo reply: connect a model for a real discussion.)`;
      else if (answered) reply = 'Thank you, noted in our brief. That helps me plan.';
      else reply = 'Noted. Tell me what you want to get done, or what is on your mind, and we will work out the best way together. (Demo mode: sample replies.)';
      if (targets.length) reply += `\n\nI added ${targets.length === 1 ? 'a target' : `${targets.length} targets`} to our brief: ${targets.map((t) => `"${t.text}"`).join('; ')}.`;
      if (decisions.length) reply += `\n\nRecorded as our decision: ${decisions.map((d) => `"${d}"`).join('; ')}.`;
      return { kind, reply, learned, targets, decisions, answered, ask: gap && kind !== 'work' ? gap.q : null };
    },
    async triage({ message }) {
      const work = WORK_VERBS.test(message.trim()) || message.trim().split(/\s+/).length > 12;
      return work
        ? { kind: 'work', reply: 'Got it. Taking this to the war room now; watch the floor.' }
        : { kind: 'chat', reply: 'Hi! I run this company for you. I build the team from the IV-AI library to fit your business, and I change it as we learn. Give me any piece of work, for example "Plan the launch of our new menu", and watch the floor. (Demo mode: sample outputs, no AI calls.)' };
    },
    async chat({ agent, message, memory }) {
      return { reply: `${agent.name} here, ${agent.title}. ${agent.mandate} ${memory?.length ? `I remember ${memory.length} lesson(s) and I am on playbook v${agent.version || 1}.` : ''} For new work, ask Ishu so it gets planned and checked. (Demo reply to: "${short(message, 60)}")` };
    },
    async blueprint({ answers, roles }) {
      const bp = draftBlueprint(answers, { roles });
      return { ...bp, hires: bp.hires.map((h) => ({ roleId: h.roleId, title: roles.find((r) => r.id === h.roleId)?.title || h.roleId, dept: h.dept, why: h.why })) };
    },
    async designOrg({ office, request, roles, min, max }) {
      const text = [office.businessName, office.about, office.audience, office.rules, request].filter(Boolean).join(' ');
      const picked = scoreRoles(roles, text).slice(0, max);
      for (const id of DEFAULT_TEAM) {
        if (picked.length >= Math.max(min, 4)) break;
        const r = roles.find((x) => x.id === id);
        if (r && !picked.includes(r)) picked.push(r);
      }
      return {
        summary: `I read ${office.businessName || 'your business'} and built a starting team of ${picked.length} from the IV-AI library: the roles your work needs most often.`,
        hires: picked.map((r) => ({ roleId: r.id, title: r.title, why: (r.hireWhen || []).slice(0, 3).join(', ') })),
      };
    },
    async plan({ request, staff, roles, playbooks }) {
      const matched = scoreRoles(roles, request).slice(0, 4);
      const pb = playbooks.find((p) => (p.when || '').split(',').some((w) => w.trim() && request.toLowerCase().includes(w.trim().toLowerCase())));
      const tasks = [];
      const owners = matched.length ? matched : staff.slice(0, 3).map((s) => roles.find((r) => r.id === s.roleId) || { id: s.roleId, title: s.title });
      owners.forEach((role, i) => {
        const member = staff.find((s) => s.roleId === role.id);
        tasks.push({
          key: `k${i + 1}`, title: `${role.title}: ${short(request, 60)}`, owner: member?.id || 'hire',
          hire: member ? null : { roleId: role.id, title: role.title },
          brief: `For the request "${short(request, 120)}": ${role.owns || role.title}`,
          acceptance: ACCEPT(role.title), deps: i === 0 ? [] : ['k1'], external_action: EXTERNAL[role.id] || null,
        });
      });
      const hires = tasks.filter((t) => t.hire).length;
      return {
        summary: `Here is the plan for "${short(request, 70)}": ${tasks.length} task(s)${hires ? `, and ${hires} contractor(s) for skills the team does not have yet` : ''}.`,
        tasks, playbookId: pb?.id || null,
      };
    },
    async make({ agent, task, fix, memory, route }) {
      const request = (task.brief.match(/^For the request "(.*)": /) || [])[1] || task.title;
      const body = BODY[agent.roleId] ? BODY[agent.roleId](request) : GENERIC(request, agent);
      const drop = task.key === 'k2' && !fix;
      const lines = drop ? body.split('\n').slice(0, -3).join('\n') : body;
      const check = task.acceptance.map((c) => `- ${c}: see the sections above`).join('\n');
      return {
        deliverable: `# ${task.title}\n\n> Demo sample from ${agent.name} (playbook v${agent.version || 1}${route && isPaid(route.text) ? `, standing in for ${route.text}` : ''}). Connect Claude to get work written for your business.\n\n${lines}\n\n## Acceptance check\n${check}`,
        handoff: `${agent.name}: ${task.title} is ready. Open questions are marked [NEED: ...].`,
        lessons: [drop || fix ? 'Check every acceptance criterion has its own section before handing in.' : 'Ask the owner for real numbers early; mark gaps with [NEED].'],
        // A desk's very first job raises one question for the founder, to show the chain of command.
        questions: !memory?.length && !fix && task.key === 'k1' ? ['Which numbers can you share (prices, monthly orders, margins) so we stop using [NEED] markers?'] : [],
        usage: usageFor(route, body),
      };
    },
    async check({ task, route }) {
      const missing = task.key === 'k2' && task.attempts === 1;
      const last = task.acceptance.length - 1;
      return {
        pass: !missing,
        criteria: task.acceptance.map((c, i) => ({ criterion: c, pass: !(missing && i === last), note: missing && i === last ? 'Not visible in the deliverable' : 'Met' })),
        fix: missing ? `The last criterion ("${task.acceptance.at(-1)}") is not met; add that section.` : '',
        usage: usageFor(route, task.acceptance.join(' ')),
      };
    },
    async deliver({ request, tasks }) {
      const blocked = tasks.filter((t) => t.status === 'blocked');
      return {
        summary: `Your package for "${short(request, 70)}" is ready.${blocked.length ? ` ${blocked.length} piece(s) are blocked and need you.` : ''}`,
        nextSteps: ['Fill the [NEED: ...] markers with your real numbers', 'Approve or reject what waits in Approvals'],
      };
    },
    async retro({ request, tasks, team, playbooks }) {
      const retrain = team.filter((a) => a.lessons.length).map((a) => {
        const old = a.manual ? `${a.manual.replace(/\n*Lessons:[\s\S]*$/, '')}` : '';
        const lessons = [...new Set([...(a.manual.match(/^- .*/gm) || []).map((l) => l.slice(2)), ...a.lessons])].slice(-6);
        return { agentId: a.id, manual: `${old}\n\nLessons:\n${lessons.map((l) => `- ${l}`).join('\n')}`.trim(), reason: `${a.lessons.length} lesson(s) from this job` };
      });
      // Save a routine only from a bigger job that went cleanly and is likely to repeat.
      const allDone = tasks.length >= 3 && tasks.every((t) => t.status === 'done');
      const when = [...new Set(String(request || '').toLowerCase().match(/\b(launch|campaign|proposal|faq|pricing|menu|reel|instagram)\b/g) || [])].join(', ');
      const playbook = request && allDone && when && !playbooks.some((p) => p.title.toLowerCase().includes(when.split(',')[0])) ? {
        title: `${when.split(',')[0].replace(/^./, (c) => c.toUpperCase())} playbook`,
        when,
        steps: tasks.map((t) => t.title.split(':')[0]),
      } : null;
      const changes = [];
      const staffCount = team.filter((x) => x.status === 'staff').length;
      for (const a of team) {
        if (a.status === 'contractor' && a.done >= 1 && a.blocked === 0) changes.push({ type: 'convert', agentId: a.id, reason: `${a.name} delivered and passed QA` });
        else if (a.status === 'staff' && !a.lead && a.done >= 3 && a.firstPass / Math.max(1, a.tasks) >= 0.75) changes.push({ type: 'promote', agentId: a.id, reason: `${a.done} jobs done, ${Math.round((a.firstPass / a.tasks) * 100)}% passed QA first time` });
      }
      // At most one departure per review, and only after a long quiet spell.
      const idle = team.filter((a) => a.status === 'staff' && !a.lead && a.idleFor >= 4).sort((x, y) => y.idleFor - x.idleFor)[0];
      if (idle && staffCount > 3) changes.push({ type: 'retire', agentId: idle.id, reason: `no work for the last ${idle.idleFor} requests` });
      const n = retrain.length + changes.length + (playbook ? 1 : 0);
      return { summary: n ? `${n} improvement(s) from this job.` : 'The team worked well; no changes this time.', retrain, playbook, changes };
    },
  };
}
