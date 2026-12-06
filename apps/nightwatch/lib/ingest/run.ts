/**
 * One ingest run: for each approved source, read it the allowed way, turn posts/pages into
 * candidates, match them to stored events, apply changes, count misses, and queue anything
 * uncertain for review. The store is an interface so the same run works on Postgres and in tests.
 */
import type { Candidate, Change, SourceRecord, StoredEvent } from "./types.ts";
import { applyMiss, applySighting } from "./diff.ts";
import { findMatch } from "./match.ts";
import { canonicalUrl, nightOf } from "./normalise.ts";

export interface ReviewItem { candidate: Candidate; reason: string; matchId?: string }
export interface Store {
  events(city?: string): Promise<StoredEvent[]>;
  saveEvent(e: StoredEvent, changes: Change[]): Promise<void>;
  queue(item: ReviewItem): Promise<void>;
  logRun(r: RunReport): Promise<void>;
}
/** A reader returns this run's candidates for one source. Undefined = source not readable now. */
export type Reader = (s: SourceRecord) => Promise<Candidate[] | undefined>;

export interface RunReport {
  at: string;
  sources: number;
  read: number;
  skipped: { source: string; why: string }[];
  candidates: number;
  created: number;
  updated: number;
  changes: number;
  reviewed: number;
  missed: number;
  errors: { source: string; error: string }[];
}

export const REVIEW_BELOW = 0.8;
/** For the first two weeks of a source, every new event is checked by a person. */
export const NEW_SOURCE_DAYS = 14;

export async function runIngest(opts: { sources: SourceRecord[]; readers: Partial<Record<SourceRecord["method"], Reader>>; store: Store; now?: string; newId?: () => string }): Promise<RunReport> {
  const now = opts.now ?? new Date().toISOString();
  const newId = opts.newId ?? (() => crypto.randomUUID());
  const r: RunReport = { at: now, sources: 0, read: 0, skipped: [], candidates: 0, created: 0, updated: 0, changes: 0, reviewed: 0, missed: 0, errors: [] };
  for (const s of opts.sources.filter((x) => x.status === "approved")) {
    r.sources++;
    const reader = opts.readers[s.method];
    if (!reader) { r.skipped.push({ source: s.name, why: `no reader for ${s.method} yet` }); continue; }
    let cands: Candidate[] | undefined;
    try { cands = await reader(s); } catch (e) { r.errors.push({ source: s.name, error: (e as Error).message }); continue; }
    if (!cands) { r.skipped.push({ source: s.name, why: "not configured" }); continue; }
    r.read++; r.candidates += cands.length;
    const stored = await opts.store.events(s.city === "india" ? undefined : s.city);
    const fresh = !s.addedAt || Date.parse(now) - Date.parse(s.addedAt) < NEW_SOURCE_DAYS * 86_400_000;
    const seen = new Set<string>();
    for (const c of cands) {
      const match = findMatch(c, stored);
      if (match) {
        seen.add(match.id);
        const { event, changes } = applySighting(match, c, now);
        // A cancellation or date move read by a machine is checked by a person before anyone is told.
        const risky = changes.some((ch) => ch.field === "date" || (ch.field === "status" && ch.to === "cancelled"));
        if (risky && c.confidence < 0.95) { await opts.store.queue({ candidate: c, reason: `change needs a check: ${changes.map((x) => x.field).join(", ")}`, matchId: match.id }); r.reviewed++; continue; }
        await opts.store.saveEvent(event, changes); r.updated++; r.changes += changes.length;
        continue;
      }
      if (!c.startsAt) { await opts.store.queue({ candidate: c, reason: "no date in the source" }); r.reviewed++; continue; }
      if (nightOf(c.startsAt) < nightOf(now)) continue; // already over
      const needsReview = fresh || c.confidence < REVIEW_BELOW;
      const e: StoredEvent = {
        id: newId(), city: s.city === "india" ? (c.city ?? "unknown").toLowerCase() : s.city, night: nightOf(c.startsAt), title: c.title, startsAt: c.startsAt,
        venueName: c.venueName, artists: c.artists, priceFrom: c.priceFrom, status: c.cancelled ? "cancelled" : c.soldOut ? "sold-out" : c.ticketUrl ? "on-sale" : "announced",
        visibility: needsReview ? "review" : "live", sourceUrls: [canonicalUrl(c.sourceUrl)], sourceIds: [s.id], ticketUrl: c.ticketUrl, misses: 0, lastSeenAt: now,
      };
      await opts.store.saveEvent(e, []);
      stored.push(e);
      seen.add(e.id);
      if (needsReview) { await opts.store.queue({ candidate: c, reason: fresh ? "new source: first two weeks are checked" : `low confidence ${c.confidence.toFixed(2)}` }); r.reviewed++; }
      r.created++;
    }
    // Events this source used to list but didn't this time.
    for (const e of stored) {
      if (seen.has(e.id) || !e.sourceIds.includes(s.id)) continue;
      const next = applyMiss(e, now);
      if (next.visibility !== e.visibility || next.misses !== e.misses) { await opts.store.saveEvent(next, []); r.missed++; }
    }
  }
  await opts.store.logRun(r);
  return r;
}

/** In-memory store for tests and dry runs. */
export class MemoryStore implements Store {
  list: StoredEvent[] = []; review: ReviewItem[] = []; runs: RunReport[] = []; log: { id: string; changes: Change[] }[] = [];
  constructor(seed: StoredEvent[] = []) { this.list = seed.map((e) => ({ ...e })); }
  async events(city?: string) { return this.list.filter((e) => !city || e.city === city).map((e) => ({ ...e })); }
  async saveEvent(e: StoredEvent, changes: Change[]) { const i = this.list.findIndex((x) => x.id === e.id); if (i >= 0) this.list[i] = e; else this.list.push(e); if (changes.length) this.log.push({ id: e.id, changes }); }
  async queue(item: ReviewItem) { this.review.push(item); }
  async logRun(r: RunReport) { this.runs.push(r); }
}
