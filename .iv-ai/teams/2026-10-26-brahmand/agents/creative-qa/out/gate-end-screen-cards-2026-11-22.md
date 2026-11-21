# Gate: Ep 01 long video, end screen and cards (Sun 22 Nov 2026, IST)

Creative QA, nightly IV-AI Brahmand run. Upgrade under test: the social strategist's plan `.iv-ai/teams/2026-10-26-brahmand/agents/social-strategist/out/end-screen-cards-2026-11-22.md` and the uncommitted changes to `launch/week-01/pack.json`, `check-pack.mjs`, `PACK.md`, `launch/SETUP.md`, `scripts/ep01-parts/src/{parts.src,kit.json,gen_parts.py}` and the generated `PARTS.md`, `STORYBOARD.md`, `KIT-NEEDS.md`. Scorecard line (IMPROVE.md section 3, Saturday long video): "end screen and cards to the next episode and 'Shuru yahan se'".

**Verdict: PASS WITH NOTES. Line 1/2 to 2/2** (a spec score: nothing is voiced, rendered or uploaded; Studio is where it becomes real). Long video 8/10 to 9/10.

Nothing was posted, uploaded or paid for. No voiced line, caption, timing or voice file changed.

## 1. Acceptance, re-run by QA

| Check | Command | Result |
|---|---|---|
| Pack checker | `node productions/brahmand/launch/week-01/check-pack.mjs` | exit 0, "OK PACK.md is current", 0 failures, the 2 known warnings (Reels over 90 s, 5 long-video hashtags) |
| PACK.md is the generator's output | the whole `productions/brahmand` tree copied to a scratch repo, `check-pack.mjs --write` there | exit 0; scratch `PACK.md` byte-identical to the working tree (`cmp`) |
| Voiced lines and `~` captions | `git diff -U0 HEAD -- .../src/parts.src` | one changed line, the O.01 `V` line; 0 changed speaker or `~` lines |
| Timings and voice | `git diff --quiet HEAD -- .../timings.json .../voice` | no change (`timings.json`, `voice/long.json`, `voice/part1..7.short.json`) |
| Generator determinism | `python3 -I src/gen_parts.py` in the scratch tree (Gate A `ep01.src` at its repo path), then `cmp` every file in `scripts/ep01-parts` | exit 0, no file differs from the working tree; "caption chunk mismatches 15" pre-exists |
| Storyboard sheet | `src/storyboard-data.json`, `storyboard-sheet.html` | do not include O.01, so no rebuild needed |
| Strategist's own mutations | their `scratchpad/mutate.mjs` | 22/22 caught, original exit 0 (claim confirmed) |
| **QA's own mutations** | `scratchpad/qa/qa-mutate.mjs` (scratch repo, `--pack`, the timing mutations point `sources.timings` at a scratch copy) | baseline exit 0; **23 of 24 rule mutations fail as expected** with the intended FAIL line (not drift); 1 missed (em dash); plus 3 gap probes that pass (notes N3 to N5) |

QA mutations, all caught unless marked: card at exactly the end-screen start (801.22 s); window ending at 830 s, past `length_s`; element starting at 822 s, after the video ends; duplicate card id; teaser with a Devanagari digit (२३); outro start shifted in `timings.json` (`outro_s` 15.0, so the window starts before the outro); long total shifted +2 s in timings with the pack unchanged; card in a Short-only shot (2.01, no long window); card time as a string; playlist card to Best for viewer; video card to Best for viewer; channel element showing a playlist; Subscribe with a target; `switch_to` without `switch_when`; `switch_to` a playlist on a video element; live card to bonus Short B1 (not public); planned card without `activate_when`; teaser of 29 characters plus an emoji (counts 31); Devanagari in an element cue; duplicate `link_targets` id; element starting before the window (800.0 s); status typo "Live"; playlist name with a trailing space (drift from SETUP 1.4). **Missed:** a teaser with an em dash (U+2014, "This story [em dash] 7 Shorts") passes.

