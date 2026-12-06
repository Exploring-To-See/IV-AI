"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Palette } from "@/lib/types";
import { Poster } from "./poster";
import { cn } from "@/lib/cn";
import { eye } from "@/lib/eye";

export interface DeckItem {
  slug: string; title: string; genre: string; artists: string; image?: string; palette: Palette; seed: number;
  when: string; where: string; price: string; from: boolean; soldOut: boolean; tonight: boolean;
}

/** Split a title into two poster lines, the second carrying a trailing number if there is one. */
function lines(t: string): [string, string] {
  const w = t.replace(/:/g, "").split(/\s+/);
  if (w.length < 2) return [t, ""];
  const cut = Math.ceil(w.length / 2);
  return [w.slice(0, cut).join(" "), w.slice(cut).join(" ")];
}

export function TonightDeck({ items, heading, place, stamp }: { items: DeckItem[]; heading: string; place: string; stamp: [string, string] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(0);
  const deck = useRef<HTMLElement>(null);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const n = items.length;
  const step = useCallback((d: number) => { setDir(d); setI((v) => (v + d + n) % n); }, [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey || (e.target as HTMLElement)?.closest("input,textarea,select,[role=dialog]")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [step]);

  if (!n) {
    return (
      <section className="gutter mx-auto grid min-h-[60dvh] max-w-[1560px] place-content-center text-center">
        <h1 className="display text-[clamp(48px,12vw,96px)]">Quiet week</h1>
        <p className="mt-3 text-smoke">Nothing listed in {place} yet. Try another city.</p>
      </section>
    );
  }

  const e = items[i];
  const [l1, l2] = lines(e.title);
  const num = /(\d+)$/.exec(l2)?.[1];
  const up = Array.from({ length: Math.min(4, n - 1) }, (_, k) => (i + k + 1) % n);

  return (
    <section className="gutter mx-auto flex h-[calc(100dvh-57px-64px-env(safe-area-inset-bottom,0px))] max-w-[1560px] flex-col pb-3 md:h-[calc(100dvh-65px)] md:pb-5" aria-label={`${heading} in ${place}`}>
      <div className="flex flex-none items-end justify-between gap-4 py-3 md:py-4">
        <div className="min-w-0">
          <div className="truncate font-mono text-[11px] uppercase tracking-[.14em] text-smoke">{place}</div>
          <h1 className="display text-[clamp(44px,8vw,76px)] leading-[.9]">{heading}</h1>
        </div>
        <div className="flex-none text-right font-mono text-[11px] uppercase leading-tight tracking-[.12em] text-smoke">
          {stamp[0]}<br /><strong className="text-[13px] text-bone">{stamp[1]}</strong>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_27%]">
        <article
          ref={deck}
          tabIndex={0}
          aria-roledescription="carousel slide"
          aria-label={`${e.title}, ${i + 1} of ${n}`}
          className="relative h-full min-h-0 touch-pan-y select-none overflow-hidden rounded-[10px]"
          onPointerDown={(ev) => {
            if (!ev.isPrimary || ev.button !== 0 || (ev.target as HTMLElement).closest("a,button")) return;
            swipe.current = { x: ev.clientX, y: ev.clientY, id: ev.pointerId };
          }}
          onPointerCancel={() => { swipe.current = null; }}
          onPointerUp={(ev) => {
            const s = swipe.current; swipe.current = null;
            if (!s || s.id !== ev.pointerId) return;
            const dx = ev.clientX - s.x, dy = ev.clientY - s.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
            else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) { const r = deck.current!.getBoundingClientRect(); step(ev.clientX < r.left + r.width * 0.4 ? -1 : 1); }
          }}
        >
          <div key={e.slug} className="absolute inset-0 animate-[deal_.42s_cubic-bezier(.2,.75,.22,1)_both]" style={{ ["--deal" as string]: `${dir * 18}px` }}>
            <Poster title={e.title} image={e.image} palette={e.palette} seed={e.seed} bare className="pointer-events-none" />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#08070bf0_0%,#08070b99_34%,transparent_64%),linear-gradient(to_bottom,#08070b80,transparent_20%)]" />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-3 sm:px-6 sm:pt-4">
            <span className="flex items-center gap-2 text-[13px] font-medium text-bone">
              {(e.genre || e.tonight) && <span className={cn("h-2 w-2 rounded-full", e.tonight ? "bg-strobe" : "bg-uv")} />}{e.genre}{e.tonight && <span className="text-strobe">{e.genre ? "· " : ""}Tonight</span>}
            </span>
            <div className="-mr-2 flex items-center text-[13px] tabular-nums text-bone">
              <button type="button" onClick={() => step(-1)} aria-label="Previous night" className="grid h-10 w-10 place-items-center"><ChevronLeft className="h-5 w-5" /></button>
              <span aria-live="polite" className="text-bone/80">{i + 1} / {n}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next night" className="grid h-10 w-10 place-items-center"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <h2 className="display text-[clamp(44px,min(14vw,9dvh),112px)] leading-[.86] text-bone">
              <span className="block">{l1}</span>
              {l2 && <span className="block">{num ? <>{l2.slice(0, -num.length)}<span className="text-uv">{num}</span></> : l2}</span>}
            </h2>
            <p className="mt-3 truncate text-[15px] text-bone/90">{e.when} <span className="text-uv">•</span> {e.where}</p>
            <div className="mt-4 flex items-end justify-between gap-3 border-t border-bone/20 pt-4">
              <div className="min-w-0">
                {e.from && <div className="mb-1 text-[12px] text-bone/70">From</div>}
                <div className={cn("text-[24px] font-semibold leading-none tabular-nums", e.soldOut && "text-ember")}>{e.price}</div>
              </div>
              <Link href={`/event/${e.slug}`} scroll={false} onClick={() => !e.soldOut && eye("book")}
                className={cn("flex h-12 w-[150px] flex-none items-center justify-between rounded-full px-6 text-[15px] font-semibold", e.soldOut ? "border border-bone/60 text-bone" : "bg-uv text-ink")}>
                {e.soldOut ? "Waitlist" : "Book"}<ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>

        <aside className="hidden min-h-0 overflow-hidden lg:block" aria-label="Up next">
          <h2 className="display text-[30px]">Up next</h2>
          <ul className="mt-2 divide-y divide-line">
            {up.map((k) => {
              const u = items[k];
              return (
                <li key={u.slug}>
                  <button type="button" onClick={() => { setDir(1); setI(k); }} className="group flex w-full items-center gap-4 py-4 text-left">
                    <span className="relative h-16 w-16 flex-none overflow-hidden rounded-[6px]"><Poster title={u.title} image={u.image} palette={u.palette} seed={u.seed} bare /></span>
                    <span className="min-w-0 flex-1">
                      <small className="block truncate text-[12px] text-smoke">{u.genre ? `${u.genre} · ` : ""}{u.when}</small>
                      <b className="block truncate font-display text-[20px] font-extrabold uppercase leading-tight [font-variation-settings:'wdth'_70]">{u.title}</b>
                    </span>
                    <ChevronRight className="h-4 w-4 flex-none text-smoke transition group-hover:translate-x-0.5 group-hover:text-bone" />
                  </button>
                </li>
              );
            })}
          </ul>
          <Link href="/explore" className="mt-2 flex items-center justify-between border-t border-line py-4 text-[14px] text-smoke hover:text-bone">All nights<ChevronRight className="h-4 w-4 text-uv" /></Link>
        </aside>
      </div>
    </section>
  );
}
