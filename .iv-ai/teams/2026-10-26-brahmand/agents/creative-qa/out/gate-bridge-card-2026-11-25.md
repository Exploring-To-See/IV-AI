# Gate: Ep 01 Part 1 on-screen "Poori kahani" bridge (end card), 25 Nov 2026 (IST): PASS WITH NOTES

Creative QA, nightly IV-AI Brahmand run. This upgrade answers the 15 Nov question in IMPROVE.md section 6 with (a): the motion designer added an English end card, "Full story: Saturday, 7 pm IST", to Part 1. It enters on "ghadi" (line 16, 100.816 s) and holds to the last frame (104.207 s), at y 372 U above the "PART 2 · TOMORROW" pills. The words come from `pack.long` through the new `templates/brahmand-kit/kit/bridge.js` `bridgeLine()`, and `bridgeCard()` in `kit/core.js` draws the card. The work is uncommitted and touches PACK.md, check-pack.mjs, part1.js, the kit README, core.js and the new bridge.js. Nothing was committed, posted or paid for.

## Evidence (my own runs)
| Check | Command | Result |
|---|---|---|
| Determinism | `node templates/brahmand-kit/tools/determinism.mjs productions/brahmand/parts/ep01-part1 --still 95,100.8,101,101.4,102,104.1,104.2 --save <scratch>/det` | `7/7 stills identical in 4 orders (540x960, 58 s)`, exit 0. md5 95 `1732c3cb`, 100.8 `0aaa2392` (both equal the motion designer's "before" hashes, so frames before the card are unchanged), 101 `d7b5dcd5`, 102 `1a292c9f`, 104.1 `4341d641` (equal to his "after" hashes) |
| Part folder untouched | `git diff --stat productions/brahmand/parts/ep01-part1/work/` | Empty. In that folder only `part1.js` is modified. I did not run master.mjs or a range render |
| Pack checker | `node productions/brahmand/launch/week-01/check-pack.mjs` | `PASS: 0 failures, 2 warning(s)` (the known 90 s IG and long-video hashtag warnings), `OK Part 1 end card reads "Full story: Saturday, 7 pm IST" (from pack.long)`, `OK PACK.md is current` (before and after my fix) |
| Look, 390 px | Motion designer's before/after sheet and 390 px sheet, my t104.2 still, an ease strip from 6 frames of the preview mp4 (`ffmpeg -ss 2.8..6.1`) | Readable at 390 px (19 U Mukta 800, about 14 px). English only. The pill spans about x 133 to 407 and y 355 to 388 U. That is clear of the IV-AI satellite (bottom about 270 U), the PART 2 pill (top about 412 U), the caption and speaker pill (below 470 U), Ishu's hair (about 485 U), the top band (125 U), the bottom band (785 U) and the right rail (480 U). The ghost train is gone by 100.8 s. The ease is a 0.6 s fade with an 8 U rise that settles and never overshoots. The card is an outline, smaller than the filled marigold PART 2 pill, so the Part 2 tease stays the loudest thing on screen and stays the cliffhanger |
| Slot follows the pack | Scratch tree, pack `long.slot` set to `Evening, 20:00 IST (proposed)` | Card reads "Full story: Saturday, 8 pm IST". The copy bridges that still say 7 pm fail on their own rule, as they should |
| Devanagari / model ids in the additions | Python scan of `git diff` plus bridge.js | 0 / 0 |

### Mutations (a scratch copy of `productions/brahmand` and `templates/brahmand-kit`; each file restored and `cmp`-checked against the repo)
| Mutation | Old checker | After my fix |
|---|---|---|
| M1 "Full story: Saturday, 7 pm IST" typed into part1.js | FAIL (types a day or an hour) | FAIL (also: no on-screen bridge) |
| M2 `` `${S.bridge.split(",")[0]}, 7 pm IST` `` | FAIL | FAIL |
| M3 bridgeCard call commented out (`// bridgeCard(...)`) | **PASS (gap)**: the regex matched the comment | FAIL: no on-screen bridge |
| M3b bridgeCard line deleted | (n/a) | FAIL |
| M4 part reads week-02's pack | FAIL (does not read this week's pack) | FAIL |
| M5 Devanagari in bridge.js's wording | FAIL (Devanagari + no bridge) | FAIL |
| M6 slot without an hour | FAIL (bridgeLine: no HH:MM hour) | FAIL |
| M7 slot moved to 20:00 | card follows ("8 pm"); copy fails | same |
| M8 bridgeLine worded "now on YouTube" | FAIL (no bridge + already up) | FAIL |
| M9 `text: "Full story: soon"` (no day or hour, not from bridgeLine) | **PASS (gap)** | FAIL: no on-screen bridge |
| M11 `text: S.other` | (n/a) | FAIL: text is S.other, not S.bridge |
| M10 Part 1 day set to Saturday | card says "tonight, 7 pm IST" (correct) | same |

