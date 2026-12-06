import type { Metadata } from "next";
import { labNights } from "@/lib/lab/nights";
import { Radar } from "@/components/lab/radar";

export const metadata: Metadata = { title: "Search lab: Radar", robots: { index: false } };
export const revalidate = 3600;

export default async function Page() {
  return <Radar nights={await labNights()} />;
}
