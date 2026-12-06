/**
 * What changed, and what happens to events a source stops listing.
 * Rules (BACKEND.md): only material changes count; a missing page is NOT a cancellation.
 */
import type { Candidate, Change, StoredEvent } from "./types.ts";
import { canonicalUrl, nightOf, normName, similarity } from "./normalise.ts";

const hm = (iso?: string) => iso?.slice(11, 16) ?? "";
const statusOf = (c: Candidate): StoredEvent["status"] | undefined => (c.cancelled ? "cancelled" : c.postponed ? "postponed" : c.soldOut ? "sold-out" : undefined);

export function changesBetween(e: StoredEvent, c: Candidate): Change[] {
  const out: Change[] = [];
  if (c.startsAt && e.startsAt) {
    if (nightOf(c.startsAt) !== e.night) out.push({ field: "date", from: e.night, to: nightOf(c.startsAt) });
    else if (hm(c.startsAt) !== hm(e.startsAt)) out.push({ field: "time", from: hm(e.startsAt), to: hm(c.startsAt) });
  }
  if (c.venueName && e.venueName && normName(c.venueName) !== normName(e.venueName) && similarity(c.venueName, e.venueName) < 0.6) out.push({ field: "venue", from: e.venueName, to: c.venueName });
  const added = c.artists.filter((a) => !e.artists.some((b) => b.toLowerCase() === a.toLowerCase()));
  if (added.length) out.push({ field: "lineup", from: e.artists.join(", "), to: [...e.artists, ...added].join(", ") });
  if (c.priceFrom !== undefined && e.priceFrom !== undefined && c.priceFrom !== e.priceFrom) out.push({ field: "price", from: String(e.priceFrom), to: String(c.priceFrom) });
  const s = statusOf(c);
  if (s && s !== e.status) out.push({ field: "status", from: e.status, to: s });
  return out;
}

/** Apply a fresh sighting to a stored event. Returns the updated event and its changes. */
export function applySighting(e: StoredEvent, c: Candidate, now: string): { event: StoredEvent; changes: Change[] } {
  const changes = changesBetween(e, c);
  const next: StoredEvent = { ...e, misses: 0, lastSeenAt: now, sourceUrls: [...new Set([...e.sourceUrls, canonicalUrl(c.sourceUrl)])], sourceIds: [...new Set([...e.sourceIds, c.sourceId])] };
  for (const ch of changes) {
    if (ch.field === "date" && c.startsAt) { next.night = ch.to; next.startsAt = c.startsAt; }
    if (ch.field === "time" && c.startsAt) next.startsAt = c.startsAt;
    if (ch.field === "venue") next.venueName = ch.to;
    if (ch.field === "lineup") next.artists = ch.to.split(", ");
    if (ch.field === "price") next.priceFrom = Number(ch.to);
    if (ch.field === "status") next.status = ch.to as StoredEvent["status"];
  }
  if (!e.ticketUrl && c.ticketUrl) next.ticketUrl = canonicalUrl(c.ticketUrl);
  if (next.visibility === "unconfirmed") next.visibility = "live";
  return { event: next, changes };
}

export const MISSES_BEFORE_UNCONFIRMED = 4; // two days at two runs a day

/**
 * A source we read this run no longer lists the event. Count a miss; after enough misses the night
 * shows as "unconfirmed" (badge), never deleted or cancelled. Past nights are archived.
 */
export function applyMiss(e: StoredEvent, now: string): StoredEvent {
  if (pastNight(e, now)) return { ...e, visibility: "archived" };
  const misses = e.misses + 1;
  return { ...e, misses, visibility: misses >= MISSES_BEFORE_UNCONFIRMED && e.visibility === "live" ? "unconfirmed" : e.visibility };
}

/** The night is over once 6 AM IST after it has passed. */
export function pastNight(e: StoredEvent, now: string): boolean {
  return nightOf(now) > e.night;
}
