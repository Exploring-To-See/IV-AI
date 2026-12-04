import { getAllUpcoming, getEvent } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { fmtDate, fmtTime } from "@/lib/time";
import { artistLine } from "@/components/event-card";
import { OG_SIZE, shareCard } from "@/lib/og";

export const size = OG_SIZE;
export const dynamicParams = false;
export const contentType = "image/png";
export const alt = "Nightwatch event";

export async function generateStaticParams() {
  return (await getAllUpcoming()).map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEvent((await params).slug);
  if (!e) return shareCard({ title: "Every night out in India" });
  return shareCard({ title: e.title, sub: artistLine(e), line: `${fmtDate(e.startsAt)} · ${fmtTime(e.startsAt)} · ${e.venueName}, ${cityName(e.city)}`, palette: e.palette });
}
