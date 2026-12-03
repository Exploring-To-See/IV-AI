import Link from "next/link";
import { CITY_OPTIONS } from "@/lib/nav";
import { Logo } from "./logo";

const GENRE_LINKS = [["techno", "Techno"], ["house", "House"], ["bollywood-techno", "Bolly-tech"], ["hip-hop", "Hip-hop"]] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pb-[calc(84px+env(safe-area-inset-bottom,0px))] md:pb-10">
      <div className="gutter mx-auto grid max-w-[1320px] gap-12 pt-14">
        <div className="display select-none text-[clamp(56px,16vw,240px)] text-slab-2" aria-hidden>
          Night<span className="text-uv/25">watch</span>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 text-sm sm:grid-cols-4 [&>div]:min-w-0">
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">Cities</div>
            {CITY_OPTIONS.map((c) => <Link key={c.slug} href={`/${c.slug}`} className="py-1.5 text-smoke hover:text-bone sm:py-0.5">{c.name} nightlife</Link>)}
          </div>
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">Explore</div>
            <Link href="/tours" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">India tours</Link>
            <Link href="/festivals" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Music festivals</Link>
            <Link href="/nights/new-years-eve" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">New Year's Eve</Link>
            <Link href="/nights/goa-december" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Goa in December</Link>
            {GENRE_LINKS.map(([s, n]) => <Link key={s} href={`/mumbai/${s}`} className="py-1.5 text-smoke hover:text-bone sm:py-0.5">{n} in Mumbai</Link>)}
          </div>
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">For venues & promoters</div>
            <Link href="/partners#list" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">List your night, free</Link>
            <Link href="/partners#claim" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Claim your page</Link>
            <Link href="/partners#featured" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Get featured</Link>
            <Link href="/partners#ticketing" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Sell tickets & tables</Link>
          </div>
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">For brands</div>
            <Link href="/partners#brands" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Advertise with us</Link>
            <Link href="/partners#brands" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Audience & data</Link>
            <Link href="/partners#brands" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">Sponsor a night</Link>
            <Link href="/about" className="py-1.5 text-smoke hover:text-bone sm:py-0.5">How we find nights</Link>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] text-smoke">
          <span>© 2026 Nightwatch · Made in India, after dark</span>
          <span>Preview build · all listings are sample data</span>
        </div>
      </div>
    </footer>
  );
}
