# Gate: Ep 01 Part 3 title and cover A/B, 29 Nov 2026 (IST): PASS WITH NOTES

Creative QA, nightly IV-AI Brahmand run (Sunday, QA lead). I gated the uncommitted working-tree change.

**Copywriter's changes**
- `scripts/ep01-parts/src/posting.tmpl.md` (the Part 3 block) and the regenerated `POSTING.md`.
- `launch/week-01/pack.json` (Part 3) and `PACK.md`.
- `check-pack.mjs`: one PACK.md label, "Trial variant A" becomes "Trial variant (the other cover)".
- `parts/ep01-part3/cover/TITLES.md`.

**Designer's changes**
- The new `parts/ep01-part3/cover/`: build.mjs, README, six PNGs and build-report.json.
- Part 1's `cover.html` is **untouched** (`git diff` is empty), so Part 3 only passes URL params.

Nothing was committed, posted or paid for. I edited no file outside my out/ folder except `.iv-ai/memory/creative-qa.md`, as asked.

Baseline: the week scorecard tonight (`week-scorecard-2026-11-29.md`, section C) scored Part 3 at HEAD **2/10** (L1 1, L2 1, L3 to L5 0).

## Evidence (my own runs)
| Check | Command / method | Result |
|---|---|---|
| Rebuild in scratch, hashes | Copied the working-tree `parts/ep01-part3` into a scratch tree built from `git archive HEAD` (`cast-v2`, `cast-v3`, `parts`, `brand`). Ran `node productions/brahmand/parts/ep01-part3/cover/build.mjs` there twice, hashing after each run | Exit 0 both times. All 6 sha256 equal across 3 states (the desk's files, run 1, run 2): A `62f31df8`, A540 `74fa4454`, guide `195fd6cb`, B `281ae46e`, B540 `158e347e`, surfaces `a0c1bdf4` |
| Part 1 and 2 regression | `git diff` on `parts/ep01-part1/` and `parts/ep01-part2/`. Hashed every PNG against `git show HEAD:` | No tracked change. 12/12 PNGs equal HEAD. The Part 3 scratch builds left the scratch Part 1 and 2 PNGs equal to the repo too. The shared template is unchanged, so this holds by construction |
| Pack checker | `node productions/brahmand/launch/week-01/check-pack.mjs` (no `--write`) | `PASS: 0 failures, 2 warning(s)` (the known pair). Part 3: YT title 85/100, desc 1165/5000, IG and FB 441/2200, tags 3/3 and 5/5. `OK PACK.md is current`. The new label reads correctly for all three Parts: Part 1's trial is cover A, Parts 2 and 3's trial is B, so the old "Trial variant A" was wrong for Part 2 |
| gen_parts.py, scratch only | Copied `scripts/ep01-parts`, `ep01-time-travel.md` and the Gate A `ep01.src` into a scratch tree, ran `python3 -I .../gen_parts.py`, then `diff -rq` against the repo | `diff` exit 0, so the regenerated `POSTING.md` equals the working tree. 13:41, `caption chunk mismatches 15` (known), unused `speed-bar` (known). I did not run it in the repo |
| A/B pixel diff | numpy diff of the two 1080x1920 PNGs | 140,635 px differ, in box x 65-943, y 599-882 (the title block). 27 px sit on row 599, 1 px above the safe box, max delta 4/255 (glow). Nothing differs at or below y 883 |
| Devanagari, em dashes, model ids, "proof" | Python scan of the `git diff` additions and of README, TITLES, build.mjs and build-report.json | 0 Devanagari, 0 em dashes, 0 model ids. The 2 en dashes are the existing "Hafele–Keating" source names inside the pack's one-line description. Those lines are unchanged, and the diff shows them only because JSON keeps the description on one line. "proof" appears only in TITLES.md's reasoning (no "proof" in the title, F18) and in a README heading. No published copy says "proof" or "prove" |
| Stale copies | `grep -rl "Came Back Changed\|came back changed\|Clocks that flew"` in `productions/` and `templates/` | No stale copy in shipped files (pack, PACK.md, POSTING). The old wording remains in the working title and `cover:` line of `parts.src`, in the files generated from it (PARTS.md, STORYBOARD.md, storyboard-sheet.html, storyboard-data.json), in TITLES.md (as the "before"), in the dated plan, and in old cast pages. It is the same precedent as Part 2 (note 4) |

## Facts
- **Title: "Time Runs Differently on a Plane: Atomic Clocks Flew Around the World in 1971 | Hindi".**
  - F12: October 1971, four cesium-beam atomic clocks, round the world twice on commercial jets.
  - F13: -59 ns eastward, +273 ns westward, close to the predictions.
  - F14: speed and height together, with Earth's spin.
- **"Differently" is the right word.** The eastbound clocks fell behind and the westbound clocks went ahead of the ground clock. Speed slows a clock and height speeds it up, so neither "slower" nor "faster" would be true for both trips. "Differently" covers both and takes no side on cause.
- **"On a plane" is true to the experiment.** The comparison is a clock on the plane against the US Naval Observatory clock on the ground.
- **Nothing implies "proof".** The description says "atomic clocks have measured it" (F13), and the rest of the description is unchanged. The chapter name "The proof" is a working title that never ships. TITLES.md explains why (F18, "not yet a quantitative proof").
- **Pinned comment.**
  - "Kyun? Jawaab video ke end mein hai": the muon "why" is answered in 3.08 ("unki ghadi dheemi hai... kai guna lambe"), the last content shot before the Part 4 tease (S 89.15 to 106.47 s est.). True.
  - "chalti ghadi dheemi kyun hoti hai, woh Part 2 mein": Part 2 is the moving-clock Part (F10). True.
  - It is better than the old "Part 2 mein jawaab hai", which sent viewers away for an answer this Part gives itself.
- **"Part 4 tomorrow: why the top floor ages faster."**
  - Part 3 is Tuesday at 19:00 and Part 4 is Wednesday (pack).
  - The line matches the 3.09 tease ("oonchi building ki aakhri manzil waala jaldi boodha") and F20 and F21.
  - It names a future slot, not "already up".
- **IG and FB captions.** "Clocks flew. Time changed. You can't feel it, but in 1971 four atomic clocks went around the world and caught it." This is true to F12 and F13. "Caught it" is the measurement. The rest of the caption is word for word as before.

## Is the cover said in the video? (the "chips are said" rule)
- **Cover A, "CLOCKS FLEW. TIME CHANGED."**
  - It is the Short's frame-0 hook text (`hook:` in `parts.src`; 3.01 R line "the hook text... in the top third").
  - It is spoken as "Ghadiyan udin. Time badal gaya." (3.01 Short, S 0 to 2.64 s).
  - **Said and shown.**
- **Cover B, "TIME RUNS DIFFERENTLY ON A PLANE"**, is not said word for word.
  - It summarises 3.03 (shown as EAST -59 ns and WEST +273 ns readouts, said "59 nanosecond peeche... 273 nanosecond aage", S 17.73 to 34.64 s).
  - It also summarises 3.04 ("do asar ek saath the: speed aur oonchaai", S 34.64 to 48.30 s).
  - The plane is said in 3.02 ("aam yatri vimaanon mein") and shown from frame 0 (two airliners loop the globe).
  - It adds no claim the Part doesn't make, so it **passes as a summary line**, like Part 2's B on 27 Nov. Part 1's TITLES rule bans only a promise the video never says.
- **"Time" timing (estimates at 2.45 words/s, from `timings.json`; not measured).**
  - Shown at frame 0 in the hook text.
  - Said at about 1 s ("Time badal gaya", the third token of a 5-token line ending by about 2.04 s).
  - "Atomic clock" is said in 3.02 at about 8 s (around token 13 of the line, which starts at 2.64 s).
- **The title's search phrase is answered early.** "Time runs differently on a plane" sits in the first 32 characters. The first 40 are "Time Runs Differently on a Plane: Atomic". A viewer who searched it hears "time" at about 1 s, sees the plane from 0 s and gets the numbers from about 18 s. This avoids the late-term gap that Part 2's "time dilation" has (about 70 s).

## Look (my own views: 390 px resize of A, B and Part 2 B; the desk's surfaces-check.png; 1080 crops of Ishu's face and of the tag area)
- **Readable at 390 px and on the shelf.**
  - Both titles read cleanly in the Shorts player at 390 px.
  - On the 200 px shelf and the 128 px grid, A's two lines and B's three lines read, and HINDI reads on the shelf.
  - Cap height is **12.8 / 8.2 / 24.9 px** (shelf / grid / player). That is the smallest so far: Part 1 is 15.4 / 9.8 / 30, Part 2 is 13.1 / 8.4 / 25.6. See note 1.
- **On-model cast.**
  - `ishu-think` and `ivai-present` come from `cast-v3/page/assets/`, the same assets as Part 2.
  - The template is unchanged and has no transform or scaleX, and build.mjs has none either.
  - At 1080 the silver kada is on the raised hand at the viewer's left (Ishu's right wrist), and the black watch is on the wrist crossing his body. It matches LIKENESS.
