import type { Metadata } from "next";
import { labNights } from "@/lib/lab/nights";
import { Atlas } from "@/components/lab/atlas";

export const metadata: Metadata = { title: "Search lab: Atlas", robots: { index: false } };
export const revalidate = 3600;

export default async function Page() {
  return <Atlas nights={await labNights()} />;
}
