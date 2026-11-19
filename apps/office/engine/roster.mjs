// IV-AI Office roster: the clone who runs the floor and the IV-AI bots at the desks.
// Every seat maps to the IV-AI kits and skills it would load in Claude Code (`/team`),
// so a hosted office and Ishan's own repo speak the same language.
// Pure data: runs in Node and in the browser.

export const BOSS_ID = 'boss';
export const QA_ID = 'qa';
export const LIBRARIAN_ID = 'librarian';

// Floor is 36 x 24 tiles. desk = where the agent sits (tile x, y).
export const ROOMS = [
  { id: 'boss', name: "Boss's cabin", x: 0, y: 0, w: 9, h: 8, floor: 'wood' },
  { id: 'meet', name: 'War room', x: 9, y: 0, w: 10, h: 8, floor: 'carpet' },
  { id: 'front', name: 'Front desk', x: 19, y: 0, w: 17, h: 8, floor: 'tile' },
  { id: 'open', name: 'Open floor', x: 0, y: 8, w: 36, h: 10, floor: 'carpet2' },
  { id: 'studio', name: 'Studio', x: 0, y: 18, w: 12, h: 6, floor: 'wood' },
  { id: 'qa', name: 'QA lab', x: 12, y: 18, w: 10, h: 6, floor: 'tile' },
  { id: 'library', name: 'Library', x: 22, y: 18, w: 14, h: 6, floor: 'wood' },
];

export const STATIONS = {
  meeting: [13, 4],   // planning table
  qaDrop: [16, 20],   // where work is handed in for checking
  bossDoor: [6, 6],   // reporting spot outside the boss's desk
  mailroom: [27, 5],
};

