import type { MetadataRoute } from "next";
import { getAllUpcoming, getArtists, getCities, getFestivals, getGenres, getHubs, getPromoters, getTours, getVenues } from "@/lib/api";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cities, genres, events, artists, venues, promoters, tours, festivals, hubs] = await Promise.all([getCities(), getGenres(), getAllUpcoming(), getArtists(), getVenues(), getPromoters(), getTours(), getFestivals(), getHubs()]);
  const u = (path: string, priority = 0.6, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "daily") => ({ url: SITE.url + path, priority, changeFrequency, lastModified: new Date() });
  return [
    u("/", 1, "hourly"), u("/tours", 0.8), u("/festivals", 0.8), u("/partners", 0.3, "monthly"), u("/about", 0.3, "monthly"),
    ...cities.map((c) => u(`/${c.slug}`, 0.9, "hourly")),
    ...cities.flatMap((c) => genres.map((g) => u(`/${c.slug}/${g.slug}`, 0.7))),
    ...events.map((e) => u(`/event/${e.slug}`, 0.7)),
    ...artists.map((a) => u(`/artist/${a.slug}`, 0.6)),
    ...venues.map((v) => u(`/venue/${v.slug}`, 0.6)),
    ...promoters.map((p) => u(`/promoter/${p.slug}`, 0.5)),
    ...tours.map((t) => u(`/tours/${t.slug}`, 0.8)),
    ...festivals.map((f) => u(`/festivals/${f.slug}`, 0.8)),
    ...hubs.map((h) => u(`/nights/${h.slug}`, 0.8)),
  ];
}
