import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventsForPromoter, getPromoter, getPromoters } from "@/lib/api";
import { cityName, genreName } from "@/lib/data/catalog";
import { Profile } from "@/components/profile";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getPromoters()).map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPromoter((await params).slug);
  if (!p) return {};
  return { title: `${p.name}: upcoming parties & events`, description: `Every upcoming ${p.name} night across ${p.cities.map(cityName).join(", ")}. Follow for alerts when they announce.`, alternates: { canonical: `/promoter/${p.slug}` } };
}

export default async function PromoterPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPromoter((await params).slug);
  if (!p) notFound();
  const events = await getEventsForPromoter(p.id);
  return <Profile kind="promoter" id={p.id} name={p.name} eyebrow="Promoter · Collective" palette={p.palette} followers={p.followers} instagram={p.instagram} claimed={p.claimed} about={p.about} facts={[["Cities", p.cities.map(cityName).join(", ")], ["Sound", p.genres.map(genreName).join(", ")]]} events={events} />;
}
