"use client";
import "maplibre-gl/dist/maplibre-gl.css";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, X, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Map as MLMap, Marker, GeoJSONSource } from "maplibre-gl";
import type { LabNight } from "@/lib/lab/nights";
import { CITY_GEO } from "@/lib/data/geo";
import { Poster } from "../poster";
import { LabSwitch, FILL } from "./lab-switch";
import { cn } from "@/lib/cn";
import { eye } from "@/lib/eye";
import { NightDial, toNight } from "./night-dial";

/*
  Direction A, "Atlas". India from space at night: NASA Black Marble city lights (GIBS, no key)
  on a MapLibre globe. Parties pulse in lime. Tap a city or a night and the camera flies in,
  tilts, and the night's card rises; "India" flies back out. Street map (OpenFreeMap dark)
  fades in under the lights as you zoom.
*/
const DARK = "https://tiles.openfreemap.org/styles/dark";
const NIGHT = "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png";
const INDIA_BOUNDS: [[number, number], [number, number]] = [[68.2, 7.2], [97.4, 35.2]];
type When = "tonight" | "week" | "all";
/** Room for the search bar on top and the card at the bottom. */
const indiaPad = () => (innerWidth < 640 ? { top: 190, bottom: 40, left: 70, right: 30 } : { top: 150, bottom: 60, left: 80, right: 80 });

