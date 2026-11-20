// Model routing: which model each agent runs on, from the founder's plan, the accounts
// they connected and whether paid spend is approved for this job. Isomorphic.
//
// House rule: no model version ids or prices in this file. Families and services are
// named; the operator sets exact model names and prices in settings, because both change
// monthly (see docs/MODELS.md for the November 2026 landscape and its sources).
//
// Plans (docs/PLATFORM.md):
//   Base (₹499/month): every agent on free models. The founder's own free accounts first
//     (each account has its own daily limit, so the team scales per founder and IV-AI's
//     cost stays the server), then IV-AI's shared free pool, then a small model on the server.
//   Credits: for any job, the founder can approve paid spend from the IV-AI wallet
//     (estimate first, actuals deducted, 5% agentic fee). The job's desks then run on the
//     paid model the founder picked (value open models, Claude, GPT, Gemini paid, even Fable).
//   Own keys: a founder who connects their own paid accounts can make paid models the default.
// Policy, whatever the plan: the checker is never weaker than the work it checks.

export const TIERS = ['free-first', 'balanced', 'premium'];

export const CAPABILITIES = {
  ceo: 'Founder conversations, onboarding, the living brief, team design, direction (Ishu)',
  manage: 'Planning work, routing it, retrospectives (the manager)',
  check: 'Verifying every deliverable against its criteria (IV-Check)',
  write: 'Copy, plans, proposals, emails, documents, research write-ups',
  code: 'Websites, apps, automations, integrations',
  bulk: 'Classifying, extracting, tagging, summarising many small items, filing memory',
  improve: 'Analysing the team and proposing improvements (IV-Kaizen)',
  image: 'Images: product shots, posts, thumbnails, edits',
  voice: 'Text to speech, including Indian languages',
  listen: 'Speech to text, including Indian languages',
  translate: 'Translation between English and Indian languages',
  video: 'Video: reels, explainers, avatars',
};

const ALL_TEXT = ['ceo', 'manage', 'check', 'write', 'code', 'bulk', 'improve'];

