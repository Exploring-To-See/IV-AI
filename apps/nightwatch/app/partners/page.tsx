import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { CITIES } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "For venues, promoters & brands",
  description: "List your night on Nightwatch for free, claim your venue or promoter page, get featured, or reach India's nightlife audience.",
  alternates: { canonical: "/partners" },
};

const cityOptions = CITIES.map((c) => c.name);

const SECTIONS = [
  { id: "list", eyebrow: "Free", title: "List your night", body: "Post a link to your ticket page or Instagram post. We check it and list it, usually within a few hours.", intent: "list-event", cta: "Submit night", fields: [{ name: "link", label: "Ticket page or Instagram post", type: "url", placeholder: "https://" }, { name: "city", label: "City", options: cityOptions }, { name: "contact", label: "Your WhatsApp number", type: "tel", placeholder: "+91" }] },
  { id: "claim", eyebrow: "Free", title: "Claim your page", body: "Venues, promoters and artists: fix details, post nights directly, add booking contacts and see how many people follow you.", intent: "claim", cta: "Request access", fields: [{ name: "page", label: "Page you run", placeholder: "Venue, crew or artist name" }, { name: "role", label: "You are", options: ["Venue owner or manager", "Promoter / collective", "Artist or manager", "Agency"] }, { name: "instagram", label: "Official Instagram", placeholder: "@" }] },
  { id: "featured", eyebrow: "Opening soon", title: "Get featured", body: "Put your night at the top of your city, genre and seasonal pages, marked Featured. Join the waitlist for launch pricing.", intent: "featured", cta: "Join the waitlist", fields: [{ name: "org", label: "Venue or promoter", placeholder: "Name" }, { name: "email", label: "Email", type: "email", placeholder: "you@" }] },
  { id: "ticketing", eyebrow: "Coming next", title: "Sell tickets & tables here", body: "Ticket tiers, early-bird phases, stag/couple pricing, table minimums and guestlists, with payouts and a door-scanning web app. Tell us what you use today.", intent: "ticketing", cta: "Get early access", fields: [{ name: "org", label: "Venue or promoter", placeholder: "Name" }, { name: "now", label: "You sell through", options: ["District", "BookMyShow", "SortMyScene", "Skillbox", "HighApe", "Instagram / WhatsApp", "Other"] }, { name: "contact", label: "WhatsApp", type: "tel", placeholder: "+91" }] },
  { id: "brands", eyebrow: "Brands & agencies", title: "Reach people who go out", body: "Sponsor a night, run campaigns to followers of a genre in a city, or get audience insights on India's nightlife. Built for drinks, fashion, music and lifestyle brands.", intent: "brands", cta: "Talk to us", fields: [{ name: "company", label: "Company", placeholder: "Brand or agency" }, { name: "interest", label: "Interested in", options: ["Sponsored nights", "Audience campaigns (WhatsApp, Meta)", "Nightlife data & insights", "Something else"] }, { name: "email", label: "Work email", type: "email", placeholder: "you@company.com" }] },
];

export default function PartnersPage() {
  return (
    <div className="gutter mx-auto grid max-w-[1100px] gap-14 pt-10 md:pt-16">
      <header className="grid gap-4">
        <h1 className="display text-[clamp(56px,11vw,140px)]">Fill the<br /><span className="text-uv">room</span></h1>
        <p className="max-w-[56ch] text-lg text-smoke">For venues, promoters, artists and brands. People come to Nightwatch to decide where to go tonight. Make sure your night is there, correct, and easy to book.</p>
      </header>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-24 gap-6 bg-ink p-6 sm:p-8 md:grid-cols-[1fr_1fr] md:gap-12">
            <div className="grid content-start gap-2">
              <h2 className="display text-[clamp(36px,5vw,56px)]">{s.title}</h2>
              <span className="w-max rounded-full border border-uv/50 px-2.5 py-0.5 text-[12px] text-uv">{s.eyebrow}</span>
              <p className="text-smoke">{s.body}</p>
            </div>
            <LeadForm intent={s.intent} cta={s.cta} fields={s.fields} />
          </section>
        ))}
      </div>
    </div>
  );
}
