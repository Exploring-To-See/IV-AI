import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalUrl, nightOf, priceFrom, similarity, toIst } from "./normalise.ts";
import { eventsFromJsonLd } from "./jsonld.ts";
import { applyMiss, changesBetween, MISSES_BEFORE_UNCONFIRMED } from "./diff.ts";
import { sameEvent } from "./match.ts";
import { MemoryStore, runIngest } from "./run.ts";
import { candidatesFromTool } from "./extract.ts";
import { looksLikeEvent } from "./instagram.ts";
import { vetSource } from "./vet.ts";
import type { Candidate, SourceRecord, StoredEvent } from "./types.ts";

test("a 2 AM set belongs to the night before", () => {
  assert.equal(nightOf("2026-12-12T02:00:00+05:30"), "2026-12-11");
  assert.equal(nightOf("2026-12-11T22:00:00+05:30"), "2026-12-11");
  assert.equal(nightOf("2026-12-11T20:30:00Z"), "2026-12-11"); // 2 AM IST on the 12th
});

test("times without a zone are IST", () => {
  assert.equal(toIst("2026-12-11T22:00:00"), "2026-12-11T22:00:00+05:30");
  assert.equal(toIst("2026-12-11T16:30:00Z"), "2026-12-11T22:00:00+05:30");
  assert.equal(toIst("not a date"), undefined);
});

test("prices: lowest rupee amount, free is 0, unknown stays empty", () => {
  assert.equal(priceFrom("₹1,499 onwards, ₹999 early bird"), 999);
  assert.equal(priceFrom("Free entry before 10"), 0);
  assert.equal(priceFrom("Tickets at the door"), undefined);
  assert.equal(priceFrom(750), 750);
});

test("tracking params are stripped", () => {
  assert.equal(canonicalUrl("https://m.example.com/e/1/?utm_source=ig&fbclid=x&b=2&a=1#top"), "https://www.example.com/e/1?a=1&b=2");
});

test("JSON-LD events are read, cancelled status kept", () => {
  const html = `<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"MusicEvent","name":"Warehouse 04","startDate":"2026-12-12T22:00:00+05:30","eventStatus":"https://schema.org/EventCancelled","location":{"@type":"Place","name":"Toy Room","address":{"addressLocality":"Kolkata"}},"performer":[{"name":"DJ A"}],"offers":{"@type":"AggregateOffer","lowPrice":"800","url":"https://t.example/e?utm_medium=x"}}]}</script>`;
  const [e] = eventsFromJsonLd(html, "s1", "https://t.example/e");
  assert.equal(e.title, "Warehouse 04");
  assert.equal(e.venueName, "Toy Room");
  assert.equal(e.city, "Kolkata");
  assert.equal(e.priceFrom, 800);
  assert.equal(e.cancelled, true);
  assert.equal(e.ticketUrl, "https://t.example/e");
});

const base: StoredEvent = { id: "e1", city: "kolkata", night: "2026-12-12", title: "Offline: Warehouse 04", startsAt: "2026-12-12T22:00:00+05:30", venueName: "Toy Room", artists: ["DJ A"], priceFrom: 800, status: "on-sale", visibility: "live", sourceUrls: ["https://www.instagram.com/p/abc"], sourceIds: ["src-ig"], misses: 0, lastSeenAt: "2026-12-10T06:30:00Z" };
const cand = (o: Partial<Candidate> = {}): Candidate => ({ sourceId: "src-ig", sourceUrl: "https://www.instagram.com/p/xyz", title: "Warehouse 04", startsAt: "2026-12-12T22:00:00+05:30", venueName: "The Toy Room", city: "Kolkata", artists: ["DJ A"], organizers: [], confidence: 0.9, ...o });

test("same night from another source matches; a different night doesn't", () => {
  assert.ok(sameEvent(cand(), base));
  assert.ok(!sameEvent(cand({ startsAt: "2026-12-19T22:00:00+05:30" }), base));
  assert.ok(!sameEvent(cand({ venueName: "Roots Rooftop", title: "Sunset Sessions", artists: [] }), base));
  assert.ok(similarity("Toy Room", "The Toy Room Kolkata") > 0.45);
});

test("only material changes count", () => {
  assert.deepEqual(changesBetween(base, cand()), []);
  const ch = changesBetween(base, cand({ startsAt: "2026-12-12T23:00:00+05:30", priceFrom: 1000, artists: ["DJ A", "DJ B"] }));
  assert.deepEqual(ch.map((c) => c.field).sort(), ["lineup", "price", "time"]);
});