// tier: 'free' (no spend), 'value' (cheap paid open models), 'premium' (frontier paid models).
// priceKey: which operator price setting estimates its cost (OFFICE_PRICE_<KEY>_IN/OUT).
// benefits: what the founder gets for the money, shown when they choose a model for a job.
export const OPTIONS = [
  // Free: the founder's own free accounts (best), IV-AI's shared pool, the server
  { id: 'open:gemini-free', label: 'Gemini (Google AI Studio free tier)', provider: 'openai-compatible', kind: 'text', caps: ALL_TEXT, tier: 'free', free: true, needs: 'google-ai-studio',
    benefits: 'Strong all-rounder, long context, good Indian-language writing. Free tier limits are per Google project.', dataNote: 'Free tiers may use inputs to improve the provider\'s models; keep private data on paid models.' },
  { id: 'open:glm-free', label: 'GLM Flash (Z.ai free models)', provider: 'openai-compatible', kind: 'text', caps: ALL_TEXT, tier: 'free', free: true, needs: 'zai',
    benefits: 'Z.ai\'s free Flash models: fast, good at structured work and code. Rate limited.', dataNote: 'Check Z.ai\'s current terms for commercial use of the free models.' },
  { id: 'open:openrouter-free', label: 'Open models on OpenRouter (free variants: Kimi, Qwen, DeepSeek, gpt-oss when offered)', provider: 'openai-compatible', kind: 'text', caps: ALL_TEXT, tier: 'free', free: true, needs: 'openrouter',
    benefits: 'Many open-weight models through one key. About 50 free requests a day, or 1,000 after a one-time $10 credit purchase.', dataNote: 'Free variants are hosted by third parties with their own data terms.' },
  { id: 'open:groq-free', label: 'Open models on Groq (free tier)', provider: 'openai-compatible', kind: 'text', caps: ['write', 'bulk', 'improve', 'code', 'check'], tier: 'free', free: true, needs: 'groq',
    benefits: 'Very fast answers; good for bulk and routine steps. Limits are per account.', dataNote: '' },
  { id: 'open:ivai-pool', label: 'IV-AI shared free pool', provider: 'openai-compatible', kind: 'text', caps: ALL_TEXT, tier: 'free', free: true, needs: 'ivai-pool',
    benefits: 'Works with nothing connected; shared by all founders, so slower at busy times (fair use).', dataNote: '' },
  { id: 'open:ollama', label: 'Small open model on the IV-AI server (Ollama)', provider: 'openai-compatible', kind: 'text', caps: ['bulk', 'improve'], tier: 'free', free: true, needs: 'ollama',
    benefits: 'Private and unlimited, but small and slow on a CPU server: filing and tagging only.', dataNote: 'Never leaves the server.' },
  // Value: cheap paid open models (wallet credits or the founder's own key)
  { id: 'value:kimi', label: 'Kimi (Moonshot, newest)', provider: 'openai-compatible', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code'], tier: 'value', needs: 'moonshot', priceKey: 'KIMI',
    benefits: 'Open-weight frontier-class model at a fraction of premium prices; strong at agentic work and code.', dataNote: 'Check Moonshot\'s data terms; inputs may be used for training unless agreed otherwise.' },
  { id: 'value:glm', label: 'GLM (Z.ai, newest paid)', provider: 'openai-compatible', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code'], tier: 'value', needs: 'zai', priceKey: 'GLM',
    benefits: 'MIT-licensed open model family; cheap and capable for writing, planning and code.', dataNote: '' },
  { id: 'value:deepseek', label: 'DeepSeek (newest)', provider: 'openai-compatible', kind: 'text', caps: ['manage', 'check', 'write', 'code'], tier: 'value', needs: 'deepseek', priceKey: 'DEEPSEEK',
    benefits: 'Low-cost reasoning and code.', dataNote: 'DeepSeek\'s policy says service inputs may train its models.' },
  // Premium: frontier paid models
  { id: 'claude:haiku', label: 'Claude Haiku (newest)', provider: 'anthropic', kind: 'text', caps: ['write', 'bulk', 'improve', 'check'], tier: 'premium', needs: 'anthropic', priceKey: 'HAIKU',
    benefits: 'Fast and very cheap Claude; reliable formatting for routine work.', dataNote: 'Anthropic API: inputs are not used for training by default.' },
  { id: 'claude:sonnet', label: 'Claude Sonnet (newest)', provider: 'anthropic', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code', 'improve'], tier: 'premium', needs: 'anthropic', priceKey: 'SONNET',
    benefits: 'High quality for most business writing, planning and code at a mid price.', dataNote: 'Anthropic API: inputs are not used for training by default.' },
  { id: 'claude:opus', label: 'Claude Opus (newest)', provider: 'anthropic', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code'], tier: 'premium', needs: 'anthropic', priceKey: 'OPUS',
    benefits: 'Top quality for strategy, hard writing and complex plans; what Ishu uses on paid plans.', dataNote: 'Anthropic API: inputs are not used for training by default.' },
  { id: 'claude:fable', label: 'Claude Fable (newest, most capable)', provider: 'anthropic', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code'], tier: 'premium', needs: 'anthropic', priceKey: 'FABLE',
    benefits: 'Anthropic\'s most capable model for the hardest, longest jobs; the most expensive option.', dataNote: 'Anthropic API: inputs are not used for training by default.' },
  { id: 'gpt:flagship', label: 'OpenAI GPT (flagship)', provider: 'openai-compatible', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code'], tier: 'premium', needs: 'openai', priceKey: 'GPT',
    benefits: 'OpenAI\'s top model; an alternative frontier choice.', dataNote: 'OpenAI API: inputs are not used for training by default.' },
  { id: 'gemini:pro', label: 'Gemini Pro (paid)', provider: 'openai-compatible', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code'], tier: 'premium', needs: 'google-ai-paid', priceKey: 'GEMINI_PRO',
    benefits: 'Google\'s top model with very long context; paid tier keeps data out of training.', dataNote: '' },
  // Media
  { id: 'img:craft', label: 'Craft apps (open-source editors in the IV-AI library)', kind: 'media', caps: ['image'], tier: 'free', free: true, needs: 'server' },
  { id: 'img:flux-open', label: 'FLUX schnell open weights (needs a GPU, or a paid host per image)', kind: 'media', caps: ['image'], tier: 'value', needs: 'gpu-or-host' },
  { id: 'img:adobe', label: 'Adobe Firefly through the Adobe connector', kind: 'media', caps: ['image'], tier: 'premium', needs: 'adobe' },
  { id: 'voice:kokoro', label: 'Kokoro open TTS (Hindi voices, runs on the server CPU)', kind: 'media', caps: ['voice'], tier: 'free', free: true, needs: 'server' },
  { id: 'voice:sarvam', label: 'Sarvam Bulbul (Indian languages, paid per character)', kind: 'media', caps: ['voice', 'translate', 'listen'], tier: 'value', needs: 'sarvam' },
  { id: 'voice:heygen', label: 'HeyGen voices through the HeyGen connector', kind: 'media', caps: ['voice', 'video'], tier: 'premium', needs: 'heygen' },
  { id: 'listen:whisper', label: 'Whisper open speech-to-text on the server', kind: 'media', caps: ['listen'], tier: 'free', free: true, needs: 'server' },
  { id: 'translate:indictrans2', label: 'IndicTrans2 open translation (AI4Bharat)', kind: 'media', caps: ['translate'], tier: 'free', free: true, needs: 'server' },
  { id: 'video:hyperframes', label: 'HyperFrames HTML video (open, already in video-kit)', kind: 'media', caps: ['video'], tier: 'free', free: true, needs: 'server' },
  { id: 'video:wan2gp', label: 'Wan2GP open video generation (needs a GPU)', kind: 'media', caps: ['video'], tier: 'value', needs: 'gpu-or-host' },
];

