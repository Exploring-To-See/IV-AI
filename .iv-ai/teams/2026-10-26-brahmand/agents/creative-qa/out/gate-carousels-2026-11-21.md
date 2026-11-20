# Gate: Ep 01 carousels and YouTube Posts (21 Nov 2026 IST)

Creative QA desk, nightly run, unattended. Scope: the uncommitted `productions/brahmand/launch/week-01/carousels.json` (c1 SAMAY fact sheet, 8 slides; c2 JAWAB quiz, 6 slides), the new `carousel/{carousel.html,build.mjs,out/*}`, the extended `check-pack.mjs`, `pack.json` (3 new sources), the regenerated `PACK.md`, `launch/ENGAGEMENT.md` (2 lines) and the superseded note on `brand/templates/carousel.html`. Facts traced to `scripts/ep01-parts/src/facts.json`.

**Verdict: PASS WITH NOTES.** I found two text problems and fixed them in `carousels.json` (F1, F2 below), plus one CTA clash (F3). After the fixes the checker passes, the build passes, every output rebuilds byte-identically, and the slides read at 390 px. Nothing blocks posting except Ishan's go and the handle check (Q1). The checker's coverage gap (N1) should be closed before week 2's decks.

## Fixes made by this desk (carousels.json only)

| # | Where | Before | After | Why |
|---|---|---|---|---|
| F1 | c1 caption, YouTube Post, DM, cover kicker + alt text | "Time dilation, measured five ways: ... and Andromeda's old light"; "Five proofs"; "Five measured proofs" | "Time dilation, measured four ways: GPS satellites, flying atomic clocks, muons and two NIST clocks a foot apart in height. Plus Andromeda's old light, a look at the past."; Post "Four proofs ... Plus Andromeda's old light, a look at the past."; kicker and DM "Four measured proofs, plus old light" | **Accuracy.** Andromeda's 2.5-million-year light travel time is not time dilation and is not a proof that "time is not the same everywhere". Slide 6 itself is true (F48, F49); only the framing over-claimed. |
| F2 | c1 slide 2 unit, its alt text, DM item 1 | "ABOUT 38 microseconds a day" | "ABOUT 38 microseconds a day fast" | The headline had no direction: a reader could not tell gain from loss, and the body leaves the reader to work out 45 − 7. F28 says "net about +38 µs a day". The 26 Oct template said "roz aage" (ahead), and the caption already says "fast". |
| F3 | c2 footer last_hint (slide 6) | "Comment your guess" | "Answers by DM" | The last slide asked for two different comments ("Comment JAWAB for the answers" and "Comment your guess"). It now makes one ask. |

After the fixes: `check-pack.mjs --write` (PACK.md regenerated), then `check-pack.mjs` printed PASS: 0 failures, 2 warnings (the two old ones: Reels over 90 s, and 5 hashtags on the long video), exit 0. I ran `build.mjs` twice: exit 0 both times, and every output file was identical across the two runs. Compared with the pre-fix build, exactly 7 files changed: c1-01, c1-02, c2-06, the two sheets, c1-grid-3x4 and before-after-540 (which shows c1-02). The other 12 files kept their old hashes, so nothing else moved. I viewed the new c1-02 (in before-after-540), the c1 grid and c2-06: everything fits, the build reported no overflow, and the unit wraps to two lines at 54 px.

## 1. Accuracy (every number traced)

| Slide / copy | Numbers | Rows | Claim text says | Result |
|---|---|---|---|---|
| c1-02 GPS | ~38 µs/day fast, 7, 45, ~10 km/day | F28, F29 (src F25: Pogge, OSU) | "behind about 7 µs a day ... ahead about 45 µs a day ... net about +38"; "about 10 km each day" | OK (after F2) |
| c1-03 Hafele-Keating | 273 west, 59 east, +275/−40, Oct 1971, four clocks | F12, F13 | "four cesium-beam atomic clocks"; "eastward −59 ± 10 ns, westward +273 ± 7 ns; predicted −40 ± 23 and +275 ± 21; Science 1972" | OK. "Round the world" is correct (F12: "twice, eastward then westward"). Error bars omitted, which is fine for a slide. |
| c1-04 muons | ~2.2 µs, ~660 m | F16, F17, F18 | PDG 2.2 µs; 299,792,458 × 2.2e-6 = 659.5 m | OK. "Much farther" is qualitative, which F18's "agreed with time dilation, though not yet as a quantitative proof" allows. |
| c1-05 NIST | 33 cm, 79 years, ~90 billionths | F20, F21 | as on the slide | OK. Confirmed on nist.gov tonight (below) |
| c1-06 Andromeda | ~2.5 million ly / years | F48, F49 | as on the slide; bare eyes from a dark site | OK |
| c1-07 summary | 1971, 2.5 million | F12, F14, F17, F20, F28, F48 | speed slows (muons, GPS SR), height speeds up (NIST, GPS GR), flights showed both (F14) | OK |
| c2 Q1 head/feet | A head | F20, F21 | NIST's own 2010 headline is "NIST Clock Experiment Demonstrates That Your Head is Older Than Your Feet" | Right and unambiguous. B is plainly wrong, and C is the classical intuition. |
| c2 Q2 sunlight | B ~8.3 min | F47 | 8.3 minutes | Right. 8 s and 8 h are off by about 60x, so clearly wrong. |
| c2 Q3 flew west | C gained | F12, F13 | +273 ns west | Right. A (lost) is the eastward result, and B contradicts the measurement. |
| c2 Q4 GPS drift | B ~10 km/day | F28, F29 | about 10 km each day | Right. 10 m and 1,000 km are each off by 1,000x or 100x. |
| c2 YouTube quiz Post | head; 33 cm; 79 y; 90 billionths | F20, F21 | as above | OK. Explanation is within 500 characters (checker). |

