// Onboarding: Ishu, the AI CEO, interviews the founder before building anything.
// No team is assumed: the answers decide the departments, the people and vendors to find,
// the founder's way of working (it becomes house rules), the model tier and the budget.
// Then Ishu drafts a blueprint (Claude Opus at high effort in live mode, these rules in
// demo mode) and the founder approves it before anyone is hired.
// Isomorphic, pure data + functions.

// The Base plan (₹499 a month) runs the whole team on free models; this is only the optional
// monthly budget for paid models, spent from the IV-AI wallet on jobs the founder approves.
export const MIN_AI_BUDGET_INR = 0;
export const BASE_PLAN_INR = 499;

// Departments a founder can ask for, mapped to catalog roles (first = lead hire).
export const DEPARTMENTS = {
  management: { label: 'Management & strategy (plans, weekly reviews, goals)', roles: ['product-pm'] },
  finance: { label: 'Finance & accounts (budgets, invoices, cash flow)', roles: ['finance'] },
  tax: { label: 'Tax & compliance (GST, TDS, filings prepared for your CA)', roles: ['tax-compliance'] },
  marketing: { label: 'Marketing & social media', roles: ['social-strategist', 'copywriter'] },
  content: { label: 'Content: design, reels and video', roles: ['designer', 'video-editor'] },
  sales: { label: 'Sales & partnerships', roles: ['sales'] },
  operations: { label: 'Operations, inventory & delivery', roles: ['operations'] },
  sourcing: { label: 'Finding suppliers, vendors and freelancers', roles: ['sourcing'] },
  support: { label: 'Customer support & WhatsApp replies', roles: ['support', 'front-desk'] },
  people: { label: 'Hiring & team', roles: ['people'] },
  legal: { label: 'Legal & policies (drafts for a lawyer)', roles: ['legal'] },
  tech: { label: 'Website, app & automations', roles: ['frontend-lead', 'backend-lead'] },
  data: { label: 'Reports & numbers', roles: ['data'] },
};

const opt = (pairs) => pairs.map(([value, label]) => ({ value, label }));

