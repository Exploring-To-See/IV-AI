import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getArtists, getEvents, getPromoters, getVenues } from "@/lib/api";
import { CITIES, GENRES, cityName } from "@/lib/data/catalog";
import { EventRow } from "@/components/event-card";
import { SectionHead } from "@/components/rail";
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
    <div className="gutter mx-auto grid max-w-[960px] grid-cols-[minmax(0,1fr)] gap-8 pt-8">
      <h1 className="sr-only">{query ? `Search results for ${query}` : "Search Nightwatch"}</h1>
      <form action="/search" className="flex items-center gap-3 rounded-2xl border border-line bg-slab px-4 focus-within:border-uv" role="search">
        <Search className="h-5 w-5 flex-none text-smoke" />
        <input name="q" defaultValue={query} autoFocus placeholder="Artist, venue, promoter, area or genre" aria-label="Search" className="h-14 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-smoke" />
        <select name="city" defaultValue={c ?? ""} aria-label="City" className="h-9 w-[104px] flex-none rounded-full border border-line bg-ink px-3 text-[13px]">
          <option value="">All India</option>
          {CITIES.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
        </select>
      </form>

      {!query && (
        <div className="grid gap-8">
          <div className="grid gap-3">
            <h2 className="display-wide text-lg">Try</h2>
            <div className="flex flex-wrap gap-2">{TRY.map((t) => <Link key={t} href={`/search?q=${encodeURIComponent(t)}`} className="rounded-full border border-line px-3.5 py-2 text-sm hover:border-smoke">{t}</Link>)}</div>
          </div>
          <div className="grid gap-3">
            <h2 className="display-wide text-lg">Browse by genre</h2>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              {GENRES.map((g) => <Link key={g.slug} href={`/${c ?? "mumbai"}/${g.slug}`} className="display bg-ink p-4 text-[30px] hover:bg-slab hover:text-strobe">{g.name}</Link>)}
            </div>
          </div>
        </div>
      )}

      {query && (
        <p className="text-smoke">{total} {total === 1 ? "result" : "results"} for <b className="text-bone">“{query}”</b>{c ? ` in ${cityName(c)}` : " across India"}</p>
      )}

      {(a.length > 0 || p.length > 0 || v.length > 0) && (
        <section className="grid gap-3">
          <SectionHead title="People & places" />
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {[...a.map((x) => ({ k: "Artist", n: x.name, h: `/artist/${x.slug}`, pal: x.palette })),
              ...p.map((x) => ({ k: "Promoter", n: x.name, h: `/promoter/${x.slug}`, pal: x.palette })),
              ...v.map((x) => ({ k: `Venue · ${x.area}`, n: x.name, h: `/venue/${x.slug}`, pal: x.palette }))].map((x) => (
              <li key={x.h}><Link href={x.h} className="flex items-center gap-3 border-b border-line py-3 hover:text-uv">
                <span className="h-9 w-9 flex-none rounded-full" style={{ background: `radial-gradient(circle at 30% 30%, ${x.pal[1]}, ${x.pal[0]})` }} />
                <span className="min-w-0"><span className="block truncate font-medium">{x.n}</span><span className="text-[12px] text-smoke">{x.k}</span></span>
              </Link></li>
            ))}
          </ul>
        </section>
      )}

      {events.length > 0 && (
        <section className="grid gap-1">
          <SectionHead title={`Nights · ${events.length}`} />
          {events.map((e) => <EventRow key={e.id} e={e} showCity={!c} />)}
        </section>
      )}

      {query && total === 0 && (
        <div className="grid gap-2 rounded-xl border border-dashed border-line p-6">
          <b className="display-wide text-xl">Nothing found yet</b>
          <p className="text-sm text-smoke">If it's a night you know about, tell us and we'll add it.</p>
          <Link href="/partners#list" className="inline-flex h-10 w-max items-center gap-1 text-sm text-uv hover:underline">Suggest a night<ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      )}
    </div>
  );
}
