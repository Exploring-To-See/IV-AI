import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllUpcoming, getEvent, getEvents, lookup } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { fmtNight, fmtTime } from "@/lib/time";
import { EventDetail } from "@/components/event-detail";
import { Rail } from "@/components/rail";
import { EventCard } from "@/components/event-card";
import { eventJsonLd, JsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getAllUpcoming()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  if (!e) return {};
  const artists = e.artistIds.map((id) => lookup.artist(id)?.name).filter(Boolean).join(", ");
  return {
    title: `${e.title} at ${e.venueName}, ${cityName(e.city)}`,
    description: `${fmtNight(e.startsAt)} ${fmtTime(e.startsAt)} · ${artists}. Tickets, cover charge, entry rules and lineup.`,
    alternates: { canonical: `/event/${e.slug}` },
  };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEvent((await params).slug);
  if (!e) notFound();
  const more = (await getEvents({ city: e.city, when: "month" })).filter((x) => x.id !== e.id).slice(0, 8);
  return (
    <div className="gutter mx-auto max-w-[1320px] pt-6">
      <JsonLd data={eventJsonLd(e)} />
      <nav aria-label="Breadcrumb" className="mb-5 flex gap-2 font-mono text-[11px] uppercase tracking-[.1em] text-smoke">
        <Link href={`/${e.city}`} className="hover:text-bone">{cityName(e.city)}</Link><span>/</span><span className="truncate text-bone">{e.title}</span>
      </nav>
      <EventDetail e={e} />
      {more.length > 0 && (
        <Rail title={`More in ${cityName(e.city)}`} href={`/${e.city}`} className="mt-16">
          {more.map((x) => <EventCard key={x.id} e={x} className="w-[220px] flex-none snap-start" />)}
        </Rail>
      )}
    </div>
  );
}
