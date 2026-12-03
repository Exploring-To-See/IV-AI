"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "./store";
import { CITY_OPTIONS } from "@/lib/nav";

/** Returning visitors get a one-tap way back to their city. */
export function HomeCityRedirectHint() {
  const { homeCity } = useStore();
  const c = CITY_OPTIONS.find((x) => x.slug === homeCity);
  if (!c) return null;
  return (
    <Link href={`/${c.slug}`} className="flex h-10 w-max items-center gap-2 rounded-full border border-uv/50 px-4 py-2 text-sm text-uv hover:bg-uv/10">
      Back to {c.name} tonight<ArrowRight className="h-4 w-4" />
    </Link>
  );
}
