import { lookup } from "./api";
import { cityName } from "./data/catalog";
import { SITE } from "./site";
import type { NightEvent } from "./types";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const STATUS: Record<string, string> = {
  postponed: "https://schema.org/EventPostponed",
  cancelled: "https://schema.org/EventCancelled",
};

/** schema.org Event, so listings show up as rich results ("Events" in Google). */
export function eventJsonLd(e: NightEvent) {
  const venue = lookup.venue(e.venueId);
  const prices = e.tiers.map((t) => t.price);
  const ticket = e.booking.find((b) => b.kind === "ticket-link");
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: e.title,
    startDate: e.startsAt,
    ...(e.endsAt && { endDate: e.endsAt }),
    eventStatus: STATUS[e.status] ?? "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: `${SITE.url}/event/${e.slug}`,
    ...(e.description && { description: e.description }),
    location: {
      "@type": "Place",
      name: e.venueName,
      address: { "@type": "PostalAddress", addressLocality: e.area ?? cityName(e.city), addressRegion: cityName(e.city), addressCountry: "IN", ...(venue?.address && { streetAddress: venue.address }) },
    },
    performer: lookup.lineup(e).map((name) => ({ "@type": "MusicGroup", name })),
    ...((e.promoterIds[0] || e.organiser) && { organizer: { "@type": "Organization", name: e.promoterIds[0] ? lookup.promoter(e.promoterIds[0])?.name : e.organiser } }),
    ...(prices.length && {
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        availability: e.status === "sold-out" ? "https://schema.org/SoldOut" : e.status === "announced" ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
        ...(ticket && "url" in ticket && { url: ticket.url }),
      },
    }),
    ...(e.images.length && { image: e.images }),
  };
}

export function itemListJsonLd(name: string, events: NightEvent[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: events.slice(0, 30).map((e, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/event/${e.slug}` })),
  };
}

export function breadcrumbJsonLd(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path })),
  };
}
