/** SAMPLE notifications for the design preview. */
import type { Notification } from "../types";
import { EVENTS, TOURS } from "./events";

const now = Date.now();
const ago = (h: number) => new Date(now - h * 3_600_000).toISOString();
const ev = (title: string) => EVENTS.find((e) => e.title === title)!;

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", at: ago(1), kind: "tour-stop", title: "Kaal Bhairav Sound added Delhi NCR", body: "4th India stop. Tickets not out yet; we'll tell you when they are.", href: `/tours/${TOURS[0].slug}` },
  { id: "n2", at: ago(3), kind: "change", title: "Warehouse Ritual 04: start time changed", body: "Now 10:30 PM (was 10 PM).", href: `/event/${ev("Warehouse Ritual 04").slug}` },
  { id: "n3", at: ago(7), kind: "few-left", title: "Vantablack Ensemble Live is nearly sold out", body: "Phase 2 tickets are going in Mumbai.", href: `/event/${ev("Vantablack Ensemble Live").slug}` },
  { id: "n4", at: ago(26), kind: "new-event", title: "Desi Drop announced a Hyderabad night", body: "Bolly-tech at Sky Deck. Early bird ₹999.", href: `/event/${ev("Desi Drop: Hyderabad").slug}`, read: true },
  { id: "n5", at: ago(50), kind: "digest", title: "Your weekend in Mumbai", body: "14 nights match what you follow. 3 are new this week.", href: "/mumbai", read: true },
];
