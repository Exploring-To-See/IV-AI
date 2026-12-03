import type { Metadata } from "next";
import { getFestivals } from "@/lib/api";
import { FestivalCard } from "@/components/festival-card";

export const metadata: Metadata = {
  title: "Music festivals in India 2026–27: dates, lineups & passes",
  description: "Every electronic, Bollywood and live music festival in India this season, with dates, headliners and pass prices.",
  alternates: { canonical: "/festivals" },
};

export default async function FestivalsPage() {
  const fs = await getFestivals();
  return (
    <div className="gutter mx-auto grid max-w-[1320px] gap-10 pt-10 md:pt-14">
      <header className="grid gap-4">
        <h1 className="display text-[clamp(56px,11vw,150px)]">Festival<br /><span className="text-strobe">season</span></h1>
        <p className="max-w-[54ch] text-smoke">{fs.length} festivals across India this season, with dates, headliners and pass prices. Follow one to hear when the lineup or passes drop.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">{fs.map((f) => <FestivalCard key={f.id} f={f} />)}</div>
    </div>
  );
}