## Edit I made (one file, in scope: check-pack.mjs, a changed file)
`productions/brahmand/launch/week-01/check-pack.mjs`, in the on-screen bridge block:
- I strip comments from the part module before checking it, so a commented-out `bridgeCard(` no longer counts. The string scan for a day or an hour also runs on the stripped code.
- The checker now requires the `text:` given to `bridgeCard()` to be the variable assigned from `bridgeLine(pack.long, ...)`. A hand-typed or other line, even one with no day or hour, now fails.

After the fix: `node --check` OK, the clean run still gives `PASS: 0 failures, 2 warning(s)`, `PACK.md is current` (the generated text is unchanged), and all 12 mutations behave as shown above.

## Code review
- `bridgeCard` depends only on t: it has no state and no `+=`, and its alpha and rise come from `clamp01((t - at) / dur)`. It sets its own `textAlign`, `textBaseline`, `font` and `globalAlpha` inside `save`/`restore`, and the fit-failure throw calls `restore` first. The y check throws before `save`, so nothing leaks. It shrinks the text to fit x 30 to 480 U, with an 18 U floor, and throws if the text still does not fit.
- `bridge.js` has no imports and is shared by the stage and Node. `hourLabel` handles 19:00 as "7 pm", 07:00 as "7 am", 00:30 as "12:30 am" and 12:00 as "12 pm". A slot without HH:MM throws.
- Node paths are Windows-safe: `fileURLToPath`, a relative ESM import with forward slashes, and `split(path.sep).join("/")` for PACK_URL.
- A missing pack fails loudly, but slowly. In a scratch copy with pack.json removed, the stage logged `[page] error part1: /productions/brahmand/launch/week-01/pack.json 404`. determinism.mjs and render.mjs then keep waiting for `window.ready` until their 600 s timeout. That timeout is older than this change and affects any setup error. Note 3 suggests a fix.
- Minor: if Part 1 is ever missing from `pack.parts`, `partDay` is undefined and the card silently says the weekday. The checker reads the same pack, so it would not catch this either. Not a block.

## Truth of "Full story: Saturday, 7 pm IST" at every hour
- **Sunday 19:00 to Saturday 19:00 (the launch week):** true. The full story is coming on Saturday at 7 pm, and the line names a future slot, not "already up" (24 Nov lesson).
- **Saturday after 19:00 and the days after:** still true as a statement about when the full story came out, and it implies nothing false about it being up. But a viewer who finds Part 1 the next Sunday or later (Reels and Shorts have a long tail) can read it as "next Saturday" and wait. If Ep 02 posts the next Saturday at 7 pm, that viewer lands on a different story. This is a gap that grows with time, not a false claim, and the burned-in line cannot be edited after posting.
- **Mitigation already in the pack:** after publishing, each Part's Related video gets set to the long video (YouTube), and the Saturday switch replies and pinned comments are edited. Those are tappable and current. The card is only the in-video pointer.
- **Recommendation, without building more:** once the launch week's dates are fixed, add `long.date` to pack.json and have `bridgeLine()` say "Full story: Sat 5 Dec, 7 pm IST" (example date), before the 1080x1920 final render. A dated line is true forever. A past date reads as "already out", which is then correct. See Q1.
- **The (proposed) slot:** confirmed. The card follows `pack.long.slot` automatically (M7), and the checker fails any stale copy bridge or any hour typed into a Part.

## Score
| Line | Before | After | Why |
|---|---|---|---|
| Bhaag: "Poori kahani" bridge to the long video (Part 1) | 1/2 | **2/2** | The bridge is now inside the Part, which was the 15 Nov bar. It is on screen for 3.4 s, readable at 390 px, in the safe zone, true for the launch week and worded from the schedule data. The late-viewer gap is a note, not a cap |
| Part 1 total | 13/16 | **14/16** | Only the bridge line moved |

## Notes for Ishan (multiple choice, recommended first)
1. The card names a weekday, so it goes stale for anyone who watches after launch week. (a) Add the date ("Full story: Sat 5 Dec, 7 pm IST", from a new `long.date`) once the launch dates are fixed, before the 1080x1920 final (recommended; free) · (b) keep the weekday only and rely on the Related video link and the pinned comments · (c) word it "every Saturday, 7 pm IST" (a channel habit line, but it does not point at this story)
2. The hour is still "(proposed)". (a) Confirm 19:00. The card and all copy follow the pack, so this is one edit plus a re-render (recommended) · (b) give a new hour, and the next run re-renders Part 1 and rewrites the copy
3. The render and determinism tools wait 10 minutes when the stage fails in setup, for example on a missing pack. (a) A later dev-desk run makes them exit on the first `pageerror` before `ready` (recommended; free) · (b) leave as is

## Lessons
- A source-text checker must strip comments first: a commented-out `bridgeCard(` passed the presence regex.
- Check that the drawn text is the derived value (the `text:` argument is the `bridgeLine` variable), not only that the function is called somewhere.
- A weekday-only bridge burned into a Short is true in launch week and drifts after it; prefer a date once the week is fixed.
- Test the stage with its data file missing: it logs the error but the tools wait for their full timeout.

skills_used: gated-production, verification-before-completion (plus creative-qa memory and the 15 Nov gate)
