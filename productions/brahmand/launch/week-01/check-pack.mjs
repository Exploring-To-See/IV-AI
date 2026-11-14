#!/usr/bin/env node
// IV-AI Brahmand, week-1 platform pack checker (no dependencies).
// From the repo root (PowerShell or bash):
//   node productions/brahmand/launch/week-01/check-pack.mjs          check pack.json, and that PACK.md is current
//   node productions/brahmand/launch/week-01/check-pack.mjs --write  check, then rebuild PACK.md from pack.json
// Exits 1 on any failure. Warnings are printed but do not fail.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../../../..");
const ai = process.argv.indexOf("--pack");
const PACK = ai > 0 ? path.resolve(process.argv[ai + 1]) : path.join(HERE, "pack.json"); // --pack <file>: check another pack (tests)
const ALT = ai > 0;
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

// ---- PACK.md ----
const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, "<br>");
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
    if (g.trial_variant) o.push(`| Trial variant A | cover "${esc(g.trial_variant.cover)}"; caption first line "${esc(g.trial_variant.caption_first_line)}" |`);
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
  o.push(`| End screen | ${esc(g.end_screen)} |`);
  o.push(`| After publishing | ${esc(g.after_publish)} |`);
  o.push(`| AI disclosure | ${esc(g.ai_disclosure.value)} (see section 3) |`);
  o.push(`| Made for kids | ${g.made_for_kids.value} |`);
  o.push(`| Comment keyword | ${esc(g.comment_keyword)} |`, "");
  o.push(`Description (${len(g.description)} chars):`, code(g.description), "", "Pinned comment:", code(g.pinned_comment), "");
  o.push("## Checker", "", "`check-pack.mjs` fails on: Instagram or Facebook hashtags over 5, YouTube Short hashtags over 3, any YouTube hashtags over 60, a YouTube title over 100 characters, a description over 5,000, an Instagram or Facebook caption over 2,200, any Devanagari in titles, captions, cover or thumbnail text and pinned comments, a missing AI-disclosure or made-for-kids field, a Short outside 90-180 s or not matching `timings.json`, copy that is not word for word in POSTING.md, a Facebook caption that changes more than one line of the Instagram caption or claims income, a Part whose YouTube description, Instagram caption or Facebook caption has no bridge to the long video (a line naming the full story or poori kahani and its 7 pm hour, plus the day for Parts posted before Saturday and \"tonight\" for Part 7), any Part 7 copy that says the long video is already up before its 19:00 slot, a Saturday-switch reply that holds a link or placeholder, and a stale PACK.md. Lengths count the larger of code points and UTF-16 units, so an emoji counts as 2.", "");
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
console.log(`  Long: ${pack.long.length_s} s | title ${len(pack.long.title)}/100, desc ${len(pack.long.description)}/5000, tags ${pack.long.hashtags.length} (3 shown, 60 cap)`);
for (const m of passes) console.log("OK   " + m);
for (const m of warns) console.log("WARN " + m);
for (const m of fails) console.log("FAIL " + m);
console.log(fails.length ? `FAILED: ${fails.length} problem(s), ${warns.length} warning(s)` : `PASS: 0 failures, ${warns.length} warning(s)`);
process.exit(fails.length ? 1 : 0);
