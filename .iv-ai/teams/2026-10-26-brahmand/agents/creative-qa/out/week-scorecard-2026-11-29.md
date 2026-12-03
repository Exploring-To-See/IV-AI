# Week scorecard, Sun 29 Nov 2026 (IST): Ep 01 Bhaag Parts 1 to 7, the Saturday long video, titles and thumbnails per Part, and the lines scored this week

Creative QA, nightly IV-AI Brahmand run. Same lines and scoring rules as `week-scorecard-2026-11-08.md`, `-11-15.md` and `-11-22.md`:
- A line that needs a render, voice or master that doesn't exist scores 0 ("nr").
- Script-only hooks cap at 1.
- Copy below "...more" caps the bridge at 1.

Evidence: the week's gates (24, 25 and 27 Nov), IMPROVE.md section 5 and IMPROVEMENTS.md, plus tonight's own spot checks (section F). Everything is scored at git HEAD `34bc62be` (27 Nov). The working tree was clean when I started. Another desk is working on Part 3's title and cover tonight. Part 3 is scored as it stands at HEAD: the title is in the pack and there is no cover.

## Runs this week (Mon 23 to Sun 29 Nov)
| Night (IST) | Desk | Ran? |
|---|---|---|
| Mon 23 Nov | Researcher | **No.** No commit, no score row. The 24 Nov section says "No run on Monday 23 Nov" |
| Tue 24 Nov | Scriptwriter + hook writer | Yes. Part 7 "one payoff" went 1 to 2 (`8a875eb1`, PASS WITH NOTES) |
| Wed 25 Nov | Motion designer | Yes. Part 1 on-screen bridge went 1 to 2 (`ed30da6f`, PASS WITH NOTES) |
| Thu 26 Nov | Video editor + sound | **No.** The 27 Nov section says "the 26 Nov run left no commit" |
| Fri 27 Nov | Designer + copywriter | Yes. Part 2 title and cover went 2/10 to 10/10 (`34bc62be`, PASS WITH NOTES) |
| Sat 28 Nov | Social strategist | **No.** No commit and no IMPROVEMENTS section so far |
| Sun 29 Nov | Creative QA (lead) | Running now (this scorecard, plus the Part 3 cover gate later tonight) |

**Four of seven nights.** Three committed, plus tonight's run in progress. Last week was six of seven.
- This is the first week since 8 Nov in which a Monday and a Thursday were both missed.
- The Friday desk ran for the first time since 6 Nov.
- The missed nights belong to the researcher, the video editor + sound desk and the social strategist. Only the Thursday desk owns a line that is free today: the tool fail-fast in section E.

## A. Bhaag (daily Part), 8 lines x 2 = 16
| Part | Hook | Pay | Cliff | Capt | Cast | Facts | Bridge | LUFS | Total 22 Nov | Total now |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 1 | 2 | 2 | 1 | 2 | **2** | 2 | 13/16 | **14/16** |
| 2 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | 1 | 0 nr | 8/16 | 8/16 |
| 3 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | 1 | 0 nr | 8/16 | 8/16 |
| 4 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | 1 | 0 nr | 8/16 | 8/16 |
| 5 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | 1 | 0 nr | 8/16 | 8/16 |
| 6 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | 1 | 0 nr | 8/16 | 8/16 |
| 7 | 1 | **2** | 1 | 0 nr | 0 nr | 2 | 1 | 0 nr | 6/16 | **7/16** |

**All Parts: 59/112 to 61/112.** Bold means changed since 22 Nov. The totals match IMPROVE section 5 (24 Nov: P7 7, all 60; 25 Nov: P1 14, all 61).

**What changed**
- **Pay, Part 7, 1 to 2 (24 Nov).** The Part now has one payoff, "you see the past every night".
  - Going back is now Ishu's misreading of the hook, answered once as a 3 s turn.
  - The loop is re-pointed at 45.8 s and closes at 100.1 s in the hook's own words.
  - The Short went from 115.61 to 108.78 s, and the long cut stays byte-identical.
  - Script only. Needs revoicing (7.01, 7.04, 7.05) in the Parts 2 to 7 batch.
  - Evidence: `gate-payoff-p7-2026-11-24.md`. Tonight `gen_parts.py` prints "P7 108.8s".
- **Bridge, Part 1, 1 to 2 (25 Nov).** An English end card, "Full story: Saturday, 7 pm IST", now runs over the last 3.4 s.
  - The words come from `pack.long.slot` through `bridgeLine()`.
  - determinism.mjs gave 10/10 identical stills in 4 orders.
  - Evidence: `gate-bridge-card-2026-11-25.md`. Tonight `check-pack.mjs` prints `OK Part 1 end card reads "Full story: Saturday, 7 pm IST" (from pack.long)`.