test("a missing listing is never a cancellation", () => {
  let e = base;
  for (let i = 0; i < MISSES_BEFORE_UNCONFIRMED; i++) e = applyMiss(e, "2026-12-11T06:30:00Z");
  assert.equal(e.status, "on-sale");
  assert.equal(e.visibility, "unconfirmed");
  assert.equal(applyMiss(base, "2026-12-14T06:30:00Z").visibility, "archived");
});

const src = (o: Partial<SourceRecord> = {}): SourceRecord => ({ id: "src-ig", type: "promoter", city: "kolkata", name: "Offline", instagram: "offline.ccu", method: "instagram-business-discovery", status: "approved", addedAt: "2026-10-01T00:00:00Z", ...o });

test("run: updates matches, queues risky changes, creates new nights, counts misses", async () => {
  const other: StoredEvent = { ...base, id: "e2", title: "Techno Thursday", night: "2026-12-17", startsAt: "2026-12-17T21:00:00+05:30", sourceUrls: ["https://www.instagram.com/p/old"] };
  const store = new MemoryStore([base, other]);
  let n = 0;
  const r = await runIngest({
    sources: [src(), src({ id: "x", status: "candidate" })],
    readers: { "instagram-business-discovery": async () => [cand({ priceFrom: 900 }), cand({ title: "Sunday Social", venueName: "Roots", artists: [], startsAt: "2026-12-13T18:00:00+05:30", sourceUrl: "https://www.instagram.com/p/new", confidence: 0.6 })] },
    store, now: "2026-12-11T06:30:00Z", newId: () => `n${++n}`,
  });
  assert.equal(r.sources, 1);
  assert.equal(r.updated, 1);
  assert.equal(r.created, 1);
  assert.equal(r.reviewed, 1); // low confidence new night
  assert.equal(r.missed, 1); // Techno Thursday not listed this time
  assert.equal(store.list.find((e) => e.id === "e1")!.priceFrom, 900);
  assert.equal(store.list.find((e) => e.id === "n1")!.visibility, "review");
  assert.equal(store.list.find((e) => e.id === "e2")!.misses, 1);
});

test("run: a machine-read cancellation waits for a person", async () => {
  const store = new MemoryStore([base]);
  const r = await runIngest({ sources: [src()], readers: { "instagram-business-discovery": async () => [cand({ cancelled: true, confidence: 0.85 })] }, store, now: "2026-12-11T06:30:00Z" });
  assert.equal(r.reviewed, 1);
  assert.equal(store.list[0].status, "on-sale");
});

test("run: unconfigured readers are skipped, not errors", async () => {
  const r = await runIngest({ sources: [src(), src({ id: "p", method: "partner-feed", name: "District" })], readers: { "instagram-business-discovery": async () => undefined }, store: new MemoryStore() });
  assert.equal(r.errors.length, 0);
  assert.equal(r.skipped.length, 2);
});

test("extraction output: no stated time means lower confidence", () => {
  const post = { id: "1", permalink: "https://www.instagram.com/p/q/?igsh=abc", timestamp: "2026-12-08T10:00:00+0000", caption: "" };
  const [a, b] = candidatesFromTool({ events: [{ title: "Afters", date: "2026-12-12", start_time: "23:00", confidence: 0.9 }, { title: "Brunch", date: "2026-12-13", confidence: 0.9 }] }, post, "s", "kolkata");
  assert.equal(a.startsAt, "2026-12-12T23:00:00+05:30");
  assert.equal(a.sourceUrl, "https://www.instagram.com/p/q");
  assert.ok(b.confidence < 0.7);
});

test("event-post filter and vetting", () => {
  assert.ok(looksLikeEvent("This Saturday 13th Dec: DJ Arka b2b Sen, entry ₹500, 10 PM onwards"));
  assert.ok(!looksLikeEvent("Happy Diwali from all of us"));
  assert.equal(vetSource({ verifiedHandle: true, eventPostsLast30: 6, daysSinceLastPost: 2, followers: 12000, mentionedBy: 2, inCity: true }).verdict, "add");
  assert.equal(vetSource({ verifiedHandle: false, daysSinceLastPost: 200 }).verdict, "skip");
});
