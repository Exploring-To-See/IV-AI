"use client";
import { Fragment, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useStore } from "./store";
import { Poster } from "./poster";
import { CITY_OPTIONS } from "@/lib/nav";
import { cn } from "@/lib/cn";
import type { Palette } from "@/lib/types";

type Night = { slug: string; title: string; city: string; genres: string[]; image?: string; palette: Palette; seed: number; genre: string; when: string; tonight: boolean; weekend: boolean };
type Wide = { href: string; title: string; label: string; meta: string; palette: Palette; cities: string[] };
type When = "tonight" | "weekend" | "all";

/** Explore (brand book p.10 "City tonight"): one wide poster, then square posters two up. Tours and festivals ride as wide posters between them. */
export function ExploreView({ nights, genres, wide }: { nights: Night[]; genres: { slug: string; name: string }[]; wide: Wide[] }) {
  const { homeCity } = useStore();
  const [genre, setGenre] = useState("all");
  const [when, setWhen] = useState<When>("all");
  const city = CITY_OPTIONS.find((c) => c.slug === homeCity);
  const list = nights
    .filter((n) => (!city || n.city === city.slug) && (genre === "all" || n.genres.includes(genre)) && (when === "all" || (when === "tonight" ? n.tonight : n.weekend)))
    .slice(0, 24);
  const extras = genre === "all" && when === "all" ? wide.filter((w) => !city || w.cities.includes(city.slug)) : [];
  const pill = (on: boolean) => cn("h-10 min-w-0 truncate rounded-full px-2 text-[13px] font-medium transition sm:flex-none sm:px-4 sm:text-[14px]", on ? "bg-bone text-ink" : "border border-line text-bone hover:border-smoke");
  const [lead, ...rest] = list;

  return (
    <section className="gutter mx-auto max-w-[1200px] pb-12">
      <div className="flex items-end justify-between gap-4 py-4 md:py-5">
        <div className="min-w-0">
          <div className="truncate font-mono text-[11px] uppercase tracking-[.14em] text-smoke">{city?.name ?? "All India"}</div>
          <h1 className="display text-[clamp(44px,8vw,76px)] leading-[.9]">Explore</h1>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 sm:flex sm:gap-2" role="group" aria-label="Filters">
        {([["tonight", "Tonight"], ["weekend", "Weekend"], ["all", "All dates"]] as const).map(([k, l]) => (
          <button key={k} type="button" aria-pressed={when === k} onClick={() => setWhen(k)} className={pill(when === k)}>{l}</button>
        ))}
        <label className={cn(pill(genre !== "all"), "relative flex items-center justify-center gap-1 sm:pr-3")}>
          <span className="truncate">{genre === "all" ? "Genre" : genres.find((g) => g.slug === genre)?.name}</span><ChevronDown className="h-4 w-4 flex-none" />
          <select value={genre} onChange={(e) => setGenre(e.target.value)} aria-label="Genre" className="absolute inset-0 cursor-pointer opacity-0">
            <option value="all">All genres</option>
            {genres.map((g) => <option key={g.slug} value={g.slug}>{g.name}</option>)}
          </select>
        </label>
      </div>

      {!list.length ? (
        <p className="py-16 text-smoke">Nothing listed {when === "tonight" ? "tonight" : when === "weekend" ? "this weekend" : "yet"}{city ? ` in ${city.name}` : ""}. Try another filter.</p>
      ) : (
        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 md:gap-x-5 md:gap-y-7">
          {lead && <NightTile n={lead} wide />}
          {rest.map((n, i) => (
            <Fragment key={n.slug}>
              <NightTile n={n} />
              {i % 4 === 3 && extras[(i - 3) / 4] && <WideTile w={extras[(i - 3) / 4]} />}
            </Fragment>
          ))}
          {extras.slice(Math.floor(rest.length / 4)).map((w) => <WideTile key={w.href} w={w} />)}
        </ul>
      )}

      <nav aria-label="More" className="mt-14 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-[13px] text-smoke">
        <Link href="/nights/new-years-eve" className="hover:text-bone">New Year&apos;s Eve</Link>
        <Link href="/tours" className="hover:text-bone">All tours</Link>
        <Link href="/festivals" className="hover:text-bone">All festivals</Link>
        <Link href="/about" className="hover:text-bone">About</Link>
        <Link href="/partners" className="hover:text-bone">For venues and promoters</Link>
        <span>© 2026 Nightwatch</span>
      </nav>
    </section>
  );
}

function NightTile({ n, wide }: { n: Night; wide?: boolean }) {
  return (
    <li className={wide ? "col-span-2" : ""}>
      <Link href={`/event/${n.slug}`} scroll={false} className="group block">
        <div className={cn("relative overflow-hidden rounded-[6px]", wide ? "aspect-[2.07/1]" : "aspect-square")}>
          <Poster title={n.title} image={n.image} palette={n.palette} seed={n.seed} size={wide ? "lg" : "md"} className="transition duration-500 group-hover:scale-[1.03]" />
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-2 text-[13px]">
          <span className="truncate font-medium">{n.genre}</span>
          <span className={cn("flex-none tabular-nums", n.tonight ? "text-strobe" : "text-smoke")}>{n.when}</span>
        </div>
      </Link>
    </li>
  );
}

function WideTile({ w }: { w: Wide }) {
  return (
    <li className="col-span-2">
      <Link href={w.href} className="group block">
        <div className="relative aspect-[2.07/1] overflow-hidden rounded-[6px]">
          <Poster title={w.title} palette={w.palette} size="lg" className="transition duration-500 group-hover:scale-[1.03]" />
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-2 text-[13px]">
          <span className="truncate font-medium">{w.label}</span>
          <span className="flex-none text-smoke">{w.meta}</span>
        </div>
      </Link>
    </li>
  );
}
