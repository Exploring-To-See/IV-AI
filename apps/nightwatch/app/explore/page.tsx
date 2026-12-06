import type { Metadata } from "next";
import { getAllUpcoming, getFestivals, getGenres, getTours, liveCities, lookup } from "@/lib/api";
import { fmtNight, fmtRange, fmtTime, isWeekendNight, nightDay, todayNight } from "@/lib/time";
import { cityName } from "@/lib/data/catalog";
import { ExploreView } from "@/components/explore-view";

export const metadata: Metadata = {
  title: "Explore nights, tours and festivals",
  description: "Every club night, DJ set, artist tour and festival across India, by genre and city.",
  alternates: { canonical: "/explore" },
};
export const revalidate = 3600;

export default async function Explore() {
  const [all, genres, tours, festivals] = await Promise.all([getAllUpcoming(), getGenres(), getTours(), getFestivals()]);
  const today = todayNight();
  const nights = all.slice(0, 80).map((e) => {
    const d = nightDay(new Date(e.startsAt)) - today;
    return {
      slug: e.slug, title: e.title, city: e.city, genres: e.genres, image: e.images[0], palette: e.palette, seed: Number(e.id.slice(1)) || 0,
      genre: genres.find((g) => g.slug === e.genres[0])?.name ?? "",
      when: d === 0 ? fmtTime(e.startsAt) : `${fmtNight(e.startsAt)} · ${fmtTime(e.startsAt)}`,
      tonight: d === 0, weekend: d <= 7 && isWeekendNight(e.startsAt),
    };
  });
  // Tours and festivals are still sample data; say so once real nights are showing.
  const s = liveCities().size ? "Sample · " : "";
  const wide = [
    ...tours.map((t) => ({ href: `/tours/${t.slug}`, title: lookup.artist(t.artistId)?.name ?? t.title, label: `${s}India tour`, meta: `${t.stops.length} cities`, palette: t.palette, cities: t.stops.map((s) => s.city) })),
    ...festivals.map((f) => ({ href: `/festivals/${f.slug}`, title: f.name, label: `${s}Festival · ${cityName(f.city)}`, meta: fmtRange(f.startDate, f.endDate), palette: f.palette, cities: [f.city] })),
  ];
  return <ExploreView nights={nights} genres={genres} wide={wide} />;
}