- **Pupils and eye-line.**
  - In the 1080 crop, the open eye (viewer's right) has its iris high and horizontally centred. The other eye is the pose's squint. He looks **up**, not right, with his head turned slightly to the viewer's left.
  - The title sits up and to the right of his face (39 degrees from vertical), so the look reads as "thinking about the line above him", not as a gaze locked on DIFFERENTLY or TIME CHANGED.
  - The README states this honestly: no approved pose looks up and right, and `ishu-talk-right` is level and would look at IV-AI.
  - Acceptable, the same as Part 2.
- **Tag against the cast pixels.**
  - HINDI is at x 408-634, y 980-1062, in the empty gap between the title and the heads.
  - In the 1080 crop it is clear of IV-AI's dish, panels and boom, and of Ishu's hair.
  - build-report records 0 cast pixels within 16 px and gaps of 173 px to the title, 48 px to Ishu's face and 103 px to IV-AI's face.
  - This **fixes the 27 Nov note** (Part 2's pill covered IV-AI's left panel).
- **Safe box.** Title, tag and both faces are inside x 60-960, y 600-1320 (build-report: `all_inside_safe_box: true` for A and B, confirmed on the guide PNG).
- **English only.** TIME TRAVEL, PART 3 / 7, the titles and HINDI are all Roman.

## Score: Part 3, "Title and thumbnail" (IMPROVE.md section 3)
| Line | Before (HEAD) | After | Why |
|---|---|---|---|
| L1 Confident English statement, searchable words in the first ~40 characters | 1 | **2** | A statement, with the searchable phrase "Time Runs Differently on a Plane" in characters 1 to 32 and "Atomic" by 40. "Time" is said at about 1 s and "atomic clock" at about 8 s |
| L2 What wins in the niche (time first; NASA/ISRO inside the story) | 1 | **2** | "Time" is character 1, and it is a real 1971 experiment, reality first. No Einstein, NASA or ISRO in the title |
| L3 Readable at phone size (shelf 3:2, IG grid 3:4, Shorts player) | 0 | **2** | The cover exists and reads at the real sizes on all three surfaces. It is the smallest cap height yet (note 1) |
| L4 HINDI tag in Roman letters | 0 | **2** | Roman, inside the safe box, clear of the title, the faces and every cast pixel |
| L5 A and B differ in one idea | 0 | **2** | Same art, pose, size and tag, and the pixel diff is confined to the title block. A is the event (the frame-0 hook); B names the rule |
| **Total** | **2/10** | **10/10** | Title and thumbnail for Parts 1 to 7: 33/70 becomes **41/70** |

## Notes (none blocks)
1. **Title size is trending down.** A's line "TIME CHANGED." is 13 characters with the period, so it sets the shared 107 px (B alone would fit 126 px). The shelf cap height is 12.8 px, against 15.4 on Part 1 and 13.1 on Part 2. It reads fine tonight. For Parts 4 to 7, count punctuation in the ≤12-character guide. Here, dropping both periods ("CLOCKS FLEW / TIME CHANGED") would likely give a few px back. That needs a rebuild and a recheck: free, optional, designer.
2. **The burned-in last frame for YouTube is still undecided.** `youtube_short.cover` says "This Part's cover as the last frame" without naming A or B. This is the same open question as Part 2 (27 Nov Q1). See request 1.
3. **Cover A is the frame-0 hook word for word.** As the last frame, the Short would end on its opening words. That is a clean loop on Shorts, but on Instagram the grid thumbnail repeats the first frame. Either is fine; this is for Ishan's pick.
4. **The working title and the `cover:` line in `parts.src` are not updated.** They still say "In 1971, Four Clocks Flew Around the World and Came Back Changed" and "Clocks that flew and changed", and the same goes for PARTS.md, STORYBOARD.md and the storyboard sheet. This follows the Part 1 and Part 2 precedent (the posting copy ships, not the working title). No action needed, but the next scriptwriter pass on Part 3 can bring them in line with the pack's `cover_text`.
5. **The gaze is upward, not toward the accent word.** This is a limit of the approved poses, not of tonight's build. A future cast pose looking up and to his left (the viewer's right) would let every cover's eye-line land on the accent.