- **Unchanged.**
  - Part 1: Pay 1 (from 8 Nov) and Cast 1 (a 2 needs a real-time watch with sound).
  - Hook is 1 on Parts 2 to 7 (the script cap).
  - Bridge is 1 on Parts 2 to 7. Their in-Part card waits for a built Part, so it waits for voicing.
  - Part 7 Cliff is 1 (waits on the 8 Nov answer).
  - Captions, Cast and LUFS on Parts 2 to 7 are 0 nr (unvoiced; 18 lines).

## B. Saturday long video, 5 lines x 2 = 10
| Line | 22 Nov | Now | Evidence |
|---|---|---|---|
| Cold open earns the click in 30 s | 1 | 1 | Unvoiced and unrendered (cold open 26.4 s est., from tonight's `gen_parts.py` output) |
| Chapters re-timed, not concatenated | 2 | 2 | `gen_parts.py` tonight: 13:41 (821 s), P1 at 0:26 to P7 at 11:32, outro 20.6 s. Output byte-identical (section F) |
| Chapter titles in English | 2 | 2 | No chapter changed this week. The generator's Devanagari check passes |
| Sources in the description | 2 | 2 | No fact row changed except F45 "used" (24 Nov), which is not in the long description list |
| End screen and cards | 2 | 2 | Tonight `check-pack.mjs` PASS (end-screen and card rules unchanged since 22 Nov). The score is still on the plan: viewers see it only after voicing, render and upload |
| **Total** | **9/10** | **9/10** | |

## C. Title and thumbnail, per Part (5 lines x 2 = 10)
The 5 lines:
- **L1:** a confident English statement, with searchable words in the first ~40 characters.
- **L2:** what wins in the niche (time first, reality first; NASA and ISRO inside the story).
- **L3:** the thumbnail is readable at phone size.
- **L4:** a HINDI tag in Roman letters.
- **L5:** A and B differ in one idea.

The titles are from `launch/week-01/pack.json` `youtube_short.title` and the cover status from `cover_status`, both at HEAD. Parts 3 to 7 are scored here for the first time. They were last looked at as a group on 6 Nov, when only Part 1 had a cover.

| Part | Short title at HEAD | L1 | L2 | L3 | L4 | L5 | Total | Why |
|---|---|---|---|---|---|---|---|---|
| 1 | One Kind of Time Travel Is Already Proven. Nobody Came to Hawking's Party \| Hindi | 2 | 2 | 2 | 2 | 2 | **10/10** | Built 6 Nov. Re-checked tonight at 390 px (sheet below) |
| 2 | Time Dilation: A Moving Clock Runs Slow. A Train and a Torch Show Why \| Hindi | 2 | 2 | 2 | 2 | 2 | **10/10** | Built 27 Nov. Rebuilt tonight from HEAD in scratch: 6/6 PNG sha256 identical to the committed files (section F) |
| 3 | In 1971, Four Clocks Flew Around the World and Came Back Changed \| Hindi | 1 | 1 | 0 | 0 | 0 | **2/10** | A confident statement, true to F12 and F13. But the first 40 characters ("In 1971, Four Clocks Flew Around the Wor") hold no search term ("atomic clocks", "time dilation" or "Hafele-Keating") and no time word. `cover_status`: "To build (designer)", so there is no cover, tag or A/B |
| 4 | Your Head Ages Faster Than Your Feet (by Nanoseconds) \| Hindi | 1 | 2 | 0 | 0 | 0 | **3/10** | A confident statement with time first ("ages"; F20, F21), but no search term ("gravity", "time dilation") in the first 40. No cover |
| 5 | Without Einstein, Your Map Would Drift 10 km a Day \| Hindi | 1 | 1 | 0 | 0 | 0 | **2/10** | True to F29, but "GPS", the searched word, is missing. It leads with a person, not time or the viewer's phone. No cover. `cover_text` ("Your phone runs on Einstein") and the title make different asks |
| 6 | 1 Year in a Rocket, 10 Years on Earth: Travel to the Future Is Real Physics \| Hindi | 1 | 2 | 0 | 0 | 0 | **3/10** | Numbers and time first (F37). "Travel to the Future" starts at character 39, and "time travel" never appears as a phrase. No cover |
| 7 | You See the Past Every Night \| Hindi | 1 | 2 | 0 | 0 | 0 | **3/10** | A strong, short statement (36 characters) with time first. It has no searchable term ("light years", "old light"). No cover |
| **Parts 1 to 7** | | | | | | | **33/70** | Parts 3 to 7 score 0 on L3 to L5 (15 lines) because no cover exists |
| Long video | Time Travel to the Future Is Already Proven. The Past? \| Hindi | | | | | | **8/10** | Not rescored (last 6 Nov: A/B 0, because thumbnail B's black-hole promise is not in the cut; rebuild waits for Ishan) |

390 px look tonight, at `week-scorecard-2026-11-29-covers-390px.png` (Part 1 A, Part 1 B, Part 2 A, Part 2 B, each resized to 390 px wide):
- All four titles and the HINDI tags read cleanly.
- The "TIME TRAVEL" and "PART n / 7" pills are small, roughly 6 px caps at 390 px. They are secondary, so this is not a cap.
- On Part 2, the HINDI pill sits over IV-AI's left solar panel. This is visible and is the 27 Nov note 2.

## D. Other lines this week
| Asset | Line(s) | 22 Nov | Now | Evidence |
|---|---|---|---|---|
| Carousel and community post | save-worthy, keyword, English, sources | 7/8 | 7/8 | No change. Tonight `check-pack.mjs` prints c1 (8 slides, SAMAY) and c2 (6 slides, JAWAB) and passes. Open notes from 21 Nov: N1 (numbers in captions, Post text and DM headers), N2 (about 11 px source text), N3 |
| Pipeline, Part 1 video | one command, same frame twice, 540x960 preview | 6/6 | 6/6 | 25 Nov determinism 10/10 in 4 orders after the card |
| Pipeline, covers (Parts 1 and 2) | the same three lines | not scored | 6/6 | One command per Part (`parts/ep01-partN/cover/build.mjs`). Identical rebuilds: 3 builds on 27 Nov, plus tonight's scratch rebuild from HEAD. The 540x960 previews are rendered before the 1080x1920 files |
| Pipeline, carousels | the same three lines | 6/6 | 6/6 | No change |
| Platform package | spec, copy, disclosure, kids | 8/8 (7 Nov) | not rescored | Tonight's pack PASS: 0 failures, 2 known warnings (Reels over 90 s on some accounts; 5 long-video hashtags) |

## E. Next week's three weakest lines
| # | Asset and line | Score now | Desk | Fix that fits one nightly run | Free or blocked |
|---|---|---|---|---|---|
| 1 | Title and thumbnail, Parts 4 to 7: phone size, HINDI tag, A/B (Part 3 is in progress tonight) | 0 on L3 to L5 for each of Parts 4 to 7 (12 lines). Parts 4 to 7 total 11/40 | Designer + copywriter (Fri 4 Dec) | Part 4 at minimum, Part 5 if time allows, through the Part 2 route: a `build.mjs` that calls Part 1's `cover.html` by URL (no fork), with the longest cover line at most about 12 characters so the shared size stays at 120 px or more (27 Nov note 4). Then the title with its search term in the first 40 characters, said in the Part (Part 4 "gravity" or "time dilation"; Part 5 "GPS"); 390 px and surfaces sheets; a scratch rebuild hash; `check-pack.mjs`. Grep `cover_text` against the title so they make one ask (Part 5 today: "phone" vs "map") | **Free.** One Ishan choice per Part: which cover is the burned-in last frame (27 Nov Q1 pattern) |
| 2 | Bhaag, Part 7 cliffhanger and bridge (lowest Part, 7/16) | Cliff 1, Bridge 1 | Scriptwriter + hook writer (Tue 1 Dec) | Apply variant B for 7.08, written and tested 24 Nov (Short 110.42 s, long identical), with QA's always-true wording "Poori kahani, ek saath, ek lambe video mein. Aur Hawking ne baad mein kya kaha, woh bhi usi mein." Then rerun `gen_parts.py` and `check-pack.mjs --write`. It is a 20-minute change once answered. The run then scores Cliff 2 and Bridge 1 to 2 once voiced | **Blocked on Ishan:** the 8 Nov answer (a). Revoicing 7.08 joins the Parts 2 to 7 batch |
| 3 | Bhaag, captions, cast and loudness, Parts 2 to 7 | 0 nr each (18 lines, 36 points) | Video editor + sound (Thu 3 Dec) | Nothing on these lines moves without voices. The free prep that fits one night: make `kit/render.mjs` and `tools/determinism.mjs` exit 1 on the first `pageerror` before `window.ready` (section G), so the one-Part-a-night voicing route never stalls 10 minutes. Then test it with `voices.json` and `pack.json` removed in a scratch copy | **Blocked on Ishan** for the lines themselves: the Sarvam Parts 2 to 7 batch (paid), 8 Nov question (a). The tool fix is **free** |

Runners-up:
- **Part 1 Cast 1.** A 2 needs a real-time watch with sound. Ishan can watch the 19 Nov full 540x960 preview, or the video editor can rebuild it in scratch. Free, but needs human eyes.
- **Part 1 Pay 1.** A change means revoicing a voiced Part (paid), so it stays last.
- **Long cold open 1.** Needs the voiced cut.
- **The dated bridge card** ("Full story: Sat 5 Dec, 7 pm IST", 25 Nov Q1). Free once the launch dates are fixed (Ishan).
- **Carousel N1 and the end-screen notes N2 to N5.** One free checker change.

## F. Spot checks tonight (evidence for the claimed scores)
| # | Claim checked | Command / method | Result |
|---|---|---|---|
| 1 | Pack, Part 1 bridge card, P7 length, carousels (25 Nov, 24 Nov, 21 Nov) | `node productions/brahmand/launch/week-01/check-pack.mjs` (no `--write`) at HEAD | `PASS: 0 failures, 2 warning(s)`, exit 0. `OK Part 1 end card reads "Full story: Saturday, 7 pm IST" (from pack.long)`, `OK PACK.md is current`. Part 7 109.78 s, Part 2 title 77/100 |
| 2 | Generator deterministic; P7 Short 108.8 s; long 13:41; known mismatches | `python3 productions/brahmand/scripts/ep01-parts/src/gen_parts.py --help`. **It has no `--help`: it ignored the flag and ran a full in-place write** (as in my 8 Nov memory) | Printed "P7 108.8s ... total 13:41 (821s) ... caption chunk mismatches 15" (the known count). `git status --short` and `--ignored` were clean afterwards, so every rewritten file is byte-identical to HEAD (mtimes changed, contents didn't). Nothing outside my folder changed in content. Next time, use the scratch route only |
| 3 | Part 2 covers deterministic (27 Nov 10/10) | `git archive HEAD` of `cast-v2`, `cast-v3`, `parts`, `brand` into scratch, then `node productions/brahmand/parts/ep01-part2/cover/build.mjs` there | 6/6 sha256 equal to the repo and to the 27 Nov gate: A `f1f04d5c`, A540 `7d277d36`, guide `9b8d38c6`, B `b074a34c`, B540 `efd21b9c`, surfaces `fd132707`. build-report `"identical": true`. The first scratch try without `brand/` (fonts) hung until the 60 s `waitForFunction` timeout. It is the same setup-failure pattern as section G, with a smaller timeout |
| 4 | Covers readable at 390 px | PIL Lanczos resize of the four 1080x1920 covers to 390 px wide, looked at by eye | Readable. Sheet: `week-scorecard-2026-11-29-covers-390px.png` |
| 5 | Part 3 to 7 titles true to facts | `facts.json` F12, F13, F20, F21, F29, F37; `parts.src` 3.02 | P3 "four clocks", 1971: F12 says four cesium-beam clocks. P4 "by nanoseconds": F21, about 90 ns over 79 years for a couple of steps. P5 "10 km a day": F29. P6 "1 year, 10 years": F37, at 99.5 % of light speed. All hold. "Came Back Changed" is loose: the clocks kept different time, they weren't changed. A note for the Part 3 gate |
| 6 | Nights that ran | `git log --since=2026-11-22`, IMPROVEMENTS.md sections | Commits on 22, 24, 25 and 27 Nov only |

## G. 25 Nov QA note: "render.mjs and determinism.mjs wait out a 600 s timeout when the stage fails during setup"
**Still true at HEAD.** I read the files only and ran neither.
- **`templates/brahmand-kit/kit/render.mjs`**
  - Line 49 only logs page errors: `page.on('pageerror', (e) => console.log('[page] error', e.message))`.
  - Line 51 then waits for ready: `await page.waitForFunction(() => window.ready === true, null, { timeout: 600000 })`.
  - Nothing rejects or exits on a page error.
- **`templates/brahmand-kit/tools/determinism.mjs`**
  - Lines 41 and 42 follow the same pattern inside `session()`: log on `pageerror`, then `waitForFunction(... window.ready ..., { timeout: 600000 })`.
  - It runs once per order, so a broken stage would stall the first session for the full timeout.
- **`templates/brahmand-kit/kit/stage.html`**
  - The setup is a top-level-await module (fonts, `fetch(voices.json)`, `fetch(mouth.json)`, `import(part)`, `part.setup`) with no try/catch.
  - It sets no failure flag. `window.ready = true` (line 24) is the only signal.
  - So a 404 or a throw in setup (for example Part 1's `pack.json` fetch in `bridge.js`) leaves `ready` unset.
- **No change since the note.** The last commits touching the three files are 18 and 19 Nov (`c59ae667`, `b68a5cbe`), before the 25 Nov gate.
- **Suggested free fix (unchanged).** Have stage.html wrap setup in try/catch and set `window.failed = e.message`. Have both tools wait for `window.ready === true || window.failed`, and exit 1 printing `failed`. Or make `pageerror` before ready reject a promise raced against the wait.
- **Same pattern elsewhere.** The cover `build.mjs` (60 s, see F3) hangs the same way.

## Notes kept for tonight's Part 3 cover gate
- Score Part 3 from 2/10 at HEAD: L1 1, L2 1, L3 to L5 0.
- **Title.** Look for a search term in the first 40 characters that the Part actually says: "atomic clock" is said at 3.02 ("chaar atomic clock"), and "Hafele aur Keating" at 3.02 in the Short's "1971 mein..." line. "Time dilation" is shown on 3.07's ghost path and on the 3.08 chip, but find the second it is first said.
- **"Came back changed".** Prefer "came back showing different times" or "time changed" (the hook's "Time badal gaya") if the desk keeps it.
- **Cover.** Built from Part 1's `cover.html` by URL with no fork. Check that Part 1 and Part 2 PNGs still equal HEAD after any template param change, and rebuild in scratch for the hashes.
- **Line length.** Longest line at most about 12 characters so the title stays 120 px or more. Compare the cap height on the shelf, grid and player with Part 1 (15.4 / 9.8 / 30 px) and Part 2 (13.1 / 8.4 / 25.6 px).
- **Cast.** Unmirrored: kada on his right wrist, watch on his left. Approved `cast-v3/page/assets` only. Check the HINDI pill against IV-AI's panels and dish, not only the faces. Check the gaze at the pupils.
- **A/B.** The pixel diff should be confined to the title block. Both claims must be said in Part 3. F13 numbers, if any appear: -59 and +273 ns measured.
- **Copy.** Grep every copy of the Part 3 title and first line: POSTING.md, pack.json, PACK.md, `posting.tmpl.md`. `cover_status` should be updated from "To build". Then `check-pack.mjs` PASS and the `cover/`-only skip still behaves.

## Requests for Ishan (multiple choice, recommended first)
1. **Revoicing batch, Parts 2 to 7 (Sarvam, paid).** It holds 18 captions, cast and loudness lines, 6 hooks and the Part 7 payoff.
   - (a) Approve the batch once the Part 7 ending (Q2) is decided, so 7.08 is voiced once (recommended).
   - (b) Voice Parts 2 to 6 now and Part 7 after Q2.
   - (c) Hold.
2. **Part 7 ending (8 Nov question).**
   - (a) Variant B with QA's always-true wording, tested 24 Nov (recommended).
   - (b) Keep the current tease.
3. **Missed nights (Mon 23, Thu 26, Sat 28).**
   - (a) The orchestrator checks the scheduled task's last run status for those dates and notes the cause in STATUS (recommended; free).
   - (b) Leave it.
4. **Render and determinism tools wait 600 s on a setup error.**
   - (a) The Thursday desk or a dev-desk run adds a fail-fast, as in section G (recommended; free).
   - (b) Leave it.
5. **Part 1 cast line.**
   - (a) Ishan watches the full 540x960 Part 1 preview with sound once (2 minutes) and says whether the lip sync and the kada and watch read right. That would move Cast 1 to 2 (recommended).
   - (b) Wait for the 1080x1920 final.

## Lessons
- `gen_parts.py` ignores flags such as `--help` and writes in place. Never pass it a probe flag in the repo: run it only in scratch.
- The cover `build.mjs` needs `productions/brahmand/brand/` (fonts) as well as the cast folders. A scratch tree without it hangs to the 60 s timeout, the same silent setup failure as the stage tools.
- Score each Part's title and thumbnail from `pack.json` `cover_status` and `youtube_short.title`, not only the cover folders. Parts 3 to 7 had never been scored one by one.
- Check that the cover text and the title make one ask (Part 5: "phone" vs "map").

skills_used: gated-production (QA list, render twice), impeccable (title and thumbnail critique), verification-before-completion; creative-qa memory (scratch gen_parts, untracked hashes, chip-said rule, setup-failure note)
