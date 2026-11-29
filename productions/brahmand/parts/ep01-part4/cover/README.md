# Ep 01 Part 4 cover: A/B pair ("Gravity slows time too")

Designer desk, Mon 30 Nov 2026. Nothing here is posted; Ishan says go first. Titles and the Instagram test plan are in `TITLES.md` (copywriter desk).

## Files
| File | What it is |
|---|---|
| `build.mjs` | One command that renders everything below. It does not fork the template: it loads Part 1's `../../ep01-part1/cover/cover.html` with Part 4's URL params, as Parts 2 and 3 do. No new template param was needed. |
| `cover-a-540x960.png`, `cover-b-540x960.png` | House-rule previews, rendered first (half scale). |
| `cover-a-1080x1920.png` | Cover A, the Part's frame-0 hook: YOUR HEAD / **AGES FASTER**. |
| `cover-b-1080x1920.png` | Cover B, the rule behind it: GRAVITY / **SLOWS TIME**. |
| `cover-a-guide.png` | Cover A with the surface guides drawn on it. |
| `surfaces-check.png` | Before (no Part 4 cover), Part 3 A as the style reference, and A and B at the size each surface uses: Shorts shelf 3:2 at 200 px, Instagram grid 3:4 at 128 px, Shorts player 9:16 at 390 px with the UI shaded, and a 390 px wide phone showing A and B on the shelf and the grid. |
| `build-report.json` | Title px and cap height per surface, boxes of the title lines, accent words, tag and both faces, the safe-box pass flag, the tag against title lines, faces and the cast's real pixels, the eye-line and pupil check, the A/B pixel-diff box and the sha256 of cover A rendered three times. |
| `TITLES.md` | Copywriter desk: title, captions and the Instagram A/B plan. |

The build also writes a 540 px before/after sheet for the designer desk: `.iv-ai/teams/2026-10-26-brahmand/agents/designer/out/part4-cover-before-after-540-2026-11-30.png`.

## Command (PowerShell or bash, from the repo root)
```
node productions/brahmand/parts/ep01-part4/cover/build.mjs
```
Uses the Playwright already pinned in `productions/brahmand/brand/src` and the static server in `cast-v2/src/util.mjs` (fonts come from `productions/brahmand/brand/fonts/`). No network, no paid calls, no image models. About 5 s.

## What A and B share, and what differs
- **Shared:** layout, background (`bg-portrait-deep`, the series night sky), cast poses, pills (TIME TRAVEL, PART 4 / 7), the HINDI tag and its spot, and the title size. Both titles are fitted, then locked to the smaller size: **125 px** (A's AGES FASTER sets it; B alone would fit 136 px).
- **Differs:** the words only. The pixel diff of the two 1080x1920 PNGs is confined to x 57-950, y 598-814, the title block. 94 of the 103,901 changed pixels sit 1 to 3 px outside the safe box (the title's dark glow, max delta 9/255); nothing differs below y 814.
- **Accent on title line 2 on both covers.** The block is top-aligned, so line 2 sits at y 727-840 on A and B: AGES FASTER spans x 72-945, SLOWS TIME x 72-874.
- **Cast:** `ishu-think` (not mirrored: kada on his right wrist, watch on his left) and `ivai-present`, as Part 3. Why the same stills: `ishu-think` is still the only approved pose whose pupils are raised, and both accents sit above his eyes; `ivai-present` is the probe explaining ("Technically, haan", 4.01). `ishu-surprised` would match A's mood, but its gaze is level, and A and B must share the cast for a one-idea test.

## Size: the best shelf read since Part 1
- Both covers are two lines of at most 11 characters with no punctuation (the 29 Nov gate note). Title 125 px, cap height **80 px**: **14.8 px on the 200 px Shorts shelf**, 9.5 px on the 128 px Instagram grid, 28.9 px in the 390 px player.
- Earlier Parts on the shelf: Part 1 15.4, Part 2 13.1, Part 3 12.8. Part 4 recovers 2 px of shelf cap height over Part 3.

## Eye line: pupils checked, not only geometry
- `ishu-think` pupils (measured 29 Nov on the 900x900 PNG): in the open eye the iris sits 6 px above the centre of a 41x25 opening and 1 px left. He looks **up**; the head turns slightly to the viewer's left.
- The accent sits above his eyes and spans their x on both covers: eyes midpoint (171, 1172); both accent boxes start at x 72 and end at y 890 at the latest; the accent centre is 41° (A) and 38° (B) right of vertical from the eyes. `key_is_up_and_right`, `key_spans_eye_x`, `key_above_eyes`, `key_on_title_line_2`: all true for A and B.

## HINDI tag
- Part 3's checked spot, unchanged: x 408-634, y 980-1062 (`tagx=348`, `tagy=380`).
- 141 px below the last title line (the two-line titles leave more room than Part 3's 77 px), 48 px right of Ishu's face box, 103 px left of IV-AI's screen face.
- Cast pixels within 16 px of the pill: 0 for Ishu and 0 for IV-AI on both covers (canvas alpha check in the build).

## The universal safe box
Title, HINDI tag, Ishu's face and IV-AI's screen face sit inside **x 60-960, y 600-1320** of 1080x1920 on both covers (`all_inside_safe_box: true`). Sources and surface table: `../../ep01-part1/cover/README.md`.

## Determinism and regression proof
- Three full builds on 30 Nov gave identical sha256 for all six PNGs (cover A `665b14ce...`, B `3f93d139...`, A540 `b6c7389b...`, B540 `0b5a1ac4...`, guide `34fca41b...`, surfaces `636d0eba...`); inside each build, cover A rendered three times matched (`identical: true`).
- `cover.html` is unchanged from git HEAD, and all 18 Part 1, 2 and 3 PNGs still match their git HEAD sha256 after the Part 4 builds.

## Using the cover on YouTube
Custom Shorts thumbnails start with Partner Program channels. Until the channel is in YPP, hold the cover as the Short's **last 1 s** and pick that frame on mobile (see `../../ep01-part2/cover/README.md` and the ffmpeg line in `../../ep01-part1/cover/README.md`; use this folder's PNG). Which cover goes in the last frame is an open question for Ishan (`TITLES.md` section 2). For Instagram Reels, upload A or B as the cover image before publishing.

## Rules kept
English (Roman script) only on screen; the tag is the Roman word HINDI. No Devanagari, no map outlines, no em dashes. Approved cast PNGs only (`cast-v3/page/assets/`); neither character is mirrored.
