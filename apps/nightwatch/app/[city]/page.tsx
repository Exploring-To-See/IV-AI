import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCities, getCity } from "@/lib/api";
import { Tonight } from "@/components/tonight";
import { getEvents } from "@/lib/api";
import { JsonLd, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";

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

export const revalidate = 3600;

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const c = await getCity((await params).city);
  if (!c) notFound();
  const list = await getEvents({ city: c.slug, when: "month" });
  return (
    <>
      <JsonLd data={itemListJsonLd(`${c.name} nightlife`, list)} />
      <JsonLd data={breadcrumbJsonLd([["Nightwatch", "/"], [c.name, `/${c.slug}`]])} />
      <Tonight city={c.slug} cityName={c.name} />
    </>
  );
}
