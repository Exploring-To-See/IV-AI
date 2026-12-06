import { Tonight } from "@/components/tonight";
import { JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: "Nightwatch", url: SITE.url, potentialAction: { "@type": "SearchAction", target: `${SITE.url}/search?q={query}`, "query-input": "required name=query" } }} />
      <Tonight cityName="All India" />
    </>
  );
}
