# Gate: Short openers of Ep 01 Parts 3, 5 and 7 (hook in 2 s), 2026-11-17 (IST)

Creative QA, nightly IV-AI Brahmand run (Tuesday: hook writer + scriptwriter lead). What I gated: the uncommitted change in `productions/brahmand/scripts/ep01-parts/src/parts.src` (3.01, 3.02, 5.01, 5.07 visual, 7.01), the regenerated files, and `.iv-ai/teams/2026-10-26-brahmand/agents/hook-writer/out/hooks-2026-11-17.md`. Rules: CHANNEL.md section 9 and the 27 Oct English-only on-screen rule; scorecard IMPROVE.md section 3; scoring rule from `week-scorecard-2026-11-08.md` line 7 (script-only hooks cap at 1; 0 when the script alone misses 2 s). Nothing committed or pushed; no paid calls.

## Verdict: PASS WITH NOTES

All three openers say the hook text in about 2 s, the long video is byte-identical, and the facts hold. I found two stale files and fixed both (listed under "What I changed"). The notes are for the voicing and render, not blockers.

## What I changed (small, obvious fixes)
1. `productions/brahmand/scripts/ep01-parts/src/parts.tmpl.md` (the template for PARTS.md section 2 and 3). PARTS.md's "New lines" table still quoted the **old** Part 7 opener ("Peeche jaane ka pakka raasta... ateet ko dekhne ka raasta tum har raat...") and did not list the new 3.01 and 5.01 Short openers. The S and L bullets also did not mention them. Changes: the 7.01 row now quotes the new two lines; two new rows for 3.01 (Short) and 5.01 (Short); the S bullet adds "the 2 s Short openers of Parts 3 and 5 and the Short version of 3.02 (with the spoken year)"; the L bullet adds "the Gate A lines of 3.01, 3.02 and 5.01 (the Shorts open on shorter lines)". Then I re-ran `gen_parts.py`. Only `PARTS.md` changed.
2. `productions/brahmand/scripts/ep01-parts/storyboard-sheet.html` and `.png`, rebuilt with `node productions/brahmand/scripts/ep01-parts/src/storyboard-sheet.mjs`. At HEAD the sheet matched its data: I rebuilt it from HEAD's `storyboard-data.json` in scratch, and it was byte-identical to the committed HTML. Tonight's change left it stale: it still showed "Peeche jaane ka pakka" on Part 7. The rebuilt HTML is byte-identical to a scratch build, and the sheet now shows "Ghadiyan udin. Time badal gaya.", "Map roz 10 km bhatakta, bina Einstein." and "Tum har raat ateet dekhte ho." (I viewed the PNG).

## Evidence per check

### 1. Rebuild and pack
| Run | Result |
|---|---|
| `gen_parts.py` on a scratch tree (the working-tree `ep01-parts/`, `ep01-time-travel.md` and Gate A `ep01.src` at their repo-relative paths), then `diff -rq` against the repo | Exit 0, **no drift** (byte-identical), before and after my template fix. Output: Shorts P3 113.9 s, P5 112.6 s, P7 115.6 s; long 13:41 (821 s), cold open 26.4 s; lines 133 (new 20, edited 40, Short-only 19, long-only 20); caption chunk mismatches 15 (same as before tonight, a known issue); unused kit id `speed-bar` (known) |
| `node productions/brahmand/launch/week-01/check-pack.mjs` | **PASS: 0 failures, 2 warnings** (Reels over 90 s on some accounts; 5 long hashtags, YouTube shows 3). Same 2 known warnings. Run before and after my fix. `PACK.md is current` |
| `pack.json` diff | Only `short_s` and `length_s` for Parts 3, 5, 7 (113.89 and 114.89, 112.56 and 113.56, 115.61 and 116.61): they match `timings.json` + the 1 s cover |

