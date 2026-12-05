"use client";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/cn";

// Phone only: the poster pushes tickets below the fold, so keep price + one action in reach.
// Hides while the tickets section is on screen.
export function StickyBook({ price, when, soldOut, target = "tickets" }: { price: string; when: string; soldOut?: boolean; target?: string }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setHidden(en.isIntersecting || en.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return (
    <div
      aria-hidden={hidden}
      className={cn(
        "fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom,0px))] z-30 flex items-center justify-between gap-3 rounded-2xl border border-line bg-slab/95 py-2 pl-4 pr-2 shadow-[0_12px_40px_-12px_#000] backdrop-blur-xl transition-[opacity,transform] duration-300 md:hidden",
        hidden && "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <div className="min-w-0">
        <div className="truncate font-mono text-[13px] tabular-nums text-bone">{price}</div>
        <div className="truncate text-[11px] text-smoke">{when}</div>
      </div>
      <a href={`#${target}`} tabIndex={hidden ? -1 : 0} className={cn("inline-flex h-11 flex-none items-center gap-1.5 px-5 text-[17px]", soldOut ? "rounded-full border border-line font-sans text-[14px] font-medium text-bone" : "ticket")}>
        {soldOut ? "Waitlist" : "Book"}<ArrowDown className="h-4 w-4" />
      </a>
    </div>
  );
}
