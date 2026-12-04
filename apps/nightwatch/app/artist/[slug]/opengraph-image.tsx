import { getArtist, getArtists, getEventsForArtist } from "@/lib/api";
import { genreName } from "@/lib/data/catalog";
import { OG_SIZE, shareCard } from "@/lib/og";

export const size = OG_SIZE;
export const dynamicParams = false;
export const contentType = "image/png";
export const alt = "Artist on Nightwatch";

export async function generateStaticParams() {
  return (await getArtists()).map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArtist((await params).slug);
  if (!a) return shareCard({ title: "Every night out in India" });
  const n = (await getEventsForArtist(a.id)).length;
  return shareCard({ title: a.name, sub: `${a.genres.map(genreName).join(" / ")} · ${a.basedIn}`, line: n ? `${n} upcoming ${n === 1 ? "night" : "nights"} in India` : "Follow for India dates", palette: a.palette });
}