### 2. Timing (estimates: Devanagari words ÷ 2.45 words/s, `gen_parts.py`; not measured)
| Part | New opener (TTS) | Words | Promise spoken by | Line ends (timings.json S) | Short length |
|---|---|---|---|---|---|
| 3 | घड़ियाँ उड़ीं। टाइम बदल गया। | 5 | 2.04 s (whole hook text) | 0.00 to 2.64 s (incl. 0.3 gap + 0.3 hold) | 117.56 to **113.89 s** |
| 5 | मैप रोज़ दस किलोमीटर भटकता, बिना आइंस्टीन। | 7 | "10 km" 1.63 s; "bhatakta" (hook text complete) 2.04 s; condition 2.86 s | 0.00 to 3.46 s | 116.23 to **112.56 s** |
| 7 | तुम हर रात अतीत देखते हो। | 5 | 2.04 s (whole hook text) | line 1 0.00 to 2.34; with the second line 0.00 to 8.25 s | 117.36 to **115.61 s** |

- All Shorts are 107.0 to 116.7 s, inside 90 to 120 s.
- `voices_sarvam.py` sends a line's `tts` list as one request joined by a space, with lead-in 0 and the engine's leading silence trimmed. So the estimates have no added gap, but P3's full stop between "उड़ीं।" and "टाइम" will add the engine's own sentence pause (likely 0.2 to 0.4 s). Part 1's Sarvam take ran 104.7 s against a 109.0 s estimate, so the real rate is a little faster. "About 2 s" holds; measure it at voicing.
- **Long video unchanged:**
  - `git diff HEAD --quiet -- voice/long.json` reports it unchanged (byte-identical).
  - A field-by-field compare of `timings.json` against HEAD changes only `parts[2,4,6]` S times, `short_s`, `short_words` and P7 `short_lines` (15 to 16). **No `L` time and no long total changed** (13:41, cold open 26.4 s).
  - In `parts.src`, 3.01 `[L]`, 3.02 `[L,E]` and 5.01 `[L]` are character-for-character the old shared lines (see the diff).
- Voice JSON tails: Part 3 differs from HEAD only in lines 0 and 1, Part 5 only in line 0. Part 7's old line 0 became two lines and the remaining 14 lines are identical.

### 3. Picture and words together
| Part | Hook text (`hook:`) | Frame-0 V / R | Spoken | Same promise? |
|---|---|---|---|---|
| 3 | Clocks flew. Time changed. | V: airliners with clock icons loop the globe, year card "October 1971"; on "बदल" each plane's clock icon flickers out of step with a ground clock, no numbers. R: hook text in the top third, year card under it | Ghadiyan udin. Time badal gaya. (a direct translation) | Yes |
| 5 | Your map: 10 km off a day | V: map already moving, pin sliding off the road, counter "+10 km / day", chip "EINSTEIN: OFF" (flips to ON in 5.07, also written into the 5.07 V line) | Map roz 10 km bhatakta, bina Einstein. | Yes. The condition is on screen from frame 0, so picture and words carry it together |
| 7 | You see the past every night | V: the Milky Way full of stars under the hook text, one star glints on "अतीत", then the tilt down to Ishu. R: hook text over the sky | Tum har raat ateet dekhte ho. | Yes |

- The toggle chip, clock flicker and star glint are all covered by existing kit ids (`info-card` "chips", `globe-flight` clock icons and ground clock tag, `starfield` twinkle). No KIT-NEEDS change is needed.
- Devanagari inside quotes in the V lines are cue words only ("on 'बदल'"), which the generator allows. Nothing Devanagari goes on screen.

### 4. Facts (`src/facts.json`)
- **P3, F12/F13.** "Ghadiyan udin. Time badal gaya." is true:
  - F13 measured the flown clocks −59 ± 10 ns (east) and +273 ± 7 ns (west) against the ground. "Time badal gaya" with "ghadiyan" as the subject reads as "the clocks' time changed", the same claim as the old "unka time badal chuka tha" and the approved hook text.
  - The size (nanoseconds) arrives at 3.03 (about 17.7 s).
  - Risk is only in the picture: the frame-0 flicker must look tiny (a last-digit or hairline offset), not a clock hand jumping. Otherwise the picture overstates before the nanoseconds arrive (note N2).
  - The year moved into 3.02 Short ("1971 mein..."). This matches F12, October 1971.
