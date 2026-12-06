import { getEvents, lookup } from "@/lib/api";
import { fmtNight, fmtTime, nightDay, todayNight } from "@/lib/time";
import type { CitySlug, NightEvent } from "@/lib/types";
import { priceLabel } from "./event-card";
import { GENRES, cityName } from "@/lib/data/catalog";
import { TonightDeck, type DeckItem } from "./tonight-deck";

function item(e: NightEvent, showCity: boolean): DeckItem {
  const name = GENRES.find((g) => g.slug === e.genres[0])?.name ?? "";
  const genre = e.sample ? `Sample${name ? ` · ${name}` : ""}` : name;
  const artists = lookup.lineup(e).join(", ");
  const city = cityName(e.city);
  return {
    slug: e.slug, title: e.title, genre, artists, image: e.images[0], palette: e.palette, seed: Number(e.id.slice(1)) || 0,
    when: `${fmtNight(e.startsAt)} · ${fmtTime(e.startsAt)}`,
    where: showCity ? `${e.venueName}, ${city}` : e.venueName,
    price: e.status === "sold-out" ? "Sold out" : priceLabel(e).replace(/^From /, ""),
    from: /^From /.test(priceLabel(e)),
    soldOut: e.status === "sold-out",
    tonight: nightDay(new Date(e.startsAt)) === todayNight(),
  };
}

/** Tonight view: one poster at a time for a city (or all India), the rest one swipe away. */
export async function Tonight({ city, cityName }: { city?: CitySlug; cityName: string }) {
  const week = await getEvents({ city, when: "week" });
  const list = (week.length ? week : await getEvents({ city, when: "month" })).slice(0, 8);
  const items = list.map((e) => item(e, !city));
  const anyTonight = items.some((i) => i.tonight);
  const now = new Date();
  const day = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "Asia/Kolkata" }).format(now).toUpperCase();
  const date = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", timeZone: "Asia/Kolkata" }).format(now).toUpperCase();
  return <TonightDeck items={items} heading={anyTonight ? "Tonight" : "This week"} place={cityName} stamp={[day, date]} />;
}
