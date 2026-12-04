/**
 * All nightlife times are India time (IST, +05:30), whatever the viewer's device says.
 * A "night" runs from 6 AM to 6 AM, so a 2 AM set still belongs to the night before.
 */

const IST_OFFSET_MIN = 330;
const NIGHT_ROLLOVER_HOUR = 6;

/** Wall-clock parts in IST for a given instant. */
export function istParts(d: Date) {
  const t = new Date(d.getTime() + IST_OFFSET_MIN * 60_000);
  return {
    y: t.getUTCFullYear(),
    m: t.getUTCMonth(),
    d: t.getUTCDate(),
    h: t.getUTCHours(),
    min: t.getUTCMinutes(),
    dow: t.getUTCDay(),
  };
}

/** Build an ISO string (with +05:30) for an IST wall-clock time. */
export function istIso(y: number, m: number, d: number, h = 0, min = 0) {
  const utc = Date.UTC(y, m, d, h, min) - IST_OFFSET_MIN * 60_000;
  const t = new Date(utc + IST_OFFSET_MIN * 60_000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}T${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:00+05:30`;
}

/** The IST calendar date a night belongs to, as a day number (days since epoch). */
export function nightDay(d: Date) {
  const shifted = new Date(d.getTime() - NIGHT_ROLLOVER_HOUR * 3_600_000);
  const p = istParts(shifted);
  return Math.floor(Date.UTC(p.y, p.m, p.d) / 86_400_000);
}

export function todayNight(now = new Date()) {
  return nightDay(now);
}

/** ISO for "n nights from now at HH:MM IST". Used by the mock data so the demo never goes stale. */
export function nightsFromNow(n: number, hhmm: string, now = new Date()) {
  const [h, min] = hhmm.split(":").map(Number);
  const day = todayNight(now) + n;
  const date = new Date(day * 86_400_000);
  // Times after midnight belong to the next calendar date but the same night.
  const extra = h < NIGHT_ROLLOVER_HOUR ? 1 : 0;
  return istIso(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + extra, h, min);
}

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DOW_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function fmtTime(iso: string) {
  const p = istParts(new Date(iso));
  const h12 = p.h % 12 || 12;
  const ampm = p.h < 12 ? "AM" : "PM";
  return p.min ? `${h12}:${String(p.min).padStart(2, "0")} ${ampm}` : `${h12} ${ampm}`;
}

/** "Tonight", "Tomorrow", "Sat 6 Dec". */
export function fmtNight(iso: string, now = new Date()) {
  const diff = nightDay(new Date(iso)) - todayNight(now);
  if (diff === 0) return "Tonight";
  if (diff === 1) return "Tomorrow";
  const p = istParts(new Date(new Date(iso).getTime() - NIGHT_ROLLOVER_HOUR * 3_600_000));
  return `${DOW[p.dow]} ${p.d} ${MON[p.m]}`;
}

export function fmtDate(iso: string, long = false) {
  const p = istParts(new Date(iso));
  return long ? `${DOW_LONG[p.dow]}, ${p.d} ${MON[p.m]} ${p.y}` : `${DOW[p.dow]} ${p.d} ${MON[p.m]}`;
}

export function fmtDayMonth(iso: string) {
  const p = istParts(new Date(iso));
  return { day: String(p.d), mon: MON[p.m], dow: DOW[p.dow] };
}

export function fmtRange(fromIso: string, toIso: string) {
  const a = istParts(new Date(fromIso));
  const b = istParts(new Date(toIso));
  if (a.m === b.m) return `${a.d}–${b.d} ${MON[a.m]}`;
  return `${a.d} ${MON[a.m]} – ${b.d} ${MON[b.m]}`;
}

/** "2h ago", "3d ago". */
export function fmtAgo(iso: string, now = new Date()) {
  const s = Math.max(0, (now.getTime() - new Date(iso).getTime()) / 1000);
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m ago`;
  if (s < 86400) return `${Math.round(s / 3600)}h ago`;
  return `${Math.round(s / 86400)}d ago`;
}

export function isWeekendNight(iso: string) {
  const p = istParts(new Date(new Date(iso).getTime() - NIGHT_ROLLOVER_HOUR * 3_600_000));
  return p.dow === 5 || p.dow === 6 || p.dow === 0; // Fri, Sat, Sun nights
}

export function rupees(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

/** Google Calendar link in IST. */
export function calendarUrl(title: string, startIso: string, endIso: string | undefined, location: string) {
  const toUtc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = endIso ?? new Date(new Date(startIso).getTime() + 5 * 3_600_000).toISOString();
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toUtc(startIso)}/${toUtc(end)}`,
    location,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}
