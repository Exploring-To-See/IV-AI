import Link from "next/link";
import { ArrowUpRight, ChevronRight, ShieldCheck, TriangleAlert } from "lucide-react";
import { lookup } from "@/lib/api";
import { calendarUrl, fmtAgo, fmtNight, fmtTime, nightDay, rupees, todayNight } from "@/lib/time";
import { cityName, genreName } from "@/lib/data/catalog";
import type { NightEvent } from "@/lib/types";
import { Poster } from "./poster";
import { BookingActions, DirectBooking } from "./event-actions";
import { FollowButton } from "./follow-button";
import { artistLine, priceLabel } from "./event-card";
import { EyeMoodOnMount } from "./eye-mood";
import { cn } from "@/lib/cn";

const SOURCE_LABEL: Record<string, string> = {
  ticketing: "Ticket page",
  "venue-instagram": "Venue Instagram",
  "promoter-instagram": "Promoter Instagram",
  "artist-instagram": "Artist Instagram",
  "venue-website": "Venue website",
  "listing-site": "Listing site",
};

/** One folded row (brand book: "Line-up 2 artists +", "Entry rules +"). */
function Fold({ title, hint, children, open }: { title: string; hint?: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group border-b border-line" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <span className="text-[16px] font-semibold">{title}</span>
        <span className="flex items-center gap-3 text-[13px] text-smoke">{hint}<span className="text-[22px] font-light leading-none text-bone transition group-open:rotate-45">+</span></span>
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  );
}

/** Split a title into two poster lines; a trailing number is set in the brand colour. */
function TitleLines({ title }: { title: string }) {
  const w = title.replace(/:/g, "").split(/\s+/);
  const cut = w.length < 2 ? w.length : Math.ceil(w.length / 2);
  const l1 = w.slice(0, cut).join(" "), l2 = w.slice(cut).join(" ");
  const num = /(\d+)$/.exec(l2)?.[1];
  return (
    <>
      <span className="block">{l1}</span>
      {l2 && <span className="block">{num ? <>{l2.slice(0, -num.length)}<span className="text-uv">{num}</span></> : l2}</span>}
    </>
  );
}

/**
 * Event view and booking sheet (brand book p.10 "Event"): the poster carries the title,
 * then two facts, the folded rows, and one price + Book. Nothing else up front.
 */