// type: one | many | text | number. `when(answers)` hides a question that does not apply.
export const QUESTIONS = [
  // 1. The business
  { id: 'businessName', section: 'Your business', type: 'text', ask: 'Namaste! I am Ishu, and I will run your AI team as its CEO. First, what is your business called?' },
  { id: 'what', section: 'Your business', type: 'text', ask: 'In one or two lines, what do you sell, and to whom?' },
  { id: 'kind', section: 'Your business', type: 'many', ask: 'What kind of business is it? Pick all that fit.',
    options: opt([['goods', 'Physical goods'], ['services', 'Services'], ['digital', 'Digital products or software'], ['food', 'Food & restaurant'], ['retail', 'Shop or showroom'], ['manufacturing', 'Manufacturing'], ['events', 'Events & experiences']]) },
  { id: 'where', section: 'Your business', type: 'text', ask: 'Which city and state are you in, and where are your customers?' },
  { id: 'stage', section: 'Your business', type: 'one', ask: 'Where are you today?',
    options: opt([['idea', 'Still an idea'], ['starting', 'Just started (first customers)'], ['running', 'Running with steady customers'], ['growing', 'Growing and hiring'], ['established', 'Established, want to modernise']]) },
  { id: 'teamSize', section: 'Your business', type: 'one', ask: 'How many people work in the business?',
    options: opt([['solo', 'Only me'], ['2-5', '2 to 5'], ['6-20', '6 to 20'], ['20+', 'More than 20']]) },
  // 2. Registrations and money
  { id: 'entity', section: 'Registrations & money', type: 'one', ask: 'How is the business registered?',
    options: opt([['none', 'Not registered yet'], ['proprietor', 'Sole proprietorship'], ['partnership', 'Partnership or LLP'], ['company', 'Private limited company'], ['unsure', 'Not sure']]) },
  { id: 'gst', section: 'Registrations & money', type: 'one', ask: 'Are you registered for GST?',
    options: opt([['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure if I need to']]) },
  { id: 'books', section: 'Registrations & money', type: 'many', ask: 'Where do you keep accounts and sales today?',
    options: opt([['tally', 'Tally'], ['zoho', 'Zoho Books'], ['vyapar', 'Vyapar / Khatabook'], ['sheets', 'Excel or Google Sheets'], ['ca', 'My CA handles it'], ['nothing', 'Nowhere yet']]) },
  { id: 'channels', section: 'Registrations & money', type: 'many', ask: 'Where do customers find you and buy from you?',
    options: opt([['instagram', 'Instagram'], ['whatsapp', 'WhatsApp'], ['website', 'Own website'], ['marketplace', 'Amazon, Flipkart, Meesho'], ['food-apps', 'Swiggy or Zomato'], ['store', 'Shop / walk-in'], ['b2b', 'Direct to businesses'], ['referrals', 'Word of mouth']]) },
  // 3. What the AI team should do
  { id: 'goals', section: 'What you need', type: 'text', ask: 'What are the three things you most want done in the next 90 days?' },
  { id: 'departments', section: 'What you need', type: 'many', ask: 'Which departments should your AI team handle? Pick everything you want help with.',
    options: Object.entries(DEPARTMENTS).map(([value, d]) => ({ value, label: d.label })) },
  { id: 'people', section: 'What you need', type: 'many', ask: 'Do you also need real people or businesses found for you? I will research and shortlist them; nobody is contacted without your yes.',
    options: opt([['ca', 'A CA or tax consultant'], ['suppliers', 'Suppliers or manufacturers'], ['freelancers', 'Freelancers (design, video, development)'], ['staff', 'Staff to hire'], ['logistics', 'Delivery or logistics partners'], ['venues', 'Venues or event partners'], ['investors', 'Investors or grants'], ['none', 'Not now']]) },
  { id: 'language', section: 'What you need', type: 'many', ask: 'Which languages should the team write in for your customers?',
    options: opt([['english', 'English'], ['hindi', 'Hindi'], ['hinglish', 'Hinglish'], ['bengali', 'Bengali'], ['tamil', 'Tamil'], ['telugu', 'Telugu'], ['marathi', 'Marathi'], ['gujarati', 'Gujarati'], ['kannada', 'Kannada'], ['other', 'Another language']]) },
  // 4. The founder's way
  { id: 'way', section: 'Your way of working', type: 'text', ask: 'How do you want the business run? Your values, your style, what customers should feel. Speak freely; this becomes the team\'s house rules.' },
  { id: 'never', section: 'Your way of working', type: 'text', ask: 'What must the team never do? (For example: never promise delivery dates, never discount below a price.)' },
  { id: 'approvals', section: 'Your way of working', type: 'one', ask: 'How much should I decide on my own?',
    options: opt([['everything', 'Ask me before anything leaves the office or changes the team'], ['money', 'Ask me about money and anything public; run the team yourself'], ['minimal', 'Run it; ask only about money']]) },
  // 5. Budget
  { id: 'aiBudget', section: 'Budget', type: 'number', ask: `Your team runs on free AI models in the Base plan (₹${BASE_PLAN_INR} a month). How much would you like to keep for paid models (Claude, GPT, Kimi...) each month, in rupees? ₹0 is fine; you approve every paid job first and pay only actual usage plus a 5% fee.`, min: MIN_AI_BUDGET_INR },
  { id: 'tier', section: 'Budget', type: 'one', ask: 'How should your team choose models?',
    options: opt([['free-first', 'Free models; ask me before any paid job (recommended)'], ['balanced', 'I will connect my own paid keys; use them for most work'], ['premium', 'Best quality: the strongest models whenever I approve the cost']]) },
  { id: 'extras', section: 'Budget', type: 'number', ask: 'Any monthly budget for paid tools beyond Claude (image, video, voice)? Say 0 if none.', min: 0, when: (a) => a.tier !== 'free-first' },
];

export function visibleQuestions(answers = {}) {
  return QUESTIONS.filter((q) => !q.when || q.when(answers));
}

export function nextQuestion(answers = {}) {
  return visibleQuestions(answers).find((q) => !(q.id in answers)) || null;
}

export function progress(answers = {}) {
  const v = visibleQuestions(answers);
  return { done: v.filter((q) => q.id in answers).length, total: v.length };
}

// Validates and normalises one answer. Returns { ok, value, error }.
export function validateAnswer(q, raw) {
  if (q.type === 'number') {
    const n = Number(String(raw).replace(/[₹,\s]/g, ''));
    if (!Number.isFinite(n)) return { ok: false, error: 'Please answer with a number in rupees.' };
    if (q.min != null && n < q.min) return { ok: false, error: `The minimum is ₹${q.min.toLocaleString('en-IN')}.` };
    return { ok: true, value: Math.round(n) };
  }
  if (q.type === 'one') {
    const v = String(raw);
    const hit = q.options.find((o) => o.value === v || o.label.toLowerCase() === v.toLowerCase());
    return hit ? { ok: true, value: hit.value } : { ok: false, error: 'Please pick one of the options.' };
  }
  if (q.type === 'many') {
    const list = Array.isArray(raw) ? raw : String(raw).split(',');
    const vals = list.map((x) => String(x).trim()).map((x) => q.options.find((o) => o.value === x || o.label.toLowerCase() === x.toLowerCase())?.value).filter(Boolean);
    return vals.length ? { ok: true, value: [...new Set(vals)] } : { ok: false, error: 'Please pick at least one option.' };
  }
  const t = String(raw ?? '').trim();
  return t ? { ok: true, value: t.slice(0, 2000) } : { ok: false, error: 'Please write a short answer.' };
}

