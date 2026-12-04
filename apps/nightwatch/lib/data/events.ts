/**
 * SAMPLE EVENTS for the design preview. Regular nights are placed relative to today so the
 * demo always has a "Tonight"; seasonal ones (NYE, festivals) use fixed dates.
 */
import { nightsFromNow } from "../time";
import type { BookingOption, EntryRules, Festival, GenreSlug, NightEvent, Source, TicketTier, Tour } from "../types";
import { PALETTES, VENUES } from "./catalog";

const now = new Date();
const ago = (h: number) => new Date(now.getTime() - h * 3_600_000).toISOString();

const SELLERS = {
  district: { name: "District", url: "https://www.district.in/events/" },
  bms: { name: "BookMyShow", url: "https://in.bookmyshow.com/explore/events" },
  sms: { name: "SortMyScene", url: "https://sortmyscene.com/" },
  skillbox: { name: "Skillbox", url: "https://www.skillboxes.com/" },
  highape: { name: "HighApe", url: "https://highape.com/" },
} as const;
type Seller = keyof typeof SELLERS;

let n = 0;
interface Spec {
  title: string;
  venue: string; // venue id or free-text name
  artists: string[];
  promoters?: string[];
  genres: GenreSlug[];
  night: number | string; // nights from now, or fixed ISO
  time?: string;
  end?: string;
  status?: NightEvent["status"];
  tiers?: TicketTier[];
  entry?: EntryRules;
  sell?: Seller;
  /** Instagram-only listing: booking by DM/WhatsApp. */
  ig?: string;
  pick?: boolean;
  featured?: boolean;
  tentative?: boolean;
  tour?: string;
  festival?: string;
  changes?: NightEvent["changes"];
  desc?: string;
  city?: NightEvent["city"];
  area?: string;
}

function ev(s: Spec): NightEvent {
  n += 1;
  const v = VENUES.find((x) => x.id === s.venue);
  const startsAt = typeof s.night === "number" ? nightsFromNow(s.night, s.time ?? "22:00") : s.night;
  const slug = `${s.title}-${v?.slug.split("-")[0] ?? "secret"}-${n}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const sources: Source[] = [];
  const booking: BookingOption[] = [];
  if (s.sell) {
    const seller = SELLERS[s.sell];
    sources.push({ kind: "ticketing", name: seller.name, url: seller.url, checkedAt: ago(2 + (n % 9)) });
    booking.push({ kind: "ticket-link", label: "Get tickets", url: seller.url, seller: seller.name });
  }
  if (s.ig) {
    sources.push({ kind: s.ig.startsWith("venue:") ? "venue-instagram" : "promoter-instagram", name: "@" + s.ig.replace(/^venue:/, ""), url: `https://www.instagram.com/${s.ig.replace(/^venue:/, "")}/`, checkedAt: ago(1 + (n % 5)) });
    booking.push({ kind: "whatsapp", label: "Book on WhatsApp", number: v?.phone ?? "+91 00000 00199" });
    booking.push({ kind: "instagram-dm", label: "DM for guestlist", handle: s.ig.replace(/^venue:/, "") });
  }
  if (!s.sell && !s.ig && v?.phone) booking.push({ kind: "phone", label: "Call the venue", number: v.phone });
  return {
    id: `e${n}`,
    slug,
    title: s.title,
    city: s.city ?? v?.city ?? "mumbai",
    area: s.area ?? v?.area,
    venueId: v?.id,
    venueName: v?.name ?? s.venue,
    promoterIds: s.promoters ?? [],
    artistIds: s.artists,
    genres: s.genres,
    startsAt,
    endsAt: s.end,
    timeTentative: s.tentative,
    status: s.status ?? "on-sale",
    tiers: s.tiers ?? [{ name: "Entry", price: 999 }],
    entry: { ...v?.usualEntry, ...s.entry },
    booking,
    sources,
    images: [],
    description: s.desc,
    tourId: s.tour,
    festivalId: s.festival,
    changes: s.changes,
    pick: s.pick,
    featured: s.featured,
    interested: 40 + ((n * 137) % 1900),
    palette: PALETTES[(n * 3) % PALETTES.length],
  };
}

