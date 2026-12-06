import { cn } from "@/lib/cn";
import type { Palette } from "@/lib/types";
import { PrintArt } from "./print-art";

/**
 * Event artwork. Real listings carry verified images; when a listing has none we print a
 * two-ink flyer (PrintArt) and set the title on it, so the poster wall never has a grey hole.
 */
export function Poster({ title, subtitle, image, size = "md", seed = 0, bare, className }: {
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
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt="" className={cn("absolute inset-0 h-full w-full object-cover", className)} />;
  }
  const fs = { sm: "text-[22px]", md: "text-[clamp(26px,4.2vw,34px)]", lg: "text-[clamp(44px,7vw,72px)]", xl: "text-[clamp(56px,10vw,120px)]" }[size];
  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden", className)}>
      <PrintArt seed={`${title}${seed}`} className="absolute inset-0 h-full w-full" />
      {!bare && (
        <div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(to_top,#0e1430e6,#0e143066_45%,transparent_70%)] p-3 sm:p-4">
          <div className={cn("display text-bone", fs)}>{title}</div>
          {subtitle && <div className="mt-2 font-mono text-[10px] uppercase tracking-[.12em] text-bone/80">{subtitle}</div>}
        </div>
      )}
    </div>
  );
}
