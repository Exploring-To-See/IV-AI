# Ep 01 Part 1 cover: A/B pair built for every surface

Designer desk, 5 Nov 2026. Nothing here is posted; Ishan says go first.

## Files
| File | What it is |
|---|---|
| `cover.html` | The template. URL-editable: `text` (use `\|` for line breaks), `key` (comma list of marigold words), `tag` (default HINDI), `series`, `part`, `bg`, `ishu`, `ivai`, `size` (lock the title px), `guide=1`, `noextras=1`. Derived from `cast-v3/page/reel-cover/reel-cover.html`. |
| `build.mjs` | One command that renders everything below. |
| `cover-a-1080x1920.png` | Cover A, mystery: THE PARTY **NOBODY** CAME TO. |
| `cover-b-1080x1920.png` | Cover B, topic named: A PARTY FOR **TIME TRAVELLERS**. |
| `cover-a-540x960.png`, `cover-b-540x960.png` | House-rule previews at 540x960. |
| `cover-a-guide.png` | Cover A with the surface guides drawn on it. |
| `surfaces-check.png` | Before (the old reel cover) and after A and B, shown at the size each surface really uses. |
| `build-report.json` | Title size per surface, the boxes of the title, tag and both faces, a pass flag for the safe box, and the two sha256 hashes of cover A rendered twice. |
| `TITLES.md` | Copywriter desk: titles and the Instagram A/B plan (cover B pairs with its caption B). |

A and B share layout, characters, pose (both surprised) and background. Only the words change (pixel diff of the two PNGs is confined to x 60-949, y 599-937, the title block). Both titles are locked to the same size (129 px).

## Command (PowerShell or bash, from the repo root)
```
node productions/brahmand/parts/ep01-part1/cover/build.mjs
```
Uses the Playwright already pinned in `productions/brahmand/brand/src` and the static server in `cast-v2/src/util.mjs`, so `/brand/fonts/` resolves. No network, no paid calls. About 3 s.

## The universal safe box
Everything that must be read or recognised (title, HINDI pill, Ishu's face, IV-AI's screen face) sits inside **x 60-960, y 600-1320** of the 1080x1920 frame. It is the overlap of:

| Surface | Area of the 1080x1920 cover that shows | Source |
|---|---|---|
| YouTube Shorts in channel grid, search, home | centre 3:2 band, 1080x720, y 600-1320 | Relevant Audience, 31 Jul 2026 |
| YouTube Shorts player UI | keep text and faces inside about x 60-960, y 380-1540 (margins top 380, bottom 380, left 60, right 120) | vidIQ |
| Instagram profile grid | centre 3:4, 1080x1440, y 240-1680 | Planoly, Jan 2025 |

Outside the box: background, and the optional TIME TRAVEL and PART 1 / 7 pills (y 524-580). Nothing there is needed.

Other platform facts:
- Test & Compare (A/B) does not run on Shorts (YouTube Help, support.google.com/youtube/answer/16391400). So the A/B runs on Instagram (see `TITLES.md`); YouTube gets one cover.
- Custom Shorts thumbnails rolled out 25 Jul 2026 for Partner Program channels first (PPC Land, 26 Jul 2026). A new channel picks a frame from the video.

## Using the cover on YouTube before YPP
The Short has to contain the cover as a frame (vidIQ, updated 5 Jun 2026). Hold it as the **last 1 s** of the Short, then in Studio pick that frame with the thumbnail frame selector. The last frame (not the first) keeps the hook as the first thing viewers see, and a 1 s still at the end loops cleanly back into the start.

Append it after the render (tested on a 30 fps test clip; match the Part's fps):
```
ffmpeg -i part1.mp4 -loop 1 -t 1 -i productions/brahmand/parts/ep01-part1/cover/cover-a-1080x1920.png -f lavfi -t 1 -i anullsrc=r=48000:cl=stereo -filter_complex "[0:v]fps=30,setsar=1,format=yuv420p[v];[1:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p[c];[0:a]aresample=48000[a0];[v][a0][c][2:a]concat=n=2:v=1:a=1[outv][outa]" -map "[outv]" -map "[outa]" -c:v libx264 -crf 18 -c:a aac part1-with-cover.mp4
```
Or add the PNG as a 1 s final clip in the Part's HyperFrames composition. Once the channel is in YPP, upload `cover-a-1080x1920.png` as the Shorts thumbnail directly. For Instagram Reels, upload A or B as the cover image.

## Rules kept
English (Roman script) only on screen; the tag is the Roman word HINDI. Approved cast PNGs only (`cast-v3/page/assets/`). Ishu is not mirrored, so the kada stays on his right wrist and the watch on his left (`cast-v3/LIKENESS.md`); the old reel cover mirrored him and swapped them. No map outlines.