// Accounts a founder can connect; they sign up and click through themselves.
export const CONNECTIONS = {
  'google-ai-studio': { label: 'Google AI Studio (Gemini, free tier)', url: 'https://aistudio.google.com', how: 'Sign in with Google, create an API key, paste it here. Free.', recommended: true },
  zai: { label: 'Z.ai (GLM, free Flash models)', url: 'https://z.ai', how: 'Create an account and an API key, paste it here. Free Flash models; paid GLM if you top up there.', recommended: true },
  openrouter: { label: 'OpenRouter (many open models, free variants)', url: 'https://openrouter.ai', how: 'Sign in, create a key, paste it here. A one-time $10 credit raises the free limit from 50 to 1,000 requests a day.' },
  groq: { label: 'Groq (fast open models, free tier)', url: 'https://console.groq.com', how: 'Sign in, create an API key, paste it here. Free.' },
  anthropic: { label: 'Claude API (your own Anthropic Console account)', url: 'https://console.anthropic.com', how: 'Optional: your own key makes Claude your default and you pay Anthropic directly. Without it, Claude runs on IV-AI credits per approved job.' },
  openai: { label: 'OpenAI API (your own account)', url: 'https://platform.openai.com', how: 'Optional: your own key for GPT models.' },
  moonshot: { label: 'Moonshot (Kimi API, your own account)', url: 'https://platform.kimi.ai', how: 'Optional: your own key for Kimi; minimum top-up applies there.' },
  deepseek: { label: 'DeepSeek API (your own account)', url: 'https://platform.deepseek.com', how: 'Optional: prepaid on DeepSeek.' },
  'google-ai-paid': { label: 'Gemini API paid tier (Google Cloud billing)', url: 'https://aistudio.google.com', how: 'Optional: enable billing on your Google project for Gemini Pro.' },
  sarvam: { label: 'Sarvam AI (Indian-language voice and translation)', url: 'https://www.sarvam.ai', how: 'Optional: paid per character.' },
  heygen: { label: 'HeyGen (avatars and voice)', url: 'https://www.heygen.com', how: 'Optional, paid.' },
  adobe: { label: 'Adobe Express / Firefly', url: 'https://www.adobe.com/express', how: 'Optional; uses your Adobe plan.' },
  'ivai-pool': { label: 'IV-AI shared free pool', how: 'Included in the Base plan (fair use).' },
  ollama: { label: 'Ollama on the IV-AI server', how: 'Included; run by the IV-AI operator.' },
  server: { label: 'Runs on the IV-AI server', how: 'Included.' },
  'gpu-or-host': { label: 'A GPU or a paid model host', how: 'Not in the Base plan.' },
};

