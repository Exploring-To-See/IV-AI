/**
 * Ingest types. A source (ticket platform, venue or promoter) gives raw items; each item becomes a
 * Candidate (one event as that source describes it). Candidates are normalised, matched to stored
 * events, diffed, and either published or sent to the review queue.
 * Pure types: no imports, so the pipeline can be tested with plain `node --test`.
 */
export type SourceType = "platform" | "venue" | "promoter";
export type SourceStatus = "candidate" | "approved" | "paused" | "rejected";
/** How we are allowed to read a source. Never a scraper against the site's terms. */
export type SourceMethod =
  | "instagram-business-discovery" // official Meta API, our own account
  | "partner-feed" // a feed or API a partner gave us in writing
  | "allevents-api" // AllEvents' official Events API
  | "jsonld-permitted" // public page read with written permission (e.g. a venue's own website)
  | "manual"; // the team adds links by hand in admin

export interface SourceRecord {
  id: string;
  type: SourceType;
  city: string; // CitySlug, or "india" for national platforms
  name: string;
  url?: string;
  instagram?: string;
  method: SourceMethod;
  status: SourceStatus;
  /** Where we learned about it, e.g. a research file or "added by Ishan". */
  evidence?: string;
  verified?: boolean;
  note?: string;
  /** Vetting result from vet.ts. */
  score?: number;
  addedAt?: string;
  lastFetchedAt?: string;
}

export interface Candidate {
  sourceId: string;
  /** The page or post this came from. Canonicalised. */
  sourceUrl: string;
  title: string;
  /** ISO with +05:30. Missing = we could not read a time; never guess. */
  startsAt?: string;
  endsAt?: string;
  venueName?: string;
  address?: string;
  city?: string;
  lat?: number;
  lng?: number;
  artists: string[];
  organizers: string[];
  /** Lowest price in whole rupees; 0 = free; undefined = not announced. */
  priceFrom?: number;
  ticketUrl?: string;
  image?: string;
  cancelled?: boolean;
  postponed?: boolean;
  soldOut?: boolean;
  /** 0..1: how sure the reader is. Below the threshold goes to review. */
  confidence: number;
}

/** What we keep per event, enough for matching and lifecycle. */
export interface StoredEvent {
  id: string;
  city: string;
  night: string; // YYYY-MM-DD the night belongs to
  title: string;
  startsAt?: string;
  venueName?: string;
  artists: string[];
  priceFrom?: number;
  status: "announced" | "on-sale" | "few-left" | "sold-out" | "postponed" | "cancelled";
  visibility: "live" | "review" | "unconfirmed" | "archived";
  sourceUrls: string[];
  /** Registry ids of every source that lists it. Instagram permalinks don't name the account, so we track ids. */
  sourceIds: string[];
  ticketUrl?: string;
  /** Consecutive runs in which a source that used to list it no longer did. */
  misses: number;
  lastSeenAt: string;
}

export interface Change {
  field: "date" | "time" | "venue" | "lineup" | "price" | "status";
  from: string;
  to: string;
}
