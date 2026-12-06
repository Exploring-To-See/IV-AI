import Link from "next/link";
import { ChevronRight, Instagram, ShieldCheck } from "lucide-react";
import type { FollowKind, NightEvent, Palette } from "@/lib/types";
import { liveCities } from "@/lib/api";
import { FollowButton } from "./follow-button";
import { Poster } from "./poster";
import { fmtNight, fmtTime } from "@/lib/time";
import { cityName } from "@/lib/data/catalog";

/**
 * Artist, venue and promoter view (brand book p.10 "Artist"): a poster with the name on it,
 * one full-width Follow, then the upcoming nights as a plain list. About sits quietly below.
 */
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
    <div className="gutter mx-auto max-w-[1200px] pb-16 pt-4 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] sm:aspect-[5/4] lg:sticky lg:top-20 lg:aspect-[4/5] lg:self-start">
        <Poster title={name} palette={palette} size="xl" bare />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#08070bf2_0%,#08070b66_32%,transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <h1 className="display text-[clamp(56px,10vw,120px)] leading-[.86] text-bone">{name}</h1>
          {liveCities().size > 0 && <p className="mt-2 text-[13px] text-smoke">Sample profile for the preview. Real nights are in the city views.</p>}
          <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[15px] text-bone/85">
            {eyebrow}
            {claimed && <span className="inline-flex items-center gap-1 text-mint"><ShieldCheck className="h-4 w-4" />Official</span>}
          </p>
        </div>
      </div>

      <div className="mt-4 grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-10 lg:mt-0">
        <div className="grid gap-3">
          <FollowButton kind={kind} id={id} label={name} primary />
          <p className="flex flex-wrap items-center gap-x-4 text-[13px] text-smoke">
            <span>{followers.toLocaleString("en-IN")} following</span>
            {instagram && <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-bone"><Instagram className="h-3.5 w-3.5" />@{instagram}</a>}
          </p>
        </div>

        <section>
          <h2 className="display text-[clamp(30px,4vw,40px)]">Upcoming nights</h2>
          {events.length ? (
            <ul className="mt-2 divide-y divide-line border-b border-line">
              {events.map((e) => (
                <li key={e.id}>
                  <Link href={`/event/${e.slug}`} scroll={false} className="group flex items-center gap-4 py-3.5">
                    <span className="relative h-14 w-14 flex-none overflow-hidden rounded-[4px]"><Poster title={e.title} image={e.images[0]} palette={e.palette} seed={Number(e.id.slice(1)) || 0} bare /></span>
                    <span className="min-w-0 flex-1">
                      <small className="block truncate text-[12px] uppercase tracking-[.06em] text-smoke">{fmtNight(e.startsAt)} · {fmtTime(e.startsAt)} · {cityName(e.city)}</small>
                      <b className="block truncate text-[17px] font-semibold">{e.title}</b>
                    </span>
                    <ChevronRight className="h-4 w-4 flex-none text-smoke transition group-hover:translate-x-0.5 group-hover:text-bone" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-smoke">Nothing announced yet. Follow {name} and we&apos;ll message you the moment a night is posted.</p>
          )}
        </section>

        {children}

        {(about || (facts && facts.length > 0)) && (
          <section className="grid gap-4">
            {about && <p className="max-w-[62ch] text-[15px] leading-relaxed text-bone/90">{about}</p>}
            {facts && facts.length > 0 && (
              <dl className="text-[14px]">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-line py-3"><dt className="text-smoke">{k}</dt><dd className="text-right">{v}</dd></div>
                ))}
              </dl>
            )}
          </section>
        )}

        {!claimed && (
          <Link href="/partners#claim" className="inline-flex w-max items-center gap-1 text-[13px] text-smoke hover:text-bone">
            {kind === "artist" ? `Are you ${name}? Claim this page` : `Is this your ${kind}? Claim this page`}<ChevronRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
