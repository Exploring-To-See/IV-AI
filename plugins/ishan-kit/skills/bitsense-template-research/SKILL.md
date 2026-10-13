---
name: bitsense-template-research
description: The self-improving loop for the BitSense episode template. Use when the user asks to research, benchmark or improve the template/format ("what are the top finance shorts doing", "improve our template", "research top 10 videos"), when they paste top-performer links or their own analytics, and automatically after every 5th episode is approved (Ep 5, 10, 15 …). It collects the top 10 genre videos per platform (YouTube Shorts, Instagram Reels, X), scores them on a fixed rubric, compares them with the template rules, and applies at most 3 ranked changes to shorts/src/template/ with a changelog line, a QA run and before/after stills. House skill (P0): brand rules outrank anything it finds.
---

# BitSense template research loop

The episode template (`shorts/src/template/`, driven by one `episode.json` per episode) is the format every
BitSense short is built on. This skill keeps that format current. It looks at what the best videos in the
genre do, checks the template against them, changes the template (not one episode), and writes down why.

**Read first:** `content/research/template-research-*.md` (latest pass), `docs/TEMPLATE-CHANGELOG.md`,
`docs/LEARNINGS.md`. The template rules T1, T2 … are numbered in the research docs and never renumbered.

**Who wins:** the user's rules and the series rules (bitsense-episode skill, LEARNINGS) beat anything found
here. In particular: education over hype, no bait-and-switch hooks, no invented numbers, no real logos or
banknotes, no strobe/flash, music never under the Bit of Sense or the tease. A pattern that needs one of
those is recorded as "seen, rejected (brand)" and not applied.

## When to run

- After every 5th approved episode (Ep 5, 10, 15 …), before the next episode's build.
- When the user pastes top-performer links, screenshots or their own analytics (3-second hold, average view %, shares, saves, follows per view).
- When the user asks to research or improve the template.
- Never more than one pass per week unless the user asks: the template has to stay stable long enough to measure.

## Step 1 · Collect the reference set (top 10 per platform)

**YouTube Shorts:** if `.env` has `YOUTUBE_API_KEY`, run
`node pipeline/research/yt-top.mjs` (defaults: genre queries, last 12 months, region IN, ≤ 180 s, by views).
It writes `content/research/yt-top-YYYY-MM-DD.json`. Add episode-specific queries as arguments (e.g. the
next arc's topic). Never print, echo or log the key; the script already redacts it from errors. Without a
key, fall back to web search, as in pass 1, and say the set is "named leaders, not a verified top 10".

**Instagram Reels and X:** logged-out per-video data is blocked, so never scrape. Ask the user for the
10 links they see winning (or use the ones they pasted), plus the view count shown on each. Score only what
is visible in the link preview or what the user describes; mark anything unseen as "not checked".

**Your own numbers outrank everything:** if the user shares analytics for BitSense episodes, put them in
the doc first. A pattern that our own retention data contradicts loses, whatever the reference set says.

## Step 2 · Score every video on the same rubric

One row per video in the research doc. Use only what you can observe; leave a cell blank rather than guess.

| Column | What to record |
|---|---|
| Hook (frame 0) | what is on screen at frame 0; the most loaded frame or a slow open? |
| Hook type | question, number, myth-bust, named entity, POV, cold open |
| Specifics | the amounts, dates, named people/companies in the first 5 s |
| Captions | phrase or sentence chunks; one band or moving; style; position (y) |
| Pace | seconds between visual changes (count changes in the first 15 s ÷ 15) |
| Presenter | on-screen %; how framed (full, cutout, bubble, box, none); how it moves |
| Graphics | charts, numbers, stickers, maps, b-roll; what carries the facts |
| Tone | register (formal, friend, meme); reaction stickers or emojis |
| Close | CTA length (s); end card or loop; does the last frame flow into frame 0? |
| Length / audio | duration; music under VO or not; SFX density |

## Step 3 · Compare with the template and rank changes

1. List each rule the template already follows (T1 …) with the videos that support it.
2. List the gaps: patterns that show up in at least 4 of the 30 videos (or in our own top episode) that the template lacks.
3. For each gap, write one candidate change: what changes in `shorts/src/template/` or in the `episode.json` defaults, the expected effect, the effort, and the evidence.
4. Rank by expected impact ÷ effort. Apply **at most 3** per pass; the rest go to the backlog table with a reason.

## Step 4 · Apply (template, not episode)

- Change the engine (`shorts/src/template/*.tsx`, `spec.ts`) or the QA (`pipeline/template/qa.mjs`) so every future episode gets it. Episode JSONs only get new fields when the change needs per-episode data.
- Give each applied change the next T-number and add it to the research doc's change table.
- Add a dated line to `docs/TEMPLATE-CHANGELOG.md`: rule, what changed, files, evidence (link the research doc).
- If it is a rule the user should know (e.g. a new safe-zone number), add one line to `docs/LEARNINGS.md`.
- Run `npx tsc --noEmit -p .` in `shorts/`, then `node pipeline/template/qa.mjs <episode.json> <words.json>` on the latest episode, then render before/after stills of the frames the change touches. Look at them before reporting.
- Do not re-render or re-publish approved episodes because of a template change unless the user asks.

## Step 5 · Report and ask

Report in plain words: the reference set (with its limits), the top 3 findings, what you changed and why,
what you rejected for brand reasons, and the before/after stills. End with 1–3 short questions, e.g. whether
to apply a backlog item, or to share the analytics that would settle a disagreement.

## Files

| File | Role |
|---|---|
| `content/research/template-research-YYYY-MM.md` | one doc per pass: method and limits, reference set, rubric scores, patterns, change table |
| `content/research/yt-top-*.json` | raw YouTube pulls (titles, channels, views, durations, links) |
| `pipeline/research/yt-top.mjs` | the YouTube Data API pull |
| `pipeline/template/qa.mjs` | template QA: pace gaps (T5), presenter variety (T9), caption band and safe zone (T1), series timing rules |
| `docs/TEMPLATE-CHANGELOG.md` | what changed in the template, when and why |
| `shorts/src/template/` | the engine: Base, Cutout, Captions, Impact, Accents, Hud, EndScreen, Episode, spec |
