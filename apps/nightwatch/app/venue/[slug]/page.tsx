import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventsForVenue, getVenue, getVenues } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { rupees } from "@/lib/time";
import { Profile } from "@/components/profile";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getVenues()).map((v) => ({ slug: v.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = await getVenue((await params).slug);
  if (!v) return {};
  return { title: `${v.name}, ${v.area}: events, entry & cover charge`, description: `Upcoming nights at ${v.name} in ${v.area}, ${cityName(v.city)}. Entry rules, cover charge, dress code and how to book.`, alternates: { canonical: `/venue/${v.slug}` } };
}

export default async function VenuePage({ params }: { params: Promise<{ slug: string }> }) {
  const v = await getVenue((await params).slug);
  if (!v) notFound();
  const events = await getEventsForVenue(v.id);
  const u = v.usualEntry ?? {};
  const facts: [string, string][] = [
    ["Area", `${v.area}, ${cityName(v.city)}`],
    ["Type", v.kind[0].toUpperCase() + v.kind.slice(1)],
    ...(v.capacity ? [["Capacity", `~${v.capacity.toLocaleString("en-IN")}`] as [string, string]] : []),
    ["Age", u.minAge ? `${u.minAge}+` : "Not listed"],
    ["Usual cover", u.cover ? rupees(u.cover) : "None listed"],
    ...(u.policy ? [["Entry", u.policy] as [string, string]] : []),
    ...(u.dressCode ? [["Dress code", u.dressCode] as [string, string]] : []),
    ...(v.phone ? [["Bookings", v.phone] as [string, string]] : []),
  ];
  return <Profile kind="venue" id={v.id} name={v.name} eyebrow={`Venue · ${v.area}, ${cityName(v.city)}`} palette={v.palette} followers={v.followers} instagram={v.instagram} claimed={v.claimed} facts={facts} events={events} />;
}
