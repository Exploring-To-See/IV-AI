import { getCities, getCity, getEvents } from "@/lib/api";
import { OG_SIZE, shareCard } from "@/lib/og";
import type { CitySlug, Palette } from "@/lib/types";

export const size = OG_SIZE;
export const dynamicParams = false;
export const contentType = "image/png";
export const alt = "Nightlife in this city on Nightwatch";

export async function generateStaticParams() {
  return (await getCities()).map((c) => ({ city: c.slug }));
}

const UV: Palette = ["#0e1430", "#ff5938", "#f4f0e7"];

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const c = await getCity((await params).city);
  if (!c) return shareCard({ title: "Every night out in India", palette: UV });
  const week = await getEvents({ city: c.slug as CitySlug, when: "week" });
  return shareCard({ title: `Tonight in ${c.name}`, sub: c.tagline, line: `${week.length} ${week.length === 1 ? "night" : "nights"} this week`, palette: week[0]?.palette ?? UV });
}
