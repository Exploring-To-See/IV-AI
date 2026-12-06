import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { Palette } from "./types";

// One share card (1200x630) for every page that gets shared: poster colours, big title, a strobe info line.
export const OG_SIZE = { width: 1200, height: 630 };

const font = (f: string) => readFile(path.join(process.cwd(), "assets/fonts", f));

export async function shareCard({ title, sub, line, palette, kicker = "Nightwatch" }: { title: string; sub?: string; line?: string; palette?: Palette; kicker?: string }) {
  const [bg, glow, ink] = palette ?? ["#0e1430", "#ff5938", "#f4f0e7"];
  const [display, mono] = await Promise.all([font("Archivo-ExtraCondensed-Black.ttf"), font("GeistMono-Medium.ttf")]);
  const big = title.length > 26 ? 120 : title.length > 14 ? 150 : 180;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: `radial-gradient(70% 90% at 85% 10%, ${glow}, ${bg} 70%)`, color: ink }}>
        <div style={{ display: "flex", fontFamily: "Archivo", fontSize: 44, textTransform: "uppercase", letterSpacing: 1 }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontFamily: "Archivo", fontSize: big, lineHeight: 0.86, textTransform: "uppercase", maxWidth: 1080 }}>{title}</div>
          {sub && <div style={{ display: "flex", fontFamily: "Mono", fontSize: 28, opacity: 0.9 }}>{sub}</div>}
          {line && <div style={{ display: "flex", alignSelf: "flex-start", fontFamily: "Mono", fontSize: 26, textTransform: "uppercase", padding: "10px 18px", background: "#0e1430", color: "#ffc387", borderRadius: 8 }}>{line}</div>}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Archivo", data: display, weight: 900, style: "normal" }, { name: "Mono", data: mono, weight: 500, style: "normal" }] },
  );
}
