import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getArtists, getEvents, getPromoters, getVenues } from "@/lib/api";
import { CITIES, GENRES, cityName } from "@/lib/data/catalog";
import { Panel, Row } from "@/components/row";
import { fmtNight } from "@/lib/time";
import type { CitySlug } from "@/lib/types";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

const TRY = ["techno", "Bandra", "rooftop", "free entry", "Desi Drop", "Goa"];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; city?: string }> }) {
  const { q = "", city } = await searchParams;
  const query = q.trim();
  const ql = query.toLowerCase();
  const c = CITIES.find((x) => x.slug === city)?.slug as CitySlug | undefined;
  const freeOnly = ql === "free entry" || ql === "free";
  const [events, artists, venues, promoters] = await Promise.all([
    query ? (freeOnly ? getEvents({ city: c, free: true }) : getEvents({ city: c, q: query })) : Promise.resolve([]),
    getArtists(), getVenues(), getPromoters(),
  ]);
  const a = query ? artists.filter((x) => x.name.toLowerCase().includes(ql) || x.genres.some((g) => g.includes(ql))) : [];
  const v = query ? venues.filter((x) => (x.name + x.area + x.kind).toLowerCase().includes(ql) && (!c || x.city === c)) : [];
  const p = query ? promoters.filter((x) => x.name.toLowerCase().includes(ql)) : [];
  const total = events.length + a.length + v.length + p.length;

  return (
    <Panel place={c ? cityName(c) : "All India"} title="Search">
      <h2 className="sr-only">{query ? `Results for ${query}` : "Search Nightwatch"}</h2>
      <form action="/search" role="search" className="flex items-center gap-3 border-b-2 border-bone/80 focus-within:border-uv">
        <Search className="h-5 w-5 flex-none text-smoke" />
        <input name="q" defaultValue={query} autoFocus placeholder="Artist, venue, area or genre" aria-label="Search" className="h-14 min-w-0 flex-1 bg-transparent text-[19px] outline-none placeholder:text-smoke" />
        {c && <input type="hidden" name="city" value={c} />}
      </form>

      {!query && (
        <>
          <div className="mt-5 flex flex-wrap gap-2">{TRY.map((t) => <Link key={t} href={`/search?q=${encodeURIComponent(t)}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-smoke">{t}</Link>)}</div>
          <ul className="mt-8 divide-y divide-line border-t border-line">
            {GENRES.map((g) => (
              <li key={g.slug}><Link href={`/${c ?? "mumbai"}/${g.slug}`} className="group flex items-center justify-between py-4">
                <span className="display text-[32px] leading-none group-hover:text-uv">{g.name}</span><ArrowRight className="h-4 w-4 text-smoke group-hover:text-uv" />
              </Link></li>
            ))}
          </ul>
        </>
      )}

      {query && <p className="mt-4 text-[14px] text-smoke">{total} {total === 1 ? "result" : "results"}{c ? ` in ${cityName(c)}` : " across India"}</p>}

      {total > 0 && (
        <ul className="mt-2 divide-y divide-line">
          {events.map((e) => <li key={e.id}><Row href={`/event/${e.slug}`} sheet title={e.title} image={e.images[0]} kicker={`${fmtNight(e.startsAt)} · ${e.venueName}${c ? "" : `, ${cityName(e.city)}`}`} /></li>)}
          {[...a.map((x) => ({ k: "Artist", n: x.name, h: `/artist/${x.slug}` })),
            ...p.map((x) => ({ k: "Promoter", n: x.name, h: `/promoter/${x.slug}` })),
            ...v.map((x) => ({ k: `Venue · ${x.area}`, n: x.name, h: `/venue/${x.slug}` }))].map((x) => <li key={x.h}><Row href={x.h} title={x.n} kicker={x.k} /></li>)}
        </ul>
      )}

      {query && total === 0 && (
        <div className="mt-6 grid gap-2">
          <p className="text-smoke">Nothing yet. Know the night? Tell us and we&apos;ll add it.</p>
          <Link href="/partners#list" className="inline-flex w-max items-center gap-1 text-sm text-uv hover:underline">Suggest a night<ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      )}
    </Panel>
  );
}
