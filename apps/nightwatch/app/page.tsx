import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkle } from "lucide-react";
import { getAllUpcoming, getCities, getFestivals, getHubs, getTours } from "@/lib/api";
import { nightDay, todayNight } from "@/lib/time";
import { cityName } from "@/lib/data/catalog";
import { EventCard } from "@/components/event-card";
import { Rail, SectionHead } from "@/components/rail";
import { Poster } from "@/components/poster";
import { TourCard } from "@/components/tour-card";
import { FestivalCard } from "@/components/festival-card";
import { HomeCityRedirectHint } from "@/components/home-city-hint";
import { JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export default async function Home() {
  const [all, cities, tours, festivals, hubs] = await Promise.all([getAllUpcoming(), getCities(), getTours(), getFestivals(), getHubs()]);
  const today = todayNight();
  const tonight = all.filter((e) => nightDay(new Date(e.startsAt)) === today);
  const featured = all.filter((e) => e.featured || e.pick).slice(0, 10);
  const marquee = (tonight.length ? tonight : all.slice(0, 8)).map((e) => `${e.title} · ${cityName(e.city)}`);

  return (
    <div className="overflow-x-clip">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: "Nightwatch", url: SITE.url, potentialAction: { "@type": "SearchAction", target: `${SITE.url}/search?q={query}`, "query-input": "required name=query" } }} />

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden style={{ background: "radial-gradient(60% 50% at 80% 0%, #a38bff33, transparent 70%), radial-gradient(40% 40% at 10% 30%, #ff4f7b1f, transparent 70%)" }} />
        <div className="gutter mx-auto grid max-w-[1320px] gap-8 pb-10 pt-10 md:pt-16">
          <div className="grid gap-5 animate-rise">
            <h1 className="display text-[clamp(64px,13vw,184px)]">Every night<br />out in <span className="text-uv">India</span></h1>
            <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[.1em] text-strobe"><span className="h-2 w-2 rounded-full bg-strobe animate-pulse-dot" />{tonight.length} nights on tonight across India</p>
            <p className="max-w-[54ch] text-[17px] text-smoke">Club nights, DJ sets, festivals and artist tours from every ticket site, venue page and promoter's Instagram. With the cover charge and entry rules up front.</p>
          </div>

          <HomeCityRedirectHint />

          {/* City picker: the main action on the home page */}
          <nav aria-label="Choose your city" className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            {cities.map((c) => {
              const n = all.filter((e) => e.city === c.slug && nightDay(new Date(e.startsAt)) - today <= 7).length;
              return (
                <Link key={c.slug} href={`/${c.slug}`} className="@container group relative flex min-w-0 items-end bg-ink p-4 transition-colors hover:bg-slab sm:p-5 sm:pr-12">
                  <div className="min-w-0">
                    <div className="display text-[clamp(22px,19cqw,52px)] group-hover:text-strobe">{c.name}</div>
                    <div className="whitespace-nowrap font-mono text-[11px] text-smoke">{n} <span className="hidden @[190px]:inline">nights </span>this week</div>
                  </div>
                  <ArrowUpRight className="absolute right-3 top-4 hidden h-5 w-5 text-smoke sm:block transition-transform sm:right-5 sm:top-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bone" />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Marquee of tonight */}
        <div className="overflow-hidden border-y border-line bg-slab py-3" aria-hidden>
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-mono text-[12px] uppercase tracking-[.12em] text-smoke">
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i} className="flex items-center gap-10">{t}<Sparkle className="h-3 w-3 fill-strobe text-strobe" /></span>
            ))}
          </div>
        </div>
      </section>

      <div className="gutter mx-auto grid max-w-[1320px] gap-20 pt-14">
        <Rail title="Big this week" note="Featured nights and our picks">
          {featured.map((e) => <EventCard key={e.id} e={e} className="w-[230px] flex-none snap-start sm:w-[250px]" />)}
        </Rail>

        {tonight.length > 0 && (
          <Rail title="Tonight, everywhere" note={`${tonight.length} nights in ${new Set(tonight.map((e) => e.city)).size} cities`}>
            {tonight.map((e) => <EventCard key={e.id} e={e} className="w-[200px] flex-none snap-start" />)}
          </Rail>
        )}

        <section className="grid gap-4">
          <SectionHead title="Touring India" note="Follow a tour and hear about every new city" href="/tours" linkLabel="All tours" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tours.map((t) => <TourCard key={t.id} t={t} />)}
          </div>
        </section>

        <section className="grid gap-4">
          <SectionHead title="Festivals this season" href="/festivals" linkLabel="All festivals" />
          <div className="grid gap-4 md:grid-cols-2">
            {festivals.slice(0, 4).map((f) => <FestivalCard key={f.id} f={f} />)}
          </div>
        </section>

        <section className="grid gap-4">
          <SectionHead title="Plan ahead" note="Seasonal guides, city by city" />
          <div className="grid gap-4 md:grid-cols-3">
            {hubs.map((h, i) => (
              <Link key={h.slug} href={`/nights/${h.slug}`} className="group grid gap-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <Poster title={h.name} palette={h.palette} size="md" seed={i * 7 + 3} className="transition-transform duration-700 group-hover:scale-[1.03] [&_.display]:text-[clamp(30px,3.4vw,44px)]" />
                </div>
                <p className="text-[13px] text-smoke group-hover:text-bone">{h.blurb}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works: trust */}
        <section className="grid gap-8 rounded-2xl border border-line p-6 sm:p-10 md:grid-cols-[1fr_1.4fr] md:items-center">
          <h2 className="display text-[clamp(40px,6vw,72px)]">How we find<br /><span className="text-uv">every night</span></h2>
          <ul className="grid gap-5 text-[15px]">
            <li className="grid gap-1"><b className="display-wide text-lg">Ticket sites, every few hours</b><span className="text-smoke">District, BookMyShow, SortMyScene, Skillbox, HighApe and more, in one list with duplicates merged.</span></li>
            <li className="grid gap-1"><b className="display-wide text-lg">Venue and promoter Instagram</b><span className="text-smoke">Lots of the best nights only exist as a post and a WhatsApp number. We read those too, and give you the number.</span></li>
            <li className="grid gap-1"><b className="display-wide text-lg">Checked, timestamped, sourced</b><span className="text-smoke">Every listing shows where it came from and when we last checked it. If two sources disagree, we say so.</span></li>
          </ul>
        </section>

        {/* Partner band: phase-2 hooks, one statement and three doors */}
        <section className="grid gap-8 border-t border-line pt-12 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div className="grid gap-3">
            <h2 className="display text-[clamp(44px,7vw,96px)]">Run a venue<br />or a <span className="text-uv">party?</span></h2>
            <p className="max-w-[46ch] text-smoke">List your night for free. Claim your page to fix details and see who follows you. Brands can reach people who actually go out.</p>
          </div>
          <nav aria-label="For partners" className="grid divide-y divide-line border-y border-line">
            {[
              ["/partners#list", "List your night, free"],
              ["/partners#claim", "Claim your page"],
              ["/partners#featured", "Get featured"],
              ["/partners#brands", "Brands & sponsors"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="group flex h-14 items-center justify-between text-[15px] hover:text-uv">
                {label}
                <ArrowRight className="h-4 w-4 text-smoke transition-transform group-hover:translate-x-1 group-hover:text-uv" />
              </Link>
            ))}
          </nav>
        </section>
      </div>
    </div>
  );
}

export const metadata = {
  title: { absolute: "Nightwatch: every night out in India" },
  alternates: { canonical: "/" },
};

