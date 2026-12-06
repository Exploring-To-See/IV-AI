/** Normalising helpers: IST nights, prices, URLs, names. No dependencies. */
const IST_MIN = 330;

/** The night (YYYY-MM-DD, IST) an instant belongs to. A night runs 6 AM to 6 AM. */
export function nightOf(iso: string): string {
  const t = new Date(new Date(iso).getTime() + (IST_MIN - 6 * 60) * 60_000);
  return t.toISOString().slice(0, 10);
}

/** Any ISO-ish time to an ISO string with +05:30. Inputs without a zone are read as IST. */
export function toIst(input: string): string | undefined {
  const s = input.trim();
  const hasZone = /([zZ]|[+-]\d{2}:?\d{2})$/.test(s);
  const d = new Date(hasZone ? s : `${s.length <= 10 ? `${s}T00:00:00` : s}+05:30`);
  if (Number.isNaN(d.getTime())) return undefined;
  const t = new Date(d.getTime() + IST_MIN * 60_000);
  return `${t.toISOString().slice(0, 19)}+05:30`;
}

/** "₹1,499 onwards" → 1499 · "Free" → 0 · nothing readable → undefined. */
export function priceFrom(text?: string | number | null): number | undefined {
  if (text === undefined || text === null) return undefined;
  if (typeof text === "number") return text >= 0 ? Math.round(text) : undefined;
  const s = text.toLowerCase();
  if (/\b(free|no cover|free entry)\b/.test(s)) return 0;
  const nums = [...s.replace(/,/g, "").matchAll(/(?:₹|rs\.?|inr)?\s*(\d{2,6})(?:\.\d+)?/g)].map((m) => Number(m[1]));
  return nums.length ? Math.min(...nums) : undefined;
}

const TRACKING = /^(utm_|fbclid$|gclid$|igshid$|igsh$|ref$|ref_src$|mc_|_hs|si$)/i;
/** Strip tracking params and fragments so the same page always has the same URL. */
export function canonicalUrl(url: string): string {
  try {
    const u = new URL(url);
    u.hash = "";
    u.hostname = u.hostname.toLowerCase().replace(/^m\./, "www.");
    for (const k of [...u.searchParams.keys()]) if (TRACKING.test(k)) u.searchParams.delete(k);
    u.searchParams.sort();
    if (u.pathname.length > 1) u.pathname = u.pathname.replace(/\/+$/, "");
    return u.toString();
  } catch {
    return url.trim();
  }
}

const NOISE = /\b(the|club|bar|lounge|kitchen|and|&|presents|pres|ft|feat|featuring|live|at|x)\b/g;
/** Lowercase, no punctuation or filler words: "The Toy Room, Kolkata" → "toy room kolkata". */
export function normName(s = ""): string {
  return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[@#'’".,:;!?()[\]{}|/\\-]+/g, " ").replace(NOISE, " ").replace(/\s+/g, " ").trim();
}

export function slugify(s: string): string {
  return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

/** Trigram similarity (Jaccard), 0..1, like Postgres pg_trgm. */
export function similarity(a: string, b: string): number {
  const grams = (s: string) => { const t = `  ${normName(s)} `; const g = new Set<string>(); for (let i = 0; i < t.length - 2; i++) g.add(t.slice(i, i + 3)); return g; };
  const A = grams(a), B = grams(b);
  if (!A.size || !B.size) return 0;
  let n = 0; for (const g of A) if (B.has(g)) n++;
  return n / (A.size + B.size - n);
}
