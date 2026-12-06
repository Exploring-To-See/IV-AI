/**
 * Live listings, until the backend exists.
 *
 * A run (Ishan's ChatGPT task, or a Claude session reading permitted sources) writes
 * `data/live/events.json` in the format below. This file turns each row into a NightEvent.
 * Rows without a date, a city or a source link are dropped, never guessed (see LIVE.md).
 * Pure TypeScript with no app imports, so `npm test` can run it under plain Node.
 */
import type { BookingOption, CitySlug, EventStatus, GenreSlug, NightEvent, Palette, Source, SourceKind } from "./types.ts";

export interface LiveRow {
  title: string;
  /** City slug or name: "kolkata", "Delhi NCR", "Bangalore"... */
  city: string;
  /** YYYY-MM-DD, the calendar date the night starts. */
  date: string;
  /** "21:00" (24h, India time). Null or missing = not announced. */
  startTime?: string | null;
  endTime?: string | null;
  venue: string;
  area?: string | null;
  artists?: string[] | string | null;
  promoter?: string | null;
  genres?: string[] | string | null;
  /** Lowest price in rupees. 0 = free. Null = not announced. */
  priceFrom?: number | string | null;
  status?: string | null;
  /** Where to book: a ticket page, or the organiser's own post. */
  bookingUrl?: string | null;
  bookingSeller?: string | null;
  /** Organiser or venue handle, used for "Book by DM" when there is no ticket link. */
  instagram?: string | null;
  /** Where this row was read. Required. */
  sourceUrl: string;
  sourceName?: string | null;
  sourceKind?: string | null;
  checkedAt?: string | null;
  description?: string | null;
  minAge?: number | null;
  entryPolicy?: string | null;
  cover?: number | null;
  coverNote?: string | null;
  dressCode?: string | null;
  /** Which run added this row ("chatgpt", "highape"...). A new file replaces only its own run's rows. */
  run?: string;
}

export interface LiveFile {
  generatedAt?: string;
  generatedBy?: string;
  events: LiveRow[];
}

export interface LiveResult {
  events: NightEvent[];
  cities: CitySlug[];
  problems: string[];
}

const CITY_ALIASES: Record<string, CitySlug> = {
  mumbai: "mumbai", bombay: "mumbai",
  "delhi-ncr": "delhi-ncr", "delhi ncr": "delhi-ncr", delhi: "delhi-ncr", "new delhi": "delhi-ncr", gurugram: "delhi-ncr", gurgaon: "delhi-ncr", noida: "delhi-ncr",
  bengaluru: "bengaluru", bangalore: "bengaluru",
  goa: "goa", "north goa": "goa", "south goa": "goa",
  pune: "pune", hyderabad: "hyderabad",
  kolkata: "kolkata", calcutta: "kolkata",
  chennai: "chennai", madras: "chennai",
};

/** Free-text genre words to our genre slugs. Order matters: specific before general. */
const GENRE_WORDS: [RegExp, GenreSlug][] = [
  [/bolly[\s-]?tech|bollywood techno/i, "bollywood-techno"],
  [/melodic|organic house|afro house/i, "melodic"],
  [/trance|psy/i, "trance"],
  [/techno/i, "techno"],
  [/house|deep|disco|garage/i, "house"],
  [/hip[\s-]?hop|rap|r&b|rnb|trap/i, "hip-hop"],
  [/bolly|punjabi|desi|tolly|telugu|tamil|bengali|bhangra|retro/i, "bollywood"],
  [/live|band|gig|concert|acoustic|sufi|jazz|indie|rock|karaoke/i, "live"],
  [/commercial|edm|top 40|english|holly|ladies night|party|club night|dj night/i, "commercial"],
];

const STATUS: Record<string, EventStatus> = {
  announced: "announced", "on-sale": "on-sale", "on sale": "on-sale", onsale: "on-sale", available: "on-sale",
  "few-left": "few-left", "few left": "few-left", "fast filling": "few-left",
  "sold-out": "sold-out", "sold out": "sold-out", soldout: "sold-out",
  postponed: "postponed", rescheduled: "postponed", cancelled: "cancelled", canceled: "cancelled",
};

const SOURCE_KINDS: SourceKind[] = ["ticketing", "venue-instagram", "promoter-instagram", "artist-instagram", "venue-website", "listing-site"];