Gap probes (not platform rules, so notes, not failures): a link card with `ypp: true` and no URL passes (nothing checks a link card's URL, teaser or status); a card 0.6 s before the end screen passes (its teaser would be suppressed almost at once); two cards at the same second pass.

## 2. Claims against YouTube Help (both pages fetched tonight, undated)

Add end screens, support.google.com/youtube/answer/6388789: confirmed word for word: at least 25 s video; "the last 5–20 seconds"; "up to four elements ... for videos with standard 16:9 aspect ratio"; most recent upload, best for viewer, "any video or playlist (public or unlisted)"; Subscribe; Channel; Link only in YPP; "End screen elements will show at the same time by default"; not on made-for-kids videos; not on mobile web (except iPad), YouTube Music, YouTube Kids, Flash or 360 videos; viewers can hide them; "card teasers and video watermarks are suppressed during the end screen". The page does not mention Shorts and states no element duration or size (only a 300 x 300 px image recommendation).

One correction in our favour: the plan says per-element start times are "check in app". The page does say it: "You can customize individual elements to show at different times." The three-step build is a supported setting.

Add info cards, support.google.com/youtube/answer/6140493: confirmed: "up to 5 cards to one video"; video cards to "a public YouTube video", playlist cards to "a public YouTube playlist", channel cards, link cards only in YPP; teaser and message optional except on channel cards; no cards on made-for-kids videos; no cards under a Content ID campaign. The page gives no teaser length, does not mention Shorts and does not say whether unlisted videos can be card targets.

House caps presented as platform rules: none. The checker, `pack.json` (`_end_screen_source`) and PACK.md all label the 30-character teaser and the 5 s element minimum as house caps, and the plan lists "a Short as a card target" as unverified (K2 has a fallback). Two small wording points: "no element at the window start" and "card inside the end screen" are our own rules too (sensible: the second follows from the suppressed teasers), not labelled as house rules in PACK.md's checker paragraph.

## 3. Card times and content moments

Line times computed with the generator's own `parse`/`build` (2.45 words a second, 0.3 s gaps; estimates, not measured):

| Card | At | Shot (long window, timings.json) | What is on screen and said then | QA |
|---|---|---|---|---|
| K1 | 129.9 s | 2.02 (129.88 to 144.56) | first long shot of Part 2, after its chapter card; IV-AI starts the Rajdhani question | time right; see N6 on the target |
| K3 | 381.0 s | 4.03 (380.97 to 389.52) | V line: "a 2 s flash of the existing black-hole shader plate" on "bhaari cheez" | right: the only black-hole picture in the long cut. "Interstellar's 23 years" is F42 in FACT-CHECK ("23 years pass on the Endurance", source Wikipedia, read, secondary: film plot); see N7 |
| K2 | 575.1 s | 5.07 (561.56 to 576.12) | IV-AI's GPS line ends at 575.02; Part 6's chapter card starts at 576.12 | inside the shot; the teaser will run over Part 6's card |
| K4 | was 741.3 s, **now 745.7 s** | 7.05 (737.28 to 754.20) | 741.3 s was the start of "Jaane ka, pata nahi" (going back: unknown); "Light ko safar mein time lagta hai" starts at about 745.7 s, "Jo Suraj" at about 749.0 s | **fixed by QA** so the card lands on the line its "why" names |
| K5 | 787.5 s | 7.09 (787.49 to 800.62) | "Aur Hawking ki party?", the party loop | right; 13.7 s clear of the end screen |

O.01 cues checked: IV-AI's comment ask 800.62 to 807.97, Ishu's "Aur agli baar ka sawaal" from 808.27 (13:28.3), "Milte hain, Brahmand mein" from 814.28 (13:34.3), then 0.3 s gap and the 5.0 s hold to 821.22. The end screen (801.22 to 821.22) covers only the outro (starts 800.63). STORYBOARD long times for the five shots match (2:10, 6:21, 9:22, 12:17, 13:07).

## 4. On-screen text, layout, other gate items

- English-only: all five teasers are English; no Devanagari in any card, element or target (checker plus mutation). The playlist element will show its title "Shuru yahan se: Brahmand ki pehli 5 kahaniyan" (Roman Hinglish, named in SETUP 1.4 and in the scorecard line itself; YouTube draws it, not us).
- Layout: the O.01 `V` line, `kit.json` `end-screen` and `KIT-NEEDS.md` row 44 all say right half x 1000 to 1860, y 90 to 990 kept clear, two-shot, bubble, next-episode card and balloons in x 60 to 960. Consistent with each other.
- Caption zone: `templates/brahmand-kit` has no 16:9 layout or caption position (it is built for 9:16), so there is nothing to clash with yet. **But** SETUP 1.5 says "Burned-in Roman Hinglish captions stay on Shorts only", while the new V line said "captions move into the left half too". **Fixed by QA** (wording below). The uploaded Devanagari subtitle track is drawn by YouTube's player near the bottom, not by us; it may sit on the lower-right element (E2). Added to the pack's layout note as a check in app.
- Cast on model, render determinism, 390 px, loudness: not applicable tonight (no asset rendered, no cast or audio change). The two-shot reframed into a 900 px half needs a check at the first 16:9 render.
- Sources: both Help pages cited with the read date in SETUP 1.5, `pack.json` and PACK.md.

## 5. Changes QA made (small defects)

1. `productions/brahmand/scripts/ep01-parts/src/parts.src`, O.01 `V` line: "also in the left half; captions move into the left half too." became "also in the left half; if the long cut burns in captions (SETUP 1.5 keeps them on Shorts only), they stay in the left half too." Then `gen_parts.py` rerun (scratch first: only `STORYBOARD.md` changes; repo run byte-identical to scratch). No spoken or `~` line touched.
2. `productions/brahmand/launch/week-01/pack.json` `long.end_screen.layout`: "the next-episode card and the captions (parts.src O.01 ..." became "the next-episode card and any burned-in captions (SETUP 1.5 keeps them on Shorts only) (parts.src O.01, kit.json end-screen). The uploaded subtitle track is drawn by the player near the bottom and is not ours to place: check that it does not sit on the lower element. ..."
3. `pack.json` card K4 `t_s` 741.3 to 745.7 (same shot 7.05).
4. `PACK.md` rebuilt with `check-pack.mjs --write` (exit 0); re-check exit 0, "PACK.md is current"; my 27 mutations re-run on the fixed pack: same 23/24 plus 3 gap probes.

The strategist's plan file still shows K4 at 12:21.3 (their record, left as is).

## 6. Notes (not blocking)

- **N1 Week 1 loop.** E1 "Shuru yahan se" holds only Ep 01 until Ep 02 exists, so in week 1 it sends a viewer back into the video they just finished. The strategist's question to Ishan covers it.
- **N2 Em dash** in a teaser passes the checker (mutation missed). Add U+2014 to the teaser and element checks with the next checker change.
- **N3 Link card** with `ypp: true` is not checked for a URL, teaser or status (it `continue`s before those checks). Irrelevant until YPP, but the rule set should not go quiet then.
- **N4 Teaser shown inside the end screen.** A card up to 0.01 s before 801.22 s passes; its teaser would vanish at once. A margin (for example 5 s, a house value) would be safer.
- **N5 Card spacing.** Two cards at the same second pass. No platform rule; a house minimum gap would stop teasers stacking.
- **N6 Live cards both point at this video's own Shorts.** K1 (2:10) invites a long-video viewer to "this story in 7 Shorts" and K2 (9:35) to the Part 5 Short they have just watched. Both may take viewers out of the long video to content they are already watching; there is no analytics yet to say either way. Question for Ishan below.
- **N7 F42 source.** If K3 and bonus Short B1 go live, the "23 years" claim rests on Wikipedia alone (the 16 Nov source ladder puts it last). Find a better source for the film plot before B1 is made.
- **N8 Short as a card target and Short as an end-screen video** are unverified on both Help pages (the plan says so; K2 has its fallback).
- **N9** Times come from computed timings; every card sits 0.01 to 1.0 s inside its shot, so the checker will force a re-time once the long cut is voiced. That is the design, and it is in `end_screen_upkeep`.
- **N10** `scripts/ep01-time-travel.md` line 795 (the approved Gate A doc) still says "subscribe + 1 video slot for the 15 s hold". It is the historical script; leave it, but don't paste from it.

## 7. Score

- Before **1/2**: one free-text row, Subscribe plus one video over the 5 s hold, no "Shuru yahan se" element, no card moments.
- After **2/2**: the end screen is data with "Shuru yahan se" from day 1 and a planned switch to the next episode, the next-episode card (K4) and the Shuru card (K5) wait for real targets, the outro keeps its right half clear, and the checker fails 23 of the 24 drift kinds QA tried. This is a spec score; the line is only seen once the long cut is voiced, rendered and uploaded.