const TEXT_CAP = (agent) => {
  if (agent.id === 'boss') return 'ceo';
  if (agent.id === 'manager') return 'manage';
  if (agent.id === 'qa') return 'check';
  if (agent.id === 'kaizen') return 'improve';
  if (agent.id === 'librarian') return 'bulk';
  const t = `${agent.roleId || ''} ${agent.title || ''}`.toLowerCase();
  if (/frontend|backend|algo|engineer|code|developer|qa-release|simplifier/.test(t)) return 'code';
  return 'write';
};
const MEDIA_CAPS = (agent) => {
  const t = `${agent.roleId || ''} ${agent.title || ''} ${(agent.skills || []).join(' ')}`.toLowerCase();
  const out = [];
  if (/design|thumbnail|packshot|print|brand|paint|canvas/.test(t)) out.push('image');
  if (/video|reel|motion|hyperframes|heygen/.test(t)) out.push('video', 'voice');
  if (/voice|audio|podcast|call/.test(t)) out.push('voice');
  return [...new Set(out)];
};

const FREE = ['open:gemini-free', 'open:glm-free', 'open:openrouter-free', 'open:groq-free', 'open:ivai-pool'];
const FREE_BULK = ['open:ollama', 'open:groq-free', 'open:gemini-free', 'open:glm-free', 'open:openrouter-free', 'open:ivai-pool'];
const TEXT_PREFS = {
  ceo: { 'free-first': FREE, balanced: ['claude:opus', ...FREE], premium: ['claude:opus', ...FREE] },
  manage: { 'free-first': FREE, balanced: ['claude:sonnet', ...FREE], premium: ['claude:opus', 'claude:sonnet', ...FREE] },
  check: { 'free-first': FREE, balanced: ['claude:sonnet', ...FREE], premium: ['claude:opus', 'claude:sonnet', ...FREE] },
  write: { 'free-first': FREE, balanced: ['claude:sonnet', 'claude:haiku', ...FREE], premium: ['claude:opus', 'claude:sonnet', ...FREE] },
  code: { 'free-first': ['open:openrouter-free', 'open:glm-free', 'open:gemini-free', 'open:groq-free', 'open:ivai-pool'], balanced: ['claude:sonnet', ...FREE], premium: ['claude:opus', 'claude:sonnet', ...FREE] },
  bulk: { 'free-first': FREE_BULK, balanced: ['claude:haiku', ...FREE_BULK], premium: ['claude:haiku', ...FREE_BULK] },
  improve: { 'free-first': [...FREE, 'open:ollama'], balanced: [...FREE, 'open:ollama'], premium: [...FREE, 'claude:sonnet'] },
};
const EFFORT = { ceo: 'high', manage: 'high', check: 'high', write: 'medium', code: 'high', bulk: 'low', improve: 'medium' };
export const RANK = { 'open:ollama': 0, 'open:ivai-pool': 1, 'open:groq-free': 1, 'open:openrouter-free': 1, 'open:glm-free': 1, 'open:gemini-free': 1, 'claude:haiku': 1,
  'value:deepseek': 2, 'value:glm': 2, 'value:kimi': 2, 'claude:sonnet': 2, 'gemini:pro': 3, 'gpt:flagship': 3, 'claude:opus': 3, 'claude:fable': 4 };
