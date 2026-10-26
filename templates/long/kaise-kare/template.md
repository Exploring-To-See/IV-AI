# Kaise Kare (long-video tutorial kit)

The 16:9 kit for Chai Pe AI's long videos: F1 "AI Video Banao", K1 "Kaise Kare" and the M1 masterclass (`productions/chai-pe-ai/CHANNEL.md`, sections 4, 5 and 8). Ishan's voice leads over his phone or laptop screen, his face appears as a short cameo, and Botu pops in from the corner with the beginner's question. It uses the channel look (section 7 and `brand/BRAND.md`): Paper background, Baloo 2 and Inter, Ink outlines, one Masala thing per frame, red only for warnings. Motion eases out with no bounce on text or UI. Only Botu lands with one damped bounce.

- Composition: `index.html` (HyperFrames, 1920×1080, 30 fps). One composition covers every beat. `mode` picks what renders: `demo` plays all six beats in a row (30.0 s with the defaults); `hook`, `chapter`, `phone`, `laptop`, `scam` or `end` renders that one beat from 0 s. A long video is a list of those segments (see "Assemble a 10 minute video").
- Preview: `preview-960x540.mp4` (the demo with placeholder art, no audio, 900 frames).
- Reference stills: `reference/still-hook-1.8s.jpg`, `still-phone-zoom-9.4s.jpg`, `still-botu-12.6s.jpg`, `still-endscreen-27.6s.jpg`, plus `reference/shorts-crop-sample.jpg` (a Shorts-safe phone segment cut to 1080×1920).
- Assembler: `tools/assemble.mjs` (renders a segment list, joins it, writes the `.srt` and the chapter list, lays the VO at −14 LUFS). Examples: `examples/episode-10min.example.json`, `examples/shorts-phone.vars.json`.
- Assets ship locally: fonts in `assets/fonts/` (OFL licences alongside), GSAP in `assets/vendor/`, Botu poses in `assets/botu/` (copies of `productions/chai-pe-ai/brand/botu/{thinking,surprised,pointing,wave}.svg`, 26 Oct 2026; copy again if the brand Botu changes). Nothing is fetched from a CDN.
- The placeholder phone and laptop apps are generic drawings ("AI Chat", "AI Video Maker"), with no third-party logos. Each carries a small "placeholder · …" note so nobody mistakes it for a real app.

## Format and beats (demo defaults)

Every time comes from the six beat lengths; the render length is their sum (the root has no fixed `data-duration`, so the timeline sets it, and the page writes it to `#root[data-computed-duration]`). Scenes dip through Paper between beats: the outgoing scene fades in 0.25 s (power2.in), the incoming one in 0.35 s (power4.out). The same dip happens at every segment boundary, so a joined episode cuts exactly like the demo.

| Beat | Demo time | On screen | Motion (what moves, ease, duration) |
|---|---|---|---|
| Hook card | 0 – 3.5 | Series pill, the big question (`*keyword*` gets a Masala underline), the FREE stamp, the "in 10 min" chip, the face-cameo slot with a name tag | On screen from frame 0. Whole card pushes in 1.0 → 1.035 (linear, the full beat). Face slot slides in 60 px (0.6 s, power4.out) at 0.15 s; FREE lands from 1.3× and −9° to 1× and −4° (0.3 s, power4.out) at 0.5 s; the chip slides 30 px (0.45 s) at 0.8 s; the underline draws left to right (0.5 s, power2.out) at 1.1 s; the name tag rises at 1.6 s |
| Chapter card | 3.5 – 6.0 | Masala disc with the step number, "STEP 2 / 5", the title, progress pills (done Ink, current Masala, next outlined) | A Masala wipe crosses the frame (in 0.3 s power3.in, out 0.45 s power4.out). Under it the disc scales 0.86 → 1 (0.45 s), the kicker and title rise 16 and 40 px (0.4 to 0.5 s, power4.out), the pills rise one by one 0.06 s apart. Slow push-in 1.0 → 1.03 |
| Phone screen | 6.0 – 15.0 | Phone mockup holding `phoneVideo` (or `phoneImage`, or the placeholder chat app), lower third, zoom callout, tap ripple | Phone rises 70 px (0.6 s, power4.out). Zoom: the camera moves the region (x %, y %) to the frame centre at the given scale (0.8 s, power3.inOut), holds, and returns (0.8 s). The callout slides in 30 px beside the zoomed phone, on the side with more room. Tap: white dot with Ink ring (0.12 s in, 0.3 s out) and two Masala rings expanding 0.4 → 2.4× while fading (0.65 s, power2.out, 0.16 s apart). Placeholder only: the prompt types itself after the tap (clip reveal, 1.2 s, linear) |
| Laptop screen | 15.0 – 21.0 | Laptop mockup holding `laptopVideo` (or image, or the placeholder web app), cursor, click ripple, callout, corner face bubble | Same rise, zoom and callout as the phone. The cursor glides to each click point (0.7 s, power3.inOut) and dips to 0.85× on the click. Face bubble scales 0.8 → 1 (0.4 s, power4.out) and back out (0.25 s). Placeholder only: the prompt types in, Generate turns Masala, a progress bar fills (1.6 s), three Botu thumbnails rise in |
| Scam alert | 21.0 – 24.0 | Ink background with faint red stripes; Paper card with a red border, a "SCAM ALERT" pill with a warning sign, the one-rule message, the source line; Botu (surprised) bottom right | Card rises 60 px (0.5 s, power4.out). The outer red glow pulses twice (0.3 s, sine.inOut, yoyo). Botu rises from below the frame with one damped bounce (0.42 s power3.out to −22 px, then 0.18 s settle) |
| End screen | 24.0 – 30.0 (set `endSeconds` 20 for an upload) | "Agla video dekho", two 16:9 video slots (720×405), the subscribe circle with a Masala ring, "Subscribe karo" + handle, Botu pointing at the circle | Heading rises (0.45 s), slots rise 0.12 s apart (0.5 s), circle scales 0.85 → 1 (0.45 s), text slides 30 px. Botu rises with one damped bounce, then sways ±3° (1.2 s, sine.inOut) for as long as the end screen runs, so 20 s never freezes |

