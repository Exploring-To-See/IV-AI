/**
 * Nightwatch data contract.
 *
 * Phase 1 serves these shapes from mock data in `lib/data/`. The backend replaces
 * `lib/api.ts` with real calls that return exactly these types (see BACKEND.md).
 * Optional fields are optional because sources often don't publish them. Never fill
 * one with a guess: leave it out and let the UI show "Not announced".
 */

export type CitySlug =
  | "mumbai"
  | "delhi-ncr"
  | "bengaluru"
  | "goa"
  | "pune"
  | "hyderabad"
  | "kolkata"
  | "chennai";

export interface City {
  slug: CitySlug;
  name: string;
  /** Neighbourhoods we group nights by, e.g. Bandra, Indiranagar. */
  areas: string[];
  /** One line shown on the city page. */
  tagline: string;
}

export type GenreSlug =
  | "techno"
  | "house"
  | "bollywood-techno"
  | "bollywood"
  | "hip-hop"
  | "commercial"
  | "live"
  | "melodic"
  | "trance";

export interface Genre {
  slug: GenreSlug;
  name: string;
}

/** Where a listing was found. Drives the "source" line and the verification badge. */
export type SourceKind =
  | "ticketing" // District, BookMyShow, SortMyScene, Skillbox, HighApe, Swiggy Scenes...
  | "venue-instagram"
  | "promoter-instagram"
  | "artist-instagram"
  | "venue-website"
  | "listing-site"; // secondary discovery (allevents etc.), never "verified" on its own

export interface Source {
  kind: SourceKind;
  /** Display name, e.g. "District", "BookMyShow", "@antiloop.bom". */
  name: string;
  url: string;
  /** ISO timestamp of the last time the crawler opened this page. */
  checkedAt: string;
}

export type EventStatus =
  | "announced" // date known, tickets not open
  | "on-sale"
  | "few-left"
  | "sold-out"
  | "postponed"
  | "cancelled";

/** How someone books. A ticket link wins; otherwise contact details from the venue or promoter. */
export type BookingOption =
  | { kind: "ticket-link"; label: string; url: string; seller: string }
  | { kind: "whatsapp"; label: string; number: string }
  | { kind: "phone"; label: string; number: string }
  | { kind: "instagram-dm"; label: string; handle: string }
  | { kind: "guestlist"; label: string; url: string };

export interface TicketTier {
  name: string; // "Early bird", "Stag", "Couple", "Table for 6"
  /** Price in whole rupees. */
  price: number;
  note?: string; // "₹1,000 redeemable on F&B"
  soldOut?: boolean;
}

/** Entry rules: the details Indian nightlife sites usually bury. */
export interface EntryRules {
  minAge?: number;
  /** e.g. "Couples and women free before 11 PM". */
  policy?: string;
  /** Separate mandatory cover charge, in rupees, if any. */
  cover?: number;
  coverNote?: string; // "Redeemable on food and drinks"
  dressCode?: string;
  /** False when the source says nothing about entry: the UI shows "Not announced", never "No cover". */
  known?: boolean;
}

/** One material change, shown on the event and used to trigger follower alerts. */
export interface EventChange {
  at: string; // ISO
  field: "date" | "time" | "venue" | "lineup" | "price" | "status";
  from: string;
  to: string;
}

export interface NightEvent {
  id: string;
  slug: string;
  title: string;
  city: CitySlug;
  area?: string;
  venueId?: string;
  /** Used when the venue isn't in our registry yet (secret locations, one-offs). */
  venueName: string;
  promoterIds: string[];
  artistIds: string[];
  /** Artist names from the listing when they aren't in our registry yet (live data). */
  lineup?: string[];
  /** Organiser name from the listing when they aren't in our registry yet. */
  organiser?: string;
  genres: GenreSlug[];
  /** ISO date-time in India time (+05:30). */
  startsAt: string;
  endsAt?: string;
  /** True when sources disagree or only a secondary listing exists. */
  timeTentative?: boolean;
  status: EventStatus;
  tiers: TicketTier[];
  entry: EntryRules;
  booking: BookingOption[];
  sources: Source[];
  /** Verified event artwork. Empty = we draw a typographic poster. */
  images: string[];
  description?: string;
  tourId?: string;
  festivalId?: string;
  changes?: EventChange[];
  /** Editorial pick. */
  pick?: boolean;
  /** Phase 2 paid placement. Rendered as "Featured" so the slot exists from day one. */
  featured?: boolean;
  /** Counts shown on the card. Real numbers come from the backend. */
  interested: number;
  /** For the generated poster when `images` is empty. */
  palette: Palette;
  /** Read from a real source today (data/live), not sample data. */
  live?: boolean;
  /** Invented for the design preview. Set once any city has live data, so the two never look alike. */
  sample?: boolean;
}

export type Palette = [bg: string, glow: string, ink: string];

export interface Artist {
  id: string;
  slug: string;
  name: string;
  genres: GenreSlug[];
  /** "Mumbai" or "Berlin, DE" */
  basedIn: string;
  bio?: string;
  instagram?: string;
  /** Spotify/SoundCloud links for later taste import. */
  links: { label: string; url: string }[];
  followers: number;
  international?: boolean;
  palette: Palette;
}

export interface Venue {
  id: string;
  slug: string;
  name: string;
  city: CitySlug;
  area: string;
  kind: "club" | "bar" | "warehouse" | "rooftop" | "beach" | "arena" | "lounge" | "open-air";
  capacity?: number;
  address?: string;
  /** Lat/lng for map; optional until verified. */
  geo?: { lat: number; lng: number };
  instagram?: string;
  phone?: string;
  usualEntry?: EntryRules;
  followers: number;
  /** Has the venue claimed its page? Phase 2 dashboard hook. */
  claimed?: boolean;
  palette: Palette;
}

export interface Promoter {
  id: string;
  slug: string;
  name: string;
  cities: CitySlug[];
  genres: GenreSlug[];
  instagram?: string;
  about?: string;
  followers: number;
  claimed?: boolean;
  palette: Palette;
}

export interface Tour {
  id: string;
  slug: string;
  title: string; // "Kaal Bhairav Sound — India Tour 2026"
  artistId: string;
  promoterId?: string;
  /** Tour stops reference events; a stop with no event yet is "city announced, details soon". */
  stops: { city: CitySlug; date: string; eventId?: string }[];
  palette: Palette;
}

export interface Festival {
  id: string;
  slug: string;
  name: string;
  city: CitySlug;
  location: string;
  startDate: string;
  endDate: string;
  genres: GenreSlug[];
  headliners: string[]; // artist ids
  status: EventStatus;
  priceFrom?: number;
  booking: BookingOption[];
  sources: Source[];
  palette: Palette;
  blurb: string;
}

/** Seasonal hub, e.g. New Year's Eve. Big SEO landing pages. */
export interface Hub {
  slug: string;
  name: string;
  /** Inclusive ISO date range the hub collects events from. */
  from: string;
  to: string;
  blurb: string;
  palette: Palette;
}

export type FollowKind = "artist" | "venue" | "promoter" | "tour" | "festival" | "city";

export interface Notification {
  id: string;
  at: string;
  kind: "new-event" | "on-sale" | "change" | "tour-stop" | "few-left" | "digest";
  title: string;
  body: string;
  href: string;
  read?: boolean;
}

export interface EventFilters {
  city?: CitySlug;
  genre?: GenreSlug;
  when?: "tonight" | "tomorrow" | "weekend" | "week" | "month" | "all";
  q?: string;
  area?: string;
  free?: boolean;
  noCover?: boolean;
}
