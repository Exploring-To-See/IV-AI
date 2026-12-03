import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getAllUpcoming, getEvent } from "@/lib/api";
import { cityName } from "@/lib/data/catalog";
import { fmtDate, fmtTime } from "@/lib/time";
import { artistLine } from "@/components/event-card";

// Share card for WhatsApp, Instagram DMs and X: the poster colours, the title big, and the when/where line.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Nightwatch event";

export async function generateStaticParams() {
  return (await getAllUpcoming()).map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = await getEvent(slug);
  const [bg, glow, ink] = e?.palette ?? ["#08070b", "#a38bff", "#f2eef6"];
  const title = e?.title ?? "Nightwatch";
  const line = e ? `${fmtDate(e.startsAt)} · ${fmtTime(e.startsAt)} · ${e.venueName}, ${cityName(e.city)}` : "Every night out in India";
  const big = title.length > 26 ? 120 : title.length > 14 ? 150 : 180;
  const font = (f: string) => readFile(path.join(process.cwd(), "assets/fonts", f));
  const [display, mono] = await Promise.all([font("Archivo-ExtraCondensed-Black.ttf"), font("GeistMono-Medium.ttf")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: `radial-gradient(70% 90% at 85% 10%, ${glow}, ${bg} 70%)`, color: ink }}>
        <div style={{ display: "flex", fontFamily: "Archivo", fontSize: 44, textTransform: "uppercase", letterSpacing: 1 }}>Nightwatch</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontFamily: "Archivo", fontSize: big, lineHeight: 0.86, textTransform: "uppercase", maxWidth: 1080 }}>{title}</div>
          {e && <div style={{ display: "flex", fontFamily: "Mono", fontSize: 28, opacity: 0.9 }}>{artistLine(e)}</div>}
          <div style={{ display: "flex", alignSelf: "flex-start", fontFamily: "Mono", fontSize: 26, textTransform: "uppercase", padding: "10px 18px", background: "#08070b", color: "#f4ff5c", borderRadius: 8 }}>{line}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Archivo", data: display, weight: 900, style: "normal" }, { name: "Mono", data: mono, weight: 500, style: "normal" }] },
  );
}