No answer is leaked: the slides and alt text list the options only. The c2 YouTube Post's example "like 1B 2A 3A 4C" gets every answer wrong (the answers are 1A 2B 3C 4B), so it gives nothing away. The checker's leak rule fired on my mutation (below).

**Sources opened tonight**
- **nist.gov, "NIST Clock Experiment Demonstrates That Your Head is Older Than Your Feet"** (the 2010 release). It has "a more down-to-earth scale of 33 centimeters, or about 1 foot, demonstrating, for instance, that you age faster when you stand a couple of steps higher on a staircase" and "approximately 90 billionths of a second over a 79-year lifetime". **Confirms F20/F21.** The page ties the 90 billionths to the 33 cm (a couple of steps) difference, so "Live a couple of steps higher for 79 years" is a fair reading.
- **astronomy.ohio-state.edu/thompson.1847/1144/gps.pdf** (OSU course notes, a secondary source). The text extraction gives "7 sec/day slower", "45 sec/day faster" and "Combined correction: 45–7 = 38 sec/day"; the µ symbol was lost in extraction. **Corroborates 7/45/38 and the sign (net fast).** It does not state the 10 km.
- **Blocked:** WebFetch was not approved in time for `astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html` (the F25/F28/F29 source), for `hyperphysics.gsu.edu/hbase/Relativ/airtim.html` (F12/F13; a retry through the http URL from search hit an https→http redirect loop) and for the `nist.gov ... personal-scale` URL. I did not try other routes. Hafele-Keating 273/59/+275/−40 and the 10 km therefore rest tonight on FACT-CHECK status "read" and on the 16 and 17 Nov gates, **not on a page I opened**.

## 2. Rules
- **Devanagari:** none in `carousels.json`, `build.mjs` or any rendered slide. The only Devanagari in `carousel.html` is the U+0900–097F range in its detector regex. The builder's on-page check passes, and the checker caught my Devanagari wordmark mutation. The BEFORE panel of `before-after-540.png` shows the old wordmark on purpose; it is a review image, not a post.
- **English on-screen:** every slide is English. Roman Hinglish appears only in the captions and DMs, which the 27 Oct rule allows (it covers on-screen text).
- **Cast:** all from `cast-v3/page/assets` (Ishu md5s differ from the rejected `cast-v4` set, and the source commit is the likeness pass). Nothing is mirrored (`carousel.html:98`). I checked Ishu's kada on his right wrist and the watch on his left (c2-06, c1-01), and the IV-AI lettering reads correctly. Tara and Pathik are absent.
- **Logo:** the IV-AI satellite mark (`cast-v3/page/logo/mark.png`) is in every footer.
- **No sensationalism:** no "hidden", "secret" or "NASA is" framing. The hook "Is time the same everywhere? No." is a confident statement, and every slide backs it.
- **Disclosure:** I agree with Off/No. The backgrounds (`bg-portrait-saturn`, `-milkyway`) are our own code renders (`cast-v4/src/page.mjs:115-116`, shot3d), not AI images, and the cast is cartoon. "Not made for kids" has no per-post setting on IG carousels or YouTube Posts; the channel setting applies.

## 3. Readability (viewed: c1-sheet-390, c2-sheet-390, c1-grid-3x4, c2-grid-3x4, c1-02, c1-06, c2-04, c2-06, before-after-540)
- At 390 px: the hero numbers, units, questions and options are large; body text at 48 px works out to about 17 px on a phone. The source box text (32 px, about 11.6 px) and the footer (30 px, about 10.8 px) are readable but at the floor (N2).
- Grid 3:4 crop: on both covers, the hook, kicker, pill and footer all sit inside the 34 px side cuts. At the 128 px tile, the hook is still legible.
- The builder reported no overflow, nothing outside the safe area, no character over text, and no Devanagari.

