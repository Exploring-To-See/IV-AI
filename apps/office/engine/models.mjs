// Model routing: which model each agent runs on, from the founder's tier and the
// accounts they have connected. Isomorphic, pure data + functions.
//
// House rule: no model version ids in files. Claude is named by family ("claude:opus")
// and resolved to the newest model of that family at runtime (Models API). Other
// options are named by project or service; the operator picks the exact model in
// settings. Prices are never written here: the operator sets them from each
// provider's pricing page (see docs/PLATFORM.md), because they change.
//
// Tiers the founder chooses in onboarding:
//   free-first  free and open models wherever they are good enough; Claude only where it matters
//   balanced    Claude Sonnet for most work, Haiku for bulk, free models for self-improvement
//   premium     Claude Opus where quality pays; paid media models when the budget allows
// Fixed by IV-AI policy, whatever the tier: Ishu (the CEO) runs on Claude Opus at high
// effort, and the checker never runs on a weaker model than the work it checks.

export const TIERS = ['free-first', 'balanced', 'premium'];

// What a model is for. Every agent has one text capability and optional media ones.
export const CAPABILITIES = {
  ceo: 'Founder conversations, onboarding, team design, direction (Ishu)',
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

// Options per capability. `needs` is what the founder must connect or provide.
// `free: true` means usable without paying, usually with rate limits (check current limits).
export const OPTIONS = [
  // Text: Claude families (paid, API key from the founder's own Anthropic Console account)
  { id: 'claude:opus', label: 'Claude Opus (newest)', provider: 'anthropic', kind: 'text', caps: ['ceo', 'manage', 'check', 'write', 'code'], tier: 'premium', needs: 'anthropic' },
  { id: 'claude:sonnet', label: 'Claude Sonnet (newest)', provider: 'anthropic', kind: 'text', caps: ['manage', 'check', 'write', 'code', 'improve'], tier: 'balanced', needs: 'anthropic' },
  { id: 'claude:haiku', label: 'Claude Haiku (newest)', provider: 'anthropic', kind: 'text', caps: ['write', 'bulk', 'improve', 'check'], tier: 'free-first', needs: 'anthropic' },
  // Text: free and open models through OpenAI-compatible endpoints the founder connects
  { id: 'open:gemini-free', label: 'Gemini through Google AI Studio free tier', provider: 'openai-compatible', kind: 'text', caps: ['write', 'bulk', 'improve', 'code'], tier: 'free-first', free: true, needs: 'google-ai-studio' },
  { id: 'open:openrouter-free', label: 'Open-weight models (Qwen, Llama, DeepSeek, Gemma) through OpenRouter free models', provider: 'openai-compatible', kind: 'text', caps: ['write', 'bulk', 'improve', 'code'], tier: 'free-first', free: true, needs: 'openrouter' },
  { id: 'open:ollama', label: 'Small open model on the IV-AI server (Ollama)', provider: 'openai-compatible', kind: 'text', caps: ['bulk', 'improve'], tier: 'free-first', free: true, needs: 'ollama' },
  // Media
  { id: 'img:craft', label: 'Craft apps (open-source editors in the IV-AI library)', kind: 'media', caps: ['image'], tier: 'free-first', free: true, needs: 'server' },
  { id: 'img:flux-open', label: 'FLUX schnell open weights (needs a GPU, or a paid host per image)', kind: 'media', caps: ['image'], tier: 'balanced', needs: 'gpu-or-host' },
  { id: 'img:adobe', label: 'Adobe Firefly through the Adobe connector', kind: 'media', caps: ['image'], tier: 'premium', needs: 'adobe' },
  { id: 'voice:kokoro', label: 'Kokoro open TTS (Hindi voices, runs on the server CPU)', kind: 'media', caps: ['voice'], tier: 'free-first', free: true, needs: 'server' },
  { id: 'voice:sarvam', label: 'Sarvam Bulbul (Indian languages, paid per character)', kind: 'media', caps: ['voice', 'translate', 'listen'], tier: 'balanced', needs: 'sarvam' },
  { id: 'voice:heygen', label: 'HeyGen voices through the HeyGen connector', kind: 'media', caps: ['voice', 'video'], tier: 'premium', needs: 'heygen' },
  { id: 'listen:whisper', label: 'Whisper open speech-to-text on the server', kind: 'media', caps: ['listen'], tier: 'free-first', free: true, needs: 'server' },
  { id: 'translate:indictrans2', label: 'IndicTrans2 open translation (AI4Bharat)', kind: 'media', caps: ['translate'], tier: 'free-first', free: true, needs: 'server' },
  { id: 'video:hyperframes', label: 'HyperFrames HTML video (open, already in video-kit)', kind: 'media', caps: ['video'], tier: 'free-first', free: true, needs: 'server' },
  { id: 'video:wan2gp', label: 'Wan2GP open video generation (needs a GPU)', kind: 'media', caps: ['video'], tier: 'balanced', needs: 'gpu-or-host' },
];

// Which connections the founder can make, with where to sign up (they click through it themselves).
export const CONNECTIONS = {
  anthropic: { label: 'Claude API (Anthropic Console)', url: 'https://console.anthropic.com', how: 'Create an account, add a card and credits, create an API key, paste it here. Required: Ishu runs on it.', required: true },
  'google-ai-studio': { label: 'Google AI Studio (Gemini API, free tier)', url: 'https://aistudio.google.com', how: 'Sign in with Google, create an API key, paste it here.' },
  openrouter: { label: 'OpenRouter (many open models, some free)', url: 'https://openrouter.ai', how: 'Sign in, create a key, paste it here.' },
  sarvam: { label: 'Sarvam AI (Indian-language voice and translation)', url: 'https://www.sarvam.ai', how: 'Create an account and API key; top up for use.' },
  heygen: { label: 'HeyGen (avatars and voice)', url: 'https://www.heygen.com', how: 'Paid; connect only if the budget allows.' },
  adobe: { label: 'Adobe Express / Firefly', url: 'https://www.adobe.com/express', how: 'Sign in; uses your Adobe plan.' },
  ollama: { label: 'Ollama on the IV-AI server', how: 'Turned on by the IV-AI operator; nothing for the founder to do.' },
  server: { label: 'Runs on the IV-AI server', how: 'Included; nothing to connect.' },
  'gpu-or-host': { label: 'A GPU or a paid model host', how: 'Not in the basic plan.' },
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

// Preferred text option per capability and tier (first available wins).
const TEXT_PREFS = {
  ceo: { 'free-first': ['claude:opus'], balanced: ['claude:opus'], premium: ['claude:opus'] },
  manage: { 'free-first': ['claude:sonnet', 'claude:haiku'], balanced: ['claude:sonnet'], premium: ['claude:opus', 'claude:sonnet'] },
  check: { 'free-first': ['claude:sonnet', 'claude:haiku'], balanced: ['claude:sonnet'], premium: ['claude:opus', 'claude:sonnet'] },
  write: { 'free-first': ['open:gemini-free', 'open:openrouter-free', 'claude:haiku'], balanced: ['claude:sonnet', 'claude:haiku'], premium: ['claude:opus', 'claude:sonnet'] },
  code: { 'free-first': ['open:openrouter-free', 'open:gemini-free', 'claude:sonnet'], balanced: ['claude:sonnet'], premium: ['claude:opus', 'claude:sonnet'] },
  bulk: { 'free-first': ['open:ollama', 'open:gemini-free', 'open:openrouter-free', 'claude:haiku'], balanced: ['claude:haiku'], premium: ['claude:haiku'] },
  improve: { 'free-first': ['open:gemini-free', 'open:openrouter-free', 'open:ollama', 'claude:haiku'], balanced: ['open:gemini-free', 'open:openrouter-free', 'open:ollama', 'claude:haiku'], premium: ['open:gemini-free', 'open:openrouter-free', 'claude:sonnet'] },
};
const EFFORT = { ceo: 'high', manage: 'high', check: 'high', write: 'medium', code: 'high', bulk: 'low', improve: 'medium' };
const RANK = { 'claude:haiku': 1, 'open:ollama': 0, 'open:gemini-free': 1, 'open:openrouter-free': 1, 'claude:sonnet': 2, 'claude:opus': 3 };
const MEDIA_PREFS = { 'free-first': ['free-first'], balanced: ['balanced', 'free-first'], premium: ['premium', 'balanced', 'free-first'] };

export function optionById(id) { return OPTIONS.find((o) => o.id === id) || null; }

// connected: Set of connection ids the founder has connected (plus 'server' always).
export function assignModel(agent, { tier = 'balanced', connected = new Set(['anthropic']) } = {}) {
  const have = (o) => !o.needs || o.needs === 'server' || connected.has(o.needs);
  const cap = TEXT_CAP(agent);
  const prefs = (TEXT_PREFS[cap] || TEXT_PREFS.write)[tier] || TEXT_PREFS.write.balanced;
  let text = prefs.map(optionById).find((o) => o && have(o)) || optionById('claude:haiku');
  const media = {};
  for (const m of MEDIA_CAPS(agent)) {
    const opt = MEDIA_PREFS[tier].flatMap((t) => OPTIONS.filter((o) => o.kind === 'media' && o.caps.includes(m) && o.tier === t)).find(have);
    if (opt) media[m] = opt.id;
  }
  return { cap, text: text.id, effort: EFFORT[cap] || 'medium', media, why: `${CAPABILITIES[cap]}; ${tier} tier` };
}

// The checker is never weaker than the strongest maker it checks (policy, not preference).
export function enforceCheckerFloor(assignments) {
  const makers = Object.entries(assignments).filter(([id]) => !['boss', 'manager', 'qa', 'kaizen', 'librarian'].includes(id));
  const top = Math.max(0, ...makers.map(([, a]) => RANK[a.text] ?? 1));
  const qa = assignments.qa;
  if (qa && (RANK[qa.text] ?? 0) < top) {
    qa.text = top >= 3 ? 'claude:opus' : 'claude:sonnet';
    qa.why += '; raised so the checker is at least as strong as the work it checks';
  }
  return assignments;
}

export function assignTeam(agents, opts) {
  const out = {};
  for (const a of agents) out[a.id] = assignModel(a, opts);
  return enforceCheckerFloor(out);
}

// Connections the team's assignments rely on, so onboarding can walk the founder through them.
export function connectionsNeeded(assignments) {
  const ids = new Set();
  for (const a of Object.values(assignments)) {
    for (const id of [a.text, ...Object.values(a.media || {})]) {
      const o = optionById(id);
      if (o?.needs && o.needs !== 'server') ids.add(o.needs);
    }
  }
  ids.add('anthropic');
  return [...ids].map((id) => ({ id, ...CONNECTIONS[id] }));
}
