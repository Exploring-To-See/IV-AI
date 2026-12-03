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
  const big = title.length > 22 ? 92 : 128;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: `radial-gradient(70% 90% at 85% 10%, ${glow}, ${bg} 70%)`, color: ink }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", opacity: 0.85 }}>Nightwatch</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: big, fontWeight: 900, lineHeight: 0.92, textTransform: "uppercase", letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
          {e && <div style={{ display: "flex", fontSize: 30, opacity: 0.9 }}>{artistLine(e)}</div>}
          <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 28, padding: "10px 18px", background: "#08070b", color: "#f4ff5c", borderRadius: 8 }}>{line}</div>
        </div>
      </div>
    ),
    size,
  );
}
