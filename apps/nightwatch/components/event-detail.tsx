import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, ShieldCheck, Ticket, TriangleAlert, Users } from "lucide-react";
import { lookup } from "@/lib/api";
import { calendarUrl, fmtAgo, fmtDate, fmtNight, fmtTime, rupees } from "@/lib/time";
import { cityName, genreName } from "@/lib/data/catalog";
import type { NightEvent } from "@/lib/types";
import { Poster } from "./poster";
import { TiltCard } from "./vendor/beui/tilt-card";
import { Badge, StatusBadge } from "./ui/badge";
import { BookingActions } from "./event-actions";
import { FollowButton } from "./follow-button";
import { artistLine, priceLabel } from "./event-card";
import { StickyBook } from "./sticky-book";
import { EyeMoodOnMount } from "./eye-mood";

const SOURCE_LABEL: Record<string, string> = {
  ticketing: "Ticket page",
  "venue-instagram": "Venue Instagram",
  "promoter-instagram": "Promoter Instagram",
  "artist-instagram": "Artist Instagram",
  "venue-website": "Venue website",
  "listing-site": "Listing site",
};

export function EventDetail({ e, inSheet }: { e: NightEvent; inSheet?: boolean }) {
  const venue = lookup.venue(e.venueId);
  const tour = lookup.tour(e.tourId);
  const festival = lookup.festival(e.festivalId);
  const verified = e.sources.some((s) => s.kind !== "listing-site");
  const lastChecked = e.sources.map((s) => s.checkedAt).sort().at(-1);
  const where = [e.venueName, e.area, cityName(e.city)].filter(Boolean).join(", ");
  const mapHref = venue?.geo
    ? `https://www.google.com/maps/search/?api=1&query=${venue.geo.lat},${venue.geo.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}`;

  return (
    <div className={inSheet ? "" : "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12"}>
      {/* Art */}
      {inSheet ? (
        <div className="relative h-[200px] overflow-hidden">
          <Poster title={e.title} subtitle={artistLine(e)} palette={e.palette} image={e.images[0]} size="lg" seed={Number(e.id.slice(1))} bare />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink" />
        </div>
      ) : (
        <div className="lg:sticky lg:top-20 lg:self-start">
          <TiltCard max={10} className="aspect-[5/4] rounded-xl sm:aspect-[4/5]">
            <Poster title={e.title} subtitle={artistLine(e)} palette={e.palette} image={e.images[0]} size="xl" seed={Number(e.id.slice(1))} />
          </TiltCard>
        </div>
      )}

      {/* Body */}
      <div className={inSheet ? "relative -mt-6 grid gap-6 px-5 pb-10" : "mt-6 grid gap-7 lg:mt-0"}>
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-1.5">
            <StatusBadge e={e} />
            {e.genres.map((g) => <Badge key={g}>{genreName(g)}</Badge>)}
            {tour && <Badge tone="uvline">Tour stop</Badge>}
          </div>
          <h1 className="display text-[clamp(44px,7vw,80px)]">{e.title}</h1>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[15px]">
            {e.artistIds.map((id) => {
              const a = lookup.artist(id);
              return a ? <Link key={id} href={`/artist/${a.slug}`} className="underline decoration-line underline-offset-4 hover:decoration-uv">{a.name}</Link> : null;
            })}
          </div>
        </div>

        {/* Facts: the stuff Indian listings usually bury */}
        <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-line [&>div]:bg-ink [&>div]:grid [&>div]:gap-0.5 [&>div]:px-3.5 [&>div]:py-3 gap-px">
          <div>
            <dt className="eyebrow !text-[10px]">When</dt>
            <dd className="text-sm">{fmtNight(e.startsAt)} · {fmtTime(e.startsAt)}{e.timeTentative && <span className="text-strobe"> (tbc)</span>}<span className="block text-[12px] text-smoke">{fmtDate(e.startsAt, true)}</span></dd>
          </div>
          <div>
            <dt className="eyebrow !text-[10px]">Where</dt>
            <dd className="text-sm">{venue ? <Link href={`/venue/${venue.slug}`} className="hover:text-uv">{e.venueName}</Link> : e.venueName}<a href={mapHref} target="_blank" rel="noopener noreferrer" className="block text-[12px] text-smoke hover:text-bone"><MapPin className="mr-1 inline h-3 w-3" />{e.area ? `${e.area}, ` : ""}{cityName(e.city)} · Map</a></dd>
          </div>
          <div>
            <dt className="eyebrow !text-[10px]">Cover charge</dt>
            <dd className="text-sm">{e.entry.cover ? rupees(e.entry.cover) : "None"}{e.entry.coverNote && <span className="block text-[12px] text-smoke">{e.entry.coverNote}</span>}</dd>
          </div>
          <div>
            <dt className="eyebrow !text-[10px]">Age</dt>
            <dd className="text-sm">{e.entry.minAge ? `${e.entry.minAge}+, ID checked` : "Not announced"}</dd>
          </div>
          {(e.entry.policy || e.entry.dressCode) && (
            <div className="col-span-2">
              <dt className="eyebrow !text-[10px]">Entry rules</dt>
              <dd className="text-sm">{[e.entry.policy, e.entry.dressCode && `Dress code: ${e.entry.dressCode}`].filter(Boolean).join(" · ")}</dd>
            </div>
          )}
        </dl>

        {/* Tickets */}
        <section id="tickets" className="grid scroll-mt-24 gap-3" aria-label="Tickets">
          <div className="flex items-baseline justify-between">
            <h2 className="display-wide text-lg">Tickets</h2>
            {e.status === "few-left" && <span className="font-mono text-[11px] uppercase tracking-[.1em] text-uv">Selling fast</span>}
          </div>
          <ul className="grid divide-y divide-line rounded-xl border border-line">
            {e.tiers.map((t) => (
              <li key={t.name} className="flex items-center justify-between gap-3 px-3.5 py-3">
                <div className="min-w-0">
                  <div className={t.soldOut ? "text-smoke line-through" : ""}>{t.name}</div>
                  {t.note && <div className="text-[12px] text-smoke">{t.note}</div>}
                </div>
                <div className="flex items-center gap-2 font-mono text-sm tabular-nums">
                  {t.soldOut && <Badge tone="ember">Gone</Badge>}
                  <span className={t.soldOut ? "text-smoke" : ""}>{t.price === 0 ? "Free" : rupees(t.price)}</span>
                </div>
              </li>
            ))}
          </ul>
          <BookingActions
            booking={e.booking}
            status={e.status}
            eventId={e.id}
            title={e.title}
            shareTitle={`${e.title} · ${fmtNight(e.startsAt)} at ${e.venueName}`}
            path={`/event/${e.slug}`}
            calendarHref={calendarUrl(e.title, e.startsAt, e.endsAt, where)}
            price={e.status === "sold-out" ? undefined : priceLabel(e)}
          />
          <p className="flex items-center gap-1.5 text-[12px] text-smoke"><Users className="h-3.5 w-3.5" />{e.interested.toLocaleString("en-IN")} people saved this</p>
        </section>

        {e.changes && e.changes.length > 0 && (
          <section className="grid gap-2 rounded-xl border border-dashed border-uv/50 p-3.5" aria-label="What changed">
            <div className="flex items-center gap-1.5 text-sm text-uv"><TriangleAlert className="h-4 w-4" /> What changed</div>
            {e.changes.map((c, i) => (
              <p key={i} className="text-sm text-smoke"><span className="text-bone capitalize">{c.field}</span> changed from <s>{c.from}</s> to <span className="text-strobe">{c.to}</span> · {fmtAgo(c.at)}. Followers were notified.</p>
            ))}
          </section>
        )}

        {e.description && <p className="max-w-[62ch] text-[15px] leading-relaxed text-bone/90">{e.description}</p>}

        {(tour || festival) && (
          <Link href={tour ? `/tours/${tour.slug}` : `/festivals/${festival!.slug}`} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3.5 hover:border-smoke">
            <div><div className="display-wide text-lg">{tour?.title ?? festival!.name}</div><div className="text-[13px] text-smoke">{tour ? "This night is one stop on the tour" : "This night is part of the festival"}</div></div>
            <ArrowUpRight className="h-5 w-5 text-smoke" />
          </Link>
        )}

        {/* Lineup + people to follow */}
        <section className="grid gap-2" aria-label="Lineup and organisers">
          <h2 className="display-wide text-lg">Lineup & hosts</h2>
          <ul className="grid divide-y divide-line">
            {e.artistIds.map((id) => {
              const a = lookup.artist(id);
              if (!a) return null;
              return (
                <li key={id} className="flex items-center gap-3 py-2.5">
                  <span className="h-10 w-10 flex-none rounded-full" style={{ background: `radial-gradient(circle at 30% 30%, ${a.palette[1]}, ${a.palette[0]})` }} />
                  <Link href={`/artist/${a.slug}`} className="min-w-0 flex-1"><div className="truncate font-medium">{a.name}</div><div className="text-[12px] text-smoke">Artist · {a.basedIn}</div></Link>
                  <FollowButton kind="artist" id={a.id} label={a.name} compact />
                </li>
              );
            })}
            {e.promoterIds.map((id) => {
              const p = lookup.promoter(id);
              if (!p) return null;
              return (
                <li key={id} className="flex items-center gap-3 py-2.5">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-lg display text-[13px]" style={{ background: p.palette[0], color: p.palette[1] }}>{p.name.slice(0, 2)}</span>
                  <Link href={`/promoter/${p.slug}`} className="min-w-0 flex-1"><div className="truncate font-medium">{p.name}</div><div className="text-[12px] text-smoke">Promoter</div></Link>
                  <FollowButton kind="promoter" id={p.id} label={p.name} compact />
                </li>
              );
            })}
            {venue && (
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-lg border border-line"><MapPin className="h-4 w-4 text-smoke" /></span>
                <Link href={`/venue/${venue.slug}`} className="min-w-0 flex-1"><div className="truncate font-medium">{venue.name}</div><div className="text-[12px] text-smoke">Venue · {venue.area}</div></Link>
                <FollowButton kind="venue" id={venue.id} label={venue.name} compact />
              </li>
            )}
          </ul>
        </section>

        {/* Trust: where this came from */}
        <section className="grid gap-2 border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-smoke" aria-label="Sources">
          <div className="flex items-center gap-1.5 text-bone">
            {verified ? <ShieldCheck className="h-3.5 w-3.5 text-mint" /> : <TriangleAlert className="h-3.5 w-3.5 text-strobe" />}
            {verified ? "Checked against the original listing" : "Only seen on a secondary listing so far. Details may change."}
          </div>
          {e.sources.map((s, i) => (
            <div key={i} className="flex flex-wrap gap-x-2">
              <Ticket className="h-3.5 w-3.5" />
              <span>{SOURCE_LABEL[s.kind]}:</span>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-line underline-offset-2 hover:decoration-bone">{s.name}</a>
            </div>
          ))}
          {lastChecked && <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />Last checked {fmtAgo(lastChecked)}</div>}
          <Link href={`/partners?event=${e.slug}#claim`} className="w-max text-smoke underline underline-offset-2 hover:text-bone">Something wrong? Organisers can fix it</Link>
        </section>
      </div>
      {e.status === "sold-out" && <EyeMoodOnMount mood="sleepy" />}
      {!inSheet && <StickyBook price={priceLabel(e)} when={`${fmtNight(e.startsAt)} · ${fmtTime(e.startsAt)} · ${e.venueName}`} soldOut={e.status === "sold-out"} />}
    </div>
  );
}
