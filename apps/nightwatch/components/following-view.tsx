"use client";
import Link from "next/link";
import { useState } from "react";
import { Bell, CalendarClock, Mail, MessageCircle, Smartphone, Sparkles, TicketCheck, TriangleAlert, Route } from "lucide-react";
import { useStore } from "./store";
import { FollowButton } from "./follow-button";
import { fmtAgo, fmtNight, fmtTime } from "@/lib/time";
import type { FollowKind, Notification, Palette } from "@/lib/types";
import { cn } from "@/lib/cn";

type Entry = { key: string; kind: FollowKind; id: string; name: string; sub: string; href: string; pal: Palette };

const ICON: Record<Notification["kind"], typeof Bell> = {
  "new-event": Sparkles, "on-sale": TicketCheck, change: TriangleAlert, "tour-stop": Route, "few-left": Bell, digest: CalendarClock,
};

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
      <div className="gutter mx-auto grid max-w-[720px] gap-8 pt-14">
        <h1 className="display text-[clamp(56px,11vw,120px)]">Never miss<br /><span className="text-uv">a night</span></h1>
        <ul className="grid gap-4 text-[15px]">
          <li className="flex gap-3"><Sparkles className="mt-0.5 h-5 w-5 flex-none text-uv" />Your favourite venue posts a night: you hear first.</li>
          <li className="flex gap-3"><Route className="mt-0.5 h-5 w-5 flex-none text-uv" />An artist adds an India date in your city: we message you.</li>
          <li className="flex gap-3"><TriangleAlert className="mt-0.5 h-5 w-5 flex-none text-uv" />A night you saved changes time, venue or price: you know before you leave.</li>
          <li className="flex gap-3"><MessageCircle className="mt-0.5 h-5 w-5 flex-none text-mint" />On WhatsApp or as a browser notification. One digest a week, max one ping a day.</li>
        </ul>
        <button onClick={() => openAuth()} className="h-12 w-max rounded-full bg-bone px-6 font-semibold text-ink">Sign in with your phone</button>
      </div>
    );
  }

  return (
    <div className="gutter mx-auto grid max-w-[960px] gap-8 pt-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <h1 className="display text-[clamp(48px,9vw,96px)]">Your nights</h1>
          <p className="font-mono text-[12px] text-smoke">Signed in as {user.phone}</p>
        </div>
        <button onClick={signOut} className="h-10 text-sm text-smoke hover:text-bone">Sign out</button>
      </header>

      <div role="tablist" className="flex gap-1 rounded-full border border-line p-1">
        {([["alerts", `Alerts`], ["following", `Following · ${followed.length}`], ["saved", `Saved · ${savedEvents.length}`]] as const).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("h-9 flex-1 rounded-full text-[13px]", tab === k ? "bg-bone text-ink" : "text-smoke hover:text-bone")}>{l}</button>
        ))}
      </div>

      {tab === "alerts" && (
        <div className="grid gap-8">
          <ul className="grid divide-y divide-line rounded-xl border border-line">
            {notifications.map((n) => {
              const I = ICON[n.kind];
              return (
                <li key={n.id}>
                  <Link href={n.href} className="flex gap-3 px-4 py-3.5 hover:bg-slab">
                    <span className={cn("mt-0.5 grid h-8 w-8 flex-none place-items-center rounded-full", n.read ? "bg-slab text-smoke" : "bg-uv/15 text-uv")}><I className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1">
                      <span className={cn("block text-[15px]", !n.read && "font-medium")}>{n.title}</span>
                      <span className="block text-[13px] text-smoke">{n.body}</span>
                    </span>
                    <span className="flex-none font-mono text-[11px] text-smoke">{fmtAgo(n.at)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <section className="grid gap-3">
            <h2 className="display-wide text-xl">How we reach you</h2>
            <div className="grid divide-y divide-line rounded-xl border border-line">
              {([["whatsapp", "WhatsApp", "New nights, on-sales and changes", MessageCircle], ["push", "Browser notifications", "On this device", Smartphone], ["email", "Email", "Add an email in settings", Mail], ["digest", "Weekly digest", "Thursday evening: your weekend, sorted", CalendarClock]] as const).map(([k, label, sub, I]) => (
                <label key={k} htmlFor={`ch-${k}`} className="flex cursor-pointer items-center gap-3 px-4 py-3.5">
                  <I className="h-4 w-4 text-smoke" />
                  <span className="flex-1"><span className="block text-[15px]">{label}</span><span className="text-[12px] text-smoke">{sub}</span></span>
                  <input id={`ch-${k}`} type="checkbox" role="switch" checked={channels[k]} onChange={(e) => setChannels({ ...channels, [k]: e.target.checked })} className="peer sr-only" />
                  <span aria-hidden className="relative h-6 w-10 rounded-full bg-line transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-bone after:transition-transform peer-checked:bg-uv peer-checked:after:translate-x-4 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-uv" />
                </label>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === "following" && (
        <div className="grid gap-8">
          {followed.length === 0 ? (
            <p className="text-smoke">You're not following anyone yet. Start with a few of these:</p>
          ) : (
            <ul className="grid gap-x-6 sm:grid-cols-2">
              {followed.map((d) => <Row key={d.key} d={d} />)}
            </ul>
          )}
          <section className="grid gap-3">
            <h2 className="display-wide text-xl">Suggested for you</h2>
            <ul className="grid gap-x-6 sm:grid-cols-2">{suggestions.filter((s) => !follows.has(s.key)).map((d) => <Row key={d.key} d={d} />)}</ul>
          </section>
        </div>
      )}

      {tab === "saved" && (
        savedEvents.length === 0 ? <p className="text-smoke">Tap the heart on any night to save it. We'll remind you on the day and tell you if anything changes.</p> : (
          <ul className="grid divide-y divide-line rounded-xl border border-line">
            {savedEvents.map((e) => (
              <li key={e.id}><Link href={`/event/${e.slug}`} scroll={false} className="flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-slab">
                <span className="min-w-0"><span className="display-wide block truncate text-lg">{e.title}</span><span className="text-[13px] text-smoke">{e.venue}</span></span>
                <span className="flex-none font-mono text-[11px] uppercase text-strobe">{fmtNight(e.startsAt)} · {fmtTime(e.startsAt)}</span>
              </Link></li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}

function Row({ d }: { d: Entry }) {
  return (
    <li className="flex items-center gap-3 border-b border-line py-3">
      <span className="h-10 w-10 flex-none rounded-full" style={{ background: `radial-gradient(circle at 30% 30%, ${d.pal[1]}, ${d.pal[0]})` }} />
      <Link href={d.href} className="min-w-0 flex-1"><span className="block truncate font-medium">{d.name}</span><span className="text-[12px] capitalize text-smoke">{d.kind} · {d.sub}</span></Link>
      <FollowButton kind={d.kind} id={d.id} label={d.name} compact />
    </li>
  );
}