export function Atlas({ nights, mode = "lab" }: { nights: LabNight[]; mode?: "lab" | "search" }) {
  const router = useRouter();
  const lab = mode === "lab";
  const [from, setFrom] = useState(0); // hours after 4 PM; 0 = any time
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const [ready, setReady] = useState(false);
  const [q, setQ] = useState("");
  const [when, setWhen] = useState<When>("week");
  const [pick, setPick] = useState<LabNight | null>(null);
  const [focus, setFocus] = useState<string | null>(null);

  // Day and search filters first; the dial shows these, then trims by start time.
  const pool = useMemo(() => {
    const s = q.trim().toLowerCase();
    return nights.filter((n) => (when === "all" || (when === "tonight" ? n.day === 0 : n.day <= 7))
      && (!s || `${n.title} ${n.venue} ${n.area} ${n.cityName} ${n.genre} ${n.artists}`.toLowerCase().includes(s)));
  }, [nights, q, when]);
  const shown = useMemo(() => from === 0 ? pool : pool.filter((n) => toNight(n.hour) >= from && toNight(n.hour) <= 12), [pool, from]);

  // Build the map once.
  useEffect(() => {
    let alive = true, raf = 0;
    (async () => {
      const ml = await import("maplibre-gl");
      if (!alive || !box.current) return;
      ml.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const m = new ml.Map({
        container: box.current, style: DARK, center: [78, 18], zoom: 1.4, attributionControl: false,
        maxPitch: 70, renderWorldCopies: false,
      });
      map.current = m;
      m.addControl(new ml.AttributionControl({ compact: true, customAttribution: "Night lights: NASA Black Marble via GIBS" }), "bottom-left");
      m.on("style.load", () => {
        m.setProjection({ type: "globe" });
        const first = m.getStyle().layers.find((l: { type: string; id: string }) => l.type === "symbol")?.id;
        m.addSource("night", { type: "raster", tiles: [NIGHT], tileSize: 256, maxzoom: 8, attribution: "NASA GIBS" });
        // City lights sit over the street map and fade out as you get close.
        m.addLayer({ id: "night", type: "raster", source: "night", paint: { "raster-opacity": ["interpolate", ["linear"], ["zoom"], 6, 1, 9.5, 0], "raster-fade-duration": 0, "raster-saturation": -0.2, "raster-contrast": 0.15 } }, first);
        m.addSource("nights", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
        m.addLayer({ id: "glow", type: "circle", source: "nights", paint: { "circle-color": "#f4ff5c", "circle-opacity": 0.22, "circle-blur": 1, "circle-radius": ["interpolate", ["linear"], ["zoom"], 3, 9, 12, 26] } });
        m.addLayer({ id: "dot", type: "circle", source: "nights", paint: { "circle-color": ["case", ["get", "tonight"], "#f4ff5c", "#a38bff"], "circle-stroke-color": "#08070b", "circle-stroke-width": 1.5, "circle-radius": ["interpolate", ["linear"], ["zoom"], 3, 2.5, 12, 7] } });
        m.addLayer({ id: "label", type: "symbol", source: "nights", minzoom: 11.5, layout: { "text-field": ["get", "title"], "text-size": 13, "text-offset": [0, 1.3], "text-anchor": "top", "text-font": ["Noto Sans Bold"] }, paint: { "text-color": "#f2eef6", "text-halo-color": "#08070b", "text-halo-width": 1.6 } });
        m.on("click", "dot", (ev: { features?: { properties?: Record<string, string> }[] }) => { const slug = ev.features?.[0]?.properties?.slug; const n = nights.find((x) => x.slug === slug); if (n) flyToNight(n); });
        m.on("mouseenter", "dot", () => { m.getCanvas().style.cursor = "pointer"; });
        m.on("mouseleave", "dot", () => { m.getCanvas().style.cursor = ""; });
        // Pulse.
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = (Math.sin((t - t0) / 520) + 1) / 2;
          if (m.getLayer("glow")) m.setPaintProperty("glow", "circle-opacity", 0.12 + k * 0.28);
          raf = requestAnimationFrame(tick);
        };
        if (!reduce) raf = requestAnimationFrame(tick);
        setReady(true);
        // Drop from space onto India.
        m.fitBounds(INDIA_BOUNDS, { padding: indiaPad(), duration: reduce ? 0 : 3200, essential: true });
        // Keep the credits collapsed to the (i) button.
        m.getContainer().querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
      });
    })();
    return () => { alive = false; cancelAnimationFrame(raf); map.current?.remove(); map.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Data + city markers follow the filters.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    (m.getSource("nights") as GeoJSONSource | undefined)?.setData({
      type: "FeatureCollection",
      features: shown.map((n) => ({ type: "Feature", geometry: { type: "Point", coordinates: [n.lng, n.lat] }, properties: { slug: n.slug, title: n.title, tonight: n.day === 0 } })),
    });
    let cancelled = false;
    (async () => {
      const ml = await import("maplibre-gl");
      if (cancelled) return;
      markers.current.forEach((mk) => mk.remove());
      const byCity = new Map<string, LabNight[]>();
      shown.forEach((n) => byCity.set(n.city, [...(byCity.get(n.city) ?? []), n]));
      markers.current = [...byCity].map(([city, list]) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "nw-city";
        el.innerHTML = `<b>${list.length}</b><span>${list[0].cityName}</span>`;
        el.setAttribute("aria-label", `${list.length} nights in ${list[0].cityName}`);
        el.onclick = (e) => { e.stopPropagation(); flyToCity(city); };
        const [lat, lng] = CITY_GEO[city];
        // West-coast cities put their label out over the sea so Mumbai and Pune don't collide.
        const west = city === "mumbai" || city === "goa" || city === "bengaluru";
        if (west) el.classList.add("nw-west");
        return new ml.Marker({ element: el, anchor: west ? "right" : "left", offset: [west ? -10 : 10, 0] }).setLngLat([lng, lat]).addTo(m);
      });
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, ready]);


  function flyToCity(city: string) {
    const [lat, lng] = CITY_GEO[city];
    setPick(null); setFocus(city);
    map.current?.flyTo({ center: [lng, lat], zoom: 11.2, pitch: 55, bearing: -18, duration: 2600, curve: 1.5, essential: true });
  }
  function flyToNight(n: LabNight) {
    setFocus(n.city); setPick(n);
    map.current?.flyTo({ center: [n.lng, n.lat], zoom: 14.2, pitch: 62, bearing: 24, duration: 2400, curve: 1.5, offset: [0, -80], essential: true });
  }
  function out() {
    setPick(null); setFocus(null);
    map.current?.fitBounds(INDIA_BOUNDS, { padding: indiaPad(), pitch: 0, bearing: 0, duration: 2400, essential: true });
  }

  const results = q.trim() ? shown.slice(0, 6) : [];

  return (
    <div className={cn(FILL, "bg-black", focus && "nw-in")}>
      <div ref={box} className="h-full w-full" />
      {/* top: search + filters + switcher */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 grid gap-2 p-3 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="pointer-events-auto w-full max-w-[420px]">
            <label className="flex h-12 items-center gap-2.5 rounded-full border border-white/10 bg-ink/75 px-4 backdrop-blur-xl focus-within:border-uv">
              <Search className="h-4 w-4 flex-none text-smoke" />
              <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && q.trim() && !lab) router.push(`/search?q=${encodeURIComponent(q.trim())}`); }} placeholder="Find a night, artist or area" aria-label="Search the map" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-smoke" />
              {q && <button type="button" aria-label="Clear" onClick={() => setQ("")}><X className="h-4 w-4 text-smoke" /></button>}
            </label>
            {q.trim() && (results.length > 0 || !lab) && (
              <ul className="mt-2 overflow-hidden rounded-[14px] border border-white/10 bg-ink/85 backdrop-blur-xl">
                {results.map((n) => (
                  <li key={n.slug}><button type="button" onClick={() => { flyToNight(n); setQ(""); }} className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-white/5">
                    <span className="relative h-9 w-9 flex-none overflow-hidden rounded-[4px]"><Poster title={n.title} palette={n.palette} image={n.image} bare /></span>
                    <span className="min-w-0"><b className="block truncate text-[14px]">{n.title}</b><small className="block truncate text-[12px] text-smoke">{n.when} · {n.cityName}</small></span>
                  </button></li>
                ))}
                {!lab && <li><Link href={`/search?q=${encodeURIComponent(q.trim())}`} className="flex items-center justify-between border-t border-white/10 px-3 py-3 text-[13px] text-uv hover:bg-white/5">All results for “{q.trim()}”: artists, venues, promoters<ArrowRight className="h-4 w-4" /></Link></li>}
              </ul>
            )}
          </div>
          {lab && <LabSwitch className="hidden md:flex" />}
        </div>
        <div className="pointer-events-auto flex items-center gap-1.5">
          {([["tonight", "Tonight"], ["week", "This week"], ["all", "All"]] as const).map(([k, l]) => (
            <button key={k} type="button" aria-pressed={when === k} onClick={() => setWhen(k)}
              className={cn("h-9 rounded-full px-3.5 text-[13px] font-medium backdrop-blur-xl transition", when === k ? "bg-bone text-ink" : "border border-white/10 bg-ink/60 text-bone")}>{l}</button>
          ))}
          <span className="ml-1 text-[12px] text-bone/70">{shown.length} nights</span>
        </div>
        {lab && <LabSwitch className="w-max md:hidden" />}
      </div>

      {focus && (
        <button type="button" onClick={out} className={cn("absolute right-3 z-10 flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-ink/75 px-4 text-[13px] backdrop-blur-xl sm:right-4 md:top-20", lab ? "top-[164px]" : "top-[118px]")}>
          <Minus className="h-4 w-4" />All India
        </button>
      )}

      {/* Radar's clock, now a time filter: drag the hand to "starts from". */}
      <NightDial nights={pool} from={from} onFrom={setFrom}
        className={cn("absolute bottom-10 left-3 z-10 transition duration-500 sm:bottom-12 sm:left-4", pick && "max-sm:pointer-events-none max-sm:opacity-0")} />

      {/* night card */}
      <div className={cn("absolute inset-x-3 bottom-3 z-10 transition duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[360px]", pick ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0")}>
        {pick && (
          <div className="overflow-hidden rounded-[14px] border border-white/10 bg-ink/90 backdrop-blur-xl">
            <div className="relative h-[120px]"><Poster title={pick.title} palette={pick.palette} image={pick.image} bare /><div className="absolute inset-0 bg-[linear-gradient(to_top,#08070b,transparent_70%)]" />
              <button type="button" aria-label="Close" onClick={() => setPick(null)} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-ink/70"><X className="h-4 w-4" /></button>
              <b className="display absolute bottom-2 left-4 right-4 text-[32px] leading-[.9] text-bone">{pick.title}</b>
            </div>
            <div className="grid gap-3 p-4">
              <p className="text-[13px] text-smoke">{pick.genre} · {pick.when} · {pick.venue}, {pick.cityName}</p>
              <div className="flex items-center justify-between gap-3">
                <span className={cn("text-[20px] font-semibold", pick.soldOut && "text-ember")}>{pick.price.replace(/^From /, "")}</span>
                <Link href={`/event/${pick.slug}`} scroll={false} onClick={() => !pick.soldOut && eye("book")} className="flex h-11 w-[150px] items-center justify-between rounded-full bg-uv px-5 text-[15px] font-semibold text-ink">{pick.soldOut ? "Waitlist" : "Book"}<ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {!ready && <div className="absolute inset-0 grid place-items-center text-[13px] text-smoke">Looking down at India…</div>}
    </div>
  );
}
