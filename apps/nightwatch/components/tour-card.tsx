import Link from "next/link";
import { lookup } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { fmtDayMonth } from "@/lib/time";
import type { Tour } from "@/lib/types";
import { FollowButton } from "./follow-button";
import { Badge } from "./ui/badge";

export function TourCard({ t }: { t: Tour }) {
  const a = lookup.artist(t.artistId)!;
  return (
    <article className="grid content-between gap-4 rounded-xl border border-line p-4 transition-colors hover:border-smoke">
      <Link href={`/tours/${t.slug}`} className="grid gap-3">
        <div className="relative h-28 overflow-hidden rounded-lg" style={{ background: `radial-gradient(90% 120% at 80% 0%, ${t.palette[1]}aa, transparent 60%), ${t.palette[0]}` }}>
          <div className="display absolute bottom-2 left-3 text-[34px] text-white/90 mix-blend-screen">{a.name}</div>
          {a.international && <div className="absolute right-2 top-2"><Badge tone="outline">From {a.basedIn.split(", ").at(-1)}</Badge></div>}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {t.stops.map((s) => {
            const d = fmtDayMonth(s.date);
            return (
              <span key={s.city} className="rounded border border-line px-1.5 py-1 font-mono text-[11px] text-smoke">
                <b className="font-medium text-bone">{cityName(s.city).replace(" NCR", "")}</b> {d.day} {d.mon}
              </span>
            );
          })}
        </div>
      </Link>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-smoke">{t.stops.length} cities · {t.stops.filter((s) => s.eventId).length} on sale</span>
        <FollowButton kind="tour" id={t.id} label={a.name} compact />
      </div>
    </article>
  );
}
