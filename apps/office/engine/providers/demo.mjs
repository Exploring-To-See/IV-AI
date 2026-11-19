// Demo provider: runs the whole office with no API key and no spend, so anyone can
// watch the harness work. Outputs are templates built from your request and labelled
// as demo samples. It never invents numbers: anything quantitative is a [NEED: ...] marker.
// One task per request is scripted to fail its first QA check, to show the rework loop.

import { agentById } from '../roster.mjs';

const WORK_VERBS = /^(please\s+)?(make|write|create|plan|draft|build|prepare|research|design|find|analy[sz]e|launch|set up|setup|run|produce|organi[sz]e|fix|improve|review|audit|hire|price|grow|get|start|help me|can you|could you|i need|we need)\b/i;

const TOPICS = [
  { dept: 'marketing', re: /(launch|campaign|instagram|social|post|content|market|brand|reel|newsletter|seo|ads?)\b/i },
  { dept: 'video', re: /(reel|video|youtube|short|tiktok|film)\b/i },
  { dept: 'design', re: /(logo|design|brand|deck|poster|website|landing|visual|thumbnail)\b/i },
  { dept: 'sales', re: /(sales|proposal|pitch|client|lead|outreach|partner|deal|b2b)\b/i },
  { dept: 'people', re: /(hire|hiring|recruit|job|onboard|team|intern)\b/i },
  { dept: 'eng', re: /(website|app|code|automation|integrat|api|bug|site|crm setup)\b/i },
  { dept: 'finance', re: /(price|pricing|budget|invoice|cost|cash|finance|revenue|forecast)\b/i },
  { dept: 'support', re: /(support|faq|customer|complaint|help ?cent|refund)\b/i },
  { dept: 'legal', re: /(legal|terms|policy|privacy|compliance|claims?|contract|gdpr)\b/i },
  { dept: 'data', re: /(data|kpi|metric|analytics|dashboard|track)\b/i },
  { dept: 'front', re: /(inbox|email replies|enquir|booking|reception|whatsapp)\b/i },
];

const TITLES = {
  research: 'Research brief: customers, competitors and the opening',
  marketing: 'Campaign plan with ready-to-post copy',
  video: 'Reel scripts and shot list',
  design: 'Visual direction and layout spec',
  sales: 'Proposal and outreach sequence',
  people: 'Job description and interview kit',
  eng: 'Build spec with tests',
  finance: 'Budget and pricing sheet',
  support: 'Help-centre FAQ and reply macros',
  legal: 'Claims and policy check',
  data: 'KPI tree and tracking plan',
  front: 'Inbox triage rules and reply drafts',
};

const ACCEPT = {
  research: ['Names the target customer in one sentence', 'Lists at least three competitor or alternative types to check', 'Every number is sourced or marked [NEED: ...]'],
  marketing: ['A one-line campaign idea', 'At least five ready-to-post pieces with captions', 'A posting calendar'],
  video: ['Three reel scripts with a hook in the first line', 'A shot list per script', 'On-screen text kept short'],
  design: ['A palette and type direction', 'A layout spec for the main asset', 'Notes on what needs a paid image model (approval)'],
  sales: ['A one-page proposal outline', 'A three-step outreach sequence', 'Objection answers'],
  people: ['A job description with outcomes, not duties', 'Five interview questions with what good looks like', 'A first-week onboarding plan'],
  eng: ['Scope and non-goals', 'Steps small enough to test one at a time', 'A test for each step'],
  finance: ['Cost lines with [NEED: ...] where numbers are missing', 'Two pricing options with trade-offs', 'No invented figures'],
  support: ['At least eight FAQ entries', 'Reply macros for the three most likely issues', 'An escalation path'],
  legal: ['A list of claims to verify', 'A risk table', 'A note that a lawyer must review'],
  data: ['A north-star metric', 'A KPI tree', 'A tracking plan with event names'],
  front: ['Triage rules by message type', 'Reply drafts for common enquiries', 'A hand-off rule to a human'],
};

const EXTERNAL = {
  marketing: 'Post the campaign pieces on your social accounts',
  sales: 'Send the outreach sequence to your lead list',
  front: 'Send the reply drafts to waiting customers',
  people: 'Publish the job post',
  video: 'Render the reels with paid voice and video models',
  design: 'Generate the hero images with a paid image model',
};

