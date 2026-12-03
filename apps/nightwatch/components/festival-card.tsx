import Link from "next/link";
import { lookup } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { fmtRange, rupees } from "@/lib/time";
import type { Festival } from "@/lib/types";
import { Poster } from "./poster";
import { Badge } from "./ui/badge";

export function FestivalCard({ f }: { f: Festival }) {
  const tentative = f.sources.every((s) => s.kind === "listing-site");
  return (
    <Link href={`/festivals/${f.slug}`} className="group grid overflow-hidden rounded-xl border border-line hover:border-smoke sm:grid-cols-[200px_1fr]">
      <div className="relative aspect-[16/9] sm:aspect-auto sm:min-h-[200px]">
        <Poster title={f.name} palette={f.palette} size="md" seed={f.name.length} />
      </div>
      <div className="grid content-between gap-4 p-4">
        <div className="grid gap-1.5">
          <div className="flex flex-wrap gap-1.5">
            <Badge tone={f.status === "on-sale" ? "strobe" : "outline"}>{f.status === "on-sale" ? "Passes on sale" : "Announced"}</Badge>
            {tentative && <Badge tone="uvline">Dates tentative</Badge>}
          </div>
          <h3 className="display-wide text-2xl group-hover:text-white">{f.name}</h3>
          <div className="text-sm text-smoke">{fmtRange(f.startDate, f.endDate)} · {f.location}, {cityName(f.city)}</div>
        </div>
        <div className="flex items-end justify-between gap-3 text-[13px]">
          <span className="truncate text-smoke">{f.headliners.map((id) => lookup.artist(id)?.name).join(" · ")}</span>
          <span className="flex-none font-mono">{f.priceFrom ? `From ${rupees(f.priceFrom)}` : "Price TBA"}</span>
        </div>
      </div>
    </Link>
  );
}
