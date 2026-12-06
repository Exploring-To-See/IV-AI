import type { Metadata } from "next";
import { labNights } from "@/lib/lab/nights";
import { Wall } from "@/components/lab/wall";

export const metadata: Metadata = { title: "Search lab: Wall", robots: { index: false } };
export const revalidate = 3600;

export default async function Page() {
  return <Wall nights={await labNights()} />;
}