function pickDesks(text) {
  const desks = ['research'];
  for (const t of TOPICS) if (t.re.test(text) && !desks.includes(t.dept)) desks.push(t.dept);
  if (desks.length === 1) desks.push('marketing', 'data');
  return desks.slice(0, 5);
}

function short(text, n = 90) {
  const s = String(text).replace(/\s+/g, ' ').trim();
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}

const BODY = {
  research: (r) => `## Who this is for\nThe people most likely to say yes to "${short(r, 60)}": describe them in your own words and I will sharpen it. [NEED: your best three customers today]\n\n## Alternatives they use now\n- Doing nothing and living with the problem\n- A bigger, slower provider\n- A cheaper do-it-yourself route\n\n## The opening\nWin on speed and a personal touch; say it in one line on every channel.\n\n## Numbers to collect\n- Monthly enquiries [NEED: from your inbox]\n- Average order value [NEED: from your sales records]`,
  marketing: (r) => `## The idea\nOne line: show the before and after of "${short(r, 50)}".\n\n## Ready to post\n1. **Hook post:** "Here is what changed this week." Caption: a short story and one clear ask.\n2. **Behind the scenes:** the team at work. Caption: why you do it this way.\n3. **Proof:** a customer's words (with their permission). Caption: what they got.\n4. **How-to:** three steps your customer can do today.\n5. **Offer:** the ask, with a deadline you choose. [NEED: your offer]\n\n## Calendar\nMonday hook, Wednesday how-to, Friday proof; the offer goes out once the first three are live.`,
  video: () => `## Script 1\n**Hook:** "You are doing this the hard way."\nBody: show the old way, then yours. End card: one ask.\n\n## Script 2\n**Hook:** "Three things nobody tells you."\nBody: one per beat, on-screen text under six words.\n\n## Script 3\n**Hook:** "Watch this change."\nBody: a single transformation, filmed on a phone.\n\n## Shot list\nPhone, vertical, natural light, close-ups of hands and product, one wide establishing shot per script.`,
  design: () => `## Direction\nWarm, clear, confident. One accent colour on a calm base; one typeface family in two weights.\n\n## Main asset layout\nHeadline top third, subject centre, call to action in the bottom safe zone.\n\n## Needs approval\nHero images from a paid image model are a proposal; free option: your own phone photos with the same layout.`,
  sales: () => `## Proposal outline\n1. Their problem in their words\n2. What you will do, in three steps\n3. What it costs and what they get [NEED: your price]\n4. Next step and date\n\n## Outreach sequence\n- Day 1: a short personal note with one useful idea\n- Day 4: a relevant example\n- Day 9: a direct ask for a call\n\n## Objections\n- "Too expensive": compare to the cost of the problem.\n- "Not now": offer a smaller first step.`,
  people: () => `## Role outcomes\nWithin 90 days the person owns one process end to end and has improved it.\n\n## Interview questions\n1. Tell me about a process you made simpler. Good: a concrete before and after.\n2. A time you missed a deadline. Good: what they changed.\n3. How would you learn our product in a week? Good: a plan, not a guess.\n4. What would you need from me? Good: specific asks.\n5. Walk me through a piece of work you are proud of. Good: their own part is clear.\n\n## First week\nDay 1 tools and people, day 2 to 4 shadowing, day 5 first small win.`,
  eng: () => `## Scope\nThe smallest version that solves the request. Non-goals are written down so nothing creeps in.\n\n## Steps\n1. Set up the project and a passing empty test.\n2. Build the first feature; test it.\n3. Build the second feature; test it.\n4. Deploy to a preview; test it end to end.\n\n## Tests\nEach step has one test that fails before and passes after.`,
  finance: () => `## Cost lines\n| Line | Monthly |\n|---|---|\n| Tools and software | [NEED: current subscriptions] |\n| People | [NEED: hours and rates] |\n| Marketing | [NEED: planned spend] |\n\n## Pricing options\n- **Simple:** one price, easy to sell, less room to upsell.\n- **Tiered:** three levels, more revenue per customer, more to explain.\n\nNo figures are invented; fill the [NEED] cells and the sheet totals itself.`,
  support: () => `## FAQ\n1. How do I get started?\n2. How long does it take?\n3. What does it cost?\n4. Can I change my order?\n5. How do refunds work?\n6. Who do I talk to?\n7. Is my data safe?\n8. Do you work weekends?\nEach answer is two sentences, written in your voice. [NEED: your refund policy]\n\n## Macros\nLate order, wrong item, how-to question.\n\n## Escalation\nAnything about money or safety goes to a person the same day.`,
  legal: () => `## Claims to verify\nEvery "best", "guaranteed", "clinically" or number in your copy.\n\n## Risks\n| Risk | Why | Fix |\n|---|---|---|\n| Unproven claim | regulators and platforms reject it | reword or add proof |\n| No privacy note | you collect contact details | add a short policy |\n\nThis is a draft for a lawyer to review, not legal advice.`,
  data: () => `## North-star metric\nCustomers who get the result they came for each week.\n\n## KPI tree\n- Reach, then enquiries, then conversions, then repeat customers\n\n## Tracking plan\n| Event | When |\n|---|---|\n| enquiry_submitted | a form or message comes in |\n| order_placed | a customer pays |\n| order_repeated | a returning customer pays |`,
  front: () => `## Triage rules\n- Price questions: send the price reply\n- Booking: send the booking link\n- Complaints: flag for a person\n\n## Reply drafts\n"Thanks for reaching out! Here is how it works…" (one per common enquiry)\n\n## Hand-off\nAnything the drafts do not cover goes to you with a one-line summary.`,
};

