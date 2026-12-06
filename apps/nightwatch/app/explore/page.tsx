import type { Metadata } from "next";
import { getAllUpcoming, getFestivals, getGenres, getTours, lookup } from "@/lib/api";
import { fmtNight, fmtRange, fmtTime } from "@/lib/time";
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
  const nights = all.slice(0, 80).map((e) => ({
    slug: e.slug, title: e.title, city: e.city, genres: e.genres, image: e.images[0],
    kicker: `${genres.find((g) => g.slug === e.genres[0])?.name ?? ""} · ${fmtNight(e.startsAt)} · ${fmtTime(e.startsAt)}`,
  }));
  const tourRows = tours.map((t) => ({ href: `/tours/${t.slug}`, title: lookup.artist(t.artistId)?.name ?? t.title, kicker: `India tour · ${t.stops.length} cities` }));
  const festRows = festivals.map((f) => ({ href: `/festivals/${f.slug}`, title: f.name, kicker: `${cityName(f.city)} · ${fmtRange(f.startDate, f.endDate)}` }));
  return <ExploreView nights={nights} genres={genres} tours={tourRows} festivals={festRows} />;
}
