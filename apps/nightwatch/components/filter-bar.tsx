"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/cn";

const WHEN = [
  ["tonight", "Tonight"],
  ["tomorrow", "Tomorrow"],
  ["weekend", "This weekend"],
  ["week", "Next 7 days"],
  ["month", "This month"],
] as const;

/**
 * Filters live in the URL (?when=weekend&nocover=1), so every filtered view is shareable and
 * crawlable. Genre is a path segment (/mumbai/techno) for SEO.
 */
export function FilterBar({ city, genres, counts, activeGenre, areas }: {
  city: string;
  genres: { slug: string; name: string }[];
  counts: Record<string, number>;
  activeGenre?: string;
  areas: string[];
}) {
  const sp = useSearchParams();
  const path = usePathname();
  const when = sp.get("when") ?? "month";
  const area = sp.get("area");
  const nocover = sp.get("nocover") === "1";

  const withParam = (k: string, v: string | null) => {
    const p = new URLSearchParams(sp.toString());
    if (v === null) p.delete(k); else p.set(k, v);
    const s = p.toString();
    return s ? `${path}?${s}` : path;
  };
  const genreHref = (g?: string) => {
    const s = sp.toString();
    return `/${city}${g ? `/${g}` : ""}${s ? `?${s}` : ""}`;
  };
  const total = Object.values(counts).reduce((a, b) => Math.max(a, b), 0);

  const chip = "flex-none inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] transition-colors";
  const on = "border-bone bg-bone text-ink";
  const off = "border-line text-bone hover:border-smoke";

  return (
    <div className="sticky top-[calc(56px+env(safe-area-inset-top,0px))] z-30 -mx-4 border-b border-line bg-ink/90 backdrop-blur-xl sm:mx-0">
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 sm:px-0" role="toolbar" aria-label="When">
        {WHEN.map(([k, label]) => (
          <Link key={k} href={withParam("when", k === "month" ? null : k)} scroll={false} aria-current={when === k ? "true" : undefined} className={cn(chip, when === k ? on : off)}>{label}</Link>
        ))}
        <span className="mx-1 w-px flex-none bg-line" />
        <Link href={withParam("nocover", nocover ? null : "1")} scroll={false} aria-pressed={nocover} className={cn(chip, nocover ? on : off)}>No cover</Link>
        {areas.slice(0, 6).map((a) => (
          <Link key={a} href={withParam("area", area === a ? null : a)} scroll={false} aria-pressed={area === a} className={cn(chip, area === a ? on : off)}>{a}</Link>
        ))}
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3 sm:px-0" role="toolbar" aria-label="Genre">
        <Link href={genreHref()} scroll={false} className={cn(chip, "h-8", !activeGenre ? on : off)}>All</Link>
        {genres.map((g) => (
          <Link key={g.slug} href={genreHref(g.slug)} scroll={false} className={cn(chip, "h-8", activeGenre === g.slug ? on : off, !counts[g.slug] && activeGenre !== g.slug && "opacity-40")}>
            {g.name}
            <span className={cn("font-mono text-[11px]", activeGenre === g.slug ? "text-ink/60" : "text-smoke")}>{counts[g.slug] ?? 0}</span>
          </Link>
        ))}
        <span className="sr-only">{total}</span>
      </div>
    </div>
  );
}
