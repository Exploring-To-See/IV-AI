import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { labNights } from "@/lib/lab/nights";
import { Atlas } from "@/components/lab/atlas";
import { getArtists, getEvents, getPromoters, getVenues } from "@/lib/api";
import { CITIES, cityName } from "@/lib/data/catalog";
import { Panel, Row } from "@/components/row";
import { fmtNight } from "@/lib/time";
import type { CitySlug } from "@/lib/types";

export const metadata: Metadata = { title: "Search", robots: { index: false } };


export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; city?: string }> }) {
  const { q = "", city } = await searchParams;
  const query = q.trim();
  // No query: Search opens on the Atlas, India at night with every party on it.
  if (!query) return <Atlas nights={await labNights()} mode="search" />;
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
      <h2 className="sr-only">Results for {query}</h2>
      <form action="/search" role="search" className="flex items-center gap-3 border-b-2 border-bone/80 focus-within:border-uv">
        <Search className="h-5 w-5 flex-none text-smoke" />
        <input name="q" defaultValue={query} autoFocus placeholder="Artist, venue, area or genre" aria-label="Search" className="h-14 min-w-0 flex-1 bg-transparent text-[19px] outline-none placeholder:text-smoke" />
        {c && <input type="hidden" name="city" value={c} />}
      </form>

      <p className="mt-4 text-[14px] text-smoke">{total} {total === 1 ? "result" : "results"}{c ? ` in ${cityName(c)}` : " across India"}</p>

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
