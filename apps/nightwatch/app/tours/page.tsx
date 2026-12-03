import type { Metadata } from "next";
import { getTours } from "@/lib/api";
import { TourCard } from "@/components/tour-card";
import { TourMap } from "@/components/tour-map";

export const metadata: Metadata = {
  title: "India tours: which artists are playing which cities",
  description: "Every DJ and artist touring India, with dates for each city. Follow a tour to get an alert when a new city or tickets are added.",
  alternates: { canonical: "/tours" },
};

export default async function ToursPage() {
  const tours = await getTours();
  return (
    <div className="gutter mx-auto grid max-w-[1320px] gap-10 pt-10 md:pt-14">
      <header className="grid gap-4">
        <div className="eyebrow">{tours.length} tours · {tours.reduce((n, t) => n + t.stops.length, 0)} stops</div>
        <h1 className="display text-[clamp(56px,11vw,150px)]">Touring<br /><span className="text-uv">India</span></h1>
        <p className="max-w-[54ch] text-smoke">Who's playing where, and when. Follow a tour and we'll message you when a new city is added or tickets open near you.</p>
      </header>
      <TourMap tours={tours} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tours.map((t) => <TourCard key={t.id} t={t} />)}
      </div>
    </div>
  );
}