- **P5, F29** ("Uncorrected, position errors would grow by about 10 km each day"):
  - "Roz 10 km bhatakta" = grows 10 km per day. This is the F29 claim, cumulative per day as the row says.
  - **"10 km" without "lagbhag": honest.** It is a round figure the viewer hears as approximate. The title, hook text and frame-0 counter already say 10 km; 5.06 says "lagbhag 10 km"; FACT-CHECK keeps "about". The underlying number (38 µs/day × c ≈ 11.4 km) means 10 km does not inflate it.
  - **"Map bhatakta": not an overstatement beyond what was already approved.** It is the same picture as the old "tumhara map ... galat hota jaata" and the title "Your Map Would Drift". The pin, not the map, drifts, and 5.01's V shows exactly that.
  - "Bina Einstein" is shorthand for "without Einstein's theory". The same shorthand is already in the title, and 5.07 explains the engineers' correction.
  - The one honesty risk is word order (note N1).
- **P7, F47/F48.** "Tum har raat ateet dekhte ho" is accurate. Every star you see is its light from when it left (finite light travel time). F47 (Sun, 8.3 min) and F48 (Andromeda, 2.5 million years) pay it off at 7.05 and 7.06. It is a plain statement, not sensational. 7.01 is not in any row's "used" column, but it wasn't before tonight either (small, note N6).
- **No sensationalism** (CHANNEL 9): none of the three claims more than the source; no "secret", "shocking" or the like.

### 5. Language and captions
- **"Ghadiyan udin. Time badal gaya."** Grammatical: उड़ीं is the feminine plural perfective, agreeing with घड़ियाँ. A clipped, headline-style narration line that reads naturally over the planes. The `ड़` → "d" spelling matches "Ghadiyan" elsewhere in the script.
- **"Map roz 10 km bhatakta, bina Einstein."** Grammatical. The bare imperfective participle (भटकता, with no है/होता) is the standard Hindi counterfactual ("would wander"). "Bina Einstein" without "ke" is colloquial and fine in speech ("bina chai, din shuru nahi hota").
  - Caveat: in casual speech people also drop है, so for the first 2 s "Map roz 10 km bhatakta," can be heard as a present-tense fact. The comma pause makes that likelier (N1).
