// IV-AI Office roster. Only three seats are fixed, because the harness needs them:
//   Ishu (the owner's clone, who designs and runs the company), IV-Check (the checker:
//   no work reaches the owner unverified) and IV-Libra (memory). Everyone else is hired
//   by Ishu from the catalog (engine/catalog.json, built from the IV-AI repo) for this
//   business, and the team changes as the company learns (see harness.mjs: designOrg,
//   retro). Pure data and helpers: runs in Node and in the browser.

export const BOSS_ID = 'boss';
export const QA_ID = 'qa';
export const LIBRARIAN_ID = 'librarian';
export const MANAGER_ID = 'manager';
export const KAIZEN_ID = 'kaizen';
export const CORE_IDS = [BOSS_ID, MANAGER_ID, QA_ID, LIBRARIAN_ID, KAIZEN_ID];
// Catalog roles the core already covers; Ishu does not hire them again.
export const NOT_HIREABLE = ['librarian', 'creative-qa'];

// Floor is 36 x 24 tiles.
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
  meeting: [13, 4],
  qaDrop: [16, 20],
  bossDoor: [6, 6],
  entrance: [22, 8],   // where new hires walk in and leavers walk out
};

// Desks a hire can sit at. Capacity is a scope rule: the company cannot outgrow its floor.
export const SEATS = [
  { room: 'front', at: [23, 3] },
  { room: 'open', at: [3, 10] }, { room: 'open', at: [9, 10] }, { room: 'open', at: [15, 10] },
  { room: 'open', at: [21, 10] }, { room: 'open', at: [27, 10] }, { room: 'open', at: [33, 10] },
  { room: 'open', at: [3, 14] }, { room: 'open', at: [9, 14] }, { room: 'open', at: [15, 14] },
  { room: 'open', at: [21, 14] }, { room: 'open', at: [27, 14] }, { room: 'open', at: [33, 14] },
  { room: 'studio', at: [3, 20] }, { room: 'studio', at: [8, 20] },
];
export const MAX_STAFF = SEATS.length;

// Default IV-AI names for hires from catalog roles (Ishu may pick others).
export const ROLE_NAMES = {
  researcher: 'IV-Scout', scriptwriter: 'IV-Script', 'hook-writer': 'IV-Hook', designer: 'IV-Pixel', 'motion-designer': 'IV-Motion',
  'video-editor': 'IV-Reel', copywriter: 'IV-Quill', 'social-strategist': 'IV-Buzz', 'fact-checker': 'IV-Fact', producer: 'IV-Prod',
  'print-designer': 'IV-Print', 'product-pm': 'IV-Plan', 'growth-pm': 'IV-Grow', 'frontend-lead': 'IV-Front', 'backend-lead': 'IV-Back',
  'ai-algo-lead': 'IV-Algo', 'qa-release': 'IV-Ship', 'brand-studio': 'IV-Brand', 'code-simplifier': 'IV-Lean',
  'front-desk': 'IV-Desk', sales: 'IV-Pitch', finance: 'IV-Ledger', people: 'IV-People', legal: 'IV-Lex', support: 'IV-Care', data: 'IV-Data',
  'tax-compliance': 'IV-Tax', operations: 'IV-Ops', sourcing: 'IV-Source',
};

export const ACCENTS = ['#7AA2F7', '#F7768E', '#FF9E64', '#BB9AF7', '#E0AF68', '#9ECE6A', '#73DACA', '#C0CAF5', '#A9B1D6', '#2AC3DE', '#7DCFFF', '#4FD1C5', '#F4A6C4', '#B4E06B', '#FFC777'];

