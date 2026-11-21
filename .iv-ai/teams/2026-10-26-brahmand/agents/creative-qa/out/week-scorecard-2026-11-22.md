# Week scorecard, Sun 22 Nov 2026 (IST): Ep 01 Bhaag Parts 1 to 7, the Saturday long video, and the lines scored this week

Creative QA, nightly IV-AI Brahmand run. Same lines and scoring rules as `week-scorecard-2026-11-08.md` and `week-scorecard-2026-11-15.md` (lines that need a render, voice or master that doesn't exist score 0, "nr"; script-only hooks cap at 1; copy below "...more" caps the bridge at 1). No re-render tonight: evidence is the week's gates (16, 17, 18, 19, 21 Nov) plus tonight's `gate-end-screen-cards-2026-11-22.md`.

## Runs this week
| Night (IST) | Desk | Ran? |
|---|---|---|
| Mon 16 Nov | Researcher | Yes: facts 9/14 to 14/14, long Sources 1 to 2 (QA PASS WITH NOTES) |
| Tue 17 Nov | Scriptwriter + hook writer | Yes: hooks Parts 3, 5, 7 0 to 1 (script cap; PASS WITH NOTES) |
| Wed 18 Nov | Motion designer | Yes: Part 1 Pipeline "same frame twice" 1 to 2 (PASS WITH NOTES) |
| Thu 19 Nov | Video editor + sound | Yes: Part 1 Pipeline "540x960 preview" and Loudness 1 to 2 (PASS WITH NOTES) |
| Fri 20 Nov | Designer + copywriter | **No** (no IMPROVEMENTS section, no IMPROVE section 5 row; the 21 Nov section says "no run on 20 Nov") |
| Sat 21 Nov | Social strategist | Yes: carousels and community posts 2/8 to 7/8 (PASS WITH NOTES) |
| Sun 22 Nov | Creative QA (lead) + social strategist | Yes: long video end screen and cards 1 to 2 (PASS WITH NOTES, tonight) |

Six of seven nights ran (last week: three of seven). The missed Friday is the second missed designer + copywriter night in a row (13 and 20 Nov), so the title, thumbnail and caption-contrast work it owns has not moved since 6 Nov.

## A. Bhaag (daily Part), 8 lines x 2 = 16
| Part | Hook | Pay | Cliff | Capt | Cast | Facts | Bridge | LUFS | Total 15 Nov | Total now |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 1 | 2 | 2 | 1 | **2** | 1 | **2** | 11/16 | **13/16** |
| 2 | 1 | 2 | 2 | 0 nr | 0 nr | **2** | 1 | 0 nr | 7/16 | **8/16** |
| 3 | **1** | 2 | 2 | 0 nr | 0 nr | **2** | 1 | 0 nr | 6/16 | **8/16** |
| 4 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | 1 | 0 nr | 8/16 | 8/16 |
| 5 | **1** | 2 | 2 | 0 nr | 0 nr | 2 | 1 | 0 nr | 7/16 | **8/16** |
| 6 | 1 | 2 | 2 | 0 nr | 0 nr | **2** | 1 | 0 nr | 7/16 | **8/16** |
| 7 | **1** | 1 | 1 | 0 nr | 0 nr | **2** | 1 | 0 nr | 4/16 | **6/16** |

All Parts: 50/112 to **59/112**. Bold = changed since 15 Nov. Every total matches IMPROVE section 5 (16 Nov P1 12, P2 8, P3 7, P6 8, P7 5; 17 Nov P3 8, P5 8, P7 6; 19 Nov P1 13).

**What changed**
- Facts, P1, P2, P3, P6, P7 1 to 2 (16 Nov): the ten Wikipedia-only rows now name pages opened that night (NASA ADS records, Particle Data Group 2026, NBC News, Feynman Lectures and others); F18 reworded to ~3,200 m and ~1,600 m; the 3.08 labels fixed after the gate. Evidence: `gate-facts-2026-11-16.md`.
- Hook, P3, P5, P7 0 to 1 (17 Nov): Short-only openers with the promise by about 2.04 s, 1.63 s and 2.04 s (estimates); the long cut byte-identical. Script-only, so 1 is the cap until voicing and a render. Evidence: `gate-hooks-2026-11-17.md`. Needs revoicing (Sarvam, Ishan) with the Parts 2 to 7 batch.
- LUFS, P1 1 to 2 (19 Nov): `master.mjs --check` PASS on the muxed full-length 540x960 preview (-14.05 LUFS, -2.13 dBTP); the 1080x1920 final check stays a release step (IMPROVE section 6, 19 Nov). Evidence: `gate-full-preview-2026-11-19.md`.
- Unchanged: Cast P1 1 (a 2 needs a real-time watch with sound); Bridge 1 everywhere (the in-Part end card waits for Ishan's 15 Nov answer); Part 7 Pay and Cliff 1 (the tease waits for his 8 Nov answer); Captions, Cast, LUFS on Parts 2 to 7 0 nr (unvoiced).

## B. Saturday long video, 5 lines x 2 = 10
| Line | 15 Nov | Now | Evidence |
|---|---|---|---|
| Cold open earns the click in 30 s | 1 | 1 | Unvoiced, unrendered (26.4 s est.) |
| Chapters re-timed, not concatenated | 2 | 2 | `gen_parts.py` rerun tonight on a scratch copy: byte-identical, 13:41, outro 20.6 s |
| Chapter titles in English | 2 | 2 | Generator Devanagari check passes |
| Sources in the description | 1 | **2** | 16 Nov: F9 NASA Earth fact sheet added, full ESA/Hubble heic1502a credit replaced "[check the credit line]" (`gate-facts-2026-11-16.md`) |
| End screen and cards | 1 | **2** | Tonight: `pack.json` `long.end_screen` (3 elements over the last 20 s, "Shuru yahan se" from day 1, Best for viewer switching to Ep 02), 5 cards at shot-anchored times (2 live, 3 planned), outro right half kept clear, checker rules; QA's 24 mutations, 23 caught. Spec score: seen only after voicing, render and upload (`gate-end-screen-cards-2026-11-22.md`) |
| **Total** | **7/10** | **9/10** | |

## C. Other lines scored this week
| Asset | Line(s) | Before | After | Evidence |
|---|---|---|---|---|
| Carousel and community post (week 1, decks c1 and c2) | save-worthy, keyword, English on-screen, sources | 2/8 | 7/8 (c1 8/8, c2 7/8: a quiz saves less than a fact sheet) | `gate-carousels-2026-11-21.md`; open notes N1 (numbers in captions, Post text and DM headers unchecked), N2 (source and footer text about 11 px on a phone), N3 (c1 DM placeholder) |
| Pipeline, Part 1 | one command; same frame twice; 540x960 preview | 4/6 | 6/6 (18 Nov "same frame twice" 1 to 2; 19 Nov full-length preview 1 to 2) | `gate-determinism-2026-11-18.md`, `gate-full-preview-2026-11-19.md` |
| Pipeline, carousels | the same three lines | none | 6/6 (one command, byte-identical across 4 builds, 390 px sheets) | `gate-carousels-2026-11-21.md` |
| Title and thumbnail | | not rescored (last scored 6 Nov: Part 1 10/10, long 8/10) | | the Friday desk missed 13 and 20 Nov; thumbnail B rebuild still waits for Ishan (6 Nov question) |
| Platform package | | not rescored (8/8 on 7 Nov) | | tonight's end screen and cards add to the YouTube long package; no line changed |

## D. Instagram Reels series linking (researcher's scout note tonight)

The scout reports that Instagram removed linking Reels in a series from 28 Oct (Social Media Today, 15 Oct, secondary; not checked on a Meta page). QA grepped `launch/week-01/pack.json`, `scripts/ep01-parts/POSTING.md`, `src/posting.tmpl.md`, `launch/SETUP.md`, `launch/ENGAGEMENT.md` and `carousels.json` for "series" and "link": **nothing relies on Reels linking.** The only "series" hits are the carousel top-bar pills ("TIME TRAVEL · SAVE THIS", "TIME TRAVEL · GUESS") and the YouTube "the series is written for adults" note; the Instagram captions use "Part N of 7" text and "(link in bio)", and "Related video" is a YouTube Shorts setting (SETUP 1.5, pack `after_publish`). No change needed. If a later plan wants to tie the seven Reels together in-app, the options left are the caption's "Part N of 7" line, the pinned comment and the bio link, not a series link.

## E. Next week's three weakest lines
| # | Asset and line | Score now | Desk | Fix that fits one nightly run |
|---|---|---|---|---|
| 1 | Bhaag, "Poori kahani" bridge, Parts 1 to 7 | 1 each (7/14) | Motion designer (Wed) | Copy caps at 1. Add the English end card "Full story: Saturday, 7 pm IST" to the last seconds of Part 1 in the kit (no revoicing), render the last 8 s at 540x960, check it at 390 px and clear of the Instagram rail. Needs Ishan's 15 Nov answer (a); if he hasn't answered, build it in a scratch copy and send him the still to decide. Parts 2 to 6 follow when they are rendered |
| 2 | Bhaag, Part 7 payoff and cliffhanger (lowest Part, 6/16) | Pay 1, Cliff 1 | Scriptwriter + hook writer (Tue) | Needs Ishan's 8 Nov answer (variant B "Poori kahani, ek saath, lambe video mein", recommended). Then one payoff ("you see the past every night", with "going back: unknown" as the setup) in `parts.src`, rerun `gen_parts.py`, `check-pack.mjs --write`; free while Part 7 is unvoiced. Variant B also puts the bridge inside Part 7 (Bridge 1 to 2 once voiced) |
| 3 | Bhaag, captions, cast and loudness, Parts 2 to 7 | 0 nr each (18 lines) | Video editor + sound (Thu) | Needs revoicing (Sarvam, Ishan): the 8 Nov batch question (a). Once voiced, one Part a night through the Part 1 route: `rechunk.py --check`, `master.mjs`, `determinism.mjs`, a full 540x960 preview, QA at 390 px, muted then audio alone. Until then, nothing free moves these lines |

Runners-up: long video cold open (1; a 2 needs the voiced cut); carousel c2 save-worthiness and QA's carousel N1 (numbers in captions, Post text and DM headers, a free checker change); title and thumbnail (Friday desk missed twice); end screen and cards gaps N2 to N5 from tonight's gate (em dash, link card URL, teaser margin before the end screen, card spacing: one free checker change, could ride with carousel N1).
