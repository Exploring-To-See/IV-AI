import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTour, getTours, liveCities, lookup } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { fmtDayMonth, fmtTime } from "@/lib/time";
import { FollowButton } from "@/components/follow-button";
import { priceLabel } from "@/components/event-card";
import { Badge } from "@/components/ui/badge";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getTours()).map((t) => ({ slug: t.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = await getTour((await params).slug);
  if (!t) return {};
  const a = lookup.artist(t.artistId)!;
  return { title: `${a.name} India tour: dates, cities & tickets`, description: `${a.name} is playing ${t.stops.map((s) => cityName(s.city)).join(", ")}. Dates, venues and tickets for every stop.`, alternates: { canonical: `/tours/${t.slug}` } };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getTour((await params).slug);
  if (!t) notFound();
  const a = lookup.artist(t.artistId)!;
  const promoter = t.promoterId ? lookup.promoter(t.promoterId) : undefined;
  return (
    <div>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grain absolute inset-0 -z-10" aria-hidden style={{ background: `radial-gradient(80% 120% at 75% 10%, ${t.palette[1]}88, transparent 60%), linear-gradient(180deg, ${t.palette[0]}, var(--color-ink))` }} />
        <div className="gutter mx-auto grid max-w-[1320px] gap-5 pb-8 pt-16 md:pt-28">
          <h1 className="display text-[clamp(60px,12vw,170px)]">{a.name}</h1>
          {liveCities().size > 0 && <p className="mt-3 text-[13px] text-smoke">Sample tour for the preview. Real nights are in the city views.</p>}
          <p className="text-bone/85">India tour, {t.stops.length} cities{promoter ? `, presented by ${promoter.name}` : ""}.</p>
          <div className="flex flex-wrap items-center gap-3">
            <FollowButton kind="tour" id={t.id} label={a.name} text={["Alert me for new cities", "Tour alerts on"]} />
            <Link href={`/artist/${a.slug}`} className="inline-flex h-10 items-center text-sm text-bone/85 underline underline-offset-4 hover:text-bone">Artist page</Link>
          </div>
        </div>
      </section>
      <div className="gutter mx-auto max-w-[900px] pt-8">
        <ol className="grid">
          {t.stops.map((s) => {
            const d = fmtDayMonth(s.date);
            const e = lookup.event(s.eventId);
            return (
              <li key={s.city} className="grid grid-cols-[64px_1fr_auto] items-center gap-4 border-b border-line py-5 sm:grid-cols-[88px_1fr_auto]">
                <div className="display text-[40px] sm:text-[52px]">{d.day}<span className="block font-mono text-[11px] font-normal tracking-[.1em] text-smoke">{d.dow} · {d.mon}</span></div>
                <div className="min-w-0">
                  <div className="display-wide text-2xl">{cityName(s.city)}</div>
                  <div className="truncate text-sm text-smoke">{e ? `${e.venueName} · ${fmtTime(e.startsAt)} · ${priceLabel(e)}` : "Venue and tickets not announced yet"}</div>
                </div>
                {e ? (
                  e.status === "announced" ? <Badge>Tickets soon</Badge> :
                  <Link href={`/event/${e.slug}`} scroll={false} className="rounded-full bg-bone px-4 py-2 text-sm font-medium text-ink">Tickets</Link>
                ) : (
                  <FollowButton kind="tour" id={t.id} label={a.name} compact text={["Alert me", "Alerts on"]} />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
