import { getCities } from "@/lib/api";
import { OG_SIZE, shareCard } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Nightwatch: every night out in India";

export default async function Image() {
  const cities = await getCities();
  return shareCard({ title: "Every night out in India", sub: "Club nights · DJ sets · festivals · artist tours", line: cities.map((c) => c.name).join(" · "), palette: ["#0e1430", "#ff5938", "#f4f0e7"] });
}
