import Link from "next/link";
import { CITY_OPTIONS } from "@/lib/nav";
import { Logo } from "./logo";

const GENRE_LINKS = [["techno", "Techno"], ["house", "House"], ["bollywood-techno", "Bolly-tech"], ["hip-hop", "Hip-hop"]] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pb-[calc(84px+env(safe-area-inset-bottom,0px))] md:pb-10">
      <div className="gutter mx-auto grid max-w-[1320px] gap-12 pt-14">
        <div className="display select-none text-[clamp(64px,17vw,240px)] text-slab-2" aria-hidden>
          Night<span className="text-uv/25">watch</span>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-4">
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">Cities</div>
            {CITY_OPTIONS.map((c) => <Link key={c.slug} href={`/${c.slug}`} className="text-smoke hover:text-bone">{c.name} nightlife</Link>)}
          </div>
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">Explore</div>
            <Link href="/tours" className="text-smoke hover:text-bone">India tours</Link>
            <Link href="/festivals" className="text-smoke hover:text-bone">Music festivals</Link>
            <Link href="/nights/new-years-eve" className="text-smoke hover:text-bone">New Year's Eve</Link>
            <Link href="/nights/goa-december" className="text-smoke hover:text-bone">Goa in December</Link>
            {GENRE_LINKS.map(([s, n]) => <Link key={s} href={`/mumbai/${s}`} className="text-smoke hover:text-bone">{n} in Mumbai</Link>)}
          </div>
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">For venues & promoters</div>
            <Link href="/partners#list" className="text-smoke hover:text-bone">List your night, free</Link>
            <Link href="/partners#claim" className="text-smoke hover:text-bone">Claim your page</Link>
            <Link href="/partners#featured" className="text-smoke hover:text-bone">Get featured</Link>
            <Link href="/partners#ticketing" className="text-smoke hover:text-bone">Sell tickets & tables</Link>
          </div>
          <div className="grid content-start gap-2">
            <div className="eyebrow mb-1">For brands</div>
            <Link href="/partners#brands" className="text-smoke hover:text-bone">Advertise with us</Link>
            <Link href="/partners#brands" className="text-smoke hover:text-bone">Audience & data</Link>
            <Link href="/partners#brands" className="text-smoke hover:text-bone">Sponsor a night</Link>
            <Link href="/about" className="text-smoke hover:text-bone">How we find nights</Link>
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
