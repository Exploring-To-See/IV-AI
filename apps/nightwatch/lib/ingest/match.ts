/** Is a candidate the same night as a stored event? City + night + venue + title/lineup. */
import type { Candidate, StoredEvent } from "./types.ts";
import { canonicalUrl, nightOf, normName, similarity } from "./normalise.ts";

export function sameEvent(c: Candidate, e: StoredEvent): boolean {
  if (e.sourceUrls.includes(canonicalUrl(c.sourceUrl))) return true;
  if (c.ticketUrl && e.ticketUrl && canonicalUrl(c.ticketUrl) === canonicalUrl(e.ticketUrl)) return true;
  if (!c.startsAt || (c.city && normName(c.city) !== normName(e.city) && !normName(c.city).includes(normName(e.city)))) return false;
  if (nightOf(c.startsAt) !== e.night) return false;
  const venueOk = !c.venueName || !e.venueName || similarity(c.venueName, e.venueName) > 0.45;
  if (!venueOk) return false;
  const lineup = c.artists.some((a) => e.artists.some((b) => similarity(a, b) > 0.6));
  return similarity(c.title, e.title) > 0.5 || lineup;
}

export function findMatch(c: Candidate, events: StoredEvent[]): StoredEvent | undefined {
  return events.find((e) => sameEvent(c, e));
}