const label = (qid, v) => QUESTIONS.find((q) => q.id === qid)?.options?.find((o) => o.value === v)?.label || v;

// The business profile the whole team reads (the instructions subsystem's house rules).
export function profileFrom(answers) {
  const rules = [
    answers.way && `How we work: ${answers.way}`,
    answers.never && `Never: ${answers.never}`,
    `Write for customers in: ${(answers.language || ['english']).map((l) => label('language', l)).join(', ')}.`,
    'Tax, legal and money documents are drafts for the founder\'s CA or lawyer to check before use.',
  ].filter(Boolean).join('\n');
  return {
    businessName: answers.businessName,
    about: `${answers.what || ''} Kind: ${(answers.kind || []).map((k) => label('kind', k)).join(', ')}. Stage: ${label('stage', answers.stage)}. Team: ${label('teamSize', answers.teamSize)}. Registered as: ${label('entity', answers.entity)}; GST: ${label('gst', answers.gst)}.`.trim(),
    audience: `${answers.where || ''} Channels: ${(answers.channels || []).map((c) => label('channels', c)).join(', ')}.`.trim(),
    voice: answers.way ? answers.way.slice(0, 200) : '',
    rules,
    autoOrg: answers.approvals === 'minimal',
    tier: answers.tier || 'balanced',
    aiBudgetInr: answers.aiBudget ?? MIN_AI_BUDGET_INR,
    plan: 'base',
    extrasBudgetInr: answers.extras || 0,
    goals: answers.goals || '',
  };
}

const PEOPLE = {
  ca: 'A chartered accountant or GST practitioner near you (shortlist with fees and reviews)',
  suppliers: 'Suppliers or manufacturers for your goods (shortlist with MOQ, price ranges and sources)',
  freelancers: 'Freelancers for design, video or development (portfolios and rates)',
  staff: 'Candidates for the roles you need to hire',
  logistics: 'Delivery and logistics partners for your area',
  venues: 'Venues and event partners',
  investors: 'Investors, grants and government schemes that fit your stage',
};

// Demo-mode blueprint (live mode asks Claude Opus at high effort to write it instead).
export function draftBlueprint(answers, catalog) {
  const p = profileFrom(answers);
  const roleIds = new Set((catalog?.roles || []).map((r) => r.id));
  let depts = (answers.departments || []).filter((d) => DEPARTMENTS[d]);
  if (!depts.length) depts = ['management', 'marketing', 'finance'];
  // Compliance is not optional for an Indian business that sells: add tax when GST is unclear.
  if (answers.gst !== 'yes' && !depts.includes('tax') && answers.stage !== 'idea') depts.push('tax');
  if ((answers.people || []).some((x) => x !== 'none') && !depts.includes('sourcing')) depts.push('sourcing');
  const hires = [];
  for (const d of depts) {
    for (const r of DEPARTMENTS[d].roles.slice(0, d === 'marketing' || d === 'content' || d === 'tech' ? 2 : 1)) {
      if (roleIds.has(r) && !hires.some((h) => h.roleId === r)) hires.push({ roleId: r, dept: d, why: DEPARTMENTS[d].label });
    }
  }
  const vendors = (answers.people || []).filter((x) => PEOPLE[x]).map((x) => PEOPLE[x]);
  if (answers.gst === 'unsure' || answers.entity === 'unsure' || answers.entity === 'none') vendors.unshift(PEOPLE.ca);
  return {
    summary: `A ${hires.length}-person AI team for ${p.businessName}, run by a manager, with IV-Check on every piece of work and IV-Kaizen improving the team every week.`,
    direction: (answers.goals || '').split(/\n|;|\.\s/).map((s) => s.trim()).filter(Boolean).slice(0, 3),
    departments: depts,
    hires: hires.slice(0, 12),
    vendors: [...new Set(vendors)],
    tier: p.tier,
    aiBudgetInr: p.aiBudgetInr,
    extrasBudgetInr: p.extrasBudgetInr,
    approvals: answers.approvals || 'everything',
  };
}