export const AGENTS = [
  {
    id: BOSS_ID, name: 'Ishu', title: "Owner's clone · runs the floor", dept: 'Boss', kind: 'clone',
    room: 'boss', desk: [4, 3], accent: '#F5B335',
    does: 'Talks to you, turns a request into a plan, hires the desks, routes their mail, gates anything risky and hands you the finished package.',
    skills: ['team-kit:team-orchestrator', 'dev-kit:interview-me', 'dev-kit:writing-plans', 'ishan-kit:gated-production'],
  },
  {
    id: 'front', name: 'IV-Desk', title: 'Front desk & inbox', dept: 'Front desk', kind: 'bot',
    room: 'front', desk: [23, 3], accent: '#4FD1C5',
    does: 'Triage of incoming customer messages, reply drafts, FAQs, booking and follow-up notes.',
    skills: ['marketing-kit:copy-editing', 'marketing-kit:copywriting'],
  },
  {
    id: 'research', name: 'IV-Scout', title: 'Research & strategy', dept: 'Research', kind: 'bot',
    room: 'open', desk: [3, 10], accent: '#7AA2F7',
    does: 'Market and competitor research, customer insight, positioning, options with trade-offs. Sources for every claim.',
    skills: ['team-kit:researcher', 'ishan-kit:creator-study', 'ishan-kit:link-learn', 'marketing-kit:platform-fluency'],
  },
  {
    id: 'marketing', name: 'IV-Buzz', title: 'Marketing & content', dept: 'Marketing', kind: 'bot',
    room: 'open', desk: [9, 10], accent: '#F7768E',
    does: 'Campaigns, social calendars, posts, captions, hooks, emails and landing-page copy.',
    skills: ['marketing-kit:copywriting', 'marketing-kit:content-calendar', 'marketing-kit:viral-hooks', 'marketing-kit:ig-caption', 'marketing-kit:product-marketing'],
  },
  {
    id: 'sales', name: 'IV-Pitch', title: 'Sales & partnerships', dept: 'Sales', kind: 'bot',
    room: 'open', desk: [15, 10], accent: '#FF9E64',
    does: 'Proposals, pitch decks outlines, outreach sequences, objection handling, CRM notes.',
    skills: ['ishan-kit:client-proposal', 'marketing-kit:marketing-psychology', 'marketing-kit:product-marketing'],
  },
  {
    id: 'design', name: 'IV-Pixel', title: 'Design studio', dept: 'Design', kind: 'bot',
    room: 'studio', desk: [3, 20], accent: '#BB9AF7',
    does: 'Brand and visual briefs, layouts, thumbnails, decks and web page design specs. Images from paid models need your approval.',
    skills: ['design-kit:impeccable', 'design-kit:frontend-design', 'design-kit:design-dna', 'marketing-kit:thumbnail-design', 'ishan-kit:craft-apps'],
  },
  {
    id: 'video', name: 'IV-Reel', title: 'Video studio', dept: 'Video', kind: 'bot',
    room: 'studio', desk: [8, 20], accent: '#E0AF68',
    does: 'Reel and video scripts, storyboards, shot lists, captions. Renders and paid voices need your approval.',
    skills: ['video-kit:hyperframes', 'marketing-kit:ig-reel', 'marketing-kit:scripting-and-storyboarding', 'ishan-kit:hook-library', 'ishan-kit:gated-production'],
  },
  {
    id: 'eng', name: 'IV-Code', title: 'Engineering', dept: 'Engineering', kind: 'bot',
    room: 'open', desk: [21, 10], accent: '#9ECE6A',
    does: 'Specs, code, automations, integrations and site fixes, with tests as the proof.',
    skills: ['dev-kit:test-driven-development', 'dev-kit:api-and-interface-design', 'dev-kit:security-best-practices', 'dev-kit:verification-before-completion'],
  },
  {
    id: 'finance', name: 'IV-Ledger', title: 'Finance & operations', dept: 'Finance & ops', kind: 'bot',
    room: 'open', desk: [27, 10], accent: '#73DACA',
    does: 'Budgets, pricing models, invoices, cash-flow sheets and SOPs. Works only from the numbers you give it.',
    skills: ['dev-kit:writing-plans', 'ishan-kit:gated-production'],
  },
  {
    id: 'people', name: 'IV-People', title: 'People & hiring', dept: 'People', kind: 'bot',
    room: 'open', desk: [33, 10], accent: '#C0CAF5',
    does: 'Job descriptions, interview kits, onboarding plans, policies and team rituals.',
    skills: ['marketing-kit:copywriting', 'dev-kit:documentation-and-adrs'],
  },
  {
    id: 'legal', name: 'IV-Lex', title: 'Legal & compliance', dept: 'Legal', kind: 'bot',
    room: 'open', desk: [3, 14], accent: '#A9B1D6',
    does: 'Claims checks, terms and policy drafts, risk lists. Drafts for a lawyer to review, never legal advice.',
    skills: ['ishan-kit:cosmetics-claims-check', 'team-kit:fact-checker'],
  },
  {
    id: 'support', name: 'IV-Care', title: 'Customer support', dept: 'Support', kind: 'bot',
    room: 'open', desk: [9, 14], accent: '#2AC3DE',
    does: 'Help-centre articles, macros, escalation paths and support playbooks.',
    skills: ['marketing-kit:educational-content-and-how-to', 'marketing-kit:copy-editing'],
  },
  {
    id: 'data', name: 'IV-Data', title: 'Data & analytics', dept: 'Data', kind: 'bot',
    room: 'open', desk: [15, 14], accent: '#7DCFFF',
    does: 'KPI trees, tracking plans, dashboards specs and plain-language readouts of your data.',
    skills: ['dataviz', 'product-tracking-skills:product-tracking-design-tracking-plan'],
  },
  {
    id: QA_ID, name: 'IV-Check', title: 'QA lab · the checker', dept: 'QA', kind: 'bot',
    room: 'qa', desk: [17, 21], accent: '#FF5F5F',
    does: 'Checks every deliverable against its acceptance criteria before you see it. Never grades its own work.',
    skills: ['team-kit:creative-qa', 'dev-kit:verification-before-completion', 'team-kit:fact-checker'],
  },
  {
    id: LIBRARIAN_ID, name: 'IV-Libra', title: 'Librarian · office memory', dept: 'Library', kind: 'bot',
    room: 'library', desk: [28, 21], accent: '#D6B36A',
    does: 'Files lessons from every task so the office gets better each week; finds past work before anyone starts from zero.',
    skills: ['ishan-kit:master-repo-librarian', 'iv-ai:iv-ai-library'],
  },
];

// Desks that can own planned work (not the boss, QA or the librarian).
export const WORK_DESKS = AGENTS.filter((a) => ![BOSS_ID, QA_ID, LIBRARIAN_ID].includes(a.id));

export function agentById(id) {
  return AGENTS.find((a) => a.id === id);
}

// Desk manuals: the "instructions" subsystem, one short manual per desk (progressive
// disclosure: an agent reads its own manual, not the whole office's).
export function deskManual(agent) {
  return [
    `You are ${agent.name}, ${agent.title}, an AI agent in IV-AI Office.`,
    `Your desk does: ${agent.does}`,
    'Rules for every deliverable:',
    '- Do exactly the task in your brief. One task, finished properly. Do not start other work.',
    '- Meet every acceptance criterion and make it easy for the checker to see where.',
    '- Never invent facts, numbers, prices, quotes, names or sources. If a number is needed and was not given, write a clearly marked placeholder like [NEED: monthly visitors] and list it in your handoff.',
    '- Anything that would spend money, contact real people, publish, or delete is a proposal for the owner to approve, never something you claim to have done.',
    '- Write for a busy business owner: plain words, short sections, ready to use.',
    '- Output the deliverable as Markdown starting with a # title.',
  ].join('\n');
}