export function citySlug(v: string): CitySlug | undefined {
  return CITY_ALIASES[v.trim().toLowerCase()];
}

export function genresFrom(v: LiveRow["genres"], title = ""): GenreSlug[] {
  const words = (Array.isArray(v) ? v : v ? v.split(/[,/|]/) : []).map((s) => s.trim()).filter(Boolean);
  const out = new Set<GenreSlug>();
  for (const w of words.length ? words : [title]) {
    const hit = GENRE_WORDS.find(([re]) => re.test(w));
    if (hit) out.add(hit[1]);
  }
  return [...out];
}

function list(v: string[] | string | null | undefined): string[] {
  const raw = Array.isArray(v) ? v : v ? v.split(/,|\s+b2b\s+|\s+x\s+|&/i) : [];
  return [...new Set(raw.map((s) => s.trim()).filter(Boolean))];
}

function hhmm(v: string | null | undefined): string | undefined {
  const m = v?.trim().match(/^(\d{1,2})[:.](\d{2})\s*(am|pm)?$/i) ?? v?.trim().match(/^(\d{1,2})\s*(am|pm)$/i);
  if (!m) return undefined;
  let h = Number(m[1]);
  const min = m.length === 4 ? Number(m[2]) : 0;
  const ap = (m.length === 4 ? m[3] : m[2])?.toLowerCase();
  if (ap === "pm" && h < 12) h += 12;
  if (ap === "am" && h === 12) h = 0;
  if (h > 23 || min > 59) return undefined;
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

function url(v: string | null | undefined): string | undefined {
  if (!v) return undefined;
  try {
    const u = new URL(v.trim());
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 60);
}

function hash(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h;
}

function hostName(u: string) {
  const h = new URL(u).hostname.replace(/^www\./, "");
  if (h.includes("instagram.com")) return "Instagram";
  if (h.includes("district.in")) return "District";
  if (h.includes("bookmyshow")) return "BookMyShow";
  if (h.includes("highape")) return "HighApe";
  if (h.includes("sortmyscene")) return "SortMyScene";
  if (h.includes("skillbox")) return "Skillbox";
  if (h.includes("swiggy")) return "Swiggy Scenes";
  if (h.includes("allevents")) return "AllEvents";
  return h;
}

function guessKind(u: string, given?: string | null): SourceKind {
  if (given && (SOURCE_KINDS as string[]).includes(given)) return given as SourceKind;
  const h = new URL(u).hostname;
  if (h.includes("instagram.com")) return "promoter-instagram";
  if (h.includes("allevents")) return "listing-site";
  if (/district|bookmyshow|highape|sortmyscene|skillbox|swiggy|thumpn|insider|paytm/.test(h)) return "ticketing";
  return "venue-website";
}

/** One row to one NightEvent, or a reason it was dropped. */
export function toNightEvent(r: LiveRow, palettes: Palette[], fallbackCheckedAt: string): NightEvent | string {
  const label = `"${r.title ?? "untitled"}"`;
  if (!r.title?.trim()) return "a row has no title";
  const city = r.city ? citySlug(r.city) : undefined;
  if (!city) return `${label}: unknown city "${r.city}"`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date ?? "")) return `${label}: date must be YYYY-MM-DD, got "${r.date}"`;
  const src = url(r.sourceUrl);
  if (!src) return `${label}: no source link`;
  if (!r.venue?.trim()) return `${label}: no venue`;

  const start = hhmm(r.startTime);
  const startsAt = `${r.date}T${start ?? "21:00"}:00+05:30`;
  if (Number.isNaN(Date.parse(startsAt))) return `${label}: bad date`;
  let endsAt: string | undefined;
  const end = hhmm(r.endTime);
  if (end) {
    const d = new Date(`${r.date}T00:00:00Z`);
    if (start && end <= start) d.setUTCDate(d.getUTCDate() + 1);
    endsAt = `${d.toISOString().slice(0, 10)}T${end}:00+05:30`;
  }

  const price = r.priceFrom === null || r.priceFrom === undefined || r.priceFrom === "" ? undefined : Number(String(r.priceFrom).replace(/[^\d.]/g, ""));
  const checkedAt = r.checkedAt && !Number.isNaN(Date.parse(r.checkedAt)) ? new Date(r.checkedAt).toISOString() : fallbackCheckedAt;
  const source: Source = { kind: guessKind(src, r.sourceKind), name: r.sourceName?.trim() || hostName(src), url: src, checkedAt };

  const booking: BookingOption[] = [];
  const book = url(r.bookingUrl);
  if (book) {
    const seller = r.bookingSeller?.trim() || hostName(book);
    booking.push({ kind: "ticket-link", label: seller === "Instagram" ? "See the post" : "Get tickets", url: book, seller });
  }
  const ig = r.instagram?.trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/.*$/, "");
  if (ig && /^[\w.]{1,30}$/.test(ig)) booking.push({ kind: "instagram-dm", label: `DM @${ig}`, handle: ig });
  if (!booking.length) booking.push({ kind: "ticket-link", label: "See the listing", url: src, seller: source.name });

  const entryKnown = r.minAge || r.entryPolicy || r.cover || r.cover === 0 || r.dressCode;
  const key = `${city}|${r.date}|${slugify(r.venue)}|${slugify(r.title)}`;
  const h = hash(key);
  const lineup = list(r.artists);
  const promoter = r.promoter?.trim();

  return {
    id: `l${h}`,
    slug: `${slugify(r.title)}-${city}-${r.date.slice(5)}-${(h % 1679616).toString(36)}`,
    title: r.title.trim(),
    city,
    area: r.area?.trim() || undefined,
    venueName: r.venue.trim(),
    promoterIds: [],
    artistIds: [],
    lineup: lineup.length ? lineup : undefined,
    organiser: promoter || undefined,
    genres: genresFrom(r.genres, r.title),
    startsAt,
    endsAt,
    timeTentative: start ? undefined : true,
    status: STATUS[r.status?.trim().toLowerCase() ?? ""] ?? (book ? "on-sale" : "announced"),
    tiers: price !== undefined && !Number.isNaN(price) ? [{ name: price === 0 ? "Entry" : "From", price }] : [],
    entry: entryKnown
      ? { minAge: r.minAge ?? undefined, policy: r.entryPolicy ?? undefined, cover: r.cover ?? undefined, coverNote: r.coverNote ?? undefined, dressCode: r.dressCode ?? undefined }
      : { known: false },
    booking,
    sources: [source],
    images: [],
    description: r.description?.trim() || undefined,
    interested: 0,
    palette: palettes[h % palettes.length],
    live: true,
  };
}

