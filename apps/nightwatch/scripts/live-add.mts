/**
 * Add a live-events file (from Ishan's ChatGPT run or a Claude fetch) to data/live/events.json.
 *   npm run live:add -- path/to/new.json
 * Each file names its run in "generatedBy" (e.g. "chatgpt", "highape"). For the cities in the new
 * file, rows from the same run are replaced; rows from other runs and other cities are kept, and
 * the same night found by two runs shows once with both sources.
 * Nights before today (6 AM IST rule) are dropped. Rows that fail the checks are listed and left out.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { citySlug, readLive, type LiveFile, type LiveRow } from "../lib/live.ts";

const target = new URL("../data/live/events.json", import.meta.url);
const path = process.argv[2];
if (!path) { console.error("Usage: npm run live:add -- <file.json>"); process.exit(1); }

const raw = JSON.parse(readFileSync(path, "utf8"));
const incoming: LiveFile = Array.isArray(raw) ? { events: raw } : raw;
const current: LiveFile = JSON.parse(readFileSync(target, "utf8"));

const check = readLive(incoming, [["#000", "#000", "#000"]]);
for (const p of check.problems) console.warn("  left out:", p);

// Today's night in IST: a night runs 6 AM to 6 AM.
const ist = new Date(Date.now() + 5.5 * 3600e3 - 6 * 3600e3).toISOString().slice(0, 10);
const ok = (r: LiveRow) => {
  const one = readLive({ events: [r] }, [["#000", "#000", "#000"]]);
  return one.events.length === 1 && r.date >= ist;
};
const newCities = new Set(incoming.events.map((r) => (r.city ? citySlug(r.city) : undefined)).filter(Boolean));
const run = (incoming.generatedBy ?? "manual").trim().toLowerCase();
const kept = current.events.filter((r) => !(newCities.has(citySlug(r.city)) && (r.run ?? "manual") === run) && r.date >= ist);
const added = incoming.events.filter(ok);
const stamp = (r: LiveRow): LiveRow => ({ ...r, run, checkedAt: r.checkedAt ?? incoming.generatedAt ?? new Date().toISOString() });

const out: LiveFile = {
  generatedAt: new Date().toISOString(),
  generatedBy: [...new Set([...kept, ...added].map((r) => r.run ?? run))].join(" + ") || run,
  events: [...kept, ...added.map(stamp)].sort((a, b) => (a.city + a.date + (a.startTime ?? "")).localeCompare(b.city + b.date + (b.startTime ?? ""))),
};
writeFileSync(target, JSON.stringify(out, null, 2) + "\n");

const counts: Record<string, number> = {};
for (const r of out.events) { const c = citySlug(r.city) ?? r.city; counts[c] = (counts[c] ?? 0) + 1; }
console.log(`Added ${added.length} of ${incoming.events.length} rows (today's night: ${ist}). File now:`, counts);
