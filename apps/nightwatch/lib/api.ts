/**
 * The ONE place the frontend reads data from. Phase 1 reads mock data; the backend engineer
 * swaps each function body for a fetch to the real API, keeping the signatures (see BACKEND.md).
 * Every function is async so that swap needs no component changes.
 */
import { ARTISTS, CITIES, GENRES, HUBS, PROMOTERS, VENUES } from "./data/catalog";
import { EVENTS as SAMPLE_EVENTS, FESTIVALS, TOURS } from "./data/events";
import { LIVE_CITIES, LIVE_EVENTS } from "./data/live";
import { NOTIFICATIONS } from "./data/notifications";
import { isWeekendNight, nightDay, todayNight } from "./time";
import type { EventFilters, NightEvent } from "./types";

/** Live rows win: a city with live data shows only real nights; other cities keep the sample. */
const EVENTS: NightEvent[] = [
  ...LIVE_EVENTS,
  ...SAMPLE_EVENTS.filter((e) => !LIVE_CITIES.has(e.city)).map((e) => (LIVE_CITIES.size ? { ...e, sample: true } : e)),
];
export const liveCities = () => LIVE_CITIES;

const byStart = (a: NightEvent, b: NightEvent) => a.startsAt.localeCompare(b.startsAt);
const upcoming = (e: NightEvent) => nightDay(new Date(e.startsAt)) >= todayNight() && e.status !== "cancelled";

export function matches(e: NightEvent, f: EventFilters) {
  if (f.city && e.city !== f.city) return false;
  if (f.genre && !e.genres.includes(f.genre)) return false;
  if (f.area && e.area !== f.area) return false;
  if (f.free && !e.tiers.some((t) => t.price === 0)) return false;
  if (f.noCover && e.entry.cover) return false;
  const d = nightDay(new Date(e.startsAt)) - todayNight();
  switch (f.when) {
    case "tonight": if (d !== 0) return false; break;
    case "tomorrow": if (d !== 1) return false; break;
    case "weekend": if (d > 7 || !isWeekendNight(e.startsAt)) return false; break;
    case "week": if (d > 7) return false; break;
    case "month": if (d > 31) return false; break;
  }
  if (f.q) {
    const q = f.q.toLowerCase();
    const hay = [e.title, e.venueName, e.area, e.organiser, ...(e.lineup ?? []), ...e.artistIds.map((id) => ARTISTS.find((a) => a.id === id)?.name), ...e.promoterIds.map((id) => PROMOTERS.find((p) => p.id === id)?.name), ...e.genres]
      .join(" ")
      .toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

export async function getEvents(f: EventFilters = {}) {
  return EVENTS.filter(upcoming).filter((e) => matches(e, f)).sort(byStart);
}
export async function getAllUpcoming() {
  return EVENTS.filter(upcoming).sort(byStart);
}
export async function getEvent(slug: string) {
  return EVENTS.find((e) => e.slug === slug) ?? null;
}
export async function getCities() { return CITIES; }
export async function getCity(slug: string) { return CITIES.find((c) => c.slug === slug) ?? null; }
export async function getGenres() { return GENRES; }
export async function getGenre(slug: string) { return GENRES.find((g) => g.slug === slug) ?? null; }

export async function getArtist(slug: string) { return ARTISTS.find((a) => a.slug === slug) ?? null; }
export async function getArtists() { return ARTISTS; }
export async function getVenue(slug: string) { return VENUES.find((v) => v.slug === slug) ?? null; }
export async function getVenues(city?: string) { return city ? VENUES.filter((v) => v.city === city) : VENUES; }
export async function getPromoter(slug: string) { return PROMOTERS.find((p) => p.slug === slug) ?? null; }
export async function getPromoters() { return PROMOTERS; }

export async function getEventsForArtist(id: string) { return (await getAllUpcoming()).filter((e) => e.artistIds.includes(id)); }
export async function getEventsForVenue(id: string) { return (await getAllUpcoming()).filter((e) => e.venueId === id); }
export async function getEventsForPromoter(id: string) { return (await getAllUpcoming()).filter((e) => e.promoterIds.includes(id)); }

export async function getTours() { return TOURS; }
export async function getTour(slug: string) { return TOURS.find((t) => t.slug === slug) ?? null; }
export async function getToursForArtist(id: string) { return TOURS.filter((t) => t.artistId === id); }
export async function getFestivals() { return [...FESTIVALS].sort((a, b) => a.startDate.localeCompare(b.startDate)); }
export async function getFestival(slug: string) { return FESTIVALS.find((f) => f.slug === slug) ?? null; }
export async function getEventsForFestival(id: string) { return EVENTS.filter((e) => e.festivalId === id).sort(byStart); }

export async function getHubs() { return HUBS; }
export async function getHub(slug: string) { return HUBS.find((h) => h.slug === slug) ?? null; }
export async function getEventsForHub(slug: string) {
  const h = HUBS.find((x) => x.slug === slug);
  if (!h) return [];
  return EVENTS.filter((e) => e.startsAt >= h.from && e.startsAt < h.to && (slug !== "goa-december" || e.city === "goa")).sort(byStart);
}

export async function getNotifications() { return NOTIFICATIONS; }

/** Counts per genre for a city, for the filter chips. */
export async function getGenreCounts(city?: string) {
  const list = await getEvents({ city: city as EventFilters["city"], when: "month" });
  const counts: Record<string, number> = {};
  for (const e of list) for (const g of e.genres) counts[g] = (counts[g] ?? 0) + 1;
  return counts;
}

/** Name lookups used by cards. Sync because they hit an in-memory map in production too. */
export const lookup = {
  artist: (id: string) => ARTISTS.find((a) => a.id === id),
  venue: (id?: string) => (id ? VENUES.find((v) => v.id === id) : undefined),
  promoter: (id: string) => PROMOTERS.find((p) => p.id === id),
  tour: (id?: string) => (id ? TOURS.find((t) => t.id === id) : undefined),
  festival: (id?: string) => (id ? FESTIVALS.find((f) => f.id === id) : undefined),
  event: (id?: string) => (id ? EVENTS.find((e) => e.id === id) : undefined),
  /** Artist names for a night: registry artists, else the names from the live listing. */
  lineup: (e: NightEvent) => (e.artistIds.length ? e.artistIds.map((id) => ARTISTS.find((a) => a.id === id)?.name).filter((n): n is string => !!n) : e.lineup ?? []),
};
