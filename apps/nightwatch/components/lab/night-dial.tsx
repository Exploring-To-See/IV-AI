"use client";
import { useEffect, useRef } from "react";
import type { LabNight } from "@/lib/lab/nights";
import { cn } from "@/lib/cn";

/** Hours since 4 PM (a night runs 4 PM to 4 AM, 12 hours round the dial). */
export const toNight = (h: number) => (h - 16 + 24) % 24;
const ang = (t: number) => (t / 12) * 360 - 90;
const clock = (t: number) => { const h = (16 + Math.floor(t)) % 24; const m = Math.round((t % 1) * 60); return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h >= 12 ? "PM" : "AM"}`; };
const at = (t: number, r: number) => { const a = (ang(t) * Math.PI) / 180; return [60 + Math.cos(a) * r, 60 + Math.sin(a) * r]; };

/**
  The Radar direction folded into Atlas: a small night clock. Every night is a tick on the rim,
  a sweep circles it, and dragging the hand sets "starts from". Back to 4 PM means any time.
*/
export function NightDial({ nights, from, onFrom, className }: { nights: LabNight[]; from: number; onFrom: (t: number) => void; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const sweep = useRef<SVGGElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { sweep.current?.setAttribute("transform", `rotate(${((((t - t0) / 6000) % 1) * 360).toFixed(1)} 60 60)`); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const set = (e: React.PointerEvent) => {
    const b = svg.current!.getBoundingClientRect();
    const a = (Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180) / Math.PI + 90;
    const t = Math.round(((((a + 360) % 360) / 360) * 12) * 2) / 2;
    onFrom(t >= 12 ? 0 : t);
  };
  const key = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.5 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.5 : 0;
    if (d) { e.preventDefault(); onFrom(Math.min(11.5, Math.max(0, from + d))); }
  };
  const [hx, hy] = at(from, 46);
  const ticks = nights.filter((n) => toNight(n.hour) <= 12);

  return (
    <div className={cn("flex items-center gap-2.5 rounded-full border border-white/10 bg-ink/75 py-1 pl-1 pr-4 sm:py-1.5 sm:pl-1.5 backdrop-blur-xl", className)}>
      <svg ref={svg} viewBox="0 0 120 120" className="h-[64px] w-[64px] flex-none cursor-grab touch-none select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-uv active:cursor-grabbing sm:h-[96px] sm:w-[96px]"
        role="slider" tabIndex={0} aria-label="Starts from" aria-valuemin={0} aria-valuemax={11.5} aria-valuenow={from} aria-valuetext={from ? `From ${clock(from)}` : "Any time"}
        onPointerDown={(e) => { svg.current!.setPointerCapture(e.pointerId); set(e); }} onPointerMove={(e) => { if (e.buttons) set(e); }} onKeyDown={key}>
        <circle cx="60" cy="60" r="56" fill="#08070b" stroke="#262231" />
        {from > 0 && <path d={`M60 60 L${at(0, 56).join(" ")} A56 56 0 ${from > 6 ? 1 : 0} 1 ${at(from, 56).join(" ")} Z`} fill="#08070b" opacity=".75" />}
        <g ref={sweep}>
          {Array.from({ length: 14 }, (_, k) => {
            const a0 = (-90 - k * 2.4) * Math.PI / 180, a1 = (-90 - (k + 1) * 2.4) * Math.PI / 180;
            return <path key={k} d={`M60 60 L${60 + Math.cos(a0) * 54} ${60 + Math.sin(a0) * 54} A54 54 0 0 0 ${60 + Math.cos(a1) * 54} ${60 + Math.sin(a1) * 54} Z`} fill="#f4ff5c" opacity={(0.3 * (1 - k / 14) ** 2).toFixed(3)} />;
          })}
        </g>
        {[0, 3, 6, 9].map((t) => { const [x, y] = at(t, 38); return <text key={t} x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fontWeight="600" fill="#8f889c">{clock(t).replace(" ", "").replace(/(AM|PM)$/, (m) => m[0].toLowerCase())}</text>; })}
        {ticks.map((n) => { const t = toNight(n.hour); const [x, y] = at(t, 51); return <circle key={n.slug} cx={x} cy={y} r="2.2" fill={t >= from ? (n.day === 0 ? "#f4ff5c" : "#a38bff") : "#3a3546"} />; })}
        <line x1="60" y1="60" x2={hx} y2={hy} stroke="#a38bff" strokeWidth="3" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r="6" fill="#a38bff" stroke="#08070b" strokeWidth="2" />
        <circle cx="60" cy="60" r="4" fill="#f2eef6" />
      </svg>
      <span className="grid leading-tight">
        <small className="text-[10px] uppercase sm:text-[11px] tracking-[.12em] text-smoke">Starts</small>
        <b className="text-[15px] font-semibold sm:text-[17px]">{from ? `from ${clock(from)}` : "any time"}</b>
        {from > 0 && <button type="button" onClick={() => onFrom(0)} className="w-max text-[12px] text-uv">Reset</button>}
      </span>
    </div>
  );
}