export const CORE = [
  {
    id: BOSS_ID, name: 'Ishu', title: "Owner's clone · runs the company", dept: 'Leadership', kind: 'clone', core: true,
    room: 'boss', desk: [4, 3], accent: '#F5B335', status: 'staff',
    mandate: 'Talks to you, designs the team from the IV-AI library, plans each request, hires and retrains, routes all mail, gates anything risky, and runs a retrospective after every delivery.',
    skills: ['team-orchestrator', 'interview-me', 'writing-plans', 'gated-production'],
  },
  {
    id: MANAGER_ID, name: 'IV-Manager', title: 'Team manager · harness engineer', dept: 'Leadership', kind: 'bot', core: true,
    room: 'meet', desk: [17, 6], accent: '#E8C468', status: 'staff',
    mandate: 'Runs the team for Ishu: turns each request into tasks with acceptance criteria, gives each to the right desk, keeps the harness (instructions, state, verification, scope, lifecycle) in order, and sends up only what Ishu or the founder must decide.',
    skills: ['harness-creator', 'team-orchestrator', 'writing-plans', 'verification-before-completion'],
    manual: 'Coordinator pattern: synthesise before delegating; every task gets a precise brief and testable criteria; one active task per desk; no task is done without evidence; questions go up to Ishu in one batch, never one by one.',
  },
  {
    id: QA_ID, name: 'IV-Check', title: 'QA lab · the checker', dept: 'Quality', kind: 'bot', core: true,
    room: 'qa', desk: [17, 21], accent: '#FF5F5F', status: 'staff',
    mandate: 'Checks every deliverable against its acceptance criteria before you see it. Never grades its own work. Cannot be retired: no checker, no company.',
    skills: ['verification-before-completion', 'gated-production', 'cosmetics-claims-check'],
  },
  {
    id: LIBRARIAN_ID, name: 'IV-Libra', title: 'Librarian · company memory', dept: 'Library', kind: 'bot', core: true,
    room: 'library', desk: [28, 21], accent: '#D6B36A', status: 'staff',
    mandate: 'Files lessons from every task, keeps each desk\'s playbook and the company\'s adopted playbooks, so the office gets better every week.',
    skills: ['master-repo-librarian', 'iv-ai-library'],
  },
  {
    id: KAIZEN_ID, name: 'IV-Kaizen', title: 'Self-improvement team', dept: 'Improvement', kind: 'bot', core: true,
    room: 'library', desk: [24, 21], accent: '#9ECE6A', status: 'staff',
    mandate: 'Studies the team after every job, forever: scorecards, QA send-backs, lessons and costs. Proposes retraining, playbooks and people changes to the manager. Runs on the best free model available, so improving the team costs the founder almost nothing.',
    skills: ['harness-creator', 'skill-creator', 'context-engineering', 'systematic-debugging'],
  },
];

// Every agent on the payroll right now (core + staff + contractors).
export function activeAgents(state) {
  const hired = Object.values(state?.staff || {}).filter((a) => a.status !== 'retired');
  return [...CORE, ...hired];
}
export function findAgent(state, id) {
  return CORE.find((a) => a.id === id) || state?.staff?.[id] || null;
}
export function hiredAgents(state) {
  return Object.values(state?.staff || {}).filter((a) => a.status !== 'retired');
}

export function freeSeat(state, preferRoom) {
  const taken = new Set(hiredAgents(state).map((a) => a.desk.join(',')));
  const free = SEATS.filter((s) => !taken.has(s.at.join(',')));
  return free.find((s) => s.room === preferRoom) || free.find((s) => s.room === 'open') || free[0] || null;
}

export function roomFor(dept = '', title = '') {
  const t = `${dept} ${title}`.toLowerCase();
  if (/front|reception|inbox|concierge/.test(t)) return 'front';
  if (/design|video|motion|studio|brand|photo|edit|print|creative/.test(t)) return 'studio';
  return 'open';
}

// Instructions subsystem. The base rules are the company's constitution: written in code,
// prepended to every manual, and never retrained away. The agent's own manual (trainable,
// versioned) and its skill cards from the IV-AI library come after.
export const BASE_RULES = [
  'Rules for every deliverable (company policy, not negotiable):',
  '- Do exactly the task in your brief. One task, finished properly. Do not start other work.',
  '- Meet every acceptance criterion and make it easy for the checker to see where.',
  '- Never invent facts, numbers, prices, quotes, names or sources. If a number is needed and was not given, write a clearly marked placeholder like [NEED: monthly visitors] and list it in your handoff.',
  '- Anything that would spend money, contact real people, publish, or delete is a proposal for the owner to approve, never something you claim to have done.',
  '- Write for a busy business owner: plain words, short sections, ready to use.',
  '- Output the deliverable as Markdown starting with a # title.',
].join('\n');

export function deskManual(agent, skillCards = []) {
  const parts = [
    `You are ${agent.name}, ${agent.title}, an AI agent in IV-AI Office.`,
    `Your mandate: ${agent.mandate}`,
    BASE_RULES,
  ];
  if (agent.manual) parts.push(`Your desk playbook (v${agent.version || 1}, written and retrained by Ishu):\n${agent.manual}`);
  if (skillCards.length) parts.push(`Skills you were hired with, from the IV-AI library (apply their methods):\n${skillCards.map((s) => `- ${s.id} (${s.kit}): ${s.description}`).join('\n')}`);
  return parts.join('\n\n');
}

export function skillCards(catalog, ids = []) {
  const by = new Map((catalog?.skills || []).map((s) => [s.id, s]));
  return ids.map((id) => by.get(id)).filter(Boolean);
}

// A short catalog digest for prompts: roles with what they own and their skills.
export function catalogDigest(catalog) {
  const roles = (catalog?.roles || []).filter((r) => !NOT_HIREABLE.includes(r.id));
  return roles.map((r) => `- ${r.id} (${r.title}): ${r.owns} | skills: ${r.skills.join(', ')}`).join('\n');
}
