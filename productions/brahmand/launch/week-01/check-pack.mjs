#!/usr/bin/env node
// IV-AI Brahmand, week-1 platform pack checker (no dependencies).
// From the repo root (PowerShell or bash):
//   node productions/brahmand/launch/week-01/check-pack.mjs          check pack.json, and that PACK.md is current
//   node productions/brahmand/launch/week-01/check-pack.mjs --write  check, then rebuild PACK.md from pack.json and carousels.json
//   --pack <file> / --carousels <file>: check other copies (tests; PACK.md is then neither checked nor written)
// Exits 1 on any failure. Warnings are printed but do not fail.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bridgeLine } from "../../../../templates/brahmand-kit/kit/bridge.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../../../..");
const ai = process.argv.indexOf("--pack");
const PACK = ai > 0 ? path.resolve(process.argv[ai + 1]) : path.join(HERE, "pack.json"); // --pack <file>: check another pack (tests)
const ci = process.argv.indexOf("--carousels"); // --carousels <file>: check another carousels file (tests)
const ALT = ai > 0 || ci > 0;
const OUTMD = path.join(HERE, "PACK.md");
const WRITE = process.argv.includes("--write");

const pack = JSON.parse(fs.readFileSync(PACK, "utf8"));
const L = pack.limits;
const posting = fs.readFileSync(path.join(REPO, pack.sources.posting), "utf8");
const timings = JSON.parse(fs.readFileSync(path.join(REPO, pack.sources.timings), "utf8"));

const fails = [];
const warns = [];
const passes = [];
const fail = (m) => fails.push(m.length > 240 ? m.slice(0, 240) + " ..." : m);
const warn = (m) => warns.push(m);
const ok = (m) => passes.push(m);

