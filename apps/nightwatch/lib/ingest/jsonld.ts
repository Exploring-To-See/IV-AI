/**
 * Reads schema.org Event JSON-LD from a page we are allowed to read (a partner's feed page, an
 * organiser's own website). Never point this at a site whose terms ban automated reading.
 */
import type { Candidate } from "./types.ts";
import { canonicalUrl, priceFrom, toIst } from "./normalise.ts";

type J = Record<string, unknown>;
const arr = <T>(v: T | T[] | undefined | null): T[] => (v == null ? [] : Array.isArray(v) ? v : [v]);
const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v.trim() : undefined);
const isEvent = (o: J) => arr(o["@type"] as string | string[]).some((t) => typeof t === "string" && /Event$/.test(t));

/** Every JSON-LD object on the page, flattening @graph, arrays and ItemList elements. */
export function jsonLdObjects(html: string): J[] {
  const out: J[] = [];
  const walk = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== "object") return;
    const o = v as J;
    out.push(o);
    if (o["@graph"]) walk(o["@graph"]);
    if (o.itemListElement) arr(o.itemListElement as J[]).forEach((e) => walk((e as J).item ?? e));
  };
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { walk(JSON.parse(m[1].trim())); } catch { /* broken block: skip it */ }
  }
  return out;
}

export function eventsFromJsonLd(html: string, sourceId: string, pageUrl: string): Candidate[] {
  return jsonLdObjects(html).filter(isEvent).map((o) => {
    const place = arr(o.location as J | J[])[0] ?? {};
    const addr = place.address as J | string | undefined;
    const geo = (place.geo ?? {}) as J;
    const offers = arr(o.offers as J | J[]);
    const prices = offers.flatMap((x) => [x.lowPrice, x.price]).map((p) => priceFrom(p as string | number)).filter((p): p is number => p !== undefined);
    const status = String(o.eventStatus ?? "");
    const url = str(o.url) ?? pageUrl;
    const image = arr(o.image as string | J | (string | J)[])[0];
    return {
      sourceId,
      sourceUrl: canonicalUrl(url),
      title: str(o.name) ?? "",
      startsAt: str(o.startDate) ? toIst(o.startDate as string) : undefined,
      endsAt: str(o.endDate) ? toIst(o.endDate as string) : undefined,
      venueName: str(place.name),
      address: typeof addr === "string" ? addr : str(addr?.streetAddress),
      city: typeof addr === "object" ? str(addr?.addressLocality) : undefined,
      lat: geo.latitude !== undefined ? Number(geo.latitude) : undefined,
      lng: geo.longitude !== undefined ? Number(geo.longitude) : undefined,
      artists: arr(o.performer as J | J[]).map((p) => str(p.name)).filter((x): x is string => !!x),
      organizers: arr(o.organizer as J | J[]).map((p) => str(p.name)).filter((x): x is string => !!x),
      priceFrom: prices.length ? Math.min(...prices) : undefined,
      ticketUrl: str(offers[0]?.url) ? canonicalUrl(offers[0].url as string) : canonicalUrl(url),
      image: typeof image === "string" ? image : str((image as J | undefined)?.url),
      cancelled: /Cancelled/i.test(status),
      postponed: /Postponed|Rescheduled/i.test(status),
      soldOut: offers.some((x) => /SoldOut/i.test(String(x.availability ?? ""))),
      confidence: str(o.startDate) && str(place.name) ? 0.95 : 0.6,
    } satisfies Candidate;
  }).filter((c) => c.title);
}