**Overlays (any beat).** Times are seconds of the rendered file (the demo, or the segment being rendered).

| Overlay | Variable | Syntax | Look and motion |
|---|---|---|---|
| Burned-in captions | `captions` | `start-end text` items split by `\|`; `*word*` = Masala keyword | Baloo 2 ExtraBold 66 px, white, 6 px Ink outline (12 px stroke under the fill), centred band y 918–1038 (x 380–1540, clear of Botu's corner). Whole line fades up 10 px in 0.14 s, cuts out hard. On the end screen the band moves between the slots and the circle (one line, 52 px) |
| Lower third | `lowerThirds` | `start-end Name / Role` | Ink card at x 72, y 762, Masala accent bar. Slides in 40 px (0.45 s, power4.out), the bar grows up (0.35 s), out 0.25 s |
| Botu pop-up | `botuPops` | `start-end pose text`, pose = `thinking`, `surprised`, `wave` or `pointing` | Botu (330 px) rises from bottom right with one damped bounce; the speech bubble settles in from 0.92× (0.3 s, power4.out, no bounce); a slow ±2.5° sway while he holds; out 0.3 s |
| Face bubble | `faceBubble`, `faceBubbleFrom` | one `start-end` | 250 px circle bottom left with the face video (from `faceBubbleFrom` s into `faceVideo`) or a silhouette placeholder |
| Zooms + callouts | `phoneZooms`, `laptopZooms` | `start-end x y scale [callout text]` from the segment start, x and y in % of the screen | See phone beat. Keep scale 1.4 to 1.8; at least 2 s per zoom |
| Taps / clicks | `phoneTaps`, `laptopClicks` | `t x y` from the segment start, % of the screen | See phone and laptop beats |

**Pace.** The demo puts a new thing on screen every 1.5 to 3 s (zoom, tap, callout, Botu, beat change). In a long video keep that pattern interrupt every 2 to 4 s inside screen segments: a zoom, a tap, a callout, a Botu question or a face bubble. Ishan's own talking keeps the rest alive.

**Effects used** (`effects-playbook`): Ken Burns on still plates (the slow push-ins on the cards) and Karaoke captions with a highlighted keyword (one line at a time, keyword in Masala). The zoom to a screen region is the punch-in / reframe recipe from `hyperframes-keyframes` (a scale plus translate on a non-timed wrapper), not a playbook entry. Additions of mine with no reference behind them, to file as gaps: the tap and click ripple, the gliding cursor, the corner mascot pop-up with a speech bubble, the chapter wipe, and the end-screen slot layout.

## Variables

- **What to render:** `mode` (demo, hook, chapter, phone, laptop, scam, end), `segName` (output name in batch renders), `shortsSafe`.
- **Beat lengths (s):** `hookSeconds`, `chapterSeconds`, `phoneSeconds`, `laptopSeconds`, `scamSeconds`, `endSeconds`.
- **Hook:** `series`, `hookQuestion`, `hookFree`, `hookMinutes`, `faceVideo`, `faceImage`, `faceFrom`, `faceName`.
- **Chapter:** `chapterNum`, `chapterTotal`, `chapterKicker`, `chapterTitle` (titles longer than 12 characters shrink to fit).
- **Screens:** `phoneVideo`, `phoneImage`, `phoneFrom`, `phoneZooms`, `phoneTaps`, `laptopVideo`, `laptopImage`, `laptopFrom`, `laptopZooms`, `laptopClicks`.
- **Overlays:** `captions`, `lowerThirds`, `botuPops`, `faceBubble`, `faceBubbleFrom`.
- **Scam:** `scamTitle`, `scamText`, `scamSource`.
- **End screen:** `endTitle`, `endSubscribe`, `handle`, `endGuides`.
- **Brand tokens** (defaults are exactly CHANNEL.md section 7 / `brand/src/tokens.cjs`): `paper` #FFF4E0, `chai` #6B4226, `masala` #FF7A1A, `ink` #1E1A17, `sahi` #21A366, `aiRed` #E5484D. Steam (white 80 %) lives inside the Botu art.

A slot shows, in order: the video, else the image, else the drawn placeholder. All videos are muted: the sound of a long video is one VO track laid at assembly.

## How to fill it in

1. **Record.** Screen-record the phone (portrait; the slot is 348×754, about 9:19.5, cropped to cover) and the laptop (16:9, 1920×1080; the slot is 1066×600). Record the face cameo on the phone's front camera, vertical or square, in a quiet room (the slot is 500×660 and the bubble a 250 px circle, both cropped to cover). Record the VO on the phone mic. No paid TTS or voice cloning without asking (CHANNEL.md section 4).
2. **Check the facts.** Every app step is checked on a real phone that week ([VERIFY on phone] in the script). Say "FREE" in `hookFree` and in captions only after checking the free tier that week. Every scam card states one rule, and the real source (police, CERT-In, RBI or a named news report) goes in the description, which is what "Source: description mein" points to (CHANNEL.md section 10). No real people's faces other than Ishan's own cameo.
3. **Cut the VO and time the segments.** Put the files in `assets/<episode>/` (for example `assets/f1-ep01/phone-kahani.mp4`). Listen to the VO and note where each section starts; each segment's length is that section's length. Zoom, tap and caption times are seconds from the start of their segment.
4. **Find zoom and tap points.** Open the screen recording, pause on the moment, and read the point as % across and % down the screen (a phone's bottom text box is about `50 90`). Snapshot to check: `npx hyperframes@0.8.150 snapshot --at <t>` with that segment's variables in place.
5. **Write the episode file** (copy `examples/episode-10min.example.json`): `shared` holds what every segment uses (series, `faceVideo`, `chapterTotal`, handle); each segment sets `mode`, its length, its media and its own `captions`, `botuPops`, `lowerThirds`. Segments without a track get an empty one, so demo captions never leak in.

## Assemble a 10 minute video

A 10 minute F1 episode is about 14 segments: hook with face cameo (20 to 30 s), then for each of 5 steps a chapter card (2.5 s) and a phone or laptop segment (60 to 120 s), one scam card where it fits (8 to 10 s), a face-cameo outro (`hook` mode with an empty stamp and chip, 10 to 15 s), and the 20 s end screen. The example file adds up to 567.5 s (9 min 27 s).

PowerShell, from the repo root:

```powershell
cd templates/long/kaise-kare
$env:DO_NOT_TRACK=1; $env:HYPERFRAMES_NO_TELEMETRY=1

# 1. Check the composition (0 errors expected; see "Check notes")
npx hyperframes@0.8.150 check

# 2. Look at one segment before rendering the lot (540-wide preview first, house rule)
npx hyperframes@0.8.150 render --quality draft --variables-file examples/shorts-phone.vars.json --output renders/test/seg.mp4
ffmpeg -i renders/test/seg.mp4 -an -vf scale=960:540:flags=lanczos -c:v libx264 -crf 28 -pix_fmt yuv420p renders/test/seg-960.mp4

# 3. Dry run: writes renders/<name>/rows.json and prints every command and the chapter times
node tools/assemble.mjs examples/episode-10min.example.json --dry-run

# 4. Render all segments (one batch call), join them, write the .srt, chapters and the VO mix
node tools/assemble.mjs examples/episode-10min.example.json

# 5. Changed only the VO or the order? Reuse the rendered segments
node tools/assemble.mjs examples/episode-10min.example.json --skip-render

# 6. Check loudness on the final file (target -14 LUFS integrated, true peak at or below -1.5 dBTP)
ffmpeg -i renders/f1-ep01/f1-ep01.mp4 -af ebur128=peak=true -f null -
```

Outputs in `renders/<name>/`: `seg/*.mp4` (one per segment), `<name>-picture.mp4` (joined, silent), `<name>.mp4` (with the VO), `<name>.srt` (upload it as the caption file; times are offset by the real segment lengths), `<name>-chapters.txt` (paste into the description; first line is 00:00 and every chapter card starts one). YouTube asks for chapters to start at 00:00, at least three of them, each 10 s or longer [VERIFY in YouTube Studio help]. `quality` in the episode file is `looks` by default; use `draft` while iterating and `delivery` for the upload, and render the full episode only after the 960×540 preview is approved.

Render time on this cloud container was about 16 frames a second at 1080p draft (the 30 s demo rendered in about a minute), so a 10 minute episode is in the order of 20 minutes on a similar machine; Ishan's PC may differ.

**End screen in YouTube Studio.** YouTube end screens run for the last 5 to 20 s of a video [VERIFY in YouTube Studio]. Render the end segment with `endSeconds` 20 and `endGuides` false (the slots stay as soft framed boxes and the "Video 1 / Video 2 / Subscribe" labels go). In Studio, add two video elements over the two boxes and the subscribe element over the circle, then check the preview: YouTube draws its own thumbnails and avatar on top, so nothing important sits inside the boxes.

## Shorts from the long video (1080×1920)

Shorts come from the phone segments. Set `shortsSafe` true and render that moment as its own segment at 4K: the phone moves into the centre 9:16 column (x 656–1264 at 1080p) at 0.62 scale, Botu pops in on its left, the captions move to the band under it (y 628–780 at 1080p, which is 58 to 72 % down the Short, clear of the bottom UI), and the lower third, callouts and face bubble are switched off. Then crop the column and downscale, so the text stays sharp:

```powershell
npx hyperframes@0.8.150 render --quality delivery --resolution landscape-4k --variables-file examples/shorts-phone.vars.json --output renders/shorts/short-4k.mp4
ffmpeg -i renders/shorts/short-4k.mp4 -vf "crop=1216:2160:1312:0,scale=1080:1920:flags=lanczos,setsar=1" -c:v libx264 -crf 18 -pix_fmt yuv420p renders/shorts/short-1080x1920.mp4
```

Crop rules:

- The column is 1216×2160 at 4K starting at x 1312 (608×1080 at 1080p, x 656). 1216:2160 is within 0.1 % of 9:16; the scale to 1080×1920 absorbs it.
- Cut from **phone segments** rendered with `shortsSafe`. Laptop segments work only while a zoom is held (the zoom centres the region in the column) and with `captions` empty; add vertical captions afterwards or use a reel template instead.
- The hook card, chapter card, scam card and end screen are 16:9 layouts and do not crop. Give each Short its own first 1 to 2 s (a reel template from `templates/reels/`, or a Botu line) and its own end.
- The 4K render took about 3 minutes for 9 s here (it falls back to slower screenshot capture), so render only the moments you cut.
- Add the VO slice for that moment with the same loudness target before posting.

## Check notes (26 Oct 2026)

- `hyperframes check` passes: 0 lint errors, 0 runtime, 0 layout errors, 0 motion findings. Warnings that stay, on purpose:
  - `media_variable_src_no_fallback` (4): the video slots have no fallback `src`, because blank means "show the image or the placeholder". Renders with a `faceVideo` / `phoneVideo` / `laptopVideo` value were tested (a test clip played inside the phone in the Shorts sample).
  - `composition_file_too_large`: one monolithic file, like the reel templates.
  - Contrast on caption keywords (Masala on Paper, 2.35:1): the auditor does not see the 6 px Ink outline the brand specifies; on screen the outlined keyword reads clearly.
  - Info only: the FREE stamp's descender space, the silhouette placeholder clipped by its slot, end-screen captions placed above their default band.
- Lessons from the build: a `fromTo` that starts visible (the tap rings) needs `immediateRender: false` or it shows from frame 0; moving a cursor with `left`/`top` is a lint error (`gsap_non_transform_motion`), so it moves on `x`/`y`; a static CSS transform on a wrapper and a GSAP tween on the same wrapper fight, so layout transforms sit on `.lay` and GSAP animates the device inside it; four blank video slots with the same authored start trip `duplicate_media_discovery_risk`, so each has its own authored start; a video's `data-start` and `data-duration` can be set from a variable at load (the root length then comes from the timeline when the root has no `data-duration`); an unused `<video>` with no source makes the renderer wait 45 s for it (`media_readiness_timeout`), so blank slots are removed from the page at load; and with a timeline-driven length, any tween that runs past the last beat lengthens the video (the first demo render was 909 frames), so the built timeline is played through one tween of exactly the beat total.