const MEDIA_PREFS = { 'free-first': ['free'], balanced: ['value', 'free'], premium: ['premium', 'value', 'free'] };

export function optionById(id) { return OPTIONS.find((o) => o.id === id) || null; }
export const isPaid = (id) => { const o = optionById(id); return !!o && !o.free; };

// Paid text models a founder can pick for a job, cheapest first.
export function paidChoices({ cap = 'write', available = null } = {}) {
  return OPTIONS.filter((o) => o.kind === 'text' && !o.free && o.caps.includes(cap) && (!available || available.has(o.needs)))
    .sort((a, b) => (RANK[a.id] ?? 2) - (RANK[b.id] ?? 2));
}

// connected: Set of connection ids available to this office (founder's own + IV-AI's pool and paid accounts).
// allowPaid: paid options may be used (own keys, or wallet spend approved for this job).
// prefer: the paid model the founder picked for this job (used for the desks that make the work).
export function assignModel(agent, { tier = 'free-first', connected = new Set(), allowPaid = false, prefer = null } = {}) {
  const have = (o) => o && (!o.needs || o.needs === 'server' || connected.has(o.needs)) && (o.free || allowPaid);
  const cap = TEXT_CAP(agent);
  let prefs = (TEXT_PREFS[cap] || TEXT_PREFS.write)[tier] || TEXT_PREFS.write['free-first'];
  if (prefer && ['write', 'code', 'manage'].includes(cap)) prefs = [prefer, ...prefs];
  const text = prefs.map(optionById).find(have) || optionById('open:ivai-pool');
  const media = {};
  for (const m of MEDIA_CAPS(agent)) {
    const opt = MEDIA_PREFS[tier].flatMap((t) => OPTIONS.filter((o) => o.kind === 'media' && o.caps.includes(m) && o.tier === t)).find(have);
    if (opt) media[m] = opt.id;
  }
  return { cap, text: text.id, paid: !text.free, effort: EFFORT[cap] || 'medium', media, why: `${CAPABILITIES[cap]}; ${tier}${prefer ? `, ${optionById(prefer)?.label} chosen for this job` : ''}` };
}

// The checker is never weaker than the strongest maker it checks (policy, not preference).
export function enforceCheckerFloor(assignments) {
  const makers = Object.entries(assignments).filter(([id]) => !['boss', 'manager', 'qa', 'kaizen', 'librarian'].includes(id));
  const strongest = makers.map(([, a]) => a).sort((x, y) => (RANK[y.text] ?? 1) - (RANK[x.text] ?? 1))[0];
  const qa = assignments.qa;
  if (qa && strongest && (RANK[qa.text] ?? 0) < (RANK[strongest.text] ?? 0)) {
    qa.text = strongest.text; qa.paid = strongest.paid;
    qa.why += '; raised to match the strongest model it checks';
  }
  return assignments;
}

export function assignTeam(agents, opts) {
  const out = {};
  for (const a of agents) out[a.id] = assignModel(a, opts);
  return enforceCheckerFloor(out);
}

// Accounts worth connecting for this team: the free ones first (they keep the Base plan at ₹499).
export function connectionsNeeded(assignments, connected = new Set()) {
  const ids = new Set(['google-ai-studio', 'zai', 'openrouter', 'groq']);
  for (const a of Object.values(assignments)) {
    for (const id of [a.text, ...Object.values(a.media || {})]) {
      const o = optionById(id);
      if (o?.needs && CONNECTIONS[o.needs]?.url) ids.add(o.needs);
    }
  }
  return [...ids].map((id) => ({ id, ...CONNECTIONS[id], connected: connected.has(id) }));
}
