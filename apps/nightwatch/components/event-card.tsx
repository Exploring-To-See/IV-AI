import Link from "next/link";
import { lookup } from "@/lib/api";
import { fmtNight, fmtTime, rupees } from "@/lib/time";
import type { NightEvent } from "@/lib/types";
import { cn } from "@/lib/cn";
import { Poster } from "./poster";
import { StatusBadge } from "./ui/badge";
import { SaveButton } from "./save-button";

export function priceLabel(e: NightEvent) {
  const open = e.tiers.filter((t) => !t.soldOut);
  const list = open.length ? open : e.tiers;
  if (!list.length) return "Price tbc";
  const min = Math.min(...list.map((t) => t.price));
  if (min === 0) return "Free entry";
  return list.length > 1 ? `From ${rupees(min)}` : rupees(min);
}

export function coverLabel(e: NightEvent) {
  if (e.entry.known === false) return "Entry not announced";
  // Real listings: no cover in the source means we don't know, not that there is none.
  if (e.live && e.entry.cover === undefined && !e.entry.policy) return "Cover tbc";
  if (e.entry.cover) return `+${rupees(e.entry.cover)} cover`;
  if (e.entry.policy) return e.entry.policy;
  return "No cover";
}

export function artistLine(e: NightEvent) {
  return lookup.lineup(e).join(", ");
}

/** Poster card for grids and rails. */
export function EventCard({ e, className, priority }: { e: NightEvent; className?: string; priority?: boolean }) {
  return (
    <article className={cn("group relative grid min-w-0 gap-2.5", className)} data-priority={priority || undefined}>
      <Link href={`/event/${e.slug}`} scroll={false} className="relative block aspect-[4/5] max-w-full overflow-hidden rounded-lg bg-slab">
        <Poster title={e.title} subtitle={artistLine(e)} palette={e.palette} image={e.images[0]} seed={Number(e.id.slice(1))} className="transition-transform duration-500 group-hover:scale-[1.03]" />
        <div className="absolute left-2 top-2"><StatusBadge e={e} /></div>
        <span className="sr-only">{e.title}</span>
      </Link>
      <div className="absolute right-1.5 top-1.5"><SaveButton id={e.id} /></div>
      <div className="font-mono text-[11px] uppercase tracking-[.08em] text-strobe">
        {fmtNight(e.startsAt)} · {fmtTime(e.startsAt)}{e.timeTentative && <span className="text-smoke"> (tbc)</span>}
      </div>
      <Link href={`/event/${e.slug}`} scroll={false} className="display-wide text-[19px] leading-[1.05] hover:text-white">{e.title}</Link>
      <div className="truncate text-[13px] text-smoke">{e.venueName}{e.area && e.venueName !== e.area ? `, ${e.area}` : ""}</div>
      <div className="flex justify-between gap-2 border-t border-line pt-2 text-[13px]">
        <span className={e.status === "sold-out" ? "text-ember" : ""}>{e.status === "sold-out" ? "Sold out" : priceLabel(e)}</span>
        <span className="truncate text-smoke">{coverLabel(e)}</span>
      </div>
    </article>
  );
}

/** Compact row for lists, phones and search. */
export function EventRow({ e, showCity }: { e: NightEvent; showCity?: boolean }) {
  return (
    <Link href={`/event/${e.slug}`} scroll={false} className="group grid grid-cols-[64px_1fr_auto] items-center gap-3 rounded-lg py-2 sm:grid-cols-[76px_1fr_auto]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md">
        <Poster title={e.title} palette={e.palette} image={e.images[0]} size="sm" seed={Number(e.id.slice(1))} className="p-1.5 [&_.display]:text-[11px]" />
      </div>
      <div className="min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[.08em] text-strobe">{fmtNight(e.startsAt)} · {fmtTime(e.startsAt)}</div>
        <div className="display-wide truncate text-[17px] leading-tight group-hover:text-white">{e.title}</div>
        <div className="truncate text-[12px] text-smoke">{e.venueName}{showCity ? ` · ${e.city.replace("-", " ")}` : ""} · {e.status === "sold-out" ? "Sold out" : priceLabel(e)}</div>
      </div>
      <StatusBadge e={e} />
    </Link>
  );
}
