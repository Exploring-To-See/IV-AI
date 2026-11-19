// Verification subsystem, part 1: deterministic hooks.
// They run in code before the checker agent sees the work, so "done" can't be
// declared by a plea in a prompt. A hard failure goes straight back to the maker
// (no checker call, no spend); warnings are passed to the checker as evidence.

const PLACEHOLDER = /\b(lorem ipsum|TODO|TBD)\b|\[insert[^\]]*\]/i;
// A number that looks like a statistic, price or measurement.
const STAT = /(\b\d[\d,.]*\s?(%|percent|x\b|k\b|m\b|million|billion|crore|lakh)|[$₹€£]\s?\d[\d,.]*)/gi;
const SOURCED = /(source|according to|https?:\/\/|\[NEED:)/i;

export function runHooks(deliverable, task) {
  const checks = [];
  const text = String(deliverable || '');
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const add = (id, ok, level, note) => checks.push({ id, ok, level, note });

  add('not-empty', words >= 60, 'hard', `${words} words (minimum 60)`);
  add('length-cap', words <= 3000, 'hard', `${words} words (maximum 3000)`);
  add('has-title', /^\s*#\s+\S/m.test(text), 'hard', 'starts with a # title');
  add('no-placeholders', !PLACEHOLDER.test(text), 'hard', 'no lorem ipsum, TODO, TBD or [insert ...]');

  // Unsourced statistics: each paragraph with a stat-like number should carry a source
  // or a [NEED: ...] marker. Warning only: the checker decides.
  const paras = text.split(/\n\s*\n/);
  const unsourced = paras.filter((p) => (p.match(STAT) || []).length && !SOURCED.test(p)).length;
  add('sourced-numbers', unsourced === 0, 'warn',
    unsourced ? `${unsourced} paragraph(s) with numbers but no source or [NEED:] marker` : 'numbers are sourced or marked');

  // Claims of real-world actions the office is not allowed to take on its own.
  const claimsAction = /\b(I|we) (have )?(sent|emailed|posted|published|paid|deleted|purchased|booked)\b/i.test(text);
  add('no-unapproved-actions', !claimsAction, 'warn',
    claimsAction ? 'says it already sent, posted, paid or deleted something' : 'no claims of real-world actions');

  const accepted = (task?.acceptance || []).length;
  add('has-acceptance', accepted > 0, 'hard', `${accepted} acceptance criteria on the task`);

  const hardFail = checks.filter((c) => c.level === 'hard' && !c.ok);
  return { checks, pass: hardFail.length === 0, fix: hardFail.map((c) => `${c.id}: ${c.note}`).join('; ') };
}
