import { getFestival, getFestivals } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { fmtRange } from "@/lib/time";
import { OG_SIZE, shareCard } from "@/lib/og";

export const size = OG_SIZE;
export const dynamicParams = false;
export const contentType = "image/png";
export const alt = "Music festival on Nightwatch";

export async function generateStaticParams() {
  return (await getFestivals()).map((f) => ({ slug: f.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const f = await getFestival((await params).slug);
  if (!f) return shareCard({ title: "Festivals in India" });
  return shareCard({ title: f.name, sub: `${f.location}, ${cityName(f.city)}`, line: fmtRange(f.startDate, f.endDate), palette: f.palette });
}
