import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getArtist, getArtists, getEventsForArtist, getToursForArtist, lookup } from "@/lib/api";
import { genreName, cityName } from "@/lib/data/catalog";
import { fmtDayMonth } from "@/lib/time";
import { Profile } from "@/components/profile";
import { SectionHead } from "@/components/rail";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getArtists()).map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await getArtist((await params).slug);
  if (!a) return {};
  return { title: `${a.name}: India tour dates & upcoming gigs`, description: `${a.name} upcoming shows in India, tour dates by city, tickets and lineups. Follow to get alerts.`, alternates: { canonical: `/artist/${a.slug}` } };
}

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArtist((await params).slug);
  if (!a) notFound();
  const [events, tours] = await Promise.all([getEventsForArtist(a.id), getToursForArtist(a.id)]);
  return (
    <Profile kind="artist" id={a.id} name={a.name} eyebrow={`Artist · ${a.genres.map(genreName).join(" / ")}`} palette={a.palette} followers={a.followers} instagram={a.instagram} about={a.bio} facts={[["Based in", a.basedIn], ["Plays", a.genres.map(genreName).join(", ")]]} events={events}>
      {tours.map((t) => (
        <section key={t.id} className="grid gap-3">
          <SectionHead title={t.title} note={`${t.stops.length} cities`} href={`/tours/${t.slug}`} linkLabel="Tour page" />
          <ul className="grid divide-y divide-line">
            {t.stops.map((s) => {
              const d = fmtDayMonth(s.date);
              return (
                <li key={s.city} className="grid grid-cols-[56px_1fr_auto] items-center gap-3 py-3">
                  <div className="display text-[26px] leading-none">{d.day}<span className="block font-mono text-[10px] font-normal text-smoke">{d.mon}</span></div>
                  <div className="font-medium">{cityName(s.city)}</div>
                  {s.eventId ? <Link href={`/event/${lookup.event(s.eventId)?.slug}`} className="inline-flex h-10 items-center gap-1 text-[13px] text-uv">Tickets<ArrowRight className="h-3.5 w-3.5" /></Link> : <span className="text-[13px] text-smoke">Details soon</span>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Profile>
  );
}
