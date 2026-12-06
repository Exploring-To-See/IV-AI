"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, Shuffle } from "lucide-react";
import type { LabNight } from "@/lib/lab/nights";
import { Poster } from "../poster";
import { LabSwitch, FILL } from "./lab-switch";
import { cn } from "@/lib/cn";

/*
  Direction B, "Wall". An endless poster wall you throw around with a finger or mouse.
  Posters repeat on a torus so the wall never ends; the drag velocity leans every poster
  (a cheap "liquid" distortion, no WebGL needed); search lights the matches and sinks the rest.
  Tap a poster: it opens the night sheet.
*/
const W = 210, H = 262, GAP = 18;

export function Wall({ nights }: { nights: LabNight[] }) {
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const [q, setQ] = useState("");
  const [order, setOrder] = useState(() => nights.map((_, i) => i));
  const cols = 9;
  const rows = Math.max(4, Math.ceil(order.length / cols));
  const cellW = W + GAP, cellH = H + GAP;
  const s = q.trim().toLowerCase();
  const hit = useMemo(() => new Set(nights.filter((n) => !s || `${n.title} ${n.venue} ${n.area} ${n.cityName} ${n.genre} ${n.artists}`.toLowerCase().includes(s)).map((n) => n.slug)), [nights, s]);

  // The grid repeats: cols x rows cells, each tile drawn once and wrapped by the camera.
  const cells = useMemo(() => Array.from({ length: cols * rows }, (_, k) => nights[order[k % order.length]]), [nights, order, rows]);

  useEffect(() => {
    const el = stage.current!;
    let x = 0, y = 0, vx = -0.35, vy = -0.2, drag = false, lx = 0, ly = 0, moved = 0, raf = 0, idle = true;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spanX = cols * cellW, spanY = rows * cellH;
    const draw = () => {
      if (!drag) {
        x += vx; y += vy;
        vx *= idle ? 1 : 0.94; vy *= idle ? 1 : 0.94;
        if (!idle && Math.hypot(vx, vy) < 0.05) { idle = true; vx = -0.35; vy = -0.2; }
      }
      const w = el.clientWidth, h = el.clientHeight;
      const lean = Math.max(-14, Math.min(14, vx * 1.4)), tilt = Math.max(-10, Math.min(10, -vy * 1.1));
      tiles.current.forEach((t, k) => {
        if (!t) return;
        const c = k % cols, r = Math.floor(k / cols);
        let px = ((c * cellW + x) % spanX + spanX) % spanX - cellW;
        let py = ((r * cellH + y + (c % 2) * cellH * 0.45) % spanY + spanY) % spanY - cellH;
        if (px > w + cellW) px -= spanX;
        if (py > h + cellH) py -= spanY;
        // Distance from centre: things near the middle are a touch bigger (a lens).
        const dx = (px + W / 2 - w / 2) / w, dy = (py + H / 2 - h / 2) / h;
        const sc = 1.06 - Math.min(0.16, Math.hypot(dx, dy) * 0.22);
        t.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) perspective(700px) rotateY(${lean.toFixed(2)}deg) rotateX(${tilt.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      });
      raf = requestAnimationFrame(draw);
    };
    const down = (e: PointerEvent) => { drag = true; idle = false; lx = e.clientX; ly = e.clientY; moved = 0; vx = vy = 0; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      x += dx; y += dy; vx = dx; vy = dy; moved += Math.abs(dx) + Math.abs(dy);
    };
    const up = (e: PointerEvent) => {
      drag = false;
      if (moved < 6) {
        const t = (document.elementsFromPoint(e.clientX, e.clientY).find((n) => (n as HTMLElement).dataset?.slug) as HTMLElement | undefined);
        if (t?.dataset.slug) router.push(`/event/${t.dataset.slug}`, { scroll: false });
      }
    };
    const wheel = (e: WheelEvent) => { e.preventDefault(); idle = false; vx -= e.deltaX * 0.08; vy -= e.deltaY * 0.08; };
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input")) return;
      const k = { ArrowLeft: [24, 0], ArrowRight: [-24, 0], ArrowUp: [0, 24], ArrowDown: [0, -24] }[e.key];
      if (k) { idle = false; vx = k[0]; vy = k[1]; }
    };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up);
    el.addEventListener("wheel", wheel, { passive: false }); addEventListener("keydown", key);
    if (reduce) { vx = vy = 0; }
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("wheel", wheel); removeEventListener("keydown", key); };
  }, [cellW, cellH, rows, router]);

  return (
    <div className={cn(FILL, "bg-ink")}>
      <div ref={stage} className="absolute inset-0 cursor-grab touch-none select-none active:cursor-grabbing" aria-label="Poster wall. Drag to explore, tap a poster to open it.">
        {cells.map((n, k) => {
          const on = hit.has(n.slug);
          return (
            <button key={k} ref={(r) => { tiles.current[k] = r; }} data-slug={n.slug} type="button" tabIndex={k < nights.length ? 0 : -1}
              onKeyDown={(e) => { if (e.key === "Enter") router.push(`/event/${n.slug}`, { scroll: false }); }}
              aria-label={`${n.title}, ${n.when}, ${n.cityName}`}
              className={cn("absolute left-0 top-0 overflow-hidden rounded-[6px] text-left transition-[opacity,filter] duration-500 will-change-transform", on ? "opacity-100" : "opacity-[.12] grayscale")}
              style={{ width: W, height: H }}>
              <Poster title={n.title} palette={n.palette} image={n.image} size="md" className="pointer-events-none" />
              <span className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-2.5 text-[11px] font-medium text-bone/90">
                <span>{n.cityName}</span><span className={n.day === 0 ? "text-strobe" : ""}>{n.day === 0 ? "Tonight" : n.when.split(" · ")[0]}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,#08070bcc_100%)]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-2 p-3 sm:p-4">
        <label className="pointer-events-auto flex h-12 w-full max-w-[420px] items-center gap-2.5 rounded-full border border-white/10 bg-ink/75 px-4 backdrop-blur-xl focus-within:border-uv">
          <Search className="h-4 w-4 flex-none text-smoke" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Light up a vibe: techno, Goa, rooftop…" aria-label="Search the wall" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-smoke" />
          {q ? <button type="button" aria-label="Clear" onClick={() => setQ("")}><X className="h-4 w-4 text-smoke" /></button>
            : <button type="button" aria-label="Shuffle the wall" onClick={() => setOrder((o) => [...o].sort(() => Math.random() - 0.5))}><Shuffle className="h-4 w-4 text-smoke" /></button>}
        </label>
        <LabSwitch />
      </div>
      <p className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-ink/70 px-3 py-1.5 text-[12px] text-bone/80 backdrop-blur">
        {s ? `${hit.size} lit up` : "Drag anywhere. Tap a poster."}
      </p>
    </div>
  );
}
