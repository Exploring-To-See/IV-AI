import { test } from "node:test";
import assert from "node:assert/strict";
import { genresFrom, readLive, toNightEvent, type LiveRow } from "./live.ts";
import type { NightEvent, Palette } from "./types.ts";

const P: Palette[] = [["#000", "#111", "#222"], ["#333", "#444", "#555"]];
const row: LiveRow = {
  title: "Sunday Social", city: "Bangalore", date: "2026-12-06", startTime: "9 pm", endTime: "01:00",
  venue: "Some Club", area: "Koramangala", artists: "DJ One b2b DJ Two", genres: "Bollywood, Commercial",
  priceFrom: "₹499", bookingUrl: "https://highape.com/bangalore/events/x", sourceUrl: "https://highape.com/bangalore/events/x",
};

test("a full row becomes a live night", () => {
  const e = toNightEvent(row, P, "2026-12-06T06:00:00.000Z") as NightEvent;
  assert.equal(typeof e, "object");
  assert.equal(e.city, "bengaluru");
  assert.equal(e.startsAt, "2026-12-06T21:00:00+05:30");
  assert.equal(e.endsAt, "2026-12-07T01:00:00+05:30");
  assert.deepEqual(e.lineup, ["DJ One", "DJ Two"]);
  assert.deepEqual(e.genres, ["bollywood", "commercial"]);
  assert.deepEqual(e.tiers, [{ name: "From", price: 499 }]);
  assert.equal(e.booking[0].kind, "ticket-link");
  assert.equal(e.sources[0].name, "HighApe");
  assert.equal(e.sources[0].kind, "ticketing");
  assert.equal(e.entry.known, false);
  assert.equal(e.live, true);
  assert.equal(e.timeTentative, undefined);
});

test("rows without a source, a city or a date are dropped, not guessed", () => {
  assert.match(toNightEvent({ ...row, sourceUrl: "" }, P, "") as string, /no source/);
  assert.match(toNightEvent({ ...row, city: "Atlantis" }, P, "") as string, /unknown city/);
  assert.match(toNightEvent({ ...row, date: "6 Dec" }, P, "") as string, /YYYY-MM-DD/);
});

test("no start time marks the time tbc; no price stays not announced", () => {
  const e = toNightEvent({ ...row, startTime: null, priceFrom: null }, P, "") as NightEvent;
  assert.equal(e.timeTentative, true);
  assert.deepEqual(e.tiers, []);
});

test("Instagram-only nights book through the post or a DM", () => {
  const e = toNightEvent({ ...row, bookingUrl: "https://www.instagram.com/p/abc/", instagram: "@some.club", sourceUrl: "https://www.instagram.com/p/abc/" }, P, "") as NightEvent;
  assert.equal(e.booking[0].kind === "ticket-link" && e.booking[0].seller, "Instagram");
  assert.equal(e.booking[1].kind === "instagram-dm" && e.booking[1].handle, "some.club");
  assert.equal(e.sources[0].kind, "promoter-instagram");
});

test("the same night from two sources is one night with both sources", () => {
  const r = readLive({ events: [row, { ...row, sourceUrl: "https://www.instagram.com/p/abc/" }, { ...row, city: "" }] }, P);
  assert.equal(r.events.length, 1);
  assert.equal(r.events[0].sources.length, 2);
  assert.deepEqual(r.cities, ["bengaluru"]);
  assert.equal(r.problems.length, 1);
});

test("genre words map to our genres", () => {
  assert.deepEqual(genresFrom("Bolly Techno"), ["bollywood-techno"]);
  assert.deepEqual(genresFrom(null, "Afro House Sunday"), ["melodic"]);
  assert.deepEqual(genresFrom(["Techno", "Hip Hop"]), ["techno", "hip-hop"]);
});

test("two runs with the same ticket link and date are one night, gaps filled", () => {
  const a: LiveRow = { ...row, title: "NRG INDIA ft. Restricted | Delhi NCR", city: "delhi-ncr", venue: "Venue to be announced", artists: ["Restricted"], description: null };
  const b: LiveRow = { ...row, title: "NRG INDIA ft. Restricted", city: "Delhi NCR", venue: "Venue to be announced, Delhi", description: "Hard techno.", cover: 1500, coverNote: "Redeemable" };
  const r = readLive({ events: [a, b] }, P);
  assert.equal(r.events.length, 1);
  assert.equal(r.events[0].title, "NRG INDIA ft. Restricted | Delhi NCR");
  assert.equal(r.events[0].description, "Hard techno.");
  assert.equal(r.events[0].entry.cover, 1500);
  assert.equal(r.events[0].entry.coverNote, "Redeemable");
});