export function createDemoProvider() {
  return {
    name: 'demo',
    async triage({ message }) {
      const work = WORK_VERBS.test(message.trim()) || message.trim().split(/\s+/).length > 12;
      return work
        ? { kind: 'work', reply: 'Got it. Taking this to the war room now; watch the floor.' }
        : { kind: 'chat', reply: 'Hi! I run this office. Give me any piece of work, for example "Plan the launch of our new menu" or "Write a proposal for a wedding client", and the desks will do it, checked by IV-Check. (Demo mode: sample outputs, no AI calls.)' };
    },
    async chat({ agent, message, memory }) {
      return { reply: `${agent.name} here, ${agent.title}. ${agent.does} ${memory?.length ? `I remember ${memory.length} lesson(s) from earlier work.` : ''} For new work, ask Ishu so it gets planned and checked. (Demo reply to: "${short(message, 60)}")` };
    },
    async plan({ request }) {
      const desks = pickDesks(request);
      const tasks = desks.map((dept, i) => ({
        key: `k${i + 1}`,
        title: TITLES[dept],
        dept,
        brief: `For the request "${short(request, 120)}": ${agentById(dept).does}`,
        acceptance: ACCEPT[dept],
        deps: i === 0 ? [] : ['k1'],
        external_action: EXTERNAL[dept] || null,
      }));
      return { summary: `Here is the plan for "${short(request, 70)}": research first, then ${desks.length - 1} desk(s) in parallel.`, tasks };
    },
    async make({ agent, task, fix }) {
      const request = (task.brief.match(/^For the request "(.*)": /) || [])[1] || task.title;
      const body = (BODY[task.owner] || BODY.research)(request);
      const drop = task.key === 'k2' && !fix; // scripted miss on the first try, to show the loop
      const lines = drop ? body.split('\n').slice(0, -4).join('\n') : body;
      const check = task.acceptance.map((c) => `- ${c}: see the sections above`).join('\n');
      const deliverable = `# ${task.title}\n\n> Demo sample from ${agent.name}. Connect Claude to get work written for your business.\n\n${lines}\n\n## Acceptance check\n${check}`;
      return {
        deliverable,
        handoff: `${agent.name}: ${task.title} is ready. Open questions are marked [NEED: ...].`,
        lessons: [`${task.title}: ask the owner for real numbers before drafting; mark gaps with [NEED].`],
      };
    },
    async check({ task, deliverable }) {
      const missing = task.key === 'k2' && task.attempts === 1;
      return {
        pass: !missing,
        criteria: task.acceptance.map((c, i) => ({ criterion: c, pass: !(missing && i === task.acceptance.length - 1), note: missing && i === task.acceptance.length - 1 ? 'Not visible in the deliverable' : 'Met' })),
        fix: missing ? `The last criterion ("${task.acceptance.at(-1)}") is not met; add that section.` : '',
        words: deliverable.split(/\s+/).length,
      };
    },
    async deliver({ request, tasks }) {
      const blocked = tasks.filter((t) => t.status === 'blocked');
      return {
        summary: `Your package for "${short(request, 70)}" is ready.${blocked.length ? ` ${blocked.length} piece(s) are blocked and need you.` : ''}`,
        nextSteps: ['Fill the [NEED: ...] markers with your real numbers', 'Approve or reject the actions waiting in Approvals', 'Connect Claude to have the desks write for your business'],
      };
    },
  };
}
