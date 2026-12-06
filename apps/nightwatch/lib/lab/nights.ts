import { getAllUpcoming, lookup } from "@/lib/api";
import { GENRES, cityName } from "@/lib/data/catalog";
import { AREA_GEO, CITY_GEO } from "@/lib/data/geo";
import { fmtNight, fmtTime, istParts, nightDay, todayNight } from "@/lib/time";
import { priceLabel } from "@/components/event-card";
import type { Palette } from "@/lib/types";

export interface LabNight {
  slug: string; title: string; city: string; cityName: string; venue: string; area: string;
  genre: string; artists: string; when: string; day: number; hour: number; startsAt: string;
  price: string; soldOut: boolean; palette: Palette; image?: string; lat: number; lng: number;
}

/** Compact list of upcoming nights with a map position, for the Search lab directions. */
export async function labNights(limit = 120): Promise<LabNight[]> {
  const today = todayNight();
  return (await getAllUpcoming()).slice(0, limit).map((e) => {
    const base = (e.area && AREA_GEO[e.area]) || CITY_GEO[e.city] || [20.6, 78.9];
    // Spread venues in the same area a little so their dots don't sit on top of each other.
    let h = 0; for (const c of e.venueId ?? e.slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const jl = ((h % 1000) / 1000 - 0.5) * 0.02, jg = (((h >>> 10) % 1000) / 1000 - 0.5) * 0.02;
    const p = istParts(new Date(e.startsAt));
    return {
      slug: e.slug, title: e.title, city: e.city, cityName: cityName(e.city), venue: e.venueName, area: e.area ?? "",
      genre: GENRES.find((g) => g.slug === e.genres[0])?.name ?? "",
      artists: e.artistIds.map((id) => lookup.artist(id)?.name).filter(Boolean).join(", "),
      when: `${fmtNight(e.startsAt)} · ${fmtTime(e.startsAt)}`, day: nightDay(new Date(e.startsAt)) - today, hour: p.h + p.min / 60, startsAt: e.startsAt,
      price: e.status === "sold-out" ? "Sold out" : priceLabel(e), soldOut: e.status === "sold-out",
      palette: e.palette, image: e.images[0], lat: base[0] + jl, lng: base[1] + jg,
    };
  });
}
