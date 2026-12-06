"use client";
import { CalendarPlus, Copy, MessageCircle, Phone, Share2, Instagram, ArrowUpRight, BellRing } from "lucide-react";
import { useStore } from "./store";
import { SaveButton } from "./save-button";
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

/** Primary booking area. Ticket link first; otherwise contact the venue or promoter directly. */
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
  const copy = async (t: string) => {
    try { await navigator.clipboard.writeText(t); notify("Copied " + t); } catch { notify(t); }
  };
  const mainCls = "flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition active:scale-[.98]";

  return (
    <div className="grid gap-3">
      <div className="flex gap-2">
        {waitlist ? (
          <button
            type="button"
            className={cn(mainCls, "border border-bone/60 text-bone")}
            onClick={() => {
              if (!user) return openAuth(status === "sold-out" ? "Sign in to join the waitlist" : "Sign in to get the ticket alert");
              if (!saved.has(eventId)) toggleSave(eventId);
              notify(status === "sold-out" ? "You're on the waitlist. We'll ping you if tickets come back." : "We'll message you the moment tickets drop.");
            }}
          >
            <BellRing className="h-4 w-4" />
            {status === "sold-out" ? "Join the waitlist" : "Alert me when tickets drop"}
          </button>
        ) : primary.kind === "ticket-link" || primary.kind === "guestlist" ? (
          <a href={primary.url} target="_blank" rel="noopener noreferrer" onClick={() => eye("book")} aria-label={primary.kind === "ticket-link" ? `Book on ${primary.seller}${price ? `, ${price}` : ""}` : primary.label} className="ticket h-12 flex-1 pl-5 pr-4 text-[19px] active:scale-[.98]">
            <span className="flex min-w-0 flex-1 flex-col leading-none">
              <span>{primary.kind === "ticket-link" ? "Book" : primary.label}</span>
              {primary.kind === "ticket-link" && <span className="mt-1 truncate font-sans text-[11px] font-medium normal-case tracking-normal opacity-75">on {primary.seller}</span>}
            </span>
            <span className="ticket-perf" />
            <span className="flex items-center gap-1 whitespace-nowrap tabular-nums"><span className="hidden min-[400px]:inline">{price?.replace(/^From /, "") ?? ""}</span><ArrowUpRight className="h-4 w-4" /></span>
          </a>
        ) : (() => {
          // Every way to book wears the same ticket: "Book", then where it happens.
          const [href, via, ext] = primary.kind === "whatsapp"
            ? [`https://wa.me/${primary.number.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi, I found "${title}" on Nightwatch. I'd like to book.`)}`, "on WhatsApp", true]
            : primary.kind === "instagram-dm" ? [`https://ig.me/m/${primary.handle}`, `DM @${primary.handle}`, true]
            : [`tel:${primary.number.replace(/\s/g, "")}`, "by phone", false];
          return (
            <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined} onClick={() => eye("book")} aria-label={`Book ${via}`} className="ticket h-12 flex-1 pl-5 pr-4 text-[19px] active:scale-[.98]">
              <span className="flex min-w-0 flex-1 flex-col leading-none">
                <span>Book</span>
                <span className="mt-1 truncate font-sans text-[11px] font-medium normal-case tracking-normal opacity-75">{via}</span>
              </span>
              <span className="ticket-perf" />
              <span className="flex items-center gap-1 whitespace-nowrap tabular-nums"><span className="hidden min-[400px]:inline">{price?.replace(/^From /, "") ?? ""}</span><ArrowUpRight className="h-4 w-4" /></span>
            </a>
          );
        })()}
        <SaveButton id={eventId} large />
        <ShareButton title={shareTitle} path={path} />
        <CalendarButton href={calendarHref} />
      </div>

      {booking.length > 0 && booking.some((b) => b.kind !== "ticket-link") && (
        <div className="grid gap-2 rounded-xl border border-line p-3">
          <div className="eyebrow">Book directly</div>
          {booking.filter((b) => b.kind !== "ticket-link").map((b, i) => (
            <div key={i} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-smoke">{b.label}</span>
              {"number" in b ? (
                <button onClick={() => copy(b.number)} className="inline-flex items-center gap-1.5 font-mono text-bone hover:text-uv"><span className="select-all">{b.number}</span><Copy className="h-3.5 w-3.5" /></button>
              ) : "handle" in b ? (
                <a href={`https://instagram.com/${b.handle}`} target="_blank" rel="noopener noreferrer" className="font-mono hover:text-uv">@{b.handle}</a>
              ) : null}
            </div>
          ))}
          <p className="text-[12px] text-smoke">This night isn't on a ticket site. Mention Nightwatch when you message; it helps us list more nights like it.</p>
        </div>
      )}
    </div>
  );
}
