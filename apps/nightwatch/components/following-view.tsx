"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "./store";
import { FollowButton } from "./follow-button";
import { fmtAgo, fmtNight, fmtTime } from "@/lib/time";
import type { FollowKind, Notification, Palette } from "@/lib/types";
import { cn } from "@/lib/cn";
import { Panel, Row } from "./row";
import { Poster } from "./poster";

type Entry = { key: string; kind: FollowKind; id: string; name: string; sub: string; href: string; pal: Palette };


export function FollowingView({ notifications, directory, suggestions, events }: {
  notifications: Notification[];
  directory: Entry[];
  suggestions: Entry[];
  events: { id: string; slug: string; title: string; startsAt: string; venue: string }[];
}) {
  const { user, follows, saved, channels, setChannels, openAuth, signOut } = useStore();
  const [tab, setTab] = useState<"alerts" | "following" | "saved">("alerts");
  const followed = directory.filter((d) => follows.has(d.key));
  const savedEvents = events.filter((e) => saved.has(e.id));

  if (!user) {
    return (
      <Panel place="Alerts" title="Following">
        <p className="max-w-[46ch] text-[17px] leading-relaxed text-smoke">Follow artists, venues and promoters. When they post a night in your city, or a saved night changes, you hear first on WhatsApp.</p>
        <button onClick={() => openAuth()} className="mt-7 flex h-12 w-max items-center rounded-full bg-uv px-6 text-[15px] font-semibold text-ink">Sign in with phone</button>
        <h2 className="mt-12 font-mono text-[11px] uppercase tracking-[.14em] text-smoke">Start with</h2>
        <ul className="divide-y divide-line">{suggestions.map((d) => <Followable key={d.key} d={d} />)}</ul>
      </Panel>
    );
  }

  return (
    <Panel place={user.phone} title="Following">
      <div role="tablist" className="flex gap-6 border-b border-line">
        {([["alerts", "Alerts"], ["following", `Following ${followed.length}`], ["saved", `Saved ${savedEvents.length}`]] as const).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("-mb-px h-11 border-b-2 text-[15px]", tab === k ? "border-uv text-bone" : "border-transparent text-smoke hover:text-bone")}>{l}</button>
        ))}
      </div>

      {tab === "alerts" && (
        <>
          <ul className="divide-y divide-line">
            {notifications.map((n) => (
              <li key={n.id}>
                <Link href={n.href} scroll={false} className="flex items-baseline gap-3 py-4">
                  <span className={cn("mt-1.5 h-2 w-2 flex-none rounded-full", n.read ? "bg-line" : "bg-uv")} />
                  <span className="min-w-0 flex-1"><b className={cn("block text-[15px]", n.read && "font-normal")}>{n.title}</b><span className="block text-[13px] text-smoke">{n.body}</span></span>
                  <span className="flex-none font-mono text-[11px] text-smoke">{fmtAgo(n.at)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <details className="group mt-6 border-t border-line pt-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-medium [&::-webkit-details-marker]:hidden">How we reach you<span className="text-[22px] leading-none text-uv transition group-open:rotate-45">+</span></summary>
            <div className="mt-2 divide-y divide-line">
              {([["push", "Notifications on this device", "New nights from who you follow, on-sales and changes. On iPhone, add Nightwatch to your Home Screen first."], ["digest", "Weekly digest", "Thursday evening: your weekend, sorted"], ["whatsapp", "Offers from featured nights", "Guest-list spots and early tickets on WhatsApp or SMS, at most twice a week. Optional."]] as const).map(([k, label, sub]) => (
                <label key={k} htmlFor={`ch-${k}`} className="flex cursor-pointer items-center gap-3 py-3.5">
                  <span className="flex-1"><span className="block text-[15px]">{label}</span><span className="text-[12px] text-smoke">{sub}</span></span>
                  <input id={`ch-${k}`} type="checkbox" role="switch" checked={channels[k]} onChange={(e) => setChannels({ ...channels, [k]: e.target.checked })} className="peer sr-only" />
                  <span aria-hidden className="relative h-6 w-10 rounded-full bg-line transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-bone after:transition-transform peer-checked:bg-uv peer-checked:after:translate-x-4 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-uv" />
                </label>
              ))}
            </div>
          </details>
          <button onClick={signOut} className="mt-6 text-[13px] text-smoke hover:text-bone">Sign out</button>
        </>
      )}

      {tab === "following" && (
        <>
          {followed.length === 0 && <p className="pt-5 text-smoke">Nobody yet. Start with these:</p>}
          <ul className="divide-y divide-line">
            {(followed.length ? followed : suggestions).map((d) => <Followable key={d.key} d={d} />)}
          </ul>
        </>
      )}

      {tab === "saved" && (
        savedEvents.length === 0 ? <p className="pt-5 text-smoke">Save a night and we&apos;ll remind you on the day, and tell you if anything changes.</p> : (
          <ul className="divide-y divide-line">
            {savedEvents.map((e) => <li key={e.id}><Row href={`/event/${e.slug}`} sheet title={e.title} kicker={`${fmtNight(e.startsAt)} · ${fmtTime(e.startsAt)} · ${e.venue}`} /></li>)}
          </ul>
        )
      )}
    </Panel>
  );
}

function Followable({ d }: { d: Entry }) {
  return (
    <li className="flex items-center gap-4 py-3.5">
      <span className="relative h-12 w-12 flex-none overflow-hidden rounded-full"><Poster title={d.name} palette={d.pal} bare /></span>
      <Link href={d.href} className="min-w-0 flex-1"><small className="block text-[12px] capitalize text-smoke">{d.kind} · {d.sub}</small><b className="block truncate font-display text-[19px] font-extrabold uppercase leading-tight [font-variation-settings:'wdth'_70]">{d.name}</b></Link>
      <FollowButton kind={d.kind} id={d.id} label={d.name} compact />
    </li>
  );
}
