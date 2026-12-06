"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { LabNight } from "@/lib/lab/nights";
import { Poster } from "../poster";
import { LabSwitch, FILL } from "./lab-switch";
import { cn } from "@/lib/cn";

/*
  Direction C, "Radar". The night as a clock, 4 PM at the top running round to 4 AM.
  Each ring is a city, each blip a night placed at its start time. A sweep circles the dial;
  blips flash as it passes. Drag the hand to scrub the night: the list shows what starts then.
*/
const CITIES = ["mumbai", "delhi-ncr", "bengaluru", "goa", "pune", "hyderabad", "kolkata", "chennai"];
const NAMES: Record<string, string> = { mumbai: "Mumbai", "delhi-ncr": "Delhi", bengaluru: "Bengaluru", goa: "Goa", pune: "Pune", hyderabad: "Hyderabad", kolkata: "Kolkata", chennai: "Chennai" };
const toNight = (h: number) => ((h - 16 + 24) % 24); // hours since 4 PM (0..24)
const angle = (h: number) => (toNight(h) / 12) * 360 - 90; // 12 hours round the dial

export function Radar({ nights }: { nights: LabNight[] }) {
  const svg = useRef<SVGSVGElement>(null);
  const sweep = useRef<SVGGElement>(null);
  const [q, setQ] = useState("");
  const [day, setDay] = useState<0 | 1 | 2>(0);
  const [hand, setHand] = useState(6); // hours since 4 PM
  const [hot, setHot] = useState<string | null>(null);
  const s = q.trim().toLowerCase();
  const list = useMemo(() => nights.filter((n) => n.day === day && toNight(n.hour) <= 12 && (!s || `${n.title} ${n.venue} ${n.area} ${n.cityName} ${n.genre} ${n.artists}`.toLowerCase().includes(s))), [nights, day, s]);
  const near = useMemo(() => [...list].sort((a, b) => Math.abs(toNight(a.hour) - hand) - Math.abs(toNight(b.hour) - hand)).slice(0, 5), [list, hand]);

  // Sweep: one turn every 6 s; blips flash as it passes.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const a = (((t - t0) / 6000) % 1) * 360;
      sweep.current?.setAttribute("transform", `rotate(${(a - 90).toFixed(2)} 500 500)`);
      svg.current?.querySelectorAll<SVGGElement>("[data-a]").forEach((b) => {
        const d = (a - Number(b.dataset.a) + 360) % 360;
        b.style.opacity = String(Math.max(0.45, 1 - d / 140));
        b.style.transform = d < 12 ? "scale(1.6)" : "";
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [list]);

  const ring = (city: string) => 150 + CITIES.indexOf(city) * 40;
  const pos = (n: LabNight) => { const r = ring(n.city), a = (angle(n.hour) * Math.PI) / 180; return [500 + Math.cos(a) * r, 500 + Math.sin(a) * r]; };
  const handA = (hand / 12) * 360 - 90;

  const scrub = (e: React.PointerEvent) => {
    const b = svg.current!.getBoundingClientRect();
    const a = Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180 / Math.PI + 90;
    setHand(Math.round((((a + 360) % 360) / 360) * 12 * 4) / 4);
  };
  const clock = (h: number) => { const t = (16 + h) % 24; const hh = Math.floor(t), mm = Math.round((t - hh) * 60); return `${((hh + 11) % 12) + 1}${mm ? `:${String(mm).padStart(2, "0")}` : ""} ${hh >= 12 ? "PM" : "AM"}`; };

  return (
    <div className={cn(FILL, "bg-ink")}>
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,#a38bff1f,transparent_70%)]" />
      <div className="relative grid h-full grid-rows-[auto_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[auto_minmax(0,1fr)]">
        <div className="z-10 flex flex-wrap items-start justify-between gap-2 p-3 sm:p-4 lg:col-span-2">
          <label className="flex h-12 w-full max-w-[420px] items-center gap-2.5 rounded-full border border-white/10 bg-ink/75 px-4 backdrop-blur-xl focus-within:border-uv">
            <Search className="h-4 w-4 flex-none text-smoke" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter the radar" aria-label="Search the radar" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-smoke" />
            {q && <button type="button" aria-label="Clear" onClick={() => setQ("")}><X className="h-4 w-4 text-smoke" /></button>}
          </label>
          <div className="flex items-center gap-2">
            {(["Tonight", "Tomorrow", "Day after"] as const).map((l, k) => (
              <button key={l} type="button" aria-pressed={day === k} onClick={() => setDay(k as 0 | 1 | 2)} className={cn("h-9 rounded-full px-3.5 text-[13px] font-medium", day === k ? "bg-bone text-ink" : "border border-line text-bone")}>{l}</button>
            ))}
            <LabSwitch className="hidden md:flex" />
          </div>
        </div>

        <div className="relative grid min-h-0 place-items-center p-2">
          <svg ref={svg} viewBox="0 0 1000 1000" className="h-full max-h-full w-auto max-w-full touch-none select-none" role="img" aria-label={`${list.length} nights on the radar`}
            onPointerDown={(e) => { (e.target as Element).closest("[data-slug]") || (svg.current!.setPointerCapture(e.pointerId), scrub(e)); }}
            onPointerMove={(e) => { if (e.buttons) scrub(e); }}>
            <defs>
              <radialGradient id="rg"><stop offset="0" stopColor="#a38bff" stopOpacity=".0" /><stop offset="1" stopColor="#a38bff" stopOpacity=".35" /></radialGradient>
              
            </defs>
            {CITIES.map((c) => <circle key={c} cx="500" cy="500" r={ring(c)} fill="none" stroke="#262231" strokeWidth="1.5" />)}
            {CITIES.map((c) => <text key={c} x="508" y={500 - ring(c) + 16} fill="#8f889c" fontSize="15" fontFamily="var(--font-mono, monospace)">{NAMES[c]}</text>)}
            {Array.from({ length: 12 }, (_, h) => {
              const a = ((h / 12) * 360 - 90) * Math.PI / 180;
              return (
                <g key={h}>
                  <line x1={500 + Math.cos(a) * 120} y1={500 + Math.sin(a) * 120} x2={500 + Math.cos(a) * 452} y2={500 + Math.sin(a) * 452} stroke="#1a1724" strokeWidth="1" />
                  <text x={500 + Math.cos(a) * 478} y={500 + Math.sin(a) * 478 + 6} textAnchor="middle" fill={h === 0 || h === 6 ? "#f2eef6" : "#8f889c"} fontSize="18" fontWeight="600">{clock(h).replace(" ", "")}</text>
                </g>
              );
            })}
            <g ref={sweep}>
              {/* A fading trail of thin slices behind a bright leading edge. */}
              {Array.from({ length: 36 }, (_, k) => {
                const a0 = (-k * 1.6 * Math.PI) / 180, a1 = (-(k + 1) * 1.6 * Math.PI) / 180;
                return <path key={k} d={`M500 500 L${500 + Math.cos(a0) * 452} ${500 + Math.sin(a0) * 452} A452 452 0 0 0 ${500 + Math.cos(a1) * 452} ${500 + Math.sin(a1) * 452} Z`} fill="#f4ff5c" opacity={(0.26 * (1 - k / 36) ** 2).toFixed(3)} />;
              })}
              <line x1="500" y1="500" x2="952" y2="500" stroke="#f4ff5c" strokeWidth="2" opacity=".8" />
            </g>
            {/* scrub hand */}
            <line x1="500" y1="500" x2={500 + Math.cos(handA * Math.PI / 180) * 452} y2={500 + Math.sin(handA * Math.PI / 180) * 452} stroke="#a38bff" strokeWidth="3" />
            <circle cx={500 + Math.cos(handA * Math.PI / 180) * 452} cy={500 + Math.sin(handA * Math.PI / 180) * 452} r="12" fill="#a38bff" />
            <circle cx="500" cy="500" r="110" fill="#08070b" stroke="#262231" />
            <text x="500" y="492" textAnchor="middle" fill="#f2eef6" fontSize="44" fontWeight="800" fontFamily="var(--font-display)">{clock(hand)}</text>
            <text x="500" y="526" textAnchor="middle" fill="#8f889c" fontSize="16">{list.length} nights</text>
            {list.map((n) => {
              const [x, y] = pos(n); const a = ((angle(n.hour) + 90) % 360 + 360) % 360;
              return (
                <Link key={n.slug} href={`/event/${n.slug}`} scroll={false} aria-label={`${n.title}, ${n.when}, ${n.cityName}`}>
                  <g data-slug={n.slug} data-a={a} style={{ transformOrigin: `${x}px ${y}px`, transition: "transform .25s" }} onPointerEnter={() => setHot(n.slug)} onPointerLeave={() => setHot(null)}>
                    <circle cx={x} cy={y} r="16" fill={n.day === 0 ? "#f4ff5c" : "#a38bff"} opacity=".18" />
                    <circle cx={x} cy={y} r="7" fill={n.day === 0 ? "#f4ff5c" : "#a38bff"} stroke="#08070b" strokeWidth="2" />
                    {hot === n.slug && <text x={x + 14} y={y - 12} fill="#f2eef6" fontSize="16" fontWeight="600">{n.title}</text>}
                  </g>
                </Link>
              );
            })}
          </svg>
        </div>

        <aside className="z-10 min-h-0 overflow-hidden border-t border-line bg-ink/80 px-3 pb-2 pt-2 backdrop-blur lg:border-l lg:border-t-0 lg:px-5 lg:pt-4">
          <h2 className="hidden font-mono text-[11px] uppercase tracking-[.14em] text-smoke lg:block">Starting around {clock(hand)}</h2>
          <ul className="no-scrollbar flex gap-2 overflow-x-auto lg:mt-2 lg:grid lg:gap-0 lg:divide-y lg:divide-line lg:overflow-visible">
            {near.map((n) => (
              <li key={n.slug} className="flex-none">
                <Link href={`/event/${n.slug}`} scroll={false} className="flex w-[230px] items-center gap-3 py-2 lg:w-auto lg:py-3">
                  <span className="relative h-12 w-12 flex-none overflow-hidden rounded-[4px]"><Poster title={n.title} palette={n.palette} image={n.image} bare /></span>
                  <span className="min-w-0 flex-1"><small className="block truncate text-[12px] text-smoke">{n.when.split(" · ")[1]} · {n.cityName}</small><b className="block truncate text-[15px] font-semibold">{n.title}</b></span>
                  <ArrowUpRight className="hidden h-4 w-4 flex-none text-smoke lg:block" />
                </Link>
              </li>
            ))}
            {!near.length && <li className="py-3 text-[13px] text-smoke">Nothing on the radar. Try another day.</li>}
          </ul>
          <LabSwitch className="mt-1 md:hidden" />
        </aside>
      </div>
    </div>
  );
}