// Strict length: the larger of code points and UTF-16 units (emoji counted as 1 and as 2).
const len = (s) => Math.max([...s].length, s.length);
const DEVANAGARI = /[ऀ-ॿ꣠-ꣿ᳐-᳿]/;
const hashtags = (s) => s.match(/#[\p{L}\p{N}_]+/gu) || [];
const INCOME = /\b(earn(s|ing)?|income|monetis|monetiz|revenue|paid partnership|send (us )?stars)\b/i;

function need(obj, key, where) {
  const v = obj && obj[key];
  if (v === undefined || v === null || v === "" || (typeof v === "object" && !v.value)) {
    fail(`${where}: missing ${key}`);
    return false;
  }
  return true;
}
function noDeva(text, where) {
  if (text && DEVANAGARI.test(text)) fail(`${where}: Devanagari character found (on-screen and caption text must be Roman script)`);
}
function inPosting(text, where) {
  if (!posting.includes(text)) fail(`${where}: text is not word for word in POSTING.md (drift: rerun the seed or fix the copy)`);
}

// Bridge to the long video ("Poori kahani"): every Part's YouTube description, Instagram caption and Facebook
// caption must name the long video and its hour (plus the day before Saturday, "tonight" on Saturday morning), and no
// copy of a Part posted before the long video (Parts 1 to 6, and Part 7 at 09:00 Saturday) may say it is already up.
const hourOf = (slot) => { const m = /(\d{1,2}):(\d{2})/.exec(slot || ""); return m ? +m[1] + +m[2] / 60 : NaN; };
// the bridge hour comes from the long video's slot (19:00 -> "7 pm" / "7 baje"), so moving the long video fails stale bridges
const LONG_H12 = ((Math.floor(hourOf(pack.long?.slot)) + 11) % 12) + 1;
const BRIDGE = new RegExp(`^.*\\b(poori kahani|poora episode|full (story|episode))\\b.*\\b${LONG_H12} (pm|baje)\\b.*$`, "im");
const ALREADY_UP = /\b(on the channel today|channel par hai|(is|are|now) (up|live|out)\b|already (up|live|out)\b|ab (live|channel par|youtube par)|now on (youtube|the channel|this channel)\b|ab ek video mein hai|watch it now|out now)/i;
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// true when the post goes out before the long video: an earlier day, or the same day at an earlier hour
const beforeLong = (p) => { const d = DAYS.indexOf(p.day), ld = DAYS.indexOf(pack.long.day); return d < ld || (d === ld && hourOf(p.slot) < hourOf(pack.long.slot)); };
function bridge(p, text, where) {
  const m = text && text.match(BRIDGE);
  if (!m) { fail(`${where}: no bridge to the long video (a line naming the full story / poori kahani and its ${LONG_H12} pm hour)`); return; }
  const sameDay = p.day === pack.long.day;
  if (!beforeLong(p)) return; // posted after the long video: the Saturday switch line applies instead
  if (!sameDay && !new RegExp(`\\b${pack.long.day}\\b`, "i").test(m[0])) fail(`${where}: bridge "${m[0]}" must name the day (${pack.long.day}): the long video is not up on ${p.day}`);
  if (sameDay && !/\b(tonight|aaj (shaam|raat))\b/i.test(m[0])) fail(`${where}: posts ${p.slot}, before the long video (${pack.long.slot}): the bridge must say tonight at ${LONG_H12} pm`);
}
function notYetUp(p, text, where) {
  const m = beforeLong(p) && text && text.match(ALREADY_UP);
  if (m) fail(`${where}: says the long video is already up ("${m[0]}"), but this posts ${p.slot}, before the long video (${pack.long.slot})`);
}

// ---- Parts ----
const overIg = [];
if (!Array.isArray(pack.parts) || pack.parts.length !== 7) fail(`parts: expected 7, found ${pack.parts?.length}`);
for (const p of pack.parts) {
  const w = `Part ${p.part}`;
  const t = timings.parts.find((x) => x.part === p.part);
  if (!t) { fail(`${w}: not in timings.json`); continue; }
  const expect = t.short_s + L.cover_frame_s;
  if (Math.abs(p.length_s - expect) > 0.05) fail(`${w}: length_s ${p.length_s} != timings ${t.short_s} + ${L.cover_frame_s} s cover`);
  if (p.length_s < L.short_min_s || p.length_s > L.short_max_s) fail(`${w}: Short length ${p.length_s} s outside ${L.short_min_s}-${L.short_max_s} s`);
  if (p.length_s > L.ig_in_app_warn_s) overIg.push(p.part);
  for (const k of ["day", "slot", "cover_text"]) need(p, k, w);
  noDeva(p.cover_text, `${w} cover text`);

  const y = p.youtube_short;
  const wy = `${w} YouTube Short`;
  if (need(y, "title", wy)) {
    if (len(y.title) > L.yt_title_max) fail(`${wy}: title ${len(y.title)} chars > ${L.yt_title_max}`);
    noDeva(y.title, `${wy} title`);
    inPosting(y.title, `${wy} title`);
  }
  if (need(y, "description", wy)) {
    if (len(y.description) > L.yt_description_max) fail(`${wy}: description ${len(y.description)} chars > ${L.yt_description_max}`);
    noDeva(y.description, `${wy} description`);
    inPosting(y.description, `${wy} description`);
    const h = hashtags(y.description);
    if (h.length > L.yt_hashtags_ignored_above) fail(`${wy}: ${h.length} hashtags > ${L.yt_hashtags_ignored_above}: YouTube ignores all of them`);
    if (h.length > L.yt_shorts_hashtags_max) fail(`${wy}: ${h.length} hashtags; YouTube shows only ${L.yt_shorts_hashtags_max} by the title (house rule: at most ${L.yt_shorts_hashtags_max})`);
    if (JSON.stringify(h) !== JSON.stringify(y.hashtags)) fail(`${wy}: hashtags field ${JSON.stringify(y.hashtags)} != description ${JSON.stringify(h)}`);
  }
  if (need(y, "pinned_comment", wy)) { noDeva(y.pinned_comment, `${wy} pinned comment`); inPosting(y.pinned_comment, `${wy} pinned comment`); }
  need(y, "related_video", wy);
  if (/private|scheduled/i.test(y.related_video || "") && !/never/i.test(y.related_video)) fail(`${wy}: Related video must be a public or unlisted target`);
  need(y, "ai_disclosure", wy); need(y?.ai_disclosure, "reason", `${wy} ai_disclosure`);
  need(y, "india_sgi", wy);
  if (need(y, "made_for_kids", wy) && y.made_for_kids.value !== "No") fail(`${wy}: made_for_kids must be No`);

  const g = p.instagram_reel;
  const wg = `${w} Instagram Reel`;
  if (need(g, "caption", wg)) {
    if (len(g.caption) > L.ig_caption_max) fail(`${wg}: caption ${len(g.caption)} chars > ${L.ig_caption_max}`);
    noDeva(g.caption, `${wg} caption`);
    inPosting(g.caption, `${wg} caption`);
    const h = hashtags(g.caption);
    if (h.length > L.ig_hashtags_max) fail(`${wg}: ${h.length} hashtags > ${L.ig_hashtags_max} (Instagram cap)`);
    if (JSON.stringify(h) !== JSON.stringify(g.hashtags)) fail(`${wg}: hashtags field != caption`);
  }
  if (g?.trial_variant) {
    noDeva(g.trial_variant.cover, `${wg} trial cover`);
    noDeva(g.trial_variant.caption_first_line, `${wg} trial caption`);
    inPosting(g.trial_variant.caption_first_line, `${wg} trial caption`);
  }
  need(g, "pinned_comment", wg); noDeva(g?.pinned_comment, `${wg} pinned comment`);
  need(g, "ai_disclosure", wg); need(g?.ai_disclosure, "reason", `${wg} ai_disclosure`);
  if (g?.ai_disclosure && !/On/.test(g.ai_disclosure.value)) warn(`${wg}: AI info not On (the researcher recommends On for realistic-sounding TTS)`);
  if (need(g, "made_for_kids", wg) && g.made_for_kids.value !== "No") fail(`${wg}: made_for_kids must be No`);

  const f = p.facebook_reel;
  const wf = `${w} Facebook Reel`;
  if (need(f, "caption", wf)) {
    if (len(f.caption) > L.fb_caption_max) fail(`${wf}: caption ${len(f.caption)} chars > ${L.fb_caption_max}`);
    noDeva(f.caption, `${wf} caption`);
    if (INCOME.test(f.caption)) fail(`${wf}: caption makes an income or monetisation claim`);
    const h = hashtags(f.caption);
    if (h.length > L.ig_hashtags_max) fail(`${wf}: ${h.length} hashtags > ${L.ig_hashtags_max} (kept to the Instagram cap for a cross-post)`);
    // Cross-post: every non-hashtag line except the adapted CTA must come from the Instagram caption.
    const igLines = new Set(g.caption.split("\n"));
    const extra = f.caption.split("\n").filter((x) => !igLines.has(x));
    if (extra.length > 1) fail(`${wf}: ${extra.length} lines differ from the Instagram caption (a cross-post may adapt one CTA line)`);
  }
  need(f, "pinned_comment", wf); noDeva(f?.pinned_comment, `${wf} pinned comment`);
  need(f, "ai_disclosure", wf); need(f?.ai_disclosure, "reason", `${wf} ai_disclosure`);
  if (need(f, "made_for_kids", wf) && f.made_for_kids.value !== "No") fail(`${wf}: made_for_kids must be No`);

  bridge(p, y?.description, `${wy} description`);
  bridge(p, g?.caption, `${wg} caption`);
  bridge(p, f?.caption, `${wf} caption`);
  for (const [t, n] of [[y?.description, "YouTube description"], [y?.pinned_comment, "YouTube pinned comment"], [g?.caption, "Instagram caption"], [g?.pinned_comment, "Instagram pinned comment"], [f?.caption, "Facebook caption"], [f?.pinned_comment, "Facebook pinned comment"]]) notYetUp(p, t, `${w} ${n}`);
}

// ---- on-screen bridge (end card, Parts 1 to 6; 15 Nov answer (a)) ----
// A built Part (productions/brahmand/parts/ep01-part<N>/) must draw the kit's bridgeCard() with the line worded by
// kit/bridge.js bridgeLine(pack.long, ...) from this pack, and must not type a day or an hour into any string: the
// card then follows pack.long.slot. Parts not built yet are skipped.
const PACK_URL = "/" + path.relative(REPO, path.join(HERE, "pack.json")).split(path.sep).join("/");
const DAY_OR_HOUR = new RegExp(`\\b(${DAYS.join("|")}|tonight)\\b|\\b\\d{1,2}(:\\d{2})? ?(am|pm|baje)\\b|\\b\\d{1,2}:\\d{2}\\b`, "i");
for (const p of pack.parts.filter((x) => x.part <= 6)) {
  const dir = path.join(REPO, "productions/brahmand/parts", `ep01-part${p.part}`);
  if (!fs.existsSync(dir)) continue;
  // a folder that holds only cover/ (covers and titles made before the Part is built) is not a built Part (27 Nov)
  if (!fs.readdirSync(dir).some((f) => f !== "cover")) continue;
  const mod = fs.readdirSync(dir).find((f) => f.endsWith(".js"));
  const w = `Part ${p.part} end card (parts/ep01-part${p.part}/${mod || "?"})`;
  if (!mod) { fail(`${w}: no part module`); continue; }
  // comments stripped, so a commented-out call does not count (creative QA, 25 Nov); the card's text must be the
  // variable that holds bridgeLine(pack.long, ...), so a hand-typed line without a day or hour cannot slip past
  const src = fs.readFileSync(path.join(dir, mod), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1"), f0 = fails.length;
  const held = /([\w.$]+)\s*=\s*bridgeLine\(\s*pack\.long\b/.exec(src), card = /\bbridgeCard\([^;]*?\btext:\s*([\w.$]+)\s*[,}]/.exec(src);
  if (!held || !card) fail(`${w}: no on-screen bridge: draw bridgeCard() with bridgeLine(pack.long, ...) in the last seconds`);
  else if (card[1] !== held[1]) fail(`${w}: bridgeCard() text is ${card[1]}, not ${held[1]} (the bridgeLine(pack.long) line)`);
  if (!ALT && !src.includes(PACK_URL)) fail(`${w}: does not read this week's pack (${PACK_URL})`);
  for (const m of src.matchAll(/(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g)) if (DAY_OR_HOUR.test(m[2])) fail(`${w}: string "${m[2]}" types a day or an hour: word the card with bridgeLine(pack.long) so a moved slot rewrites it`);
  let line = null;
  try { line = bridgeLine(pack.long, p.day); } catch (e) { fail(`${w}: ${e.message}`); continue; }
  noDeva(line, w); bridge(p, line, w); notYetUp(p, line, w);
  if (fails.length === f0) ok(`Part ${p.part} end card reads "${line}" (from pack.long)`);
}

// ---- Saturday switch (once the long video is public) ----
{
  const s = pack.saturday_switch;
  const w = "Saturday switch";
  if (need(s, "reply", w)) {
    noDeva(s.reply, `${w} reply`);
    inPosting(s.reply, `${w} reply`);
    if (/https?:|www\.|link (below|neeche)|\[|\]/i.test(s.reply)) fail(`${w}: reply promises or holds a link or placeholder; the URL is pasted by hand once the video is public`);
  }
  if (!Array.isArray(s?.steps) || !s.steps.length) fail(`${w}: missing steps`);
}

if (overIg.length) warn(`Parts ${overIg.join(", ")}: over ${L.ig_in_app_warn_s} s; some Instagram accounts still cap Reels at 90 s (check the length selector before Part 1)`);

// ---- Long video ----
{
  const g = pack.long;
  const w = "Long video";
  if (Math.abs(g.length_s - timings.long_total_s) > 0.05) fail(`${w}: length_s ${g.length_s} != timings ${timings.long_total_s}`);
  if (g.length_s < 720 || g.length_s > 840) fail(`${w}: ${g.length_s} s outside the 12-14 min target`);
  if (need(g, "title", w)) {
    if (len(g.title) > L.yt_title_max) fail(`${w}: title ${len(g.title)} chars > ${L.yt_title_max}`);
    noDeva(g.title, `${w} title`); inPosting(g.title, `${w} title`);
  }
  if (need(g, "description", w)) {
    if (len(g.description) > L.yt_description_max) fail(`${w}: description ${len(g.description)} chars > ${L.yt_description_max}`);
    noDeva(g.description, `${w} description`); inPosting(g.description, `${w} description`);
    const h = hashtags(g.description);
    if (h.length > L.yt_hashtags_ignored_above) fail(`${w}: ${h.length} hashtags > ${L.yt_hashtags_ignored_above}: all ignored`);
    if (h.length > L.yt_shorts_hashtags_max) warn(`${w}: ${h.length} hashtags; YouTube shows up to 3 it picks as most engaging, so which 3 show is not ours to choose`);
    if (!/^0:00 /m.test(g.description)) fail(`${w}: chapters must start at 0:00`);
  }
  need(g, "thumbnail_text", w); noDeva(g.thumbnail_text, `${w} thumbnail text`);
  need(g, "pinned_comment", w); noDeva(g.pinned_comment, `${w} pinned comment`);
  need(g, "ai_disclosure", w); need(g?.ai_disclosure, "reason", `${w} ai_disclosure`);
  if (need(g, "made_for_kids", w) && g.made_for_kids.value !== "No") fail(`${w}: made_for_kids must be No`);
}

// ---- Long video: end screen and cards (YouTube Help 6388789 and 6140493; limits in pack.limits) ----
// Targets: the long video's link_targets plus every Part's Short ("part-N"). Card times must sit inside their named
// shot's long-cut window in timings.json, so a re-timed cut fails stale cards instead of moving them silently.
const TARGETS = new Map();
{
  const g = pack.long;
  const w = "Long video end screen";
  const setup = pack.sources.setup ? fs.readFileSync(path.join(REPO, pack.sources.setup), "utf8") : "";
  for (const t of g.link_targets || []) {
    if (TARGETS.has(t.id)) fail(`${w}: target id ${t.id} listed twice`);
    TARGETS.set(t.id, t);
    noDeva(t.name, `${w}: target ${t.id} name`);
    if (t.kind === "playlist" && !setup.includes("`" + t.name + "`")) fail(`${w}: playlist "${t.name}" is not word for word in SETUP.md 1.4`);
  }
  for (const p of pack.parts) TARGETS.set(`part-${p.part}`, { id: `part-${p.part}`, kind: "short", name: `Part ${p.part}: ${p.youtube_short?.title}`, live_at_launch: true });
  const KINDS = { video: ["video", "short", "auto"], playlist: ["playlist"], subscribe: [], channel: ["channel"] };
  const lim = (k, d) => (typeof L[k] === "number" ? L[k] : d);
  const len_s = g.length_s;
  const outroStart = timings.long_total_s - timings.outro_s;
  const es = g.end_screen;
  let win = null;
  if (!es || typeof es !== "object" || !Array.isArray(es.window_s) || es.window_s.length !== 2) fail(`${w}: missing end_screen.window_s [start, end]`);
  else {
    const [a, b] = es.window_s;
    win = [a, b];
    const d = b - a;
    if (Math.abs(b - len_s) > 0.05) fail(`${w}: window ends at ${b} s, not at the video's end (${len_s} s)`);
    if (d < lim("yt_end_screen_min_s", 5) - 0.005) fail(`${w}: window ${d.toFixed(2)} s is shorter than ${lim("yt_end_screen_min_s", 5)} s`);
    if (d > lim("yt_end_screen_max_s", 20) + 0.005) fail(`${w}: window ${d.toFixed(2)} s is longer than ${lim("yt_end_screen_max_s", 20)} s (end screens sit in the last 5 to 20 s)`);
    if (a < outroStart - 0.05) fail(`${w}: window starts at ${a} s, before the outro (${outroStart.toFixed(2)} s): it would cover a chapter`);
    const E = es.elements || [];
    if (!E.length) fail(`${w}: no elements`);
    if (E.length > lim("yt_end_screen_elements_max", 4)) fail(`${w}: ${E.length} elements > ${lim("yt_end_screen_elements_max", 4)} (16:9 cap)`);
    E.forEach((e, i) => {
      const we = `${w} element ${i + 1} (${e.type})`;
      for (const s of strings(e)) noDeva(s, we);
      if (e.type === "link") { if (L.ypp !== true) fail(`${we}: link elements need YPP (limits.ypp is not true)`); return; }
      if (!(e.type in KINDS)) { fail(`${we}: unknown type (video, playlist, subscribe, channel)`); return; }
      if (typeof e.start_s !== "number" || e.start_s < a - 0.005 || e.start_s > b) fail(`${we}: start_s ${e.start_s} outside the window ${a} to ${b}`);
      else if (b - e.start_s < lim("end_screen_element_min_s", 5) - 0.005) fail(`${we}: on screen ${(b - e.start_s).toFixed(2)} s < ${lim("end_screen_element_min_s", 5)} s (house cap)`);
      if (e.type === "subscribe") { if (e.target) fail(`${we}: subscribe takes no target`); return; }
      const t = TARGETS.get(e.target);
      if (!t) { fail(`${we}: target "${e.target}" is not a known playlist or video (link_targets or part-N)`); return; }
      if (!KINDS[e.type].includes(t.kind)) fail(`${we}: a ${e.type} element cannot show ${t.id} (a ${t.kind})`);
      if (!t.live_at_launch) fail(`${we}: target ${t.id} is not live at launch; put it in switch_to with switch_when instead`);
      if (e.switch_to) {
        const s = TARGETS.get(e.switch_to);
        if (!s) fail(`${we}: switch_to "${e.switch_to}" is not a known target`);
        else if (!KINDS[e.type].includes(s.kind)) fail(`${we}: switch_to ${s.id} is a ${s.kind}, not for a ${e.type} element`);
        if (!e.switch_when) fail(`${we}: switch_to without switch_when`);
      }
    });
    if (E.length && Math.abs(Math.min(...E.map((e) => e.start_s ?? Infinity)) - a) > 0.05) fail(`${w}: no element starts at the window start (${a} s); move the window or an element`);
  }
  // cards
  const wc = "Long video cards";
  const C = g.cards || [];
  if (!Array.isArray(g.cards)) fail(`${wc}: missing cards array`);
  if (C.length > lim("yt_cards_max", 5)) fail(`${wc}: ${C.length} cards (live and planned) > ${lim("yt_cards_max", 5)} per video`);
  const shotL = new Map(timings.parts.flatMap((p) => p.shots.filter((s) => s.L).map((s) => [s.id, s.L])));
  const ids = new Set();
  for (const c of C) {
    const w2 = `${wc} ${c.id}`;
    if (ids.has(c.id)) fail(`${w2}: id used twice`);
    ids.add(c.id);
    for (const s of strings(c)) noDeva(s, w2);
    if (typeof c.t_s !== "number" || c.t_s < 0 || c.t_s > len_s) fail(`${w2}: t_s ${c.t_s} outside 0 to ${len_s} s`);
    else if (win && c.t_s >= win[0]) fail(`${w2}: at ${c.t_s} s, inside the end screen (${win[0]} to ${win[1]} s), where card teasers are suppressed`);
    const sw = shotL.get(c.shot);
    if (!sw) fail(`${w2}: shot "${c.shot}" has no long-cut window in timings.json`);
    else if (c.t_s < sw[0] || c.t_s > sw[1]) fail(`${w2}: t_s ${c.t_s} is outside shot ${c.shot} (${sw[0]} to ${sw[1]} s in the long cut): re-time the card`);
    if (c.type === "link") { if (L.ypp !== true) fail(`${w2}: link cards need YPP (limits.ypp is not true)`); continue; }
    if (!["video", "playlist", "channel"].includes(c.type)) { fail(`${w2}: unknown card type ${c.type}`); continue; }
    const t = TARGETS.get(c.target);
    if (!t) { fail(`${w2}: target "${c.target}" is not a known playlist or video (link_targets or part-N)`); continue; }
    if (t.kind === "auto" || !KINDS[c.type].includes(t.kind)) fail(`${w2}: a ${c.type} card cannot point to ${t.id} (a ${t.kind})`);
    if (need(c, "teaser", w2) && len(c.teaser) > lim("card_teaser_max", 30)) fail(`${w2}: teaser ${len(c.teaser)} chars > ${lim("card_teaser_max", 30)} (house cap)`);
    if (c.teaser && /[\u2014\u2013]/.test(c.teaser)) fail(`${w2}: teaser has an em or en dash (house style: use a colon or comma)`);
    if (c.status === "live") { if (!t.live_at_launch) fail(`${w2}: status live, but ${t.id} does not exist at launch (make it planned with activate_when)`); }
    else if (c.status === "planned") { if (!c.activate_when) fail(`${w2}: planned card without activate_when`); const wt = c.waits_for ? TARGETS.get(c.waits_for) : t;
      if (!wt) fail(`${w2}: waits_for "${c.waits_for}" is not a known target`);
      else if (wt.live_at_launch) warn(`${w2}: planned, but ${wt.id} is live at launch: make it live`); }
    else fail(`${w2}: status must be live or planned`);
  }
}

// ---- Carousels and community posts (carousels.json) ----
const CAROUSELS = ci > 0 ? path.resolve(process.argv[ci + 1]) : pack.sources.carousels ? path.join(REPO, pack.sources.carousels) : path.join(path.dirname(PACK), "carousels.json");
const car = JSON.parse(fs.readFileSync(CAROUSELS, "utf8"));
const facts = JSON.parse(fs.readFileSync(path.join(REPO, pack.sources.facts || "productions/brahmand/scripts/ep01-parts/src/facts.json"), "utf8"));
const engagement = fs.readFileSync(path.join(REPO, pack.sources.engagement || "productions/brahmand/launch/ENGAGEMENT.md"), "utf8");
const FACT = new Map(facts.map((r) => [r.id, r]));
// the comment keywords in ENGAGEMENT.md 1.1 ("| `SAMAY` | ..."), and the DM safety line from its 1.2 template
const KEYWORDS = [...engagement.matchAll(/^\| `([A-Z0-9]+)` \|/gm)].map((m) => m[1]);
const SAFETY = (engagement.match(/^\(Brahmand kabhi[^\n]*\)$/m) || [])[0];
if (!SAFETY) fail("ENGAGEMENT.md: DM safety line '(Brahmand kabhi ...)' not found in section 1.2");
const CL = car.limits || {};
const strip = (s) => String(s || "").replace(/<\/?b>/g, "");
const words = (s) => strip(s).trim().split(/\s+/).filter(Boolean).length;
// numbers as tokens: "20,200" -> 20200, "2.2" stays, signs and units dropped
const nums = (s) => (strip(s).replace(/(\d)[,   ](?=\d{3}(?!\d))/g, "$1").match(/\d+(?:\.\d+)?/g) || []);
const claimText = (ids) => ids.map((id) => FACT.get(id)?.claim || "").join(" \n ");
// a row's URLs; rows that say "same as F12" or "inputs F8 and F16" take those rows' URLs
function urlsOf(id, seen = new Set()) {
  if (seen.has(id) || !FACT.has(id)) return [];
  seen.add(id);
  const src = FACT.get(id).source || "";
  const u = src.match(/https?:\/\/[^\s;)]+/g);
  if (u) return u;
  return [...src.matchAll(/\bF\d+\b/g)].flatMap((m) => urlsOf(m[0], seen));
}
const kwIn = (kw, s) => new RegExp(`(?<![A-Za-z0-9-])${kw}(?![A-Za-z0-9-])`).test(s || "");
const POSES = { ivai: ["point", "present", "surprised", "talk"], ishu: ["smile", "surprised", "talk", "think", "gesture"] };
function strings(o, out = []) {
  if (typeof o === "string") out.push(o);
  else if (o && typeof o === "object") for (const v of Object.values(o)) strings(v, out);
  return out;
}
function checkNumbers(texts, ids, where) {
  const got = texts.flatMap(nums);
  if (!got.length) return;
  if (!ids || !ids.length) { fail(`${where}: has numbers (${got.join(", ")}) but no fact_ids`); return; }
  const have = new Set(nums(claimText(ids)));
  const miss = got.filter((n) => !have.has(n));
  if (miss.length) fail(`${where}: number(s) ${[...new Set(miss)].join(", ")} not in the claims of ${ids.join(", ")} (facts.json)`);
}
const carRows = [];
if (!Array.isArray(car.decks) || !car.decks.length) fail("carousels.json: no decks");
if (typeof car._schema !== "string" || car._schema.length < 200) fail("carousels.json: _schema string missing (the designer renders from it)");
for (const d of car.decks || []) {
  const w = `Carousel ${d.id}`;
  for (const k of ["title", "format", "series", "keyword", "day", "slot", "handle", "handle_note", "ig_caption", "dm"]) need(d, k, w);
  need(d.footer, "wordmark", `${w} footer`);
  // Devanagari and income words anywhere in the deck: slides, alt text, caption, YouTube Post, quiz, DM, footer
  const all = strings(d);
  for (const s of all) noDeva(s, `${w} (text "${s.slice(0, 50)}")`);
  const inc = all.find((s) => INCOME.test(s));
  if (inc) fail(`${w}: income or monetisation words ("${inc.match(INCOME)[0]}")`);
  // day and the long video
  if (!Number.isInteger(d.day_n) || DAYS[(d.day_n - 1) % 7] !== d.day) fail(`${w}: day_n ${d.day_n} does not match day ${d.day} (1 = Sunday of Part 1, 7 = Saturday, 8 = the Sunday after)`);
  const LD = DAYS.indexOf(pack.long.day) + 1;
  const before = d.day_n < LD || (d.day_n === LD && hourOf(d.slot) < hourOf(pack.long.slot));
  // slides
  const S = d.slides || [];
  if (S.length < (CL.slides_min || 5) || S.length > (CL.slides_max || 10)) fail(`${w}: ${S.length} slides, outside ${CL.slides_min || 5}-${CL.slides_max || 10}`);
  if (S[0]?.kind !== "cover") fail(`${w}: slide 1 must be the cover (found ${S[0]?.kind})`);
  if (S[S.length - 1]?.kind !== "cta") fail(`${w}: the last slide must be the cta (found ${S[S.length - 1]?.kind})`);
  if (S.filter((s) => s.kind === "cover").length !== 1 || S.filter((s) => s.kind === "cta").length !== 1) fail(`${w}: exactly one cover and one cta`);
  const used = new Set();
  S.forEach((s, i) => {
    const ws = `${w} slide ${i + 1} (${s.kind})`;
    if (s.n !== i + 1) fail(`${ws}: n is ${s.n}`);
    need(s, "alt_text", ws);
    if (!POSES[s.speaker]) fail(`${ws}: speaker "${s.speaker}" is not ivai or ishu`);
    else if (!POSES[s.speaker].includes(s.pose)) fail(`${ws}: pose "${s.pose}" is not one of ${s.speaker}'s (${POSES[s.speaker].join(", ")})`);
    const ids = s.kind === "question" ? s.answer?.fact_ids : s.fact_ids;
    for (const id of ids || []) { if (!FACT.has(id)) fail(`${ws}: fact id ${id} is not in facts.json`); used.add(id); }
    if (s.kind === "cover") {
      if (need(s, "hook", ws) && words(s.hook) > (CL.hook_words_max || 8)) fail(`${ws}: hook has ${words(s.hook)} words > ${CL.hook_words_max || 8}`);
      checkNumbers([s.hook, s.kicker], s.fact_ids, ws);
    } else if (s.kind === "fact") {
      for (const k of ["big", "unit", "body", "source"]) need(s, k, ws);
      if (!s.fact_ids?.length) fail(`${ws}: no fact_ids`);
      if (words(s.unit) > (CL.unit_words_max || 5)) fail(`${ws}: unit has ${words(s.unit)} words > ${CL.unit_words_max || 5}`);
      if (words(s.body) > (CL.body_words_max || 30)) fail(`${ws}: body has ${words(s.body)} words > ${CL.body_words_max || 30}`);
      if ((String(s.body || "").match(/<b>[^<]+<\/b>/g) || []).length !== 1) fail(`${ws}: body needs exactly one <b>key phrase</b>`);
      checkNumbers([s.big, s.unit, s.body], s.fact_ids, ws);
      // "about" where the row says about: the big number needs approx true
      const ct = claimText(s.fact_ids || []).replace(/(\d)[,   ](?=\d{3}(?!\d))/g, "$1");
      for (const n of nums(s.big)) {
        const rough = new RegExp(`(about|≈|~|roughly|nearly|lagbhag)\\s*[+−-]?${n.replace(".", "\\.")}(?![\\d.])`, "i").test(ct);
        if (rough && s.approx !== true) fail(`${ws}: the row says "about ${n}" but approx is not true (the slide would state it as exact)`);
      }
    } else if (s.kind === "summary") {
      if (!Array.isArray(s.lines) || s.lines.length < 3 || s.lines.length > 4) fail(`${ws}: needs 3 to 4 lines`);
      checkNumbers(s.lines || [], s.fact_ids, ws);
    } else if (s.kind === "question") {
      need(s, "question", ws);
      const ids2 = (s.options || []).map((o) => o.id);
      if (ids2.length !== 3 || new Set(ids2).size !== 3) fail(`${ws}: needs exactly 3 options with distinct ids`);
      const a = s.answer || {};
      const right = (s.options || []).find((o) => o.id === a.option);
      if (!right) fail(`${ws}: answer.option "${a.option}" is not one of the options`);
      if (!a.fact_ids?.length) fail(`${ws}: answer has no fact_ids`);
      need(a, "line", `${ws} answer`);
      if (/\b(correct|answer is|answer:)\b|✓|✔/i.test([s.question, s.alt_text, ...(s.options || []).map((o) => o.text)].join(" "))) fail(`${ws}: the slide or its alt text gives the answer away`);
      checkNumbers([s.question, right?.text, a.line], a.fact_ids, `${ws} (question, right option, answer line)`);
    } else if (s.kind === "cta") {
      need(s, "text", ws);
      checkNumbers([s.text, s.sub], s.fact_ids, ws); // no dated or numbered lines on a slide that stays on the grid
    } else fail(`${ws}: unknown kind`);
  });
  // one keyword per deck, shown on the cta slide, the caption and the DM
  const kw = d.keyword;
  const found = new Set();
  // an ask ("Comment SAMAY", "Aapne SAMAY likha") anywhere, and any ENGAGEMENT keyword in what viewers read;
  // "AI" and "2027" are ordinary words there, so they count only inside an ask
  const reader = [...strings(S), d.ig_caption, d.yt_community_post?.text, ...strings(d.yt_quiz_post || {}), d.dm];
  for (const s of all) for (const m of s.matchAll(/\b(?:[Cc]omment|likho)\s+["“]?([A-Z][A-Z0-9]{1,})\b|\bAapne\s+([A-Z][A-Z0-9]+)\s+likha/g)) found.add(m[1] || m[2]);
  for (const s of reader) for (const k of KEYWORDS) if (k.length > 2 && !/^\d+$/.test(k) && kwIn(k, s)) found.add(k);
  const others = [...found].filter((k) => k !== kw);
  if (others.length) fail(`${w}: more than one comment keyword (${[kw, ...others].join(", ")}); one per post`);
  if (!KEYWORDS.includes(kw)) warn(`${w}: keyword ${kw} is not in ENGAGEMENT.md 1.1`);
  if (!kwIn(kw, S[S.length - 1]?.text)) fail(`${w}: keyword ${kw} missing from the cta slide`);
  if (!kwIn(kw, d.ig_caption)) fail(`${w}: keyword ${kw} missing from the Instagram caption`);
  if (!kwIn(kw, d.dm)) fail(`${w}: keyword ${kw} missing from the DM`);
  if (kwIn(kw, d.yt_community_post?.text) || kwIn(kw, strings(d.yt_quiz_post || {}).join(" "))) fail(`${w}: the YouTube Post asks for ${kw}, but YouTube has no DMs`);
  // Instagram caption
  if (d.ig_caption) {
    const h = hashtags(d.ig_caption);
    if (len(d.ig_caption) > L.ig_caption_max) fail(`${w}: caption ${len(d.ig_caption)} chars > ${L.ig_caption_max}`);
    if (h.length > L.ig_hashtags_max) fail(`${w}: caption has ${h.length} hashtags > ${L.ig_hashtags_max} (Instagram cap)`);
    if (JSON.stringify(h) !== JSON.stringify(d.ig_hashtags)) fail(`${w}: ig_hashtags ${JSON.stringify(d.ig_hashtags)} != caption ${JSON.stringify(h)}`);
    if (/https?:|www\./i.test(d.ig_caption)) fail(`${w}: caption holds a link (not clickable on Instagram; the DM carries them)`);
  }
  // bridge to the long video: before it, name the day and the hour; after it, the Saturday switch line word for word
  const yt = d.yt_community_post || {};
  if (need(yt, "text", `${w} YouTube Post`)) {
    if (yt.type === "image" && (yt.images !== S.length || S.length > (CL.yt_post_images_max || 10))) fail(`${w} YouTube Post: images ${yt.images} must equal the ${S.length} slides and be at most ${CL.yt_post_images_max || 10}`);
  }
  if (before) {
    bridge(d, d.ig_caption, `${w} Instagram caption`);
    bridge(d, yt.text, `${w} YouTube Post`);
    for (const [t, n] of [[d.ig_caption, "Instagram caption"], [yt.text, "YouTube Post"], [strings(S).join("\n"), "slides"]]) notYetUp(d, t, `${w} ${n}`);
  } else {
    if (!String(d.ig_caption).includes(pack.saturday_switch.reply)) fail(`${w}: posts after the long video: the caption needs the switch line "${pack.saturday_switch.reply}"`);
    if (!String(yt.text).includes(pack.saturday_switch.reply)) fail(`${w} YouTube Post: posts after the long video: needs the switch line`);
  }
  // optional YouTube quiz Post, inside the limits read on YouTube Help
  if (d.yt_quiz_post) {
    const q = d.yt_quiz_post, wq = `${w} YouTube quiz Post`;
    const A = q.answers || [];
    if (A.length < 2 || A.length > (CL.yt_quiz_answers_max || 4)) fail(`${wq}: ${A.length} answers (2 to ${CL.yt_quiz_answers_max || 4})`);
    if (A.filter((x) => x.correct).length !== 1) fail(`${wq}: exactly one correct answer`);
    for (const x of A) if (len(x.text) > (CL.yt_quiz_answer_chars_max || 80)) fail(`${wq}: answer "${x.text}" > ${CL.yt_quiz_answer_chars_max || 80} chars`);
    if (len(q.explanation || "") > (CL.yt_quiz_explanation_max || 500)) fail(`${wq}: explanation ${len(q.explanation)} chars > ${CL.yt_quiz_explanation_max || 500}`);
    for (const id of q.fact_ids || []) { if (!FACT.has(id)) fail(`${wq}: fact id ${id} not in facts.json`); used.add(id); }
    checkNumbers([q.question, q.explanation, ...A.filter((x) => x.correct).map((x) => x.text)], q.fact_ids, wq);
  }
  // DM: the 1.2 shape, the slide text word for word, a URL for every fact used
  if (d.dm) {
    if (SAFETY && !d.dm.includes(SAFETY)) fail(`${w} DM: safety line missing ("${SAFETY}")`);
    if (!/^Poori kahani: /m.test(d.dm)) fail(`${w} DM: no "Poori kahani:" line`);
    if (!/^- Team Brahmand$/m.test(d.dm)) fail(`${w} DM: not signed "- Team Brahmand"`);
    for (const id of used) {
      const u = urlsOf(id);
      if (!u.length) fail(`${w} DM: ${id} has no URL in facts.json; use a row with a source link`);
      else if (!u.some((x) => d.dm.includes(x))) fail(`${w} DM: no source URL for ${id} (one of: ${u.join(" ; ")})`);
    }
    for (const s of S) {
      const parts = s.kind === "fact" ? [strip(s.body)] : s.kind === "question" ? [s.question, s.answer?.line] : [];
      for (const t of parts) if (t && !d.dm.includes(t)) fail(`${w} DM: "${t.slice(0, 60)}..." from slide ${s.n} is not word for word in the DM`);
    }
  }
  if (!d.ai_disclosure) fail(`${w}: missing ai_disclosure`);
  else for (const k of ["instagram", "youtube_post", "india_sgi"]) { need(d.ai_disclosure, k, `${w} ai_disclosure`); need(d.ai_disclosure[k], "reason", `${w} ai_disclosure.${k}`); }
  carRows.push(`  Carousel ${d.id}: ${d.day} ${S.length} slides, keyword ${kw}, facts ${[...used].join(" ")} | IG caption ${len(d.ig_caption || "")}/${L.ig_caption_max}, tags ${hashtags(d.ig_caption || "").length}/${L.ig_hashtags_max}`);
}

// ---- PACK.md ----
const esc =(s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, "<br>");
const code = (s) => "```\n" + s + "\n```";
function render() {
  const o = [];
  o.push("# IV-AI Brahmand Ep 01: week-1 platform pack", "");
  o.push("> **Generated** from `pack.json` by `check-pack.mjs --write`. Edit `pack.json`, never this file. Rebuild (PowerShell or bash, repo root):", ">", "> ```", "> node productions/brahmand/launch/week-01/check-pack.mjs --write", "> ```", "");
  o.push(`Written ${pack.written}. ${pack.week} Nothing is posted until Ishan says go. Copy is reused word for word from \`../../scripts/ep01-parts/POSTING.md\`; the checker fails if it drifts. Platform rules: \`${pack.sources.rules}\` (YouTube length, hashtag, Content ID and Related video rules verified on YouTube Help 7 Nov 2026; the Shorts cover rule and every safe-zone pixel value are secondary or working values; Meta rows secondary). Settings marked (check in app) may have moved.`, "");
  o.push("## 1. File spec and safe zone per platform", "");
  o.push("| | YouTube Short | Instagram Reel | Facebook Reel (cross-post) | YouTube long |", "|---|---|---|---|---|");
  const S = pack.specs;
  for (const k of ["file", "length", "cover", "safe_zone", "audio", "confidence"]) {
    o.push(`| ${k.replace("_", " ")} | ${esc(S.youtube_short[k])} | ${esc(S.instagram_reel[k])} | ${esc(S.facebook_reel[k])} | ${esc(S.youtube_long[k])} |`);
  }
  o.push("");
  o.push("## 2. The week at a glance", "");
  o.push("| Post | Day | Slot | Length (with 1 s cover) | Cover text | Cover |", "|---|---|---|---|---|---|");
  for (const p of pack.parts) o.push(`| Part ${p.part}: ${esc(p.chapter)} | ${p.day} | ${esc(p.slot)} | ${p.length_s} s | ${esc(p.cover_text)} | ${esc(p.cover_status)} |`);
  o.push(`| Long video | ${pack.long.day} | ${esc(pack.long.slot)} | ${pack.long.length_s} s (13:41) | ${esc(pack.long.thumbnail_text)} | ${esc(pack.long.thumbnail)} |`, "");
  o.push("## 3. Disclosure and audience (same for every post)", "");
  const P1 = pack.parts[0];
  o.push("| Platform | AI disclosure | Why | Made for kids |", "|---|---|---|---|");
  o.push(`| YouTube (Shorts and long) | ${esc(P1.youtube_short.ai_disclosure.value)} | ${esc(P1.youtube_short.ai_disclosure.reason)} | ${P1.youtube_short.made_for_kids.value}: ${esc(P1.youtube_short.made_for_kids.reason)} |`);
  o.push(`| India SGI declaration (if asked) | ${esc(P1.youtube_short.india_sgi.value)} | ${esc(P1.youtube_short.india_sgi.reason)} | |`);
  o.push(`| Instagram | ${esc(P1.instagram_reel.ai_disclosure.value)} | ${esc(P1.instagram_reel.ai_disclosure.reason)} | ${P1.instagram_reel.made_for_kids.value}: ${esc(P1.instagram_reel.made_for_kids.reason)} |`);
  o.push(`| Facebook | ${esc(P1.facebook_reel.ai_disclosure.value)} | ${esc(P1.facebook_reel.ai_disclosure.reason)} | ${P1.facebook_reel.made_for_kids.value}: ${esc(P1.facebook_reel.made_for_kids.reason)} |`, "");
  for (const p of pack.parts) {
    const y = p.youtube_short, g = p.instagram_reel, f = p.facebook_reel;
    o.push(`## Part ${p.part}: ${p.chapter} (${p.day}, ${p.length_s} s)`, "");
    o.push("### YouTube Short", "", "| Field | Value |", "|---|---|");
    o.push(`| Post | ${p.day}, ${esc(p.slot)} |`);
    o.push(`| File | 1080x1920, ${p.length_s} s (${p.short_s} s + 1 s cover) |`);
    o.push(`| Cover / last frame | ${esc(y.cover)} |`);
    o.push(`| Title (${len(y.title)} chars) | ${esc(y.title)} |`);
    o.push(`| Hashtags (${y.hashtags.length}, max ${L.yt_shorts_hashtags_max} shown) | ${y.hashtags.join(" ")} |`);
    o.push(`| Related video | ${esc(y.related_video)} |`);
    o.push(`| AI disclosure | ${esc(y.ai_disclosure.value)} (see section 3) |`);
    o.push(`| Made for kids | ${y.made_for_kids.value} |`);
    o.push(`| Comment keyword | ${esc(y.comment_keyword)} |`, "");
    o.push(`Description (${len(y.description)} chars):`, code(y.description), "", `Pinned comment: ${y.pinned_comment}`, "");
    o.push("### Instagram Reel", "", "| Field | Value |", "|---|---|");
    o.push(`| Post | ${p.day}, ${esc(p.slot)} |`);
    o.push(`| File | the same 1080x1920 master, ${p.length_s} s |`);
    o.push(`| Cover | ${esc(g.cover)} |`);
    if (g.trial_variant) o.push(`| Trial variant (the other cover) | cover "${esc(g.trial_variant.cover)}"; caption first line "${esc(g.trial_variant.caption_first_line)}" |`);
    o.push(`| Hashtags (${g.hashtags.length} of ${L.ig_hashtags_max}) | ${g.hashtags.join(" ")} |`);
    o.push(`| Link | ${esc(g.link)} |`);
    o.push(`| AI info label | ${esc(g.ai_disclosure.value)} (see section 3) |`);
    o.push(`| Share to Facebook toggle | ${esc(g.share_to_facebook_toggle)} |`);
    o.push(`| Comment keyword | ${esc(g.comment_keyword)} |`, "");
    o.push(`Caption (${len(g.caption)} chars):`, code(g.caption), "", `Pinned comment: ${g.pinned_comment}`, "");
    o.push("### Facebook Reel (cross-post)", "", "| Field | Value |", "|---|---|");
    o.push(`| Post | ${p.day}, same slot as Instagram |`);
    o.push(`| File | the same 1080x1920 master and cover |`);
    o.push(`| Adapted from | ${esc(f.adapted_from)} |`);
    o.push(`| Hashtags (${f.hashtags.length}) | ${f.hashtags.join(" ")} |`);
    o.push(`| Link | ${esc(f.link)} |`);
    o.push(`| AI info label | ${esc(f.ai_disclosure.value)} (see section 3) |`);
    o.push(`| Income | ${esc(f.income)} |`, "");
    o.push(`Caption (${len(f.caption)} chars):`, code(f.caption), "", `Pinned comment: ${f.pinned_comment}`, "");
  }
  const s = pack.saturday_switch;
  o.push("## Saturday 19:00 switch (once the long video is public)", "", `When: ${s.when}.`, "", "Reply line (pinned-comment reply on every Part, every platform):", code(s.reply), "");
  s.steps.forEach((x, i) => o.push(`${i + 1}. ${x}`));
  o.push("");
  const g = pack.long;
  o.push(`## Saturday long video (${g.day} evening, 13:41)`, "", "### YouTube long", "", "| Field | Value |", "|---|---|");
  o.push(`| Post | ${g.day}, ${esc(g.slot)} |`);
  o.push(`| File | 1920x1080, ${g.length_s} s |`);
  o.push(`| Title (${len(g.title)} chars; Test & Compare titles 1-3 in POSTING.md) | ${esc(g.title)} |`);
  o.push(`| Thumbnail | ${esc(g.thumbnail)} |`);
  o.push(`| Hashtags (${g.hashtags.length}; YouTube shows up to 3) | ${g.hashtags.join(" ")} |`);
  o.push(`| End screen | ${g.end_screen.elements.length} elements over the last ${(g.end_screen.window_s[1] - g.end_screen.window_s[0]).toFixed(0)} s; see "End screen and cards" below |`);
  o.push(`| After publishing | ${esc(g.after_publish)} |`);
  o.push(`| AI disclosure | ${esc(g.ai_disclosure.value)} (see section 3) |`);
  o.push(`| Made for kids | ${g.made_for_kids.value} |`);
  o.push(`| Comment keyword | ${esc(g.comment_keyword)} |`, "");
  o.push(`Description (${len(g.description)} chars):`, code(g.description), "", "Pinned comment:", code(g.pinned_comment), "");
  {
    const es = g.end_screen;
    const mmss = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
    const tname = (id) => esc(TARGETS.get(id)?.name || id);
    o.push("### End screen and cards", "");
    o.push(`> ${esc(L._end_screen_source)}`, "");
    o.push(`End screen: ${mmss(es.window_s[0])} to ${mmss(es.window_s[1])} (${(es.window_s[1] - es.window_s[0]).toFixed(1)} s). ${esc(es.why)}`, "", `Layout: ${esc(es.layout)}`, "");
    o.push("| # | Element | Shows | From | On screen | Cue | Place | Later |", "|---|---|---|---|---|---|---|---|");
    es.elements.forEach((e, i) => o.push(`| E${i + 1} | ${e.type} | ${e.target ? tname(e.target) : "Subscribe button"} | ${mmss(e.start_s)} | ${(es.window_s[1] - e.start_s).toFixed(1)} s | ${esc(e.cue || "")} | ${esc(e.place || "")} | ${e.switch_to ? `${esc(e.switch_when)}` : ""} |`));
    o.push("", `Note: ${esc(es.note)}`, "");
    o.push(`Cards (${g.cards.length} of ${L.yt_cards_max}; ${g.cards.filter((c) => c.status === "live").length} at upload, the rest when their target is public):`, "");
    o.push("| Card | At | Shot | Type | Points to | Teaser (chars) | Status | Why |", "|---|---|---|---|---|---|---|---|");
    for (const c of [...g.cards].sort((a, b) => a.t_s - b.t_s)) o.push(`| ${c.id} | ${mmss(c.t_s)} | ${c.shot} | ${c.type} | ${tname(c.target)} | ${esc(c.teaser)} (${len(c.teaser)}/${L.card_teaser_max}) | ${c.status === "live" ? "at upload" : `planned: ${esc(c.activate_when)}`} | ${esc(c.why)} |`);
    o.push("", "Targets:", "");
    for (const t of g.link_targets) o.push(`- \`${t.id}\` (${t.kind}${t.live_at_launch ? ", live at launch" : ", not yet"}): ${esc(t.name)}${/[.?!]$/.test(t.name) ? "" : "."} ${esc(t.needs)}`);
    o.push("- `part-1` to `part-7` (Shorts): the week's Parts, all public by Saturday 09:00.", "", "Upkeep:", "");
    g.end_screen_upkeep.forEach((x, i) => o.push(`${i + 1}. ${x}`));
    o.push("");
  }
  o.push("## Carousels and community posts", "");
  o.push(`> From \`carousels.json\` (${esc(car.written)}). The designer renders each slide from that file (its \`_schema\` names every field); quiz answers below are for the DM only and never go on a slide. ${esc(car.limits?._source || "")}`, "");
  o.push("| Deck | Day | Slot | Slides | Keyword | Hashtags |", "|---|---|---|---|---|---|");
  for (const d of car.decks) o.push(`| ${d.id}: ${esc(d.title)} | ${d.day} | ${esc(d.slot)} | ${d.slides.length} | ${d.keyword} | ${d.ig_hashtags.length} of ${L.ig_hashtags_max} |`);
  o.push("");
  for (const d of car.decks) {
    o.push(`### ${d.id}: ${d.title} (${d.day}, ${d.slot})`, "", "| Field | Value |", "|---|---|");
    o.push(`| Format | ${esc(d.format)}, ${esc(d.size)}; top-bar pill "${esc(d.series)}" |`);
    o.push(`| Why this slot | ${esc(d.slot_why)} |`);
    o.push(`| Handle | ${esc(d.handle)}: ${esc(d.handle_note)} |`);
    o.push(`| Footer | ${esc(d.footer.wordmark)} · ${esc(d.handle)} · "${esc(d.footer.swipe_hint)}" (last slide: "${esc(d.footer.last_hint)}") |`);
    o.push(`| Comment keyword | ${d.keyword} (cta slide, caption and DM; never on YouTube, which has no DMs) |`);
    o.push(`| Instagram AI info | ${esc(d.ai_disclosure.instagram.value)}: ${esc(d.ai_disclosure.instagram.reason)} |`);
    o.push(`| YouTube Post disclosure | ${esc(d.ai_disclosure.youtube_post.value)}: ${esc(d.ai_disclosure.youtube_post.reason)} |`);
    o.push(`| India SGI | ${esc(d.ai_disclosure.india_sgi.value)}: ${esc(d.ai_disclosure.india_sgi.reason)} |`, "");
    o.push("| # | Kind | On the slide | Facts | Source box | Cast | Alt text |", "|---|---|---|---|---|---|---|");
    for (const s of d.slides) {
      let t = "";
      if (s.kind === "cover") t = `**${s.hook}**<br>${s.kicker || ""}`;
      else if (s.kind === "fact") t = `${s.approx ? "ABOUT " : ""}**${s.big}** ${s.unit}<br>${s.body}`;
      else if (s.kind === "summary") t = s.lines.join("<br>");
      else if (s.kind === "question") t = `**${s.question}**<br>${s.options.map((x) => `${x.id}) ${x.text}`).join("<br>")}`;
      else if (s.kind === "cta") t = `**${s.text}**<br>${s.sub || ""}`;
      const ids = s.kind === "question" ? s.answer.fact_ids : s.fact_ids || [];
      o.push(`| ${s.n} | ${s.kind} | ${esc(t)} | ${ids.join(", ")} | ${esc(s.source || "")} | ${s.speaker}, ${s.pose} | ${esc(s.alt_text)} |`);
    }
    o.push("");
    const qs = d.slides.filter((s) => s.kind === "question");
    if (qs.length) { o.push("Answers (DM only, never on a slide):", ""); for (const s of qs) o.push(`- Slide ${s.n}: ${s.answer.line} (${s.answer.fact_ids.join(", ")}; ${s.answer.source})`); o.push(""); }
    o.push(`Instagram caption (${len(d.ig_caption)} chars):`, code(d.ig_caption), "");
    o.push(`YouTube Post (${d.yt_community_post.type}, ${d.yt_community_post.images} images):`, code(d.yt_community_post.text), "", `Note: ${d.yt_community_post.note}`, "");
    if (d.yt_quiz_post) {
      const q = d.yt_quiz_post;
      o.push("YouTube quiz Post (optional):", "", `- Question: ${q.question}`, ...q.answers.map((x) => `- Answer: ${x.text}${x.correct ? " (correct)" : ""}`), `- Explanation (${len(q.explanation)} of ${car.limits.yt_quiz_explanation_max} chars): ${q.explanation}`, `- Note: ${q.note}`, "");
    }
    o.push(`DM for ${d.keyword} (save in the phone's notes under ${d.keyword}):`, code(d.dm), "", `DM note: ${d.dm_note}`, "");
  }
  o.push("## Checker", "", "`check-pack.mjs` fails on: Instagram or Facebook hashtags over 5, YouTube Short hashtags over 3, any YouTube hashtags over 60, a YouTube title over 100 characters, a description over 5,000, an Instagram or Facebook caption over 2,200, any Devanagari in titles, captions, cover or thumbnail text and pinned comments, a missing AI-disclosure or made-for-kids field, a Short outside 90-180 s or not matching `timings.json`, copy that is not word for word in POSTING.md, a Facebook caption that changes more than one line of the Instagram caption or claims income, a Part whose YouTube description, Instagram caption or Facebook caption has no bridge to the long video (a line naming the full story or poori kahani and its 7 pm hour, plus the day for Parts posted before Saturday and \"tonight\" for Part 7), any Part 7 copy that says the long video is already up before its 19:00 slot, a built Part 1 to 6 whose module does not draw the on-screen end card (`bridgeCard()` worded by `bridgeLine(pack.long)` from this pack) or types a day or an hour into a string, or whose card line fails the bridge rules above, a Saturday-switch reply that holds a link or placeholder, and a stale PACK.md. For the long video's end screen and cards it fails on: an end screen shorter than 5 s, longer than 20 s, not ending at the video's end or starting before the outro; more than 4 elements, or no element at the window start; a link element or link card (needs YPP); an element on screen under 5 s (house cap); more than 5 cards (live and planned together); a card time outside the video, inside the end screen, or outside its named shot in `timings.json`; a target that is not a known playlist or video (`link_targets` or a Part), a card or element type that cannot show it, or a target that does not exist at launch on a live card or element; a playlist name that is not word for word in SETUP.md 1.4; a teaser over 30 characters (house cap), an em or en dash, or any Devanagari. For the carousels (`carousels.json`) it fails on: any Devanagari or income words anywhere in a deck (slides, alt text, caption, YouTube Post, DM); a slide count outside 5-10, a cover that is not first or a cta that is not last; a fact id not in `facts.json`; a number on a slide (or in a quiz's right option and answer line) that is not in the claims of its fact rows (commas normalised), or a big number stated as exact where the row says about; a fact slide with no source, a unit over 5 words, a body over 30 words or not exactly one bold phrase; a hook over 8 words; a speaker or pose outside the cast's list; a quiz slide without exactly 3 options or whose answer is not one of them, or that gives the answer away; more than one comment keyword in a deck, or the keyword missing from the cta slide, the caption or the DM, or asked for on YouTube (no DMs there); Instagram hashtags over 5 or a link in the caption; a DM without the safety line from ENGAGEMENT.md 1.2, the \\\"Poori kahani:\\\" line, the Team Brahmand sign-off, a source URL for every fact used, or the slide text word for word; a deck posted before the long video without the dated bridge, or saying it is already up; a deck posted after it without the Saturday switch line; a YouTube quiz Post outside the limits read on YouTube Help. Lengths count the larger of code points and UTF-16 units, so an emoji counts as 2.", "");
  return o.join("\n");
}
let md = null;
if (!fails.length) md = render(); // never render a pack that failed (fields may be missing)
if (!md) {
  fail(`PACK.md not ${WRITE ? "written" : "checked"}: fix the failures above first`);
} else if (WRITE && !ALT) {
  fs.writeFileSync(OUTMD, md);
  ok("PACK.md written from pack.json");
} else if (ALT) {
  ok("PACK.md staleness not checked (--pack)");
} else if (!fs.existsSync(OUTMD) || fs.readFileSync(OUTMD, "utf8") !== md) {
  fail("PACK.md is missing or stale: run with --write");
} else ok("PACK.md is current");

// ---- report ----
const rows = pack.parts.map((p) => `  Part ${p.part}: ${p.length_s} s | YT title ${len(p.youtube_short.title)}/100, desc ${len(p.youtube_short.description)}/5000, tags ${p.youtube_short.hashtags.length}/3 | IG caption ${len(p.instagram_reel.caption)}/2200, tags ${p.instagram_reel.hashtags.length}/5 | FB caption ${len(p.facebook_reel.caption)}/2200, tags ${p.facebook_reel.hashtags.length}/5`);
console.log("Brahmand week-1 pack check");
console.log(rows.join("\n"));
if (carRows.length) console.log(carRows.join("\n"));
console.log(`  Long: ${pack.long.length_s} s | title ${len(pack.long.title)}/100, desc ${len(pack.long.description)}/5000, tags ${pack.long.hashtags.length} (3 shown, 60 cap)`);
for (const m of passes) console.log("OK   " + m);
for (const m of warns) console.log("WARN " + m);
for (const m of fails) console.log("FAIL " + m);
console.log(fails.length ? `FAILED: ${fails.length} problem(s), ${warns.length} warning(s)` : `PASS: 0 failures, ${warns.length} warning(s)`);
process.exit(fails.length ? 1 : 0);
