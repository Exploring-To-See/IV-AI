import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getEventsForFestival, getFestival, getFestivals, liveCities, lookup } from "@/lib/api";
import { cityName, genreName } from "@/lib/data/catalog";
import { fmtAgo, fmtRange, rupees } from "@/lib/time";
import { Poster } from "@/components/poster";
import { Badge } from "@/components/ui/badge";
import { FollowButton } from "@/components/follow-button";
import { EventRow } from "@/components/event-card";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getFestivals()).map((f) => ({ slug: f.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = await getFestival((await params).slug);
  if (!f) return {};
  return { title: `${f.name} ${new Date(f.startDate).getFullYear()}: lineup, dates & passes`, description: `${f.name}, ${fmtRange(f.startDate, f.endDate)} at ${f.location}. ${f.blurb}`, alternates: { canonical: `/festivals/${f.slug}` } };
}

export default async function FestivalPage({ params }: { params: Promise<{ slug: string }> }) {
  const f = await getFestival((await params).slug);
  if (!f) notFound();
  const nights = await getEventsForFestival(f.id);
  const tentative = f.sources.every((s) => s.kind === "listing-site");
  const book = f.booking[0];
  return (
    <div className="gutter mx-auto grid max-w-[1320px] gap-10 pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl lg:sticky lg:top-20 lg:self-start">
        <Poster title={f.name} palette={f.palette} size="xl" seed={f.name.length} />
      </div>
      <div className="grid content-start gap-7">
        <div className="flex flex-wrap gap-1.5">
          <Badge tone={f.status === "on-sale" ? "strobe" : "outline"}>{f.status === "on-sale" ? "Passes on sale" : "Announced"}</Badge>
          {tentative && <Badge tone="uvline">Dates tentative</Badge>}
          {f.genres.map((g) => <Badge key={g}>{genreName(g)}</Badge>)}
        </div>
        <h1 className="display text-[clamp(52px,8vw,96px)]">{f.name}</h1>
        {liveCities().size > 0 && <p className="mt-3 text-[13px] text-smoke">Sample festival for the preview. Real nights are in the city views.</p>}
        <p className="text-lg text-bone/90">{f.blurb}</p>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line [&>div]:grid [&>div]:gap-0.5 [&>div]:bg-ink [&>div]:px-3.5 [&>div]:py-3">
          <div><dt className="eyebrow !text-[10px]">Dates</dt><dd>{fmtRange(f.startDate, f.endDate)}</dd></div>
          <div><dt className="eyebrow !text-[10px]">Where</dt><dd>{f.location}, {cityName(f.city)}</dd></div>
          <div><dt className="eyebrow !text-[10px]">Passes</dt><dd>{f.priceFrom ? `From ${rupees(f.priceFrom)}` : "Not announced"}</dd></div>
          <div><dt className="eyebrow !text-[10px]">Last checked</dt><dd>{fmtAgo(f.sources[0].checkedAt)} · {f.sources[0].name}</dd></div>
        </dl>
        <div className="flex flex-wrap gap-2">
          {book && "url" in book ? (
            <a href={book.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-bone px-6 font-semibold text-ink">{book.label}{"seller" in book ? ` on ${book.seller}` : ""} <ArrowUpRight className="h-4 w-4" /></a>
          ) : null}
          <FollowButton kind="festival" id={f.id} label={f.name} text={["Alert me for lineup & passes", "Alerts on"]} className="h-12" />
        </div>
        <section className="grid gap-2">
          <h2 className="display-wide text-lg">Headliners</h2>
          <div className="flex flex-wrap gap-2">
            {f.headliners.map((id) => { const a = lookup.artist(id)!; return <Link key={id} href={`/artist/${a.slug}`} className="display-wide rounded-full border border-line px-4 py-2 text-lg hover:border-uv">{a.name}</Link>; })}
          </div>
        </section>
        {nights.length > 0 && (
          <section className="grid gap-1">
            <h2 className="display-wide text-lg">Days & stages</h2>
            {nights.map((e) => <EventRow key={e.id} e={e} />)}
          </section>
        )}
      </div>
    </div>
  );
}
