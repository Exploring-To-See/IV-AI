# Gate: Ep 01 Part 4 title and cover A/B, 30 Nov 2026 (IST): PASS WITH NOTES

Creative QA, nightly IV-AI Brahmand run (Monday). I gated the uncommitted working-tree change.

**Copywriter's changes**
- `scripts/ep01-parts/src/posting.tmpl.md` (the Part 4 block: title, caption line 1, caption note, Trial Reels table) and the regenerated `POSTING.md`.
- `launch/week-01/pack.json` (parts[3]: `cover_status`, `youtube_short.title`, IG and FB caption line 1, `instagram_reel.cover`, `instagram_reel.trial_variant`) and `PACK.md`.
- `parts/ep01-part4/cover/TITLES.md`.

**Designer's changes**
- The new `parts/ep01-part4/cover/`: build.mjs, README, six PNGs and build-report.json, plus the desk sheet `agents/designer/out/part4-cover-before-after-540-2026-11-30.png`.
- Part 1's `cover.html` is **untouched** (`git diff` on `parts/ep01-part1..3` is empty). Part 4's build.mjs is Part 3's with the Part's params swapped (I diffed the two with the Part number normalised: only the words, labels, dates and the Part 3 style reference differ).

**Researcher and others:** the research note, four new LEARNINGS.md rows (30 Nov), and copywriter, designer and researcher memory lines.

Nothing was committed, posted or paid for. I edited no file outside my out/ folder except `.iv-ai/memory/creative-qa.md`, as asked. I made no fix to the desks' files (see note 1 for the one I chose not to make).

Baseline (from the brief): Part 4 at HEAD **3/10** (L1 1, L2 2, L3 0, L4 0, L5 0).

