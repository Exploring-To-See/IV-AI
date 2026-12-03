# Ep 01 Part 3 cover: A/B pair ("Clocks flew. Time changed.")

Designer desk, Sun 29 Nov 2026. Nothing here is posted; Ishan says go first. Titles and the Instagram test plan are in `TITLES.md` (copywriter desk).

## Files
| File | What it is |
|---|---|
| `build.mjs` | One command that renders everything below. It does not fork the template: it loads Part 1's `../../ep01-part1/cover/cover.html` with Part 3's URL params. No new template param was needed. |
| `cover-a-540x960.png`, `cover-b-540x960.png` | House-rule previews, rendered first (half scale). |
| `cover-a-1080x1920.png` | Cover A, the event in the Part's frame-0 hook words: CLOCKS FLEW. **TIME CHANGED.** |
| `cover-b-1080x1920.png` | Cover B, the rule named: TIME RUNS **DIFFERENTLY** ON A PLANE. |
| `cover-a-guide.png` | Cover A with the surface guides drawn on it. |
| `surfaces-check.png` | Before (no Part 3 cover), Part 2 A as the style reference, and A and B at the size each surface uses: Shorts shelf 3:2 at 200 px, Instagram grid 3:4 at 128 px, Shorts player 9:16 at 390 px with the UI shaded, and a 390 px wide phone showing A and B on the shelf and the grid. |
| `build-report.json` | Title px, boxes of the title lines, accent words, tag and both faces, the safe-box pass flag, the tag against title lines, faces and the cast's real pixels, an eye-line and pupil check, the A/B pixel-diff box and the sha256 of cover A rendered three times. |
| `TITLES.md` | Copywriter desk: titles, captions and the Instagram A/B plan. |

The build also writes a 540 px before/after sheet for the designer desk: `.iv-ai/teams/2026-10-26-brahmand/agents/designer/out/part3-cover-before-after-540-2026-11-29.png`.

## Command (PowerShell or bash, from the repo root)
```
node productions/brahmand/parts/ep01-part3/cover/build.mjs
```
Uses the Playwright already pinned in `productions/brahmand/brand/src` and the static server in `cast-v2/src/util.mjs`. No network, no paid calls, no image models. About 5 s.

## What A and B share, and what differs
- **Shared:** layout, background (`bg-portrait-deep`, the series night sky), cast pose, pills (TIME TRAVEL, PART 3 / 7), the HINDI tag and its spot, and the title size. Both titles are fitted, then locked to the smaller size: **107 px** (A's TIME CHANGED. sets it; B alone would fit 126 px).
- **Differs:** the words only. The pixel diff of the two 1080x1920 PNGs is confined to x 65-943, y 599-882, the title block.
- **Accent on title line 2 on both covers** (copywriter's eye-line note). The title block is top-aligned, so line 2 sits at y 710-806 on A and on B: TIME CHANGED. spans x 72-940, DIFFERENTLY x 72-815.
- **Cast:** `ishu-think` (not mirrored: kada on his right wrist, watch on his left) and `ivai-present`, as Part 2.

## Eye line: pupils checked, not only geometry
- Measured on `ishu-think.png` (900x900): in the open eye (viewer's right) the iris centroid sits 6 px above the centre of a 41x25 px eye opening and 1 px left of it. The other eye is a squint. So the pupils look **up**, not sideways. The head is turned slightly to the viewer's left, so "up and to the viewer's right" (the Part 2 note) is a placement read, not something the pupils do.
- What that means for the layout: the accent has to sit above his eyes and span their x. It does on both covers. Eyes midpoint (171, 1172); both accent boxes start at x 72 and end above y 850; the accent centre is 39° (A) and 33° (B) right of vertical from the eyes. The older up-and-right check also passes. The upward gaze reaches line 2 on A first; on B it passes ON A PLANE (line 3) on the way, which is why the accent is the only marigold word.
- No approved pose does better. `ishu-talk-right` turns head and pupils to the viewer's right but level, so he would look at IV-AI, not the title. The other poses look level, at or near the camera.

## Changes from the default brief, and why
- **HINDI tag moved up** to x 408-634, y 980-1062 (`tagx=348`, `tagy=380`, the params Part 2 added). In Part 2's spot (y 1210-1292) it covered IV-AI's left solar panel, a known Part 2 gap. Now it is 77 px below B's last line, 48 px right of Ishu's face box and 103 px left of IV-AI's screen face. The build also checks the cast's real pixels: no pixel of Ishu or IV-AI (hair, hands, panel, dish, arm) is within 16 px of the pill on either cover. IV-AI's panel now shows in full.
- **Words kept.** A's TIME CHANGED. sets the size at 107 px: cap height 69 px, which is **12.8 px on the 200 px shelf**, 8.2 px on the 128 px grid and 24.9 px in the 390 px player. Part 1 had 15.4 / 9.8 / 30 and Part 2 13.1 / 8.4 / 25.6. Both titles still read at shelf size on the surfaces sheet. Dropping the two full stops (CLOCKS FLEW / TIME CHANGED) would fit 111 px (13.1 px on the shelf, Part 2's size), but the stops are the copywriter's hook punctuation, so that is a question for the copy desk, not a designer change.

## The universal safe box
Everything that must be read (title, HINDI tag, Ishu's face, IV-AI's screen face) sits inside **x 60-960, y 600-1320** of 1080x1920 (sources and surface table in `../../ep01-part1/cover/README.md`). Outside it: background, the two small pills (y 524-580), Ishu's body, and IV-AI's cable arm.

## Regression proof for Parts 1 and 2
`cover.html` is unchanged from git HEAD. Both earlier builds were re-run on 29 Nov: all six Part 1 PNGs and all six Part 2 PNGs matched their git HEAD sha256 byte for byte, and their build reports matched except the `built` timestamp (restored afterwards, so neither folder changed).

## Using the cover on YouTube
Custom Shorts thumbnails start with Partner Program channels. Until the channel is in YPP, hold the cover as the Short's **last 1 s** and pick that frame on mobile (see `../../ep01-part2/cover/README.md` and the ffmpeg line in `../../ep01-part1/cover/README.md`; use this folder's PNG). The copywriter suggests cover A for the YouTube frame, because B repeats the new YouTube title word for word (`TITLES.md` section 2). For Instagram Reels, upload A or B as the cover image before publishing.

## Rules kept
English (Roman script) only on screen; the tag is the Roman word HINDI. No Devanagari, no map outlines, no em dashes. Approved cast PNGs only (`cast-v3/page/assets/`); neither character is mirrored.
