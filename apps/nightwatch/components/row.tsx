import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Poster } from "./poster";

/** Direction A list row: small print thumb, one quiet line, one bold line, a chevron. */
export function Row({ href, title, kicker, image, sheet }: { href: string; title: string; kicker: string; image?: string; sheet?: boolean }) {
  return (
    <Link href={href} scroll={sheet ? false : undefined} className="group flex items-center gap-4 py-3.5">
      <span className="relative h-14 w-14 flex-none overflow-hidden rounded-[6px] sm:h-16 sm:w-16"><Poster title={title} image={image} bare /></span>
      <span className="min-w-0 flex-1">
        <small className="block truncate text-[12px] text-smoke">{kicker}</small>
        <b className="block truncate font-display text-[20px] font-extrabold uppercase leading-tight [font-variation-settings:'wdth'_70]">{title}</b>
      </span>
      <ChevronRight className="h-4 w-4 flex-none text-smoke transition group-hover:translate-x-0.5 group-hover:text-bone" />
    </Link>
  );
}

/** Direction A panel: small place line, a big title, then the content. */
export function Panel({ place, title, children }: { place?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="gutter mx-auto max-w-[860px] pb-10 pt-5">
      {place && <div className="font-mono text-[11px] uppercase tracking-[.14em] text-smoke">{place}</div>}
      <h1 className="display text-[clamp(44px,8vw,76px)] leading-[.9]">{title}</h1>
      <div className="mt-5">{children}</div>
    </section>
  );
}