## 4. Pipeline
- `node productions/brahmand/launch/week-01/check-pack.mjs` exited 0 before my fixes and again after them (with `--write`). Its row for c1: 8 slides, SAMAY, caption 483/2200, 5/5 tags. For c2: 6 slides, JAWAB, 464/2200, 5/5 tags.
- `build.mjs`: exit 0 on all 4 runs. I hashed all 19 output files with sha256 at each stage: the file on disk = run 1 = run 2 (pre-fix), and run 3 = run 4 (post-fix). The builder's own check (slide 1 rendered twice) agrees. **Note:** `carousel/` is untracked, so "no git diff in out/" proves nothing here; the hashes are the evidence.
- Mutations (scratch copies via `--carousels`). PACK.md's hash was unchanged afterwards.

| Mutation | Exit |
|---|---|
| m0 clean copy | 0 |
| m1 c1-03 "273" → "237" | **1** (number not in F12/F13, and the DM is no longer word for word) |
| m2 quiz alt text "The correct answer is A." | **1** |
| m3 Thursday caption "ab YouTube par hai" | **1** (already-up before 19:00) |
| m6 6th hashtag | **1** |
| m7 second keyword SAMAY in c2 | **1** |
| m8 Devanagari wordmark | **1** |
| m9 DM without the safety line | **1** |
| m4 caption "about 83 microseconds" | **0 (gap, N1)** |
| m5 DM header "About 83 microseconds" | **0 (gap, N1)** |

## 5. Platform
- Hashtags: c1 5, c2 5 (≤ 5). There is one keyword per deck (SAMAY, JAWAB); each is on the cta slide, in the caption and in the DM, and never in a YouTube Post. Both DMs carry the safety line "(Brahmand kabhi OTP, password, paise ya photo nahi maangta.)".
- c1 (Thursday 13:00): the IG caption and the YouTube Post both carry "Poori kahani, ek video mein. Saturday, 7 pm IST, on YouTube." No "already up" wording on slides, caption or Post (checker + m3).
- c2 (Sunday after): it uses `pack.saturday_switch.reply` word for word.
- The c1 DM text holds "Poori kahani: [long video link]"; only `dm_note` says to send "Saturday, 7 pm IST" before 19:00 Saturday (N3).

## Scores (IMPROVE.md 3, "Carousel and community post", 0 to 2)

| Line | c1 | c2 | Note |
|---|---|---|---|
| Save-worthy fact sheet | 2 | 1 | c1: five sourced big-number facts, a summary and "Save this". c2 is a game, not a fact sheet; its save value lives in the DM answers. |
| Comment-to-get keyword | 2 | 2 | One keyword each, in ENGAGEMENT 1.1. c2 reaches 2 after F3. |
| English on-screen text | 2 | 2 | English on every slide; Devanagari 0 |
| Sources | 2 | 2 | A source box on every fact slide; the DMs carry a facts.json URL for every fact used (checker). Quiz slides cannot show a source without giving the answer, so the source goes in the DM and the Monday comment. |
| **Total** | **8/8** | **7/8** | Line for week 1: **2/8 before → 7/8 after** (lowest deck) |

Platform package (carousels): spec and grid crop 2, caption and hashtags 2, AI disclosure decided 2, "not made for kids" n/a (channel setting). Pipeline: one command 2, renders twice identically 2 (all 19 files), 540 px review 2 (stills: 390 sheets plus before-after-540).

## Must-fix
None left open: F1 to F3 are fixed above.

## Notes (should-fix)
- **N1 (checker coverage).** `checkNumbers` does not run on `ig_caption`, `yt_community_post.text` or the DM's own header lines, only on slides, answer lines and the quiz Post. A wrong number there passes (m4, m5 exit 0). The checker also matches numbers token by token, without their units ("38 km" would pass for F28). Add the caption, Post text and DM to the number check with the deck's union of fact_ids.
- **N2.** The source box (32 px) and footer (30 px) are about 11 px on a phone. Consider 36 px for source text on the next template pass.
- **N3.** Make the c1 DM's default bridge line "Poori kahani: Saturday, 7 pm IST, on YouTube." and swap in the URL on Saturday, rather than shipping a placeholder that only a note explains.
- **N4 (pre-existing).** ENGAGEMENT.md's "Brahmand shabdkosh" row says "One word per slide: Devanagari, Roman", which conflicts with the 27 Oct English-only on-screen rule.
- **N5 (nit).** `check-pack.mjs`: `const esc =(s)`. It is a whitespace-only change to an untouched line.
- **N6.** Re-open the Pogge GPS page and HyperPhysics on a run where WebFetch is approved; both were blocked tonight.
