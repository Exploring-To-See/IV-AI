import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCities, getCity, getGenre, getGenres } from "@/lib/api";
import { CityFeed } from "@/components/city-feed";

export const dynamicParams = false;
export async function generateStaticParams() {
  const [cities, genres] = await Promise.all([getCities(), getGenres()]);
  return cities.flatMap((c) => genres.map((g) => ({ city: c.slug, genre: g.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string; genre: string }> }): Promise<Metadata> {
  const p = await params;
  const [c, g] = await Promise.all([getCity(p.city), getGenre(p.genre)]);
  if (!c || !g) return {};
  return {
    title: `${g.name} events in ${c.name}: tonight & this weekend`,
    description: `${g.name} nights, club events and parties in ${c.name}, with ticket prices, cover charges and lineups.`,
    alternates: { canonical: `/${c.slug}/${g.slug}` },
  };
}

export default async function CityGenrePage({ params, searchParams }: { params: Promise<{ city: string; genre: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const p = await params;
  const [c, g] = await Promise.all([getCity(p.city), getGenre(p.genre)]);
  if (!c || !g) notFound();
  return <CityFeed city={c} genre={g} search={await searchParams} />;
}
