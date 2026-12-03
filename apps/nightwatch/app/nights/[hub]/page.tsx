import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEventsForHub, getHub, getHubs } from "@/lib/api";
import { CITIES, cityName } from "@/lib/data/catalog";
import { EventCard } from "@/components/event-card";
import { SectionHead } from "@/components/rail";
import { JsonLd, itemListJsonLd } from "@/lib/seo";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getHubs()).map((h) => ({ hub: h.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ hub: string }> }): Promise<Metadata> {
  const h = await getHub((await params).hub);
  if (!h) return {};
  return { title: `${h.name} parties in India`, description: h.blurb, alternates: { canonical: `/nights/${h.slug}` } };
}

export default async function HubPage({ params }: { params: Promise<{ hub: string }> }) {
  const h = await getHub((await params).hub);
  if (!h) notFound();
  const list = await getEventsForHub(h.slug);
  const byCity = CITIES.map((c) => [c, list.filter((e) => e.city === c.slug)] as const).filter(([, l]) => l.length);
  return (
    <div>
      <JsonLd data={itemListJsonLd(h.name, list)} />
      <section className="relative overflow-hidden border-b border-line">
        <div className="grain absolute inset-0 -z-10" aria-hidden style={{ background: `radial-gradient(70% 110% at 70% 0%, ${h.palette[1]}77, transparent 60%), linear-gradient(180deg, ${h.palette[0]}, var(--color-ink))` }} />
        <div className="gutter mx-auto grid max-w-[1320px] gap-4 pb-8 pt-16 md:pt-28">
          <div className="eyebrow !text-bone/70">Seasonal guide · {list.length} nights</div>
          <h1 className="display text-[clamp(56px,11vw,150px)]">{h.name}</h1>
          <p className="max-w-[52ch] text-bone/80">{h.blurb}</p>
          <nav className="flex flex-wrap gap-2 pt-2" aria-label="Jump to city">
            {byCity.map(([c, l]) => <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-white/20 px-3 py-1.5 text-[13px] hover:bg-white/10">{c.name} <span className="font-mono text-[11px] text-bone/60">{l.length}</span></a>)}
          </nav>
        </div>
      </section>
      <div className="gutter mx-auto grid max-w-[1320px] gap-14 pt-10">
        {byCity.length === 0 && <p className="text-smoke">Nothing listed yet. Follow your city and we'll send you the list as soon as nights are announced.</p>}
        {byCity.map(([c, l]) => (
          <section key={c.slug} id={c.slug} className="grid scroll-mt-28 gap-4">
            <SectionHead title={`${h.name.replace(/ 20\d\d$/, "")} in ${cityName(c.slug)}`} href={`/${c.slug}`} linkLabel={`All ${c.name}`} />
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">{l.map((e) => <EventCard key={e.id} e={e} />)}</div>
          </section>
        ))}
        <p className="text-sm text-smoke">Hosting a {h.name.replace(/ 20\d\d$/, "")} party? <Link href="/partners#list" className="text-uv underline-offset-4 hover:underline">List it free</Link>.</p>
      </div>
    </div>
  );
}
