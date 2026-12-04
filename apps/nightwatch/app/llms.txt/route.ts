import { getCities, getFestivals, getGenres, getHubs, getTours, lookup } from "@/lib/api";
import { SITE } from "@/lib/site";

// llms.txt (llmstxt.org): a plain map of the site for AI search and assistants.
export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  const [cities, genres, tours, festivals, hubs] = await Promise.all([getCities(), getGenres(), getTours(), getFestivals(), getHubs()]);
  const u = (p: string) => `${SITE.url}${p}`;
  const lines = [
    "# Nightwatch",
    "",
    `> ${SITE.description}`,
    "",
    "Every listing shows its cover charge, entry rules (age, dress code, couples or stag policy), where it came from and when it was last checked. A night runs 6 AM to 6 AM IST, so a 2 AM set belongs to the night before.",
    "",
    "## Cities",
    ...cities.map((c) => `- [${c.name} nightlife](${u(`/${c.slug}`)}): ${c.tagline}`),
    "",
    "## Genres (Mumbai shown; swap the city in the URL)",
    ...genres.map((g) => `- [${g.name}](${u(`/mumbai/${g.slug}`)})`),
    "",
    "## Artist tours of India",
    `- [All tours](${u("/tours")}): which artist plays which city on which date`,
    ...tours.map((t) => `- [${lookup.artist(t.artistId)?.name ?? t.title}](${u(`/tours/${t.slug}`)})`),
    "",
    "## Festivals",
    `- [All festivals](${u("/festivals")})`,
    ...festivals.map((f) => `- [${f.name}](${u(`/festivals/${f.slug}`)})`),
    "",
    "## Seasonal guides",
    ...hubs.map((h) => `- [${h.name}](${u(`/nights/${h.slug}`)}): ${h.blurb}`),
    "",
    "## Optional",
    `- [Search](${u("/search?q=")}): artists, venues, promoters, areas and genres`,
    `- [How we find nights](${u("/about")})`,
    `- [For venues, promoters and brands](${u("/partners")})`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
