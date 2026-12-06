"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export const LAB = [
  { href: "/lab/atlas", key: "A", name: "Atlas", line: "India at night from space" },
  { href: "/lab/wall", key: "B", name: "Wall", line: "An endless poster wall" },
  { href: "/lab/radar", key: "C", name: "Radar", line: "Tonight on a clock" },
];

/** Floating switcher so the three Search directions can be compared side by side. */
export function LabSwitch({ className }: { className?: string }) {
  const path = usePathname();
  return (
    <nav aria-label="Search directions" className={cn("pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-ink/70 p-1 text-[12px] backdrop-blur-xl", className)}>
      {LAB.map((l) => (
        <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}
          className={cn("flex h-8 items-center gap-1.5 rounded-full px-3 transition", path === l.href ? "bg-bone text-ink" : "text-smoke hover:text-bone")}>
          <b className="font-mono">{l.key}</b>{l.name}
        </Link>
      ))}
    </nav>
  );
}

/** Full viewport between the header and the phone tab bar, no page scroll. */
export const FILL = "relative h-[calc(100dvh-57px-64px-env(safe-area-inset-bottom,0px))] overflow-hidden md:h-[calc(100dvh-65px)]";
