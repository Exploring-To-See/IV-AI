import Link from "next/link";
import { lookup } from "@/lib/api";
import { CITIES } from "@/lib/data/catalog";
import { fmtDayMonth } from "@/lib/time";
import type { CitySlug, Tour } from "@/lib/types";

/**
 * Tour grid: cities across, artists down, dates in the cells. Answers "who's coming to my
 * city" at a glance. Scrolls sideways on phones.
 */
export function TourMap({ tours }: { tours: Tour[] }) {
  const cities = CITIES.filter((c) => tours.some((t) => t.stops.some((s) => s.city === c.slug)));
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="sticky left-0 bg-ink px-4 py-3 text-left font-normal"><span className="eyebrow">Artist</span></th>
            {cities.map((c) => <th key={c.slug} scope="col" className="px-3 py-3 text-left font-normal"><Link href={`/${c.slug}`} className="eyebrow hover:text-bone">{c.name.replace(" NCR", "")}</Link></th>)}
          </tr>
        </thead>
        <tbody>
          {tours.map((t) => {
            const a = lookup.artist(t.artistId)!;
            return (
              <tr key={t.id} className="border-b border-line last:border-0">
                <th scope="row" className="sticky left-0 bg-ink px-4 py-3 text-left font-normal">
                  <Link href={`/tours/${t.slug}`} className="display-wide text-[15px] hover:text-uv">{a.name}</Link>
                </th>
                {cities.map((c) => {
                  const s = t.stops.find((x) => x.city === (c.slug as CitySlug));
                  if (!s) return <td key={c.slug} className="px-3 py-3 text-line">·</td>;
                  const d = fmtDayMonth(s.date);
                  const ev = lookup.event(s.eventId);
                  return (
                    <td key={c.slug} className="px-3 py-3">
                      {ev ? (
                        <Link href={`/event/${ev.slug}`} scroll={false} className="inline-flex h-9 items-center rounded bg-strobe px-2 font-mono text-[11px] text-ink">{d.day} {d.mon}</Link>
                      ) : (
                        <span className="inline-flex rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-smoke">{d.day} {d.mon}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="flex gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-smoke">
        <span><span className="mr-1.5 inline-block h-2 w-2 rounded-sm bg-strobe" />Tickets live</span>
        <span><span className="mr-1.5 inline-block h-2 w-2 rounded-sm border border-line" />City announced</span>
      </div>
    </div>
  );
}
