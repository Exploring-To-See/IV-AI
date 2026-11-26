# Ep 01 Part 2 cover: A/B pair ("A moving clock runs slow")

Designer desk, Fri 27 Nov 2026. Nothing here is posted; Ishan says go first. Titles and the Instagram test plan are in `TITLES.md` (copywriter desk).

## Files
| File | What it is |
|---|---|
| `build.mjs` | One command that renders everything below. It does not fork the template: it loads Part 1's `../../ep01-part1/cover/cover.html` with Part 2's URL params. |
| `cover-a-540x960.png`, `cover-b-540x960.png` | House-rule previews, rendered first (half scale). |
| `cover-a-1080x1920.png` | Cover A, the mechanism named: A MOVING CLOCK RUNS **SLOW**. |
| `cover-b-1080x1920.png` | Cover B, the time claim, time word first: TIME IS **NOT THE SAME** FOR EVERYONE. |
| `cover-a-guide.png` | Cover A with the surface guides drawn on it. |
| `surfaces-check.png` | Before (no Part 2 cover), Part 1 A as the style reference, and A and B at the size each surface uses: Shorts shelf 3:2 at 200 px, Instagram grid 3:4 at 128 px, Shorts player 9:16 at 390 px with the UI shaded, and a 390 px wide phone showing A and B on the shelf and the grid. |
| `build-report.json` | Title px, boxes of the title lines, accent word, tag and both faces, the safe-box pass flag, a tag-collision check, an eye-line check, the A/B pixel-diff box and the sha256 of cover A rendered twice. |
| `TITLES.md` | Copywriter desk: titles, captions and the Instagram A/B plan. |

## Command (PowerShell or bash, from the repo root)
```
node productions/brahmand/parts/ep01-part2/cover/build.mjs
```
Uses the Playwright already pinned in `productions/brahmand/brand/src` and the static server in `cast-v2/src/util.mjs`. No network, no paid calls, no image models. About 4 s.

## What A and B share, and what differs
- **Shared:** layout, background (`bg-portrait-deep`), cast pose, pills (TIME TRAVEL, PART 2 / 7), the HINDI tag and its spot, and the title size. Both titles are fitted, then locked to the smaller size (111 px; A alone would fit 130 px).
- **Differs:** the words only. The pixel diff of the two 1080x1920 PNGs is confined to x 60-949, y 599-892, the title block.
- **Cast:** `ishu-think` (not mirrored: kada on his right wrist, watch on his left) looks up and to the viewer's right, straight at the accent word: SLOW on A's last line, NOT THE SAME on B's middle line. `ivai-present` is the probe that knows, smiling.
- **One accent each,** and it names the stake (LEARNINGS 22 Nov). On B it is the phrase NOT THE SAME, not TIME. TIME still leads the read as the first word. NOT THE SAME is the stake, and it is where Ishu is looking.

## Changes from the default brief, and why
- **HINDI tag moved** from Part 1's spot (right of title line 2, y 748-830) to the gap between the two faces (x 425-651, y 1210-1292). B's third line, FOR EVERYONE, runs to x 946 at y 814-914, so in Part 1's spot the pill covered "YONE". The new spot stays inside the safe box and clear of every title line and both faces. `cover.html` gained two optional params, `tagx` and `tagy`; unset, Part 1 renders byte-identical (all six Part 1 PNGs re-built and matched git HEAD, 27 Nov).
- **Words kept.** B's longest line sets the size at 111 px: cap height 71 px, which is 13.1 px on the 200 px shelf, 8.4 px on the 128 px grid and 25.6 px in the 390 px player. Part 1 had 15.4 / 9.8 / 30. B still reads at shelf size on the surfaces sheet, so no check forced a word change.

## The universal safe box
Everything that must be read (title, HINDI tag, Ishu's face, IV-AI's screen face) sits inside **x 60-960, y 600-1320** of 1080x1920 (sources and surface table in `../../ep01-part1/cover/README.md`). Outside it: background, the two small pills (y 524-580), Ishu's body, and IV-AI's cable arm.

## Using the cover on YouTube
Custom Shorts thumbnails start with Partner Program channels. In desktop Studio, Shorts offer 3 suggested frames; on mobile you can pick any frame (blog.youtube, 24 Jul 2026: blog.youtube/news-and-events/youtube-studio-custom-thumbnail-updates/). Until the channel is in YPP, hold the cover as the Short's **last 1 s** and pick that frame on mobile. Use the same ffmpeg line as Part 1 (`../../ep01-part1/cover/README.md`), with this folder's PNG. For Instagram Reels, upload A or B as the cover image before publishing.

## Rules kept
English (Roman script) only on screen; the tag is the Roman word HINDI. No Devanagari, no map outlines, no em dashes. Approved cast PNGs only (`cast-v3/page/assets/`); neither character is mirrored.
