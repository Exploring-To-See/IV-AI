import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "How we find nights", description: "Where Nightwatch listings come from, how we check them, and what the labels mean.", alternates: { canonical: "/about" } };

const ROWS = [
  ["Ticket sites", "District, BookMyShow, SortMyScene, Skillbox, HighApe, Swiggy Scenes and others, checked several times a day. We link to the actual event page, not a search."],
  ["Venue & promoter Instagram", "Every venue and crew in our registry is checked daily. Nights that exist only as a post get the WhatsApp number or DM link from that post."],
  ["Artist pages", "Tour announcements from artists and tour promoters. Each new city triggers an alert for that tour's followers."],
  ["Secondary listings", "Aggregator sites help us discover nights, but a listing found only there is marked tentative until we see the original."],
  ["Duplicates", "The same night on three sites shows up once, with every source listed."],
  ["Changes", "If the time, venue, lineup, price or status changes, we show what changed and tell people who saved or follow it."],
];

export default function AboutPage() {
  return (
    <div className="gutter mx-auto grid max-w-[900px] gap-10 pt-10 md:pt-16">
      <h1 className="display text-[clamp(56px,10vw,120px)]">How we find<br /><span className="text-uv">every night</span></h1>
      <dl className="grid divide-y divide-line border-y border-line">
        {ROWS.map(([k, v]) => (
          <div key={k} className="grid gap-2 py-5 sm:grid-cols-[220px_1fr] sm:gap-8">
            <dt className="display-wide text-lg">{k}</dt>
            <dd className="text-smoke">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="text-smoke">Run a venue or a night we're missing? <Link href="/partners#list" className="text-uv hover:underline">Add it free</Link>.</p>
    </div>
  );
}
