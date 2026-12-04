import { getTour, getTours, lookup } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { OG_SIZE, shareCard } from "@/lib/og";

export const size = OG_SIZE;
export const dynamicParams = false;
export const contentType = "image/png";
export const alt = "India tour on Nightwatch";

export async function generateStaticParams() {
  return (await getTours()).map((t) => ({ slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getTour((await params).slug);
  if (!t) return shareCard({ title: "Touring India" });
  const artist = lookup.artist(t.artistId)?.name ?? t.title;
  const cities = [...new Set(t.stops.map((s) => cityName(s.city)))];
  return shareCard({ title: `${artist}: India tour`, sub: cities.join(" · "), line: `${t.stops.length} ${t.stops.length === 1 ? "city" : "cities"} · follow for new dates`, palette: t.palette });
}
