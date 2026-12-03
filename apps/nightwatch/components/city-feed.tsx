import Link from "next/link";
import { getEvents, getGenreCounts, getGenres, getPromoters, getTours, getVenues, lookup } from "@/lib/api";
import { fmtDate, fmtNight, nightDay } from "@/lib/time";
import type { City, EventFilters, Genre, NightEvent } from "@/lib/types";
import { EventCard } from "./event-card";
import { FilterBar } from "./filter-bar";
import { Poster } from "./poster";
import { TiltCard } from "./vendor/beui/tilt-card";
import { Badge } from "./ui/badge";
import { SectionHead } from "./rail";
import { FollowButton } from "./follow-button";
import { JsonLd, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { Fragment, Suspense } from "react";

function groupByNight(list: NightEvent[]) {
  const groups = new Map<number, NightEvent[]>();
  for (const e of list) {
    const d = nightDay(new Date(e.startsAt));
    groups.set(d, [...(groups.get(d) ?? []), e]);
  }
  return [...groups.entries()];
}

export async function CityFeed({ city, genre, search }: { city: City; genre?: Genre; search: Record<string, string | undefined> }) {
  const when = (search.when as EventFilters["when"]) ?? "month";
  const filters: EventFilters = { city: city.slug, genre: genre?.slug, when, area: search.area, noCover: search.nocover === "1" };
  const [list, counts, genres, monthAll, venues, promoters, tours] = await Promise.all([
    getEvents(filters),
    getGenreCounts(city.slug),
    getGenres(),
    getEvents({ city: city.slug, when: "month" }),
    getVenues(city.slug),
    getPromoters(),
    getTours(),
  ]);
  const featured = monthAll.filter((e) => e.featured || e.pick).slice(0, 3);
  const tonight = monthAll.filter((e) => fmtNight(e.startsAt) === "Tonight").length;
  const cityTours = tours.filter((t) => t.stops.some((s) => s.city === city.slug));
  const cityPromoters = promoters.filter((p) => p.cities.includes(city.slug));
  const heading = genre ? `${genre.name} in ${city.name}` : `Tonight in ${city.name}`;

  return (
    <div className="gutter mx-auto max-w-[1320px]">
      <JsonLd data={itemListJsonLd(heading, list)} />
      <JsonLd data={breadcrumbJsonLd([["Nightwatch", "/"], [city.name, `/${city.slug}`], ...(genre ? [[genre.name, `/${city.slug}/${genre.slug}`] as [string, string]] : [])])} />

      {/* Hero */}
      <section className="grid gap-6 pb-6 pt-8 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-10 md:pt-12">
        <div className="grid gap-4 animate-rise">
          <h1 className="display text-[clamp(56px,10vw,128px)]">
            {genre ? <>{genre.name}<br />in <span className="text-strobe">{city.name}</span></> : <>Tonight in<br /><span className="text-strobe">{city.name}</span></>}
          </h1>
          <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[.1em] text-strobe"><span className="h-2 w-2 rounded-full bg-strobe animate-pulse-dot" />{fmtDate(new Date().toISOString(), true)}</p>
          <p className="max-w-[50ch] text-smoke">
            {city.tagline} <span className="text-bone">{tonight === 0 ? "Nothing listed for tonight yet" : `${tonight} ${tonight === 1 ? "night" : "nights"} tonight`}, {monthAll.length} this month</span>, from {venues.length + cityPromoters.length} venues and crews we check every day.
          </p>
          <FollowButton kind="city" id={city.slug} label={city.name} text={[`Get the weekly ${city.name} digest`, "Digest on"]} className="w-max" />
        </div>
        {featured[0] && (
          <TiltCard max={8} className="rounded-xl">
          <Link href={`/event/${featured[0].slug}`} scroll={false} className="group relative block aspect-[4/3] overflow-hidden rounded-xl md:aspect-[5/4]">
            <Poster title={featured[0].title} palette={featured[0].palette} size="lg" seed={Number(featured[0].id.slice(1))} image={featured[0].images[0]} />
            <div className="absolute inset-x-0 bottom-0 grid gap-1.5 bg-gradient-to-b from-transparent via-ink/80 to-ink p-4 pt-16">
              <Badge tone={featured[0].featured ? "uv" : "mint"}>{featured[0].featured ? "Featured" : "Our pick"}</Badge>
              <div className="display-wide text-2xl">{featured[0].title}</div>
              <div className="text-[13px] text-smoke">{fmtNight(featured[0].startsAt)} · {featured[0].venueName} · {featured[0].artistIds.map((id) => lookup.artist(id)?.name).join(", ")}</div>
            </div>
          </Link>
          </TiltCard>
        )}
      </section>

      <Suspense fallback={<div className="h-[104px] border-b border-line" />}>
        <FilterBar city={city.slug} genres={genres} counts={counts} activeGenre={genre?.slug} areas={city.areas} />
      </Suspense>

      {/* Nights, grouped by date */}
      <div className="grid gap-12 pt-8">
        {list.length === 0 ? (
          <div className="grid justify-items-start gap-3 rounded-xl border border-dashed border-line p-8">
            <div className="display-wide text-2xl">Nothing matches that yet</div>
            <p className="text-smoke">Try a wider date range, or follow {city.name} and we'll tell you when new nights land.</p>
            <Link href={`/${city.slug}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-smoke">Clear filters</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {groupByNight(list).map(([day, evs]) => (
              <Fragment key={day}>
                {/* Date tile: sits in the wall like a flyer, so sparse days don't leave empty rows */}
                <h2 className="@container relative flex aspect-[4/5] max-w-full flex-col justify-between border-t-2 border-strobe pt-3">
                  <span className="display text-[clamp(26px,21cqw,64px)] text-bone">{fmtNight(evs[0].startsAt).split(" ").map((w, i) => <span key={i} className="block">{w}</span>)}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[.1em] text-smoke">{fmtDate(evs[0].startsAt)} · {evs.length} {evs.length === 1 ? "night" : "nights"}</span>
                </h2>
                {evs.map((e) => <EventCard key={e.id} e={e} />)}
              </Fragment>
            ))}
          </div>
        )}
      </div>

      {/* Tours stopping here */}
      {cityTours.length > 0 && (
        <section className="mt-20 grid gap-4">
          <SectionHead title={`Tours coming to ${city.name}`} href="/tours" linkLabel="All tours" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cityTours.map((t) => {
              const a = lookup.artist(t.artistId)!;
              const stop = t.stops.find((s) => s.city === city.slug)!;
              return (
                <Link key={t.id} href={`/tours/${t.slug}`} className="flex items-center gap-4 rounded-xl border border-line p-4 hover:border-smoke">
                  <span className="h-14 w-14 flex-none rounded-full" style={{ background: `radial-gradient(circle at 30% 30%, ${a.palette[1]}, ${a.palette[0]})` }} />
                  <div className="min-w-0"><div className="display-wide truncate text-lg">{a.name}</div><div className="text-[13px] text-smoke">{fmtDate(stop.date)} · {stop.eventId ? "Tickets live" : "Details soon"}</div></div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Venues & crews */}
      <section className="mt-20 grid gap-4">
        <SectionHead title={`${city.name} venues & crews`} note="Follow to hear about their next night first" />
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {[...venues.map((v) => ({ kind: "venue" as const, id: v.id, name: v.name, sub: `${v.kind} · ${v.area}`, href: `/venue/${v.slug}`, pal: v.palette })),
            ...cityPromoters.map((p) => ({ kind: "promoter" as const, id: p.id, name: p.name, sub: "Promoter", href: `/promoter/${p.slug}`, pal: p.palette }))].map((x) => (
            <div key={x.kind + x.id} className="flex items-center gap-3 border-b border-line py-3">
              <span className="display grid h-11 w-11 flex-none place-items-center rounded-lg text-[14px]" style={{ background: x.pal[0], color: x.pal[1] }}>{x.name.slice(0, 2)}</span>
              <Link href={x.href} className="min-w-0 flex-1"><div className="truncate font-medium">{x.name}</div><div className="text-[12px] capitalize text-smoke">{x.sub}</div></Link>
              <FollowButton kind={x.kind} id={x.id} label={x.name} compact />
            </div>
          ))}
        </div>
      </section>

      {/* SEO: genre links for this city */}
      <nav className="mt-16 flex flex-wrap gap-2" aria-label={`Genres in ${city.name}`}>
        {genres.map((g) => (
          <Link key={g.slug} href={`/${city.slug}/${g.slug}`} className="rounded-full border border-line px-3 py-1.5 text-[12px] text-smoke hover:text-bone">{g.name} in {city.name}</Link>
        ))}
      </nav>
    </div>
  );
}