function fill(a: NightEvent, b: NightEvent) {
  a.area ??= b.area;
  a.endsAt ??= b.endsAt;
  a.organiser ??= b.organiser;
  a.lineup ??= b.lineup;
  a.description ??= b.description;
  if (!a.genres.length) a.genres = b.genres;
  if (!a.tiers.length) a.tiers = b.tiers;
  if (a.entry.known === false) a.entry = b.entry;
  else if (b.entry.known !== false) a.entry = { ...b.entry, ...Object.fromEntries(Object.entries(a.entry).filter(([, v]) => v !== undefined)) };
}

/** The whole file: every row converted, duplicates merged, problems listed. */
export function readLive(file: LiveFile | undefined, palettes: Palette[], now = new Date()): LiveResult {
  const problems: string[] = [];
  const byId = new Map<string, NightEvent>();
  // The same listing link on the same date is the same night, even when two runs word the title differently.
  const byLink = new Map<string, NightEvent>();
  const linkKey = (e: NightEvent) => `${e.sources[0].url.replace(/\/$/, "")}|${e.startsAt.slice(0, 10)}`;
  const fallback = file?.generatedAt && !Number.isNaN(Date.parse(file.generatedAt)) ? new Date(file.generatedAt).toISOString() : now.toISOString();
  for (const r of file?.events ?? []) {
    const e = toNightEvent(r, palettes, fallback);
    if (typeof e === "string") { problems.push(e); continue; }
    const prev = byId.get(e.id) ?? byLink.get(linkKey(e));
    if (prev) {
      // Same night twice: keep the first row, list every source, fill only what it left empty.
      for (const s of e.sources) if (!prev.sources.some((p) => p.url === s.url)) prev.sources.push(s);
      fill(prev, e);
      continue;
    }
    byId.set(e.id, e);
    byLink.set(linkKey(e), e);
  }
  const events = [...byId.values()].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  return { events, cities: [...new Set(events.map((e) => e.city))], problems };
}
