import { Instagram, ShieldCheck } from "lucide-react";
import type { FollowKind, NightEvent, Palette } from "@/lib/types";
import { FollowButton } from "./follow-button";
import { EventCard } from "./event-card";
import { SectionHead } from "./rail";
import { Badge } from "./ui/badge";
import Link from "next/link";

/** Shared header + upcoming-nights layout for artist, venue and promoter pages. */
export function Profile({ kind, id, name, eyebrow, palette, followers, instagram, claimed, about, facts, events, children }: {
  kind: FollowKind;
  id: string;
  name: string;
  eyebrow: string;
  palette: Palette;
  followers: number;
  instagram?: string;
  claimed?: boolean;
  about?: string;
  facts?: [string, string][];
  events: NightEvent[];
  children?: React.ReactNode;
}) {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 grain" aria-hidden style={{ background: `radial-gradient(70% 120% at 85% 0%, ${palette[1]}66, transparent 60%), linear-gradient(180deg, ${palette[0]}, var(--color-ink))` }} />
        <div className="gutter mx-auto grid max-w-[1320px] gap-5 pb-8 pt-16 md:pt-28">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow !text-bone/70">{eyebrow}</span>
            {claimed && <Badge tone="mint"><ShieldCheck className="h-3 w-3" /> Official page</Badge>}
          </div>
          <h1 className="display text-[clamp(56px,11vw,150px)]">{name}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <FollowButton kind={kind} id={id} label={name} />
            <span className="font-mono text-[12px] text-bone/70">{followers.toLocaleString("en-IN")} following</span>
            {instagram && (
              <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-[12px] text-bone/70 hover:text-bone"><Instagram className="h-3.5 w-3.5" />@{instagram}</a>
            )}
          </div>
        </div>
      </section>

      <div className="gutter mx-auto grid max-w-[1320px] gap-14 pt-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid content-start gap-12">
          <section className="grid gap-4">
            <SectionHead title={events.length ? `${events.length} upcoming ${events.length === 1 ? "night" : "nights"}` : "No nights announced"} />
            {events.length ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
                {events.map((e) => <EventCard key={e.id} e={e} />)}
              </div>
            ) : (
              <p className="text-smoke">Follow {name} and we'll message you the moment a new night is posted.</p>
            )}
          </section>
          {children}
        </div>

        <aside className="grid content-start gap-6">
          {about && <p className="text-[15px] leading-relaxed text-bone/90">{about}</p>}
          {facts && facts.length > 0 && (
            <dl className="grid divide-y divide-line rounded-xl border border-line">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-3.5 py-2.5 text-sm"><dt className="text-smoke">{k}</dt><dd className="text-right">{v}</dd></div>
              ))}
            </dl>
          )}
          {!claimed && kind !== "artist" && (
            <Link href={`/partners#claim`} className="rounded-xl border border-dashed border-line p-4 text-sm text-smoke hover:border-smoke hover:text-bone">
              <b className="block text-bone">Is this your {kind}?</b>
              Claim the page to fix details, post nights directly and see who follows you.
            </Link>
          )}
          {kind === "artist" && (
            <Link href={`/partners#claim`} className="rounded-xl border border-dashed border-line p-4 text-sm text-smoke hover:border-smoke hover:text-bone">
              <b className="block text-bone">Are you {name}?</b>
              Claim your page to add tour dates and booking contacts.
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