## Evidence (my own runs)
| Check | Command / method | Result |
|---|---|---|
| Rebuild in scratch, hashes | `git archive HEAD` of `cast-v2`, `cast-v3`, `parts`, `brand` into a scratch tree, plus the working-tree `parts/ep01-part4` and an empty designer `out/`. Ran `node productions/brahmand/parts/ep01-part4/cover/build.mjs` there twice, hashing after each run | Exit 0 both times. All 7 sha256 equal across 3 states (the desk's files, run 1, run 2): A `665b14ce`, A540 `b6c7389b`, guide `34fca41b`, B `3f93d139`, B540 `0b5a1ac4`, surfaces `636d0eba`, desk sheet `c480e5f5`. build-report.json is identical apart from its `built` time |
| Parts 1 to 3 regression | `git diff` on `parts/ep01-part1..3`. Hashed every tracked PNG against `git show HEAD:`, in the repo and in the scratch tree after two Part 4 builds | No tracked change. **18/18 PNGs equal HEAD** in both places |
| Pack checker | `node productions/brahmand/launch/week-01/check-pack.mjs` (no `--write`), at the start and again at the end | `PASS: 0 failures, 2 warning(s)` (the known pair). Part 4: YT title 64/100, desc 830/5000, IG and FB 428/2200, tags 3/3 and 5/5. `OK PACK.md is current` |
| Checker mutations (scratch pack copies, `--pack`) | M1: trial caption line drifted from POSTING. M2: trial cover "GRAVITY SLOWS TIMES". M3: an em dash in the Part 4 title, in both the pack and a scratch POSTING copy. M4: `cover_text` changed to "Your head is younger" | M1 **FAIL** (caught: "not word for word in POSTING.md"). M2, M3, M4 **PASS**: three gaps, see note 3 |
| gen_parts.py, scratch only | Copied `scripts/ep01-parts`, `ep01-time-travel.md` and the Gate A `ep01.src` into a scratch tree, ran `python3 -I .../gen_parts.py`, then `diff -rq` against the repo | `diff` exit 0: the round trip leaves the tree exactly as the desk left it. 13:41, `caption chunk mismatches 15` (known), unused `speed-bar` (known). I did not run it in the repo |
| A/B pixel diff | numpy diff of the two 1080x1920 PNGs | 103,901 px differ, all in x 57-950, y 598-814 (the title block). 94 px sit 1 to 3 px outside the safe box, max delta 9/255 (the glow), as the README says. Nothing differs below y 814 |
| Title size, measured | Bright-pixel rows of each title line on the 1080 PNGs | Glyph height 84 px on both lines of A and B (80 px cap plus the O, S and G overshoot), against 72 px on Part 3 A. Right edge x 939 (A) and 865 (B), inside 960. Top y 608, inside 600 |
| Devanagari, em dashes, model ids | Python scan of the `git diff` additions and of README, TITLES, build.mjs, build-report.json and the research note | 0 in every shipped or Part file. The research note quotes third-party YouTube titles: 7 lines with Devanagari and 1 em dash ("... — Here's Why"). That is data inside a desk note, not our copy |
| Length and cut | Python | Title 64 characters; the first 40 are "Gravity Slows Time: Your Head Ages Faste" |

## Facts (checked against `facts.json` F19 to F23 and `parts.src` Part 4)
- **"Gravity Slows Time"**
  - F20: "Clocks run faster higher up" (NIST 2010, 33 cm). Said from below, the lower clock runs slower.
  - F22: JILA 2022 "measured gravitational time dilation across about 1 mm".
  - F19: gravity as curvature of space-time (the 4.02 frame).
  - Voiced in 4.03, "Bhaari cheez ke paas time dheema. Dharti ke jitna paas, ghadi utni dheemi". It is also Part 4's chapter name and its `payoff:` line, and the description already opened "Gravity slows time."
  - **Holds.** F20's "used" column still says only 4.05. The desks left the row edit to the fact-checker because NIST's page could not be re-opened tonight. That is the right call, and it is request 3 below.
- **"Your Head Ages Faster Than Your Feet"**
  - F23 (our arithmetic: 476 ns at 1.75 m over 79 years). "Ages faster" is a rate claim, and it is true because the higher clock runs faster (F20).
  - Voiced as "zyada boodha" (4.01) and "jaldi boodha" (4.04, about the top floor).
- **Dropping "(by Nanoseconds)" is honest.** The scale stays in the description ("a few hundred nanoseconds in a lifetime (our arithmetic)"), the pinned comment (476 ns) and the 4.07 chip.
- **Caption line 1: "On Earth, very, very slightly. You won't feel it."**
  - "Very, very slightly" is the 4.04 chip and its line, "Bahut hi thoda".
  - "On Earth" keeps B true, because 4.03 flashes a black hole.
  - "You won't feel it" rests on F21 and F23.
  - Lines 2 to 5 are unchanged.
- **Research numbers (spot-checked against the note's tables).**
  - Hindi: 147,831 (Arpit Explains) and 223,683 (SciMyth). True.
  - Head and feet: 10 rows with counts, 136 to 16,928. True.
  - English "gravity + time titles 1M to 3M": the titles that name both are PBS 3.03M and 1.46M and The Action Lab 1.96M. The two FloatHeadPhysics titles the note cites name time but not gravity, and the 994K one is under 1M. The LEARNINGS row's "1M to 3M" still holds roughly. I did not re-open vidIQ.

## Is it said in the video? (when the title's search words land)
These are estimates at 2.45 words/s from `timings.json` (Part 4 has shot windows only), not measured.
- **"Gravity"** is IV-AI's last word in 4.01, at about **6.8 to 7.2 s**, with the burned-in caption. It is said again in 4.02 at about 12 s.
- **"Time ... dheema"** comes at about **24 s** (4.03, 22.21 s plus 4 words).
- The dent with its slowest clocks is **shown from 7.84 s** (4.02).
- So the title's lead claim is heard in pieces by 7 s and in full by about 24 s. That is far better than Part 2's roughly 70 s gap for "time dilation".
- **"Head ... feet" is the frame-0 hook,** said ("Mera sir, mere pairon se zyada boodha hai?") and shown (HEAD +ns · FEET, and the hook text from 0 to 2.5 s).

## Look (my own views: both 540 PNGs, a 390 px downscale of both 1080 PNGs, the guide PNG, a 1080 crop of Ishu's face, surfaces-check.png and the desk's before/after sheet)
- **Readable at 390 px and on the shelf.**
  - Both two-line titles read cleanly in the player at 390 px.
  - On the 200 px shelf and the 128 px grid, both lines of A and B read. HINDI reads on the shelf, and it is small but present on the grid, as on Parts 1 to 3.
  - Cap height is **14.8 / 9.5 / 28.9 px** (shelf / grid / player), against Part 3's 12.8 / 8.2 / 24.9. This closes the 29 Nov size note: two lines of 11 characters or fewer with no punctuation.
- **On-model cast.**
  - `ishu-think` and `ivai-present` come from `cast-v3/page/assets/` and are not mirrored.
  - The kada is on the raised hand at the viewer's left and the black watch is on the crossing wrist, as on Part 3.
- **Pupils.** In the 1080 crop the open eye's iris sits high in the opening: he looks up, and both accents sit above his eyes. This is the same accepted limit as Parts 2 and 3: a gaze up, not a lock on the accent word.
- **Tag.**
  - HINDI is at x 408-634, y 980-1062, Part 3's checked spot.
  - In the guide PNG it is clear of IV-AI's dish, panels and boom and of Ishu's hair.
  - It now sits 141 px below the title (Part 3: 77 px).
- **Safe zones.**
  - Title, tag and both faces are inside x 60-960, y 600-1320.
  - All of it is inside the Shorts UI window, the IG 3:4 grid crop and a 4:5 feed crop (y 285-1635).
  - IV-AI's face (x ≤ 887) is clear of the Shorts and IG action rails.
  - The pills (TIME TRAVEL, PART 4 / 7) sit above the shelf band and are cropped there by design, as on Parts 1 to 3.
- **English only.** Every on-cover word is Roman.
- **A/B differ in one idea.** Same art, pose, size, tag and accent line. Only the words differ: A is the surprise about you, B the rule behind it. The caption first lines differ the same way, and lines 2 to 5 are identical.

## Score: Part 4, "Title and thumbnail" (IMPROVE.md section 3)
| Line | Before (HEAD) | After | Why |
|---|---|---|---|
| L1 Confident English statement, searchable words in the first ~40 characters | 1 | **2** | A statement. "Gravity Slows Time" is characters 1 to 18, a whole claim before the 40-character mobile cut. Heard by about 7 s (gravity) and 24 s (time slow), estimated |
| L2 What wins in the niche (time first; NASA/ISRO inside the story) | 2 | **2** | A time claim at character 15, reality first. No NASA, NIST, JILA or Einstein in the title |
| L3 Readable at phone size (shelf 3:2, IG grid 3:4, Shorts player) | 0 | **2** | The cover exists and reads at the real sizes. Shelf cap height 14.8 px, the best since Part 1 |
| L4 HINDI tag in Roman letters | 0 | **2** | Roman, inside the safe box, clear of the title, the faces and every cast pixel |
| L5 A and B differ in one idea | 0 | **2** | The pixel diff is confined to the title block. Hook against rule |
| **Total** | **3/10** | **10/10** | Title and thumbnail for Parts 1 to 7: 41/70 becomes **48/70** |

## Notes (none blocks)
1. **"Frame-0 hook words" is loose for cover A.**
   - The Part's frame-0 hook text is "Your head is older than your feet" (`hook:` in `parts.src`), and the voice says "zyada boodha" (older).
   - Cover A, "YOUR HEAD AGES FASTER", comes from the `cover:` line. It means the same thing, but the words are not the same.
   - Caption A also moved from the hook words ("is older") to "ages faster".
   - The label appears in `pack.json` and PACK.md ("the Part's frame-0 hook words", Part 3's sentence reused), in POSTING ("A, the hook (frame-0 words)"), in TITLES.md, in README and in the desk sheet.
   - None of it is published copy, so I made no edit across six files and two generated outputs. Next copy pass: "the frame-0 hook, reworded". Optionally, put caption A's first line back to the hook words.
2. **Each cover repeats one clause of the title** (the TITLES.md author says so). On the shelf the title cuts at "...Your Head Ages Faste". With A as the last frame, the shelf shows the rule in the title and the hook on the cover, with the hook words partly repeated. With B, the title's first clause is repeated outright. I agree with A for the last frame (request 1).
3. **Checker gaps (mutation results).**
   - `check-pack.mjs` does not check `trial_variant.cover` against POSTING or the build (M2).
   - It has no em-dash rule for titles, descriptions or captions, only for end-screen teasers (M3).
   - It does not compare `cover_text` with anything (M4).
   - Tonight's copy is clean on all three by my scan. A three-line rule (an em dash in any Part's title, description, caption or trial line; trial cover equal to the POSTING table row) would close M2 and M3. There are 0 em dashes in pack.json, POSTING.md or carousels.json today, so it would pass on day one. En dashes must stay allowed: Part 3's description cites "Hafele–Keating". Orchestrator or dev desk, not tonight.
4. **The working `title:` and `cover:` lines in `parts.src` are unchanged** ("...(by Nanoseconds) | Time Travel, Part 4 | Hindi"). The same goes for PARTS.md and STORYBOARD.md. This follows the Parts 1 to 3 precedent.
5. **build.mjs is now copied per Part** (Parts 2, 3 and 4 differ only in params and labels). Before Parts 5 to 7, a shared builder that takes a params file would cut the copy-drift risk. Designer, optional.

## Requests for Ishan (multiple choice, recommended first)
1. **Which Part 4 cover is burned in as the Short's last frame** (YouTube's thumbnail until YPP)?
   - (a) A, "YOUR HEAD AGES FASTER". The title leads with the rule, so A adds the hook beside it, and the last second loops into the opening (recommended).
   - (b) B, "GRAVITY SLOWS TIME".
   - (c) Render two masters.
2. **Trial Reels A/B on Instagram** (the pack defaults to A until you answer, as for Parts 1 to 3).
   - (a) Yes, post A and B as trials in the same hour (recommended).
   - (b) Post A only.
3. **F20's wording** ("lower = slower", used by the title and 4.03).
   - (a) Approve one free WebFetch of the NIST 2010 page next run, so the fact-checker can add the words and "4.03, title" to F20 (recommended).
   - (b) Leave F20 as is; the title rests on F20 by logic plus F22.

## Lessons
- A "frame-0 hook" label is a word claim: compare the cover with the `hook:` line and the spoken hook, not with the `cover:` line.
- Run a checker mutation on each new pack field (`trial_variant.cover`, `cover_text`): a field only checked for Devanagari can drift silently.
- When a title has two clauses, time each clause's first spoken and shown second separately ("gravity" about 7 s, "time dheema" about 24 s).

skills_used: gated-production (rebuild twice and hash, 390 px review, regression, before/after), impeccable (thumbnail and title critique), verification-before-completion (every claim re-run tonight); creative-qa memory (scratch-only gen_parts, scratch rebuild needs brand/, punctuation and size, pupils not geometry, tag against cast pixels, search-term seconds, mutation of checker fields)