- **"Tum har raat ateet dekhte ho." / "Par peeche jaane ka pakka raasta ab tak kisi ko nahi mila."** Natural. The new "Par" links the two cleanly.
- **TTS vs caption, word for word:** P3 5↔5; P5 7↔7 (दस किलोमीटर ↔ "10 km" is the script's numeral convention, as in the old line); P7 5↔5 and 11↔11; 3.02 Short (उन्नीस सौ इकहत्तर ↔ "1971", same convention).
- **`*key*` spans:** even `*` count on all five new caption lines.
- **No Devanagari on screen:** the generator's checks pass.
- **No em dashes added:** the only "—" in the diff are the generator's empty "Long" cells in STORYBOARD.md, also present at HEAD.

### 6. Flow
- **Part 3:** opener (the result) → 3.02 Short (when, who, how) → Ishu "Phir? Ghadiyan badlin?". No fact is said twice in a row.
  - Ishu asks "did they change?" after the opener has said so. The same was true before tonight, and the long cut is unchanged; it works as the viewer's "really? how much?" (N4).
- **Part 5:** opener → Ishu "Mera phone? Uska Einstein se kya lena-dena?". The spoken "tumhara" is gone, so "Mera phone?" now answers the on-screen "Your map" rather than the voice. It is still clear (N3).
  - 5.06 "lagbhag 10 km" comes four lines later as the payoff; it is not a repeat in a row.
- **Part 7:** "Tum har raat ateet dekhte ho." → "Par peeche jaane ka pakka raasta ab tak kisi ko nahi mila." → Ishu "Pehle jaane ki baat." This still flows: Ishu picks up the last-mentioned topic (going back).
- **Part 7 tease (7.08) untouched:** the last voice line matches HEAD and the 7.08 block in `parts.src` is not in the diff.

### gated-production QA list
Not applicable tonight, because nothing is voiced or rendered:
- render-twice diff
- stills at 390 px
- muted and audio-only passes
- loudness
- `.srt`

They are due when Parts 3, 5 and 7 are voiced and rendered. Flashes are covered at the spec level by N2.

The on-screen hook text is an English anchor line, not the voiceover, and it was not changed tonight. No new claims were added.

## Scores (Bhaag line "hook lands in 2 s with picture and words together"; script-only cap 1)
Each score below rests on the spoken line and the frame-0 spec. Nothing is voiced or rendered, so none can reach 2.

| Part | Before | After | Why |
|---|---|---|---|
| 3 | 0 (18 words, about 7.3 s) | **1** | Hook text spoken word for word by 2.04 s, picture specified on frame 0; cap 1 |
| 5 | 0 (16 words; "10 km" at 4.9 s) | **1** | Number by 1.63 s, hook text complete by 2.04 s, condition by 2.86 s and on frame 0. Same standard as P6's 1 on 8 Nov ("numbers inside 2.5 s"); cap 1 |
| 7 | 0 (promise in the second sentence, about 8.2 s) | **1** | Hook text spoken first, by 2.04 s; cap 1 |

Week hook line: 5/14 to **8/14** (P1 2, P2 1, P3 1, P4 1, P5 1, P6 1, P7 1). This matches the hook writer's expectation.

New Part totals (out of 16), from `week-scorecard-2026-11-15.md` plus the 16 Nov facts upgrade (IMPROVE section 5):

| Part | Before tonight | After |
|---|---|---|
| 3 | 7 (6 + facts 1 to 2 on 16 Nov) | **8** |
| 5 | 7 (facts already 2) | **8** |
| 7 | 5 (4 + facts 1 to 2 on 16 Nov) | **6** |

**A 2 needs:** the voiced line measured inside 2 s (P3 including its sentence pause), and a render with the hook text and frame-0 picture held until the promise ends. For P5 that means holding until the end of "Einstein", about 2.9 s, past the generator's `HOOK_TEXT_S = 2.5`, as with Part 1's 12 Nov fix.

## Notes (for voicing and render; none blocks)
- **N1 (P5 word order, honesty at voicing).** For about 0.8 s the listener has "Map roz 10 km bhatakta," without the condition. The frame-0 "EINSTEIN: OFF" chip covers it on screen. At voicing, listen for a falling, finished tone and a long pause at the comma. If it sounds like a statement of fact, either ask Sarvam for no comma pause, or switch to the hook writer's 5B "Bina Einstein, map roz 10 km bhatakta." (same words, number at 2.45 s).
- **N2 (P3 picture).** Make the frame-0 "out of step" flicker a single small step (a hairline or last-digit offset), at most 3 flashes a second, so the picture does not suggest a big jump before 3.03's nanoseconds.
- **N3 (P5 flow, optional).** "Tumhara map roz 10 km bhatakta, bina Einstein." would restore the "your" that "Mera phone?" answers. It costs one word: 10 km at 2.04 s, condition at 3.27 s. I would keep the current line.
- **N4 (P3 flow, existing before tonight).** Ishu's "Ghadiyan badlin?" re-asks what the opener said. Could read "Kitni badlin?" later, but that is a Gate A-adjacent edit for the scriptwriter, not tonight.
- **N5 (render).** The hook text sits in the top third on P3 and P7. Keep it below Instagram's top UI band (pills at y 150 U per the 11 Nov fix). Not checkable without a render.
- **N6 (facts bookkeeping).** F47/F48 "used" could add 7.01. F12's "used" lists 3.01 although the Short opener now carries only "clocks flew" (fine: the long `L` 3.01 still states F12). The shot title "Hook: four clocks went round the world" fits the long line more than the Short; harmless.
- **Revoicing (Ishan, paid).** 3.01 S, 3.02 S, 5.01 S and both 7.01 lines need voice when Parts 2 to 7 are voiced. Nothing voiced is lost, since Parts 2 to 7 are unvoiced.

```
REPORT
status: done
verdict: PASS WITH NOTES
deliverables:
  - .iv-ai/teams/2026-10-26-brahmand/agents/creative-qa/out/gate-hooks-2026-11-17.md (this file)
  - fix: productions/brahmand/scripts/ep01-parts/src/parts.tmpl.md (new-lines table: 7.01 now quotes the new opener; rows for 3.01 and 5.01 Short; S and L bullets) -> regenerated PARTS.md
  - fix: productions/brahmand/scripts/ep01-parts/storyboard-sheet.html and .png rebuilt (was stale vs storyboard-data.json; was in sync at HEAD)
acceptance:
  - gen_parts.py on scratch: exit 0, diff -rq vs repo byte-identical before and after the fix; chunk mismatches 15 (known)
  - check-pack.mjs: PASS, 0 failures, 2 known warnings; PACK.md current
  - Promise spoken by: P3 2.04 s, P5 "10 km" 1.63 s / hook text 2.04 s / condition 2.86 s, P7 2.04 s (2.45 w/s estimates)
  - Shorts 113.89 / 112.56 / 115.61 s (all 107.0 to 116.7 s); long 13:41, cold open 26.4 s; voice/long.json byte-identical to HEAD; no L time changed in timings.json
  - Hook text = frame-0 V/R = spoken line for all three; TTS and caption word for word; *key* spans balanced; no on-screen Devanagari; no em dashes added
  - Facts F12, F13, F29, F47, F48: no overstatement; "10 km" without lagbhag judged honest; Part 7 tease and voice tail unchanged
  - Hook scores: P3 0->1, P5 0->1, P7 0->1 (script-only cap); week 5/14 -> 8/14; Part totals P3 7->8, P5 7->8, P7 5->6 of 16
requests:
  - needs_human (Ishan, at voicing; paid Sarvam call): voice the 5 new or changed Short lines (3.01 S, 3.02 S, 5.01 S, 7.01 x2)?
      (a) Recommended: yes, together with Parts 2 to 7 when you approve that Sarvam batch
      (b) Voice only Parts 3, 5, 7 now as a test of the 2 s openers
      (c) Not yet
  - needs_human (Ishan, by ear after voicing): if P5's "Map roz 10 km bhatakta," sounds like a finished statement before "bina Einstein":
      (a) Recommended: keep 5A and re-take with no pause at the comma
      (b) Switch to 5B "Bina Einstein, map roz 10 km bhatakta."
      (c) Add "tumhara" (8 words, condition at 3.27 s)
lessons:
  - 2026-11-17: after a parts.src line change, grep the hand-written template tables (parts.tmpl.md "New lines") for the old line; the generator does not check them.
  - 2026-11-17: storyboard-sheet.html is built by a separate command; rebuild it from HEAD's data in scratch to prove it was in sync, then rebuild after the change.
  - 2026-11-17: a bare-participle counterfactual ("bhatakta") can be heard as present tense until the condition arrives; score the hook on what the first 2 s say alone and check the frame-0 picture carries the condition.
  - 2026-11-17: a multi-sentence tts list is one Sarvam request; the engine's full-stop pause is not in the 2.45 w/s estimate, so a 2.04 s two-sentence opener needs measuring at voicing.
skills_used: gated-production (QA list), verification-before-completion, impeccable (critique)
```