## Requests for Ishan (multiple choice, recommended first)
1. **Which Part 3 cover is burned in as the Short's last frame** (YouTube's thumbnail until YPP; the master is shared with IG and FB)?
   - (a) B, because the title already carries "Time Runs Differently on a Plane" and A's words are already the frame-0 hook, so B adds the rule without repeating the opening. IG and FB upload their own cover image anyway (recommended).
   - (b) A, for a clean start-to-end loop.
   - (c) Render two masters.
2. **Trial Reels A/B on Instagram** (the pack defaults to A until you answer, as for Parts 1 and 2).
   - (a) Yes, post A and B as trials in the same hour (recommended).
   - (b) Post A only.
3. **Title size for Parts 4 to 7.**
   - (a) Keep every cover line at 12 characters or fewer, counting punctuation, so the shelf cap height stays at 13 px or more (recommended; free).
   - (b) Accept smaller titles when the wording is better.

## Lessons
- A cover's shared title size is set by its longest line, punctuation included. "TIME CHANGED." is 13 characters, and it shrank both A and B.
- Rebuilding a cover in scratch also needs `productions/brahmand/brand/` (fonts). Without it the build hangs to its 60 s timeout.
- `gen_parts.py` ignores probe flags such as `--help` and writes in place, so run it only in scratch.

skills_used: gated-production (rebuild twice and hash, 390 px review, regression), impeccable (thumbnail and title critique), verification-before-completion; creative-qa memory (mirroring, chips-said rule, pupils not geometry, tag against the cast's panels and dish, scratch gen_parts, search-term seconds)
