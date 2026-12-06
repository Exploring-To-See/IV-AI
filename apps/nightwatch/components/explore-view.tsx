"use client";
import { useState } from "react";
import Link from "next/link";
import { useStore } from "./store";
import { Panel, Row } from "./row";
import { CITY_OPTIONS } from "@/lib/nav";
import { cn } from "@/lib/cn";

type Night = { slug: string; title: string; city: string; genres: string[]; image?: string; kicker: string };
type Line = { href: string; title: string; kicker: string };

export function ExploreView({ nights, genres, tours, festivals }: { nights: Night[]; genres: { slug: string; name: string }[]; tours: Line[]; festivals: Line[] }) {
  const { homeCity } = useStore();
  const [genre, setGenre] = useState("all");
  const [show, setShow] = useState<"nights" | "tours" | "festivals">("nights");
  const city = CITY_OPTIONS.find((c) => c.slug === homeCity);
  const list = nights.filter((n) => (!city || n.city === city.slug) && (genre === "all" || n.genres.includes(genre))).slice(0, 24);
  const chip = (on: boolean) => cn("h-9 flex-none rounded-full px-3.5 text-[13px] font-medium transition", on ? "bg-bone text-ink" : "tag text-bone hover:bg-bone/10");

  return (
    <Panel place={city?.name ?? "All India"} title="Explore">
      <div role="tablist" aria-label="What to explore" className="flex gap-6 border-b border-line">
        {(["nights", "tours", "festivals"] as const).map((k) => (
          <button key={k} role="tab" aria-selected={show === k} onClick={() => setShow(k)}
            className={cn("-mb-px border-b-2 pb-2.5 text-[15px] capitalize", show === k ? "border-uv text-bone" : "border-transparent text-smoke hover:text-bone")}>{k}</button>
        ))}
      </div>

      {show === "nights" && (
        <>
          <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4" role="group" aria-label="Genre">
            <button type="button" aria-pressed={genre === "all"} onClick={() => setGenre("all")} className={chip(genre === "all")}>All</button>
            {genres.map((g) => <button key={g.slug} type="button" aria-pressed={genre === g.slug} onClick={() => setGenre(g.slug)} className={chip(genre === g.slug)}>{g.name}</button>)}
          </div>
          <ul className="mt-2 divide-y divide-line">
            {list.map((n) => <li key={n.slug}><Row href={`/event/${n.slug}`} sheet title={n.title} kicker={n.kicker} image={n.image} /></li>)}
          </ul>
          {!list.length && <p className="py-10 text-smoke">No {genre === "all" ? "" : genres.find((g) => g.slug === genre)?.name + " "}nights listed{city ? ` in ${city.name}` : ""} yet.</p>}
          {city && <Link href={`/${city.slug}`} className="mt-4 inline-block text-[14px] text-uv">Tonight in {city.name}</Link>}
        </>
      )}
      {show === "tours" && <ul className="mt-2 divide-y divide-line">{tours.map((t) => <li key={t.href}><Row {...t} /></li>)}</ul>}
      {show === "festivals" && <ul className="mt-2 divide-y divide-line">{festivals.map((f) => <li key={f.href}><Row {...f} /></li>)}</ul>}

      <nav aria-label="More" className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-[13px] text-smoke">
        <Link href="/nights/new-years-eve" className="hover:text-bone">New Year&apos;s Eve</Link>
        <Link href="/about" className="hover:text-bone">About</Link>
        <Link href="/partners" className="hover:text-bone">For venues and promoters</Link>
        <span>© 2026 Nightwatch</span>
      </nav>
    </Panel>
  );
}
