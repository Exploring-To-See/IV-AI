/**
 * The source registry: every ticket platform, venue and promoter Nightwatch reads from.
 * Until the database is connected this is the registry; after that it seeds the `sources` table.
 * Venues and promoters come from research/nightwatch/data/seed-sources.json (handles verified from a
 * second source). Everything starts as "candidate": AI vets it, Ishan approves it in the weekly review.
 */
import type { SourceRecord } from "../ingest/types.ts";
import { slugify } from "../ingest/normalise.ts";
import seed from "./sources.seed.json";

interface SeedRow { type: "venue" | "promoter"; city: string; name: string; area?: string; instagram?: string; website?: string; evidence?: string; verified: boolean; note?: string }

/** Ticket platforms: partner first. None is read until a partner says yes in writing. */
export const PLATFORMS: SourceRecord[] = [
  { id: "p-district", type: "platform", city: "india", name: "District (Zomato)", url: "https://www.district.in", method: "partner-feed", status: "candidate", note: "Terms ban scraping; llms.txt welcomes reading and linking. Ask for a feed or affiliate deal." },
  { id: "p-sortmyscene", type: "platform", city: "india", name: "SortMyScene", url: "https://www.sortmyscene.com", method: "partner-feed", status: "candidate", note: "Nightlife-focused, the best fit. Blocks bots. Ask for a feed." },
  { id: "p-highape", type: "platform", city: "india", name: "HighApe", url: "https://highape.com", method: "partner-feed", status: "candidate", note: "No scraping clause, clean JSON-LD. Easiest yes; still ask in writing." },
  { id: "p-skillbox", type: "platform", city: "india", name: "Skillbox", url: "https://www.skillboxes.com", method: "partner-feed", status: "candidate", note: "Robots allows; terms unreadable (JS). Ask." },
  { id: "p-swiggy-scenes", type: "platform", city: "india", name: "Swiggy Scenes", url: "https://www.swiggy.com/dineout/scenes", method: "partner-feed", status: "candidate", note: "Terms ban scraping and manual copying. Ask." },
  { id: "p-bookmyshow", type: "platform", city: "india", name: "BookMyShow", url: "https://in.bookmyshow.com", method: "partner-feed", status: "candidate", note: "Blocks bots. Ask; affiliate only via networks." },
  { id: "p-allevents", type: "platform", city: "india", name: "AllEvents", url: "https://allevents.in", method: "allevents-api", status: "candidate", note: "Official Events API (free trial) and affiliate programme. Discovery only: never 'verified' alone." },
  { id: "p-thumpn", type: "platform", city: "india", name: "thumpN", url: "https://thumpn.com", method: "partner-feed", status: "candidate", note: "New (2026). Terms ban bots. Ask." },
];

export const SEEDED: SourceRecord[] = (seed as SeedRow[]).map((r) => ({
  id: `${r.type[0]}-${r.city}-${slugify(r.instagram || r.name)}`,
  type: r.type,
  city: r.city,
  name: r.name,
  instagram: r.instagram || undefined,
  url: r.website || undefined,
  method: r.instagram ? "instagram-business-discovery" : "manual",
  status: "candidate",
  evidence: r.evidence,
  verified: r.verified,
  note: [r.area, r.note].filter(Boolean).join(" · "),
  addedAt: "2026-12-06T00:00:00+05:30",
}));

export const SOURCES: SourceRecord[] = [...PLATFORMS, ...SEEDED];
