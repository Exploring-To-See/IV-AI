// The living brief: what Ishu (the AI CEO) and the founder know and want, kept up to date in
// every conversation, as equals. Onboarding only starts it; after that, each chat can add
// targets (needs and goals, with a metric and a date when given), facts Ishu learns,
// decisions taken together, and the one question Ishu most needs answered next.
// Every plan the team makes reads it (prompts.mjs officeRules). Isomorphic.

// What a CEO needs to know to plan well. Ishu asks about the first open one, at most one
// question at a time and never two founder messages in a row (no interrogations).
export const GAPS = [
  { id: 'revenue-target', topic: 'targets', q: 'What should we aim for in the next 90 days, in numbers? (monthly sales in ₹, orders, or customers)',
    open: (b) => !b.targets.some((t) => t.status === 'open' && t.metric) },
  { id: 'customers', topic: 'customers', q: 'Who is your best customer today, in one line? (who they are, why they buy from you)', open: (b) => !hasFact(b, 'customers') },
  { id: 'pricing', topic: 'pricing', q: 'What do you charge for your main product or service, and roughly what does it cost you?', open: (b) => !hasFact(b, 'pricing') },
  { id: 'channels', topic: 'channels', q: 'Which channel brings you the most customers today, and which one is disappointing?', open: (b) => !hasFact(b, 'channels') },
  { id: 'capacity', topic: 'capacity', q: 'How many hours a week can you personally give the business, and what do you most want off your plate?', open: (b) => !hasFact(b, 'capacity') },
  { id: 'cash', topic: 'cash', q: 'Roughly how many months can the business run on the money it has today? (helps me decide what to spend on first)', open: (b) => !hasFact(b, 'cash') },
];

const hasFact = (b, topic) => b.facts.some((f) => f.topic === topic);

export function emptyBrief() { return { targets: [], facts: [], decisions: [], asks: [] }; }

// The next gap worth asking about now, or null.
export function nextGap(brief, history = []) {
  const last = [...history].reverse().find((m) => m.from === 'boss');
  if (last?.ask) return null;                                        // Ishu asked last time: listen first
  const asked = new Set(brief.asks.filter((a) => !a.answered).map((a) => a.gap));
  return GAPS.find((g) => g.open(brief) && !asked.has(g.id)) || null;
}

export function openAsk(brief) { return [...brief.asks].reverse().find((a) => !a.answered) || null; }

// A compact view of the brief for prompts (kept short: it goes into every call).
export function briefDigest(brief) {
  if (!brief) return '';
  const t = brief.targets.filter((x) => x.status === 'open').slice(-8).map((x) => `- ${x.text}${x.metric ? ` (metric: ${x.metric})` : ''}${x.by ? ` by ${x.by}` : ''}`);
  const f = brief.facts.slice(-10).map((x) => `- ${x.topic}: ${x.text}`);
  const d = brief.decisions.slice(-6).map((x) => `- ${x.text}`);
  return [t.length && `Targets we agreed:\n${t.join('\n')}`, d.length && `Decisions we took:\n${d.join('\n')}`, f.length && `What we know:\n${f.join('\n')}`].filter(Boolean).join('\n');
}

// ---------- plain-language rules for the demo engine (live mode lets Claude or the free model judge) ----------
const WORK = /^(please\s+)?(make|write|create|plan|draft|build|prepare|research|design|find|analy[sz]e|launch|set up|setup|run|produce|organi[sz]e|fix|improve|review|audit|hire|price|grow|get|start|help me|can you|could you|i need|we need)\b/i;
const DISCUSS = /\b(should we|should i|what if|what do you think|i think|i feel|idea|thinking of|thinking about|planning to|confused|which is better|or should|worried|not sure)\b/i;
const TARGET = /\b(target|goal|aim|reach|hit|achieve|grow to|double|triple|want to (get|reach|make|sell|hire|open|launch))\b/i;
const NUMBER = /(₹\s?[\d,.]+\s?(k|l|lakh|crore|cr)?|\b\d[\d,.]*\s?(%|k|l|lakh|crore|cr|orders|customers|sales|clients|followers|units|stores|outlets)\b)/i;
const BY = /\bby\s+(january|february|march|april|may|june|july|august|september|october|november|december|diwali|holi|eid|christmas|new year|month end|year end|next month|next quarter|q[1-4]|\d{4})\b/i;
const DECISION = /\b(let'?s|we will|we'll|i will|i'll|decided|go with|finali[sz]ed?|agreed|confirm(ed)?)\b/i;

export function classify(text) {
  const t = text.trim();
  if (DISCUSS.test(t)) return 'discuss';
  if (WORK.test(t) || t.split(/\s+/).length > 14) return 'work';
  return 'chat';
}
export function detectTargets(text) {
  return text.split(/(?<=[.!?])\s+|\n/).filter((s) => TARGET.test(s) && NUMBER.test(s)).map((s) => ({
    text: s.trim().slice(0, 200), metric: ((s.match(NUMBER) || [])[0] || '').trim() || null, by: (s.match(BY) || [])[1] || null,
  }));
}
export function detectDecisions(text) {
  return text.split(/(?<=[.!?])\s+|\n/).filter((s) => DECISION.test(s) && s.split(/\s+/).length >= 4).map((s) => s.trim().slice(0, 200));
}