export const EVENTS: NightEvent[] = [
  // ---------- Mumbai ----------
  ev({ title: "Warehouse Ritual 04", venue: "v2", artists: ["a1", "a2"], promoters: ["p1"], genres: ["techno", "melodic"], night: 1, time: "22:30", end: undefined, sell: "district", pick: true, featured: true, tiers: [{ name: "Phase 1", price: 1200, soldOut: true }, { name: "Phase 2", price: 1500 }, { name: "Door", price: 2000 }], desc: "Six hours, two rooms, one warehouse. Kaal Bhairav Sound play a three-hour closing set with live percussion.", changes: [{ at: ago(3), field: "time", from: "10:00 PM", to: "10:30 PM" }] }),
  ev({ title: "Bolly Techno Night", venue: "v1", artists: ["a3"], promoters: ["p2"], genres: ["bollywood-techno"], night: 0, time: "21:00", ig: "desidrop", tiers: [{ name: "Couple", price: 1500 }, { name: "Stag", price: 2000, note: "₹1,000 redeemable" }], status: "few-left" }),
  ev({ title: "Sunday Sundowner", venue: "v3", artists: ["a4"], promoters: ["p3"], genres: ["house"], night: 3, time: "17:00", sell: "bms", tiers: [{ name: "Early bird", price: 799, soldOut: true }, { name: "General", price: 999 }] }),
  ev({ title: "Cypher Vol. 9", venue: "v4", artists: ["a9", "a19"], promoters: ["p4"], genres: ["hip-hop"], night: 2, time: "22:00", ig: "venue:blueroom.khar", tiers: [{ name: "Entry", price: 700 }], entry: { policy: "Stag ₹2,000 · couple ₹1,500" } }),
  ev({ title: "Desi Drop: Mumbai", venue: "v1", artists: ["a3", "a8"], promoters: ["p2"], genres: ["bollywood-techno", "bollywood"], night: 8, time: "21:30", sell: "sms", status: "announced", tiers: [{ name: "Early bird", price: 899 }] }),
  ev({ title: "Vantablack Ensemble Live", venue: "v2", artists: ["a16"], promoters: ["p5"], genres: ["techno"], night: 9, time: "22:00", sell: "skillbox", tour: "t2", pick: true, tiers: [{ name: "Phase 2", price: 2499 }, { name: "Phase 3", price: 2999 }], status: "few-left" }),
  ev({ title: "Afters at the Mill", venue: "v2", artists: ["a5"], promoters: ["p1"], genres: ["techno"], night: 1, time: "04:00", ig: "ritual.collective", tiers: [{ name: "Entry", price: 800 }], tentative: true, desc: "Afterparty for Warehouse Ritual 04. Start time is based on the promoter's story; no ticket page yet." }),
  ev({ title: "Kaal Bhairav Sound: India Tour", venue: "v16", artists: ["a1"], promoters: ["p5"], genres: ["melodic", "techno"], night: 14, time: "19:00", sell: "district", tour: "t1", tiers: [{ name: "GA", price: 1999 }, { name: "Fan pit", price: 3499 }, { name: "Table for 6", price: 30000 }] }),
  ev({ title: "Countdown at The Mill", venue: "v2", artists: ["a1", "a5", "a2"], promoters: ["p1"], genres: ["techno"], night: "2026-12-31T21:00:00+05:30", sell: "district", featured: true, tiers: [{ name: "Phase 1", price: 2500 }, { name: "Phase 2", price: 3500 }], status: "on-sale" }),
  ev({ title: "NYE Bollywood Bash", venue: "v1", artists: ["a3"], promoters: ["p2"], genres: ["bollywood"], night: "2026-12-31T20:00:00+05:30", ig: "desidrop", tiers: [{ name: "Couple", price: 6000, note: "Unlimited IMFL" }, { name: "Stag", price: 5000 }] }),
  // ---------- Delhi NCR ----------
  ev({ title: "Deep Sessions", venue: "v5", artists: ["a7"], genres: ["house"], night: 2, time: "23:00", sell: "district", status: "sold-out", tiers: [{ name: "GA", price: 2000, soldOut: true }] }),
  ev({ title: "Bollywood Bash", venue: "v6", artists: ["a8"], promoters: ["p2"], genres: ["bollywood", "commercial"], night: 0, time: "21:30", ig: "venue:raastasocial", tiers: [{ name: "Couple", price: 2500 }] }),
  ev({ title: "Smoke Signals", venue: "v5", artists: ["a6"], genres: ["techno", "melodic"], night: 3, time: "22:00", sell: "sms", pick: true, tiers: [{ name: "Early", price: 999 }, { name: "GA", price: 1499 }] }),
  ev({ title: "Cypher Delhi", venue: "Secret location, Mehrauli", city: "delhi-ncr", area: "Mehrauli", artists: ["a9"], promoters: ["p4"], genres: ["hip-hop"], night: 9, time: "20:00", ig: "cyphercity", tiers: [{ name: "Entry", price: 499 }], desc: "Location sent on WhatsApp 24 hours before." }),
  ev({ title: "Vantablack Ensemble Live", venue: "v5", artists: ["a16"], promoters: ["p5"], genres: ["techno"], night: 16, time: "22:00", sell: "skillbox", tour: "t2", tiers: [{ name: "Phase 1", price: 2499 }] }),
  ev({ title: "NYE: Aerocity Countdown", venue: "v5", artists: ["a7", "a6"], genres: ["house", "techno"], night: "2026-12-31T21:00:00+05:30", sell: "bms", tiers: [{ name: "GA", price: 4000 }, { name: "Table for 4", price: 40000 }] }),
  // ---------- Bengaluru ----------
  ev({ title: "Bass Bunker", venue: "v7", artists: ["a5", "a2"], promoters: ["p1"], genres: ["techno"], night: 2, time: "20:00", sell: "highape", tiers: [{ name: "GA", price: 1200 }], pick: true, desc: "Starts early because of the 1 AM curfew." }),
  ev({ title: "Indie Night Live", venue: "v8", artists: ["a17"], genres: ["live"], night: 0, time: "20:00", sell: "bms", tiers: [{ name: "GA", price: 500 }] }),
  ev({ title: "Disco Inferno", venue: "v9", artists: ["a10"], genres: ["house"], night: 3, time: "16:00", ig: "venue:pebbleclub", tiers: [{ name: "Entry", price: 900 }] }),
  ev({ title: "Oceanic Collective", venue: "v9", artists: ["a4"], promoters: ["p3"], genres: ["house"], night: 10, time: "16:00", sell: "district", tour: "t3", tiers: [{ name: "Early bird", price: 1499 }] }),
  ev({ title: "Kaal Bhairav Sound: India Tour", venue: "v7", artists: ["a1"], promoters: ["p5"], genres: ["melodic"], night: 15, time: "20:00", sell: "district", tour: "t1", tiers: [{ name: "GA", price: 1799 }], status: "announced" }),
  ev({ title: "Thursday Selectors", venue: "v7", artists: ["a10", "a5"], genres: ["house", "techno"], night: 7, time: "20:00", sell: "highape", tiers: [{ name: "Free before 9", price: 0 }, { name: "GA", price: 500 }] }),
  // ---------- Goa ----------
  ev({ title: "Beach Rave", venue: "v10", artists: ["a11"], genres: ["trance"], night: 2, time: "16:00", sell: "district", tiers: [{ name: "GA", price: 1800 }] }),
  ev({ title: "Sunset to Sunrise", venue: "v11", artists: ["a4", "a20"], promoters: ["p3"], genres: ["house", "melodic"], night: 4, time: "16:00", sell: "bms", tour: "t3", featured: true, tiers: [{ name: "Phase 2", price: 2500 }] }),
  ev({ title: "Aurora Veil at Shack 9", venue: "v10", artists: ["a20"], promoters: ["p5"], genres: ["melodic", "trance"], night: 12, time: "18:00", sell: "skillbox", tour: "t4", pick: true, tiers: [{ name: "GA", price: 3000 }, { name: "VIP deck", price: 6500 }] }),
  ev({ title: "Psy Sundays", venue: "v11", artists: ["a11"], genres: ["trance"], night: 3, time: "14:00", ig: "venue:jungledeck", tiers: [{ name: "Entry", price: 1000 }] }),
  ev({ title: "NYE on the Beach", venue: "v10", artists: ["a11", "a20"], genres: ["trance", "melodic"], night: "2026-12-31T18:00:00+05:30", sell: "district", featured: true, tiers: [{ name: "GA", price: 5000 }, { name: "VIP", price: 12000 }] }),
  // ---------- Pune ----------
  ev({ title: "Pune Afterhours", venue: "v14", artists: ["a14"], genres: ["techno"], night: 2, time: "22:00", sell: "highape", tiers: [{ name: "GA", price: 900 }] }),
  ev({ title: "Vantablack Ensemble Live", venue: "v14", artists: ["a16"], promoters: ["p5"], genres: ["techno"], night: 17, time: "21:00", sell: "skillbox", tour: "t2", status: "announced", tiers: [{ name: "Phase 1", price: 1999 }] }),
  ev({ title: "Bolly-tech Fridays", venue: "v14", artists: ["a3"], promoters: ["p2"], genres: ["bollywood-techno"], night: 1, time: "21:00", ig: "desidrop", tiers: [{ name: "Stag", price: 1500 }, { name: "Couple", price: 1000 }] }),
  // ---------- Hyderabad ----------
  ev({ title: "Hyderabad Hi-Fi", venue: "v13", artists: ["a13", "a18"], genres: ["commercial", "hip-hop"], night: 1, time: "21:00", ig: "venue:skydeck.hyd", tiers: [{ name: "Couple", price: 2000 }], entry: { policy: "Stag ₹2,000 cover" } }),
  ev({ title: "Melodic Rooftop", venue: "v13", artists: ["a18"], promoters: ["p6"], genres: ["melodic", "house"], night: 3, time: "19:00", sell: "district", tiers: [{ name: "GA", price: 1200 }] }),
  ev({ title: "Desi Drop: Hyderabad", venue: "v13", artists: ["a3"], promoters: ["p2"], genres: ["bollywood-techno"], night: 9, time: "21:00", sell: "sms", tiers: [{ name: "Early bird", price: 999 }] }),
  // ---------- Kolkata ----------
  ev({ title: "Calcutta Dance Club", venue: "v12", artists: ["a12"], promoters: ["p2"], genres: ["bollywood-techno"], night: 2, time: "21:00", sell: "bms", tiers: [{ name: "Entry", price: 200, note: "Plus ₹500 cover, redeemable" }], entry: { cover: 500, coverNote: "Redeemable on food and drinks" }, changes: [{ at: ago(20), field: "venue", from: "Park Street rooftop", to: "Velvet Room" }] }),
  ev({ title: "Park Street Classics", venue: "v12", artists: ["a8"], genres: ["bollywood", "commercial"], night: 0, time: "21:00", ig: "venue:velvetroom.cal", tiers: [{ name: "Couple", price: 1500 }], tentative: true }),
  ev({ title: "Kolkata Techno Club", venue: "Warehouse, New Town", city: "kolkata", area: "New Town", artists: ["a12", "a6"], genres: ["techno"], night: 10, time: "22:00", sell: "skillbox", tiers: [{ name: "GA", price: 999 }] }),
  // ---------- Chennai ----------
  ev({ title: "Madras Groove", venue: "v15", artists: ["a15"], promoters: ["p6"], genres: ["house"], night: 3, time: "17:00", ig: "southsidesessions", tiers: [{ name: "Entry", price: 800 }] }),
  ev({ title: "Oceanic Collective", venue: "v15", artists: ["a4"], promoters: ["p3"], genres: ["house"], night: 18, time: "17:00", sell: "district", tour: "t3", status: "announced", tiers: [{ name: "Early bird", price: 1299 }] }),
  ev({ title: "ECR Sundowner", venue: "v15", artists: ["a15"], genres: ["house"], night: 1, time: "17:30", sell: "highape", tiers: [{ name: "GA", price: 700 }] }),
  // ---------- Festival nights ----------
  ev({ title: "Monsoon Static Festival: Day 1", venue: "v11", artists: ["a20", "a16", "a1"], promoters: ["p5"], genres: ["techno", "melodic"], night: "2026-12-27T14:00:00+05:30", sell: "district", festival: "f1", tiers: [{ name: "Day pass", price: 4500 }] }),
];

