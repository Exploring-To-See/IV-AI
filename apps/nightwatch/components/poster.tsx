import { cn } from "@/lib/cn";
import type { Palette } from "@/lib/types";

/** House palettes for anything that arrives without one (same family as the sample listings). */
const HOUSE: Palette[] = [
  ["#1b0f3a", "#7b5cff", "#f2eef6"],
  ["#2a0d1c", "#ff4f7b", "#fff1f4"],
  ["#0b2a2a", "#2fe0c0", "#ecfffb"],
  ["#2b1a05", "#ffb02e", "#fff6e6"],
  ["#10172e", "#4f8cff", "#eef3ff"],
  ["#1d2608", "#b8f53a", "#f7ffe8"],
];

export function hashOf(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function paletteFor(key: string): Palette {
  return HOUSE[hashOf(key) % HOUSE.length];
}

/**
 * Event artwork. Real listings carry verified images; when a listing has none we draw a
 * typographic flyer from the title so the poster wall never has a grey hole.
 */
export function Poster({ title, subtitle, palette, image, size = "md", seed = 0, bare, className }: {
  title: string;
  subtitle?: string;
  palette?: Palette;
  image?: string;
  size?: "sm" | "md" | "lg" | "xl";
  seed?: number | string;
  /** Art only, no lettering: used where the title is set right below. */
  bare?: boolean;
  className?: string;
}) {
  const [bg, glow, ink] = palette ?? paletteFor(title);
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt="" className={cn("absolute inset-0 h-full w-full object-cover", className)} />;
  }
  const words = title.replace(/:/g, "").split(/\s+/);
  const fs = { sm: "text-[22px]", md: "text-[clamp(26px,4.2vw,34px)]", lg: "text-[clamp(44px,7vw,72px)]", xl: "text-[clamp(56px,10vw,120px)]" }[size];
  const n = typeof seed === "number" ? seed : hashOf(seed + title);
  const x = (n * 37) % 100;
  return (
    <div
      aria-hidden
      className={cn("grain absolute inset-0 flex flex-col overflow-hidden", size === "sm" || size === "md" ? "justify-end p-3" : "justify-start p-5 sm:p-7", className)}
      style={{
        background: `radial-gradient(120% 80% at ${x}% 0%, ${glow}cc, transparent 55%), radial-gradient(100% 70% at 100% 100%, ${glow}55, transparent 60%), ${bg}`,
        color: ink,
      }}
    >
      {!bare && <div className={cn("display opacity-95 mix-blend-screen", fs)}>
        {words.map((w, i) => (
          <span key={i} className="block">{w}</span>
        ))}
      </div>}
      {subtitle && !bare && <div className="mt-2 font-mono text-[10px] uppercase tracking-[.12em] opacity-80">{subtitle}</div>}
    </div>
  );
}
