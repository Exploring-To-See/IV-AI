"use client";
import { CalendarPlus, Copy, Share2, ArrowUpRight, BellRing, Heart } from "lucide-react";
import { useStore } from "./store";
import type { BookingOption, EventStatus } from "@/lib/types";
import { eye } from "@/lib/eye";
import { cn } from "@/lib/cn";

export function ShareButton({ title, path }: { title: string; path: string }) {
  const { notify } = useStore();
  return (
    <button
      type="button"
      aria-label="Share"
      onClick={async () => {
        const url = location.origin + path;
        try {
          if (navigator.share) await navigator.share({ title, url });
          else { await navigator.clipboard.writeText(url); notify("Link copied"); }
        } catch { /* cancelled */ }
      }}
      className="grid h-12 w-12 place-items-center rounded-full border border-line hover:border-smoke"
    >
      <Share2 className="h-5 w-5" />
    </button>
  );
}

export function CalendarButton({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Add to calendar" className="grid h-12 w-12 place-items-center rounded-full border border-line hover:border-smoke">
      <CalendarPlus className="h-5 w-5" />
    </a>
  );
}

/**
 * Primary booking area (brand book "poster edge"): the price on the left, one Book pill on the right,
 * and a quiet line of text actions under it. No boxes, no row of icon buttons.
 */
export function BookingActions({ booking, status, eventId, title, shareTitle, path, calendarHref, price }: {
  booking: BookingOption[];
  price?: string;
  status: EventStatus;
  eventId: string;
  title: string;
  shareTitle: string;
  path: string;
  calendarHref: string;
}) {
  const { notify, user, openAuth, saved, toggleSave } = useStore();
  const primary = booking[0];
  const waitlist = status === "sold-out" || status === "announced" || !primary;
  const isSaved = saved.has(eventId);
  const pill = "flex h-12 w-[min(56%,240px)] flex-none items-center justify-between rounded-full px-6 text-[15px] font-semibold transition active:scale-[.98]";

  let book: React.ReactNode;
  let via = "";
  if (waitlist) {
    book = (
      <button type="button" className={cn(pill, "border border-bone/60 text-bone")}
        onClick={() => {
          if (!user) return openAuth(status === "sold-out" ? "Sign in to join the waitlist" : "Sign in to get the ticket alert");
          if (!isSaved) toggleSave(eventId);
          notify(status === "sold-out" ? "You're on the waitlist. We'll ping you if tickets come back." : "We'll message you the moment tickets drop.");
        }}>
        {status === "sold-out" ? "Waitlist" : "Alert me"}<BellRing className="h-4 w-4" />
      </button>
    );
  } else {
    const [href, ext, label] =
      primary.kind === "ticket-link" ? [primary.url, true, "Book"]
      : primary.kind === "guestlist" ? [primary.url, true, "Guestlist"]
      : primary.kind === "whatsapp" ? [`https://wa.me/${primary.number.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi, I found "${title}" on Nightwatch. I'd like to book.`)}`, true, "Book"]
      : primary.kind === "instagram-dm" ? [`https://ig.me/m/${primary.handle}`, true, "Book"]
      : [`tel:${primary.number.replace(/\s/g, "")}`, false, "Call to book"];
    via = primary.kind === "ticket-link" ? `on ${primary.seller}` : primary.kind === "whatsapp" ? "on WhatsApp" : primary.kind === "instagram-dm" ? `by DM to @${primary.handle}` : primary.kind === "phone" ? "by phone" : "";
    book = (
      <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined} onClick={() => eye("book")}
        aria-label={`${label} ${via}`.trim()} className={cn(pill, "bg-uv text-ink hover:brightness-110")}>
        {label}<ArrowUpRight className="h-4 w-4" />
      </a>
    );
  }

  const share = async () => {
    const url = location.origin + path;
    try {
      if (navigator.share) await navigator.share({ title: shareTitle, url });
      else { await navigator.clipboard.writeText(url); notify("Link copied"); }
    } catch { /* cancelled */ }
  };
  const quiet = "inline-flex items-center gap-1.5 hover:text-bone";

  return (
    <div className="grid gap-4">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          {price && /^From /.test(price) && <div className="mb-1 text-[12px] text-smoke">From</div>}
          <div className={cn("truncate text-[26px] font-semibold leading-none tabular-nums", status === "sold-out" && "text-ember")}>{status === "sold-out" ? "Sold out" : (price ?? "").replace(/^From /, "") || "TBA"}</div>
        </div>
        {book}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-smoke">
        {via && <span>Tickets {via}</span>}
        <button type="button" onClick={() => toggleSave(eventId)} aria-pressed={isSaved} className={cn(quiet, isSaved && "text-uv")}><Heart className={cn("h-4 w-4", isSaved && "fill-current")} />{isSaved ? "Saved" : "Save"}</button>
        <button type="button" onClick={share} className={quiet}><Share2 className="h-4 w-4" />Share</button>
        <a href={calendarHref} target="_blank" rel="noopener noreferrer" className={quiet}><CalendarPlus className="h-4 w-4" />Calendar</a>
      </div>
    </div>
  );
}

/** Other ways in (WhatsApp, DM, phone, guestlist), for the folded details. */
export function DirectBooking({ booking }: { booking: BookingOption[] }) {
  const { notify } = useStore();
  const direct = booking.filter((b) => b.kind !== "ticket-link");
  if (!direct.length) return null;
  const copy = async (t: string) => { try { await navigator.clipboard.writeText(t); notify("Copied " + t); } catch { notify(t); } };
  return (
    <div className="grid gap-2 text-[14px]">
      {direct.map((b, i) => (
        <div key={i} className="flex items-center justify-between gap-3">
          <span className="text-smoke">{b.label}</span>
          {"number" in b ? (
            <button onClick={() => copy(b.number)} className="inline-flex items-center gap-1.5 tabular-nums hover:text-uv">{b.number}<Copy className="h-3.5 w-3.5" /></button>
          ) : "handle" in b ? (
            <a href={`https://instagram.com/${b.handle}`} target="_blank" rel="noopener noreferrer" className="hover:text-uv">@{b.handle}</a>
          ) : null}
        </div>
      ))}
      <p className="text-[12px] text-smoke">Mention Nightwatch when you message; it helps us list more nights like it.</p>
    </div>
  );
}