export function EventDetail({ e, inSheet }: { e: NightEvent; inSheet?: boolean }) {
  const venue = lookup.venue(e.venueId);
  const tour = lookup.tour(e.tourId);
  const festival = lookup.festival(e.festivalId);
  const artists = e.artistIds.map((id) => lookup.artist(id)).filter((a) => !!a);
  const promoters = e.promoterIds.map((id) => lookup.promoter(id)).filter((p) => !!p);
  const names = artists.length ? [] : e.lineup ?? [];
  const verified = e.sources.some((s) => s.kind !== "listing-site");
  const lastChecked = e.sources.map((s) => s.checkedAt).sort().at(-1);
  const where = [e.venueName, e.area, cityName(e.city)].filter(Boolean).join(", ");
  const venueTba = /^venue (to be announced|tba)|^tba$/i.test(e.venueName);
  const mapHref = venue?.geo
    ? `https://www.google.com/maps/search/?api=1&query=${venue.geo.lat},${venue.geo.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}`;
  const soldOut = e.status === "sold-out";
  const entry = e.entry.known === false ? "Not announced" : [e.entry.minAge ? `${e.entry.minAge}+` : null, e.entry.cover ? `${rupees(e.entry.cover)} cover` : e.live && e.entry.cover !== 0 ? null : "No cover"].filter(Boolean).join(" · ");

  return (
    <div className={inSheet ? "" : "pb-28 md:pb-16 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12"}>
      {/* Poster with the title on it */}
      <div className={cn("relative overflow-hidden", inSheet ? "h-[min(62vh,520px)]" : "aspect-[4/5] rounded-[8px] sm:aspect-[5/4] lg:sticky lg:top-20 lg:aspect-[4/5] lg:self-start")}>
        <Poster title={e.title} image={e.images[0]} palette={e.palette} seed={Number(e.id.slice(1)) || 0} size="xl" bare />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#08070bf2_0%,#08070b80_30%,transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div className="mb-3 flex items-center gap-2 text-[13px] font-medium">
            <span className={cn("h-2 w-2 rounded-full", nightDay(new Date(e.startsAt)) === todayNight() ? "bg-strobe" : "bg-uv")} />
            {[genreName(e.genres[0]), tour && "Tour stop", soldOut && "Sold out"].filter(Boolean).join(" · ")}
          </div>
          <h1 className="display text-[clamp(52px,9vw,104px)] leading-[.86] text-bone"><TitleLines title={e.title} /></h1>
          {e.sample && <p className="mt-3 text-[13px] text-smoke">Sample listing for the preview. Real nights for {cityName(e.city)} are on the way.</p>}
          {(artists.length > 0 || names.length > 0) && <p className="mt-3 text-[15px] text-bone/85">{artistLine(e)}</p>}
        </div>
      </div>

      <div className={cn(inSheet ? "px-5 pb-10" : "mt-2 lg:mt-0")}>
        {/* Two facts */}
        <dl className="text-[15px]">
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-4">
            <dt className="text-smoke">Doors</dt>
            <dd className="text-right font-semibold">{fmtNight(e.startsAt)} · {fmtTime(e.startsAt)}{e.timeTentative && <span className="font-normal text-smoke"> (tbc)</span>}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-4">
            <dt className="text-smoke">Venue</dt>
            <dd className="min-w-0 truncate text-right font-semibold">
              {venue ? <Link href={`/venue/${venue.slug}`} className="hover:text-uv">{e.venueName}</Link> : e.venueName}, {cityName(e.city)}
              {!venueTba && <a href={mapHref} target="_blank" rel="noopener noreferrer" className="ml-2 text-[13px] font-normal text-uv">Map</a>}
            </dd>
          </div>
        </dl>

        {/* Folded rows */}
        {(artists.length > 0 || promoters.length > 0 || names.length > 0 || e.organiser) && (
          <Fold title="Line-up" hint={`${artists.length + names.length} ${artists.length + names.length === 1 ? "artist" : "artists"}`}>
            <ul className="grid gap-1">
              {artists.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 py-1.5">
                  <Link href={`/artist/${a.slug}`} className="min-w-0 hover:text-uv"><span className="block truncate font-medium">{a.name}</span><span className="text-[12px] text-smoke">Artist · {a.basedIn}</span></Link>
                  <FollowButton kind="artist" id={a.id} label={a.name} compact />
                </li>
              ))}
              {names.map((n) => (
                <li key={n} className="py-1.5"><span className="block truncate font-medium">{n}</span><span className="text-[12px] text-smoke">Artist</span></li>
              ))}
              {e.organiser && promoters.length === 0 && (
                <li className="py-1.5"><span className="block truncate font-medium">{e.organiser}</span><span className="text-[12px] text-smoke">Organiser</span></li>
              )}
              {promoters.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-1.5">
                  <Link href={`/promoter/${p.slug}`} className="min-w-0 hover:text-uv"><span className="block truncate font-medium">{p.name}</span><span className="text-[12px] text-smoke">Promoter</span></Link>
                  <FollowButton kind="promoter" id={p.id} label={p.name} compact />
                </li>
              ))}
            </ul>
          </Fold>
        )}

        <Fold title="Entry rules" hint={entry}>
          <ul className="grid gap-2 text-[14px] text-bone/90">
            {e.entry.known === false && <li>Not announced by the organiser. Check the listing before you go.</li>}
            {e.entry.minAge && <li>{e.entry.minAge}+ with valid ID</li>}
            {e.entry.known !== false && !(e.live && e.entry.cover === undefined) && <li>{e.entry.cover ? `${rupees(e.entry.cover)} cover at the door${e.entry.coverNote ? ` (${e.entry.coverNote.toLowerCase()})` : ""}` : "No cover charge"}</li>}
            {e.entry.policy && <li>{e.entry.policy}</li>}
            {e.entry.dressCode && <li>Dress code: {e.entry.dressCode}</li>}
          </ul>
        </Fold>

        {e.tiers.length > 1 && (
          <Fold title="Tickets" hint={`${e.tiers.length} tiers`}>
            <ul className="grid gap-2 text-[14px]">
              {e.tiers.map((t) => (
                <li key={t.name} className="flex items-baseline justify-between gap-3">
                  <span className={t.soldOut ? "text-smoke line-through" : ""}>{t.name}{t.note && <span className="text-smoke"> · {t.note}</span>}</span>
                  <span className={cn("flex-none tabular-nums", t.soldOut && "text-smoke")}>{t.soldOut ? "Gone" : t.price === 0 ? "Free" : rupees(t.price)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4"><DirectBooking booking={e.booking} /></div>
          </Fold>
        )}

        {(e.description || tour || festival || e.changes?.length) && (
          <Fold title="About the night">
            <div className="grid gap-3 text-[14px] leading-relaxed text-bone/90">
              {e.changes?.map((c, i) => (
                <p key={i} className="flex gap-2 text-strobe"><TriangleAlert className="mt-0.5 h-4 w-4 flex-none" /><span><span className="capitalize">{c.field}</span> changed from <s className="text-smoke">{c.from}</s> to {c.to} · {fmtAgo(c.at)}</span></p>
              ))}
              {e.description && <p className="max-w-[62ch]">{e.description}</p>}
              {(tour || festival) && (
                <Link href={tour ? `/tours/${tour.slug}` : `/festivals/${festival!.slug}`} className="inline-flex items-center gap-1 text-uv hover:underline">
                  {tour ? `Part of ${tour.title}` : `Part of ${festival!.name}`}<ChevronRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </Fold>
        )}

        <Fold title="Sources" hint={verified ? "Checked" : "Unconfirmed"}>
          <div className="grid gap-2 text-[13px] text-smoke">
            <p className="flex items-center gap-1.5 text-bone">
              {verified ? <ShieldCheck className="h-4 w-4 text-mint" /> : <TriangleAlert className="h-4 w-4 text-strobe" />}
              {verified ? "Checked against the original listing" : "Only seen on a secondary listing so far. Details may change."}
            </p>
            {e.sources.map((s, i) => (
              <p key={i}>{SOURCE_LABEL[s.kind]}: <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-line underline-offset-2 hover:decoration-bone">{s.name}</a></p>
            ))}
            {lastChecked && <p>Last checked {fmtAgo(lastChecked)}</p>}
            <Link href={`/partners?event=${e.slug}#claim`} className="inline-flex w-max items-center gap-1 hover:text-bone">Something wrong? Organisers can fix it<ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
        </Fold>

        {/* One price, one Book */}
        <section id="tickets" aria-label="Book" className={cn("scroll-mt-24 pt-6", !inSheet && "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-[calc(64px+env(safe-area-inset-bottom,0px))] max-lg:z-30 max-lg:border-t max-lg:border-line max-lg:bg-ink/95 max-lg:px-4 max-lg:pb-3 max-lg:pt-3 max-lg:backdrop-blur md:max-lg:bottom-0")}>
          <BookingActions
            booking={e.booking}
            status={e.status}
            eventId={e.id}
            title={e.title}
            shareTitle={`${e.title} · ${fmtNight(e.startsAt)} at ${e.venueName}`}
            path={`/event/${e.slug}`}
            calendarHref={calendarUrl(e.title, e.startsAt, e.endsAt, where)}
            price={soldOut ? undefined : priceLabel(e)}
          />
        </section>
      </div>
      {soldOut && <EyeMoodOnMount mood="sleepy" />}
    </div>
  );
}
