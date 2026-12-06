"use client";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { EyeMood } from "@/lib/eye";
import wordmark from "@/brand/wordmark.json";

/*
  Nightwatch logo, L1 "Beams": the Watcher (an eye whose iris is a record) under five stage beams,
  then NIGHTWATCH in Unbounded ExtraBold as outlines. Same geometry as brand/logo.cjs, which writes the static files.
  Live: blinks, follows the pointer, winks on Follow, spins and flashes on Book, goes sleepy on sold-out nights.
*/
const ALM = "M4 60Q50 14 96 60Q50 106 4 60Z";
const RAYS = [-48, -24, 0, 24, 48].map((a) => {
  const r = (a * Math.PI) / 180, x = Math.sin(r), y = -Math.cos(r);
  return [50 + x * 35, 60 + y * 35, 50 + x * 46, 60 + y * 46].map((v) => +v.toFixed(2));
});

export function Mark({ className, live = true }: { className?: string; live?: boolean }) {
  const id = useId().replace(/:/g, "");
  const root = useRef<SVGSVGElement>(null);
  const iris = useRef<SVGGElement>(null);
  const [mood, setMood] = useState<EyeMood | "idle">("idle");
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (!live) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, x = 0, y = 0, blinkT = 0, moodT = 0;
    const follow = () => {
      raf = 0;
      const b = root.current?.getBoundingClientRect();
      if (!b || !iris.current) return;
      const dx = x - (b.left + b.width / 2), dy = y - (b.top + b.height * 0.64), k = Math.hypot(dx, dy) + 160;
      iris.current.style.transform = `translate(${((dx / k) * 13).toFixed(2)}px, ${((dy / k) * 5).toFixed(2)}px)`;
    };
    const onMove = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(follow); };
    const doBlink = () => { setBlink(true); setTimeout(() => setBlink(false), 150); };
    const loop = () => { doBlink(); blinkT = window.setTimeout(loop, 3000 + Math.random() * 3000); };
    const onMood = (e: Event) => {
      const m = (e as CustomEvent<EyeMood>).detail;
      clearTimeout(moodT);
      if (m === "wink") doBlink();
      setMood(m);
      moodT = window.setTimeout(() => setMood("idle"), m === "sleepy" ? 2600 : 1300);
    };
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("nw:eye", onMood);
    if (!reduce) blinkT = window.setTimeout(loop, 1200);
    return () => { removeEventListener("pointermove", onMove); removeEventListener("nw:eye", onMood); clearTimeout(blinkT); clearTimeout(moodT); cancelAnimationFrame(raf); };
  }, [live]);

  return (
    <svg ref={root} viewBox="0 6 100 84" className={cn("nw-mark overflow-visible", className)} data-mood={mood} data-blink={blink || undefined} aria-hidden="true">
      <defs><clipPath id={id}><path d={ALM} /></clipPath></defs>
      <g className="nw-rays">
        {RAYS.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-uv)" strokeWidth="6.5" strokeLinecap="round" />)}
      </g>
      <g className="nw-lid">
        <path d={ALM} fill="var(--color-bone)" />
        <g clipPath={`url(#${id})`}>
          <g ref={iris} className="nw-iris">
            <circle cx="50" cy="60" r="22" fill="#141016" />
            {[13.5, 16.8, 19.8].map((r) => <circle key={r} cx="50" cy="60" r={r} fill="none" stroke="#F4F0E7" strokeOpacity=".2" strokeWidth="1.1" />)}
            <g className="nw-label">
              <circle cx="50" cy="60" r="8.6" fill="var(--color-uv)" />
              <circle cx="50" cy="54.3" r="1.5" fill="var(--color-strobe)" />
            </g>
            <circle cx="50" cy="60" r="1.9" fill="#141016" />
            <ellipse cx="42.5" cy="52.5" rx="4.2" ry="2.6" transform="rotate(-35 42.5 52.5)" fill="#F4F0E7" fillOpacity=".9" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 -77 ${wordmark.full.width} 79`} className={className} aria-hidden="true">
      <path d={wordmark.full.d} fill="currentColor" />
    </svg>
  );
}

/** Header lockup. The wordmark drops on very narrow phones; the eye stays. */
export function Logo({ className, live = true }: { className?: string; live?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-bone", className)}>
      <Mark live={live} className="h-[30px] w-[36px] flex-none" />
      <Wordmark className="h-[11px] w-auto min-[400px]:h-[14px] sm:h-[16px]" />
      <span className="sr-only">Nightwatch</span>
    </span>
  );
}