export const TOURS: Tour[] = [
  { id: "t1", slug: "kaal-bhairav-sound-india-tour", title: "Kaal Bhairav Sound: India Tour", artistId: "a1", promoterId: "p5", stops: [
    { city: "mumbai", date: nightsFromNow(14, "19:00"), eventId: EVENTS.find((e) => e.tourId === "t1" && e.city === "mumbai")?.id },
    { city: "bengaluru", date: nightsFromNow(15, "20:00"), eventId: EVENTS.find((e) => e.tourId === "t1" && e.city === "bengaluru")?.id },
    { city: "goa", date: nightsFromNow(21, "18:00") },
    { city: "delhi-ncr", date: nightsFromNow(28, "21:00") },
  ], palette: PALETTES[3] },
  { id: "t2", slug: "vantablack-ensemble-india", title: "Vantablack Ensemble: India 2026", artistId: "a16", promoterId: "p5", stops: [
    { city: "mumbai", date: nightsFromNow(9, "22:00"), eventId: EVENTS.find((e) => e.tourId === "t2" && e.city === "mumbai")?.id },
    { city: "delhi-ncr", date: nightsFromNow(16, "22:00"), eventId: EVENTS.find((e) => e.tourId === "t2" && e.city === "delhi-ncr")?.id },
    { city: "pune", date: nightsFromNow(17, "21:00"), eventId: EVENTS.find((e) => e.tourId === "t2" && e.city === "pune")?.id },
  ], palette: PALETTES[5] },
  { id: "t3", slug: "oceanic-collective-first-india-run", title: "Oceanic Collective: First India Run", artistId: "a4", promoterId: "p3", stops: [
    { city: "goa", date: nightsFromNow(4, "16:00"), eventId: EVENTS.find((e) => e.tourId === "t3" && e.city === "goa")?.id },
    { city: "bengaluru", date: nightsFromNow(10, "16:00"), eventId: EVENTS.find((e) => e.tourId === "t3" && e.city === "bengaluru")?.id },
    { city: "chennai", date: nightsFromNow(18, "17:00"), eventId: EVENTS.find((e) => e.tourId === "t3" && e.city === "chennai")?.id },
    { city: "hyderabad", date: nightsFromNow(24, "18:00") },
  ], palette: PALETTES[9] },
  { id: "t4", slug: "aurora-veil-winter", title: "Aurora Veil: Winter in India", artistId: "a20", promoterId: "p5", stops: [
    { city: "goa", date: nightsFromNow(12, "18:00"), eventId: EVENTS.find((e) => e.tourId === "t4")?.id },
    { city: "mumbai", date: nightsFromNow(19, "21:00") },
    { city: "bengaluru", date: nightsFromNow(20, "19:00") },
  ], palette: PALETTES[8] },
];

