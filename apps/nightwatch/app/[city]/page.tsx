import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCities, getCity } from "@/lib/api";
import { CityFeed } from "@/components/city-feed";

export const dynamicParams = false;
export async function generateStaticParams() {
  return (await getCities()).map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const c = await getCity((await params).city);
  if (!c) return {};
  return {
    title: `${c.name} nightlife tonight: parties, club nights & DJ events`,
    description: `Every club night, DJ set and party in ${c.name} tonight and this weekend. Ticket prices, cover charges, entry rules and lineups in one place.`,
    alternates: { canonical: `/${c.slug}` },
  };
}

export default async function CityPage({ params, searchParams }: { params: Promise<{ city: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const c = await getCity((await params).city);
  if (!c) notFound();
  return <CityFeed city={c} search={await searchParams} />;
}