export const FESTIVALS: Festival[] = [
  { id: "f1", slug: "monsoon-static", name: "Monsoon Static", city: "goa", location: "Jungle Deck, Assagao", startDate: "2026-12-27T14:00:00+05:30", endDate: "2026-12-29T06:00:00+05:30", genres: ["techno", "melodic"], headliners: ["a20", "a16", "a1"], status: "on-sale", priceFrom: 4500, booking: [{ kind: "ticket-link", label: "Get passes", url: SELLERS.district.url, seller: "District" }], sources: [{ kind: "ticketing", name: "District", url: SELLERS.district.url, checkedAt: ago(4) }], palette: PALETTES[4], blurb: "Three days of techno and melodic in the Assagao jungle." },
  { id: "f2", slug: "coastline-weekender", name: "Coastline Weekender", city: "chennai", location: "Coastline, ECR", startDate: nightsFromNow(23, "15:00"), endDate: nightsFromNow(24, "23:00"), genres: ["house"], headliners: ["a15", "a4"], status: "announced", booking: [], sources: [{ kind: "promoter-instagram", name: "@southsidesessions", url: "https://www.instagram.com/southsidesessions/", checkedAt: ago(9) }], palette: PALETTES[9], blurb: "Two days of house on the beach. Tickets not out yet." },
  { id: "f3", slug: "desi-drop-arena", name: "Desi Drop Arena", city: "mumbai", location: "The Dome, Worli", startDate: nightsFromNow(30, "17:00"), endDate: nightsFromNow(30, "23:30"), genres: ["bollywood-techno", "bollywood"], headliners: ["a3", "a8", "a12"], status: "announced", priceFrom: 1499, booking: [{ kind: "ticket-link", label: "Pre-register", url: SELLERS.bms.url, seller: "BookMyShow" }], sources: [{ kind: "ticketing", name: "BookMyShow", url: SELLERS.bms.url, checkedAt: ago(6) }], palette: PALETTES[0], blurb: "The biggest Bolly-tech night of the year moves into an arena." },
  { id: "f4", slug: "hill-frequency", name: "Hill Frequency", city: "pune", location: "Open-air site near Lonavala", startDate: nightsFromNow(37, "12:00"), endDate: nightsFromNow(38, "23:00"), genres: ["trance", "techno"], headliners: ["a11", "a14"], status: "announced", booking: [], sources: [{ kind: "listing-site", name: "Listing site", url: "https://allevents.in/", checkedAt: ago(30) }], palette: PALETTES[7], blurb: "Camping festival in the hills. Only a secondary listing so far, so the dates are tentative." },
];
