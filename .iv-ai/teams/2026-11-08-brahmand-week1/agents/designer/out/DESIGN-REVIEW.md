# T6 design review: Week 1 covers, thumbnails, banner, profile picture, highlight (v2 → v3)

Designer, team 2026-11-08-brahmand-week1, 8 to 9 Nov 2026. Nothing here is public. `launch/kit-v2/out/` was not touched; every new file is in this folder.

**See it:** `before-after.jpg` (or the phone-scrollable `before-after.html`) shows every asset before and after at the size a viewer sees it. The images are true Lanczos downscales:
- covers at 390 px wide;
- the profile grid on a 390 px phone;
- thumbnails at 320 px and at 168 × 94;
- the profile picture at 110 and 32 px;
- the highlight at 64 px;
- the banner's phone safe area at 390 px.

**Method.** Skills: `style-library` (S11, S12), `thumbnail-design` (CLICK), `impeccable` (critique and craft floor) and `effects-playbook` (tone map: calm explainer, so no new effects on stills). Inputs: `brand/BRAND.md`, the creator study (`research/creators/brahmand-copy-and-avoid.md`) and my memory file.

> ⚠️ DEGRADED: single-context (impeccable's critique wants two isolated sub-agents and its `impeccable` launcher/detector; the launcher binary is not in `plugins/design-kit/skills/impeccable/scripts/`, and a team specialist may not spawn agents). Its web heuristics (Nielsen, states, hover) do not apply to fixed 1080×1920 stills. I used its design-specificity verdict, P0 to P3 severities and craft-floor checks (contrast, depth, one authored moment, no system display face), plus the brief's five checks.

Words are not mine. All words come from the T4 strategist's final table (`social-strategist/out/PACKAGING.md` section 2, 9 Nov). They live in `cover-words.json`.

---

## 1. Scores (0 to 2 each; 10 = best)

The five criteria are the brief's checks:

| Code | Check |
|---|---|
| **Leg** | Legible at 390 px (covers) or 168 px (thumbnails) |
| **Foc** | One focal point |
| **Mar** | One Marigold element |
| **Crop** | Text inside the 3:4 grid crop and the Shorts text-safe box |
| **Lane** | The open lane: an illustrated character, not "black space with yellow words" |

### Reel covers (1080 × 1920)

| Cover | v2 Leg | Foc | Mar | Crop | Lane | **v2** | v3 Leg | Foc | Mar | Crop | Lane | **v3** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Teaser (Meet IV-AI) | 2 | 2 | 0 | 1 | 2 | **7** | 2 | 2 | 2 | 2 | 2 | **10** |
| Trailer | 2 | 1 | 0 | 1 | 1 | **5** | 2 | 1 | 1 | 2 | 2 | **8** |
| Reel 1 GPS | 2 | 1 | 0 | 1 | 1 | **5** | 2 | 1 | 2 | 2 | 2 | **9** |
| Reel 2 clocks | 2 | 1 | 0 | 1 | 1 | **5** | 2 | 1 | 2 | 2 | 2 | **9** |
| Reel 3 muons | 2 | 1 | 0 | 1 | 0 | **4** | 2 | 2 | 2 | 2 | 2 | **10** |
| Reel 4 head/feet | 2 | 0 | 0 | 1 | 1 | **4** | 2 | 2 | 2 | 2 | 2 | **10** |
| Reel 5 black hole | 2 | 2 | 0 | 1 | 1 | **6** | 2 | 1 | 2 | 2 | 2 | **9** |
| Reel 6 ISS | 2 | 1 | 0 | 1 | 0 | **4** | 2 | 1 | 2 | 2 | 2 | **9** |
| Reel 7 past | 2 | 1 | 0 | 1 | 0 | **4** | 2 | 2 | 2 | 2 | 2 | **10** |

Notes on the scores:
- **v2 "Mar" is 0 everywhere.** Each v2 cover has a Marigold chip and a Marigold word, plus a Marigold glow around IV-AI.
- **v2 "Crop" is 1.** The words were inside the 3:4 crop. But the text box ran to x 990, under the Shorts action rail (x > 940), and the brand line (28 px, about 10 px on a phone) was noise.
- **v3 trailer "Mar" is 1.** The plate is a gold pocket watch, so the Marigold word competes with plate colour.
- **v3 "Foc" is 1 where the plate's subject competes with IV-AI:** the plane, the black hole, the Dragon and the phone. These are deliberate two-tier frames (character above, world below), but not single-focus.

### Long-video thumbnails (1280 × 720), CLICK

The words and the plate pairings changed (T4, section 1.3), so v2 → v3 is a new set:
- v2 A → v3 C (black hole);
- v2 B → v3 B (Earth at night);
- v2 C → v3 A (pocket watch).

CLICK columns:

| Code | Check |
|---|---|
| **Promise** | The words don't repeat the title |
| **Focal** | One focal point |
| **Emotion** | IV-AI's face fits the promise |
| **Contrast/text** | 0 to 4 words, one Marigold word, legible at 168 px |
| **Safe** | The timestamp corner (x > 1060, y > 600) stays clear |

| Thumbnail | Promise | Focal | Emotion | Contrast/text | Safe | **Total** |
|---|---|---|---|---|---|---|
| v2 A "IS TIME TRAVEL REAL?" | 0: a question that repeats its title | 1 | 1 | 1: two Marigold elements | 0: IV-AI in the timestamp corner (art to x 1169, y 661) | **3** |
| v2 B "YOU TIME TRAVEL EVERY DAY" | 0: repeats its title and Reel 1's cover | 1 | 1 | 1: 5 words, two Marigold | 2 | **5** |
| v2 C "TIME BENDS" | 1 | 1 | 1 | 1: two Marigold | 2 | **6** |
| **v3 A "FUTURE: YES. PAST: ?"** (control, pocket watch) | 2 | 1 | 2 (think) | 1: Marigold on a gold plate; title 110 px = 14 px at 168 | 2 | **8** |
| **v3 B "TIME BENDS"** (New Delhi from the ISS) | 2 | 2 | 1 (talk) | 2: 150 px = 20 px at 168 | 2 | **9** |
| **v3 C "36 MIN YOUNGER"** + "NASA's calculation" (black hole) | 2 | 1 | 2 (surprised) | 2: 140 px = 18 px at 168 | 2 | **9** |

### Channel assets

| Asset | v2 | v3 | Why |
|---|---|---|---|
| YouTube banner | **5**/10 | **10**/10 | v2 used the Devanagari ब्रह्मांड wordmark (P1: Ishan's 27 Oct rule, Roman script only; the decided wordmark is "IV-AI over BRAHMAND", `cast-v3/page/logo/`) and had three Marigold elements. v3 uses `cast-v3/page/logo/wordmark.png`, keeps the IV-AI line as the one Marigold element and makes the pill Panel. All text is inside the 1546 × 423 safe area (checked). |
| Profile picture (800) and watermark (150) | **6** | **9** | At 32 px (comments), v2's face was a dot inside a gold blob. v3 crops in so the screen face fills about 30% of the circle; it reads as a smiling face at 32 px. The watermark is still square with a Night corner, as in v2 (P3). |
| "Start here" highlight | **5** | **9** | v2 had a 420 px ring with a 16 px stroke; the other three covers use a 600 px ring with a 10 px stroke at (540, 960), so the row looked mismatched. v3 matches them exactly (measured from `2-time.png`), with IV-AI larger inside. |
| Instagram profile preview | **5** | **9** | v2 read as 9 near-identical dark tiles with black bottoms. v3 alternates real blue clouds, violet airglow, the galaxy and the gold watch. |

**Design specificity verdict (impeccable).**
- **v2:** competent but category-interchangeable. Its lower 40% was a black band with yellow caps: the S12 "Sleep Over It" look the creator study says two channels already own. IV-AI was a 300 px sticker.
- **v3 is specific to this channel.** Ishan's IV-AI, large, wears the episode's log number on its own screen. Real NASA photos of India from orbit, the Ax-4 Dragon and Andromeda replace three of the most generic AI plates.

---

## 2. Issues found in v2

| P | Issue | Fixed in v3 by |
|---|---|---|
| P1 | Two or three Marigold elements per frame (chip, word, IV-AI glow; banner: label, planet, pill) | Chips and pills are Panel/Line with Starlight text. IV-AI's glow is a cool rim (`#9FB4FF` at 22%, the BRAND.md v2 rim token). The twist word is the one Marigold element. |
| P1 | Lower 40% of every cover a near-black band: the S12 "black space + yellow words" look the creator study says to avoid | A lighter scrim (0 → .62 at 62% → .74 → .6). The plate shows below the words, so the grid shows the world, not a black stripe. |
| P1 | IV-AI tiny (250 to 330 px; about 90 px on a phone), so the open lane (character-led illustration) was barely used | IV-AI at 540 to 900 px, upper middle (48 to 74% of the frame width once margins are removed), with a mood face per story on the teaser and trailer |
| P1 | Banner wordmark in Devanagari (breaks the Roman-only rule; differs from the decided wordmark) | `cast-v3/page/logo/wordmark.png` |
| P1 | Thumbnail A: IV-AI inside YouTube's timestamp corner; thumbnails A and B repeated their titles; B repeated Reel 1's cover | IV-AI placed and checked outside x > 1060, y > 600. T4's new words and pairings. |
| P2 | Covers' text box ran to x 990, under the Shorts action rail | Text box x 80 to 940, y 280 to 1440 |
| P2 | Generic AI plates where the story has a real image: R3 (glowing rings round Earth), R6 (a white rocket streak; the Reel opens on the ISS over India), R7 (a clock over a European-looking city; the Reel is set in Ladakh) | Real NASA photos (section 4). R4's cluttered lab is blurred 3 px to sit behind IV-AI. |
| P2 | Brand line "IV-AI BRAHMAND · SPACE, IN HINDI" at 28 px = about 10 px on a phone | Removed. The profile header already says it. |
| P2 | Thumbnails B and C were 1080×1920 portrait plates upscaled 1.19× to 1280 wide | B now uses a native landscape NASA photo |
| P3 | "Start here" ring style differs from the other three highlights | Matched |
| P3 | Profile face illegible at 32 px | Tighter crop |

---

## 3. What changed and why (`build.cjs`, a copy of `kit-v2/src/build.cjs`)

1. **Words come from one table**, `cover-words.json`, holding T4's final words. Set `WORDS=<file>` to render another table without touching layout.
   - `<em>` marks the Marigold word.
   - `sub` adds a source credit line (R5 and thumbnail C: "NASA's calculation").
   - `lines` and `stretch` (Anek's width axis) let a long line stay large. R7 uses `stretch: 86`, so "2.5 MILLION-YEAR-OLD" sits at 80 px instead of 66 px. Its non-breaking space and hyphens keep "2.5" from orphaning.
2. **Producer's frame-0 rule (T7 rev 2).** The cover = video frame 0 + the hook card.
   - IV-AI (Ishan's render, `cast-final/ivai/stills/<pose>.png`) sits in the upper middle.
   - On Reel covers, **"LOG" and the number are drawn by code on IV-AI's screen.** The screen ellipse is measured at centre (680, 608), radii 128 × 134 in the 1254 px still. The number is 56 to 58 px = 20 to 21 px on a phone. The text has the screen's own glow, and the separate chip is dropped.
   - The words are at the bottom; the plate's subject sits in the band between.
   - The producer can reuse `ivaiImg()` and `screenHTML()` so frame 0 matches pixel for pixel.
   - Teaser and trailer keep IV-AI's face and their chips (no log number).
3. **One Marigold element.** Chips are Panel with a Line border and Starlight text. IV-AI's Marigold glow is replaced by a cool rim. Banner pill: Panel.
4. **Scrim** lighter and only where the words are. The text has a two-layer Abyss shadow.
5. **Real NASA photos** on the teaser, R3, R6, R7 and thumbnail B. Each has a credit line written into the image (22 px, y 1700, outside the grid crop) and is listed in section 4.
6. **Thumbnails.**
   - New words and plate pairings from T4.
   - "IN HINDI" chip under the words: the creator study's language tag, in Roman per Ishan's rule; Panel, not Marigold.
   - IV-AI kept out of the timestamp corner and the bottom edge.
   - A thin Abyss stroke on the words, for 168 px.
7. **Banner:** approved Roman wordmark, deeper left shade (the "AND" sat on Saturn's lit side), the one Marigold element.
8. **Profile picture / watermark:** tighter crop on the screen face; the Marigold ring stays.
9. **Highlight:** "Start here" v3, matching the other three covers' ring.
10. **Checks built in.** Each run writes `render/check-report.json`. Chromium sometimes failed to capture frames holding several large photos, so each shot now decodes its images first and retries up to 4 times on a fresh page.

Run (PowerShell or bash), from `productions/brahmand`:
```
node ../../.iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/build.cjs
```
Then from the repo root:
```
python .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/tools/previews.py productions/brahmand/launch/kit-v2/out .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/render .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/render/preview
node .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/tools/sheet.cjs
```
About 20 s for the build.

---

## 4. NASA images used (each download in its own folder)

Licence basis: **NASA Images and Media Usage Guidelines**, read on 9 Nov 2026 at nasa.gov/nasa-brand-center/images-and-media/. They say:
- NASA content "generally [is] not subject to copyright in the United States";
- content "used in a factual manner that does not imply endorsement may be used without needing explicit permission";
- "NASA should be acknowledged as the source";
- the NASA insignia and logotype are protected (none is used here);
- media with an identifiable person may need that person's permission for commercial use. None of these photos shows a person.

Descriptions below are quoted from each image's NASA record (`record.json` in its folder).

| Folder (`out/`) | NASA id | What it shows (NASA record) | Used on | Credit written in image |
|---|---|---|---|---|
| `nasa-iss074e0759993/` | iss074e0759993 | ISS "soaring 262 miles above southern India", atmospheric glow, stars, the Prichal module (21 Jun 2026); record credit "NASA/Chris Williams" | Teaser | Earth from the ISS, over southern India. Photo: NASA |
| `nasa-iss073e0982679/` | iss073e0982679 | Milky Way above "a bright orange-yellow airglow" over the east coast of Africa (25 Oct 2025) | Reel 3 | Airglow and the Milky Way from the ISS. Photo: NASA |
| `nasa-iss073e0249492/` | iss073e0249492 | "The SpaceX Dragon spacecraft carrying the Axiom Mission 4 (Ax-4) crew ... approaches the International Space Station" (26 Jun 2025); the record names Pilot Shubhanshu Shukla among the crew; no one is visible | Reel 6 | The Ax-4 Dragon approaching the ISS, 26 June 2025. Photo: NASA |
| `nasa-PIA04921/` | PIA04921 | Andromeda (M31) by NASA's Galaxy Evolution Explorer (GALEX), ultraviolet; record credit "NASA/JPL/California Institute of Technology" | Reel 7 | The Andromeda galaxy in ultraviolet (GALEX). Image: NASA/JPL-Caltech |
| `nasa-iss073e0685684/` | iss073e0685684 | "the city lights of New Delhi, India ... below Earth's atmospheric glow and at the edge of the Himalayas" (21 Aug 2025); rotated 180° so the sky is up | Thumbnail B | New Delhi from the ISS. Photo: NASA |

Licence notes:
- **NASA records.** Source URLs are `https://images.nasa.gov/details/<id>`; originals come from `images-assets.nasa.gov/image/<id>/<id>~orig.jpg`.
- **JPL page.** JPL's own image-use policy page refused the automated read (403), so it is unread. PIA04921 is used under the NASA guidelines above, from NASA's library.
- **Edits.** Cropped and graded (brightness/saturation); thumbnail B is rotated. Say "cropped" if a credit line in a description lists changes.
- **Repo size.** Each folder has `-orig.jpg` (8256 px, 52 MB together), `-4000.jpg` (the build reads these, 18 MB) and `record.json`. **Commit only `-4000.jpg` and `record.json`.**

---

## 5. How the checks were done (`render/check-report.json`)

After layout, each page's boxes are measured with `getBoundingClientRect` in Chromium, at the real canvas size.

### Covers

Every cover passes:
- `insideGridCrop`: the words block is inside y 240 to 1680;
- `insideShortsTextSafe`: inside x 80 to 940, y 280 to 1440;
- `textOverlapsIvai` is false: the block does not touch IV-AI's art box, from the alpha bounds measured on the stills (x 47 to 1207, y 136 to 1008 of 1254);
- `ivaiUpperMiddle`: the art centre is at x 360 to 720, top ≥ 240, bottom ≤ 960.

Words blocks (y range) and title sizes at the real 1080 canvas:

| Cover | Block y | Title |
|---|---|---|
| Teaser | 1088 to 1440 | 176 px |
| Trailer | 1116 to 1440 | 116 px |
| Reel 1 | 1231 to 1440 | 110 px |
| Reel 2 | 1250 to 1440 | 100 px |
| Reel 3 | 1239 to 1440 | 106 px |
| Reel 4 | 1265 to 1440 | 92 px |
| Reel 5 | 1142 to 1440 | 114 px |
| Reel 6 | 1250 to 1440 | 100 px |
| Reel 7 | 1288 to 1440 | 80 px |

At 390 px that is 63.6, 41.9, 39.7, 36.1, 38.3, 33.2, 41.2, 36.1 and 28.9 px cap height. The smallest is R7 at 29 px, still large.

### Thumbnails

- Title 110 / 150 / 140 px = 14.4 / 19.7 / 18.4 px at 168 × 94.
- IV-AI's art is clear of the timestamp corner and of the title and chip boxes.
- IV-AI's art stays inside the frame (bottom ≤ 695).

### Banner

All three text boxes are inside the 1546 × 423 safe area.

### Eyes

The contact sheet at real viewing sizes, looked at after every change.

---

## 6. Open points

1. **"Shukla" on the R6 cover.** The orchestrator relayed "No Hawking or Shukla in any cover". I read it as *no likeness* (no face, no AI likeness), which v3 keeps: the Dragon photo shows no one. T4's final words do name him: "HIGHER UP. YET SHUKLA AGED LESS". If the rule also bans the name, R6 is a one-line edit in `cover-words.json` (T1's "Higher up. Yet he aged less" rendered at 124 px in the earlier layout; rerun the build to confirm).
2. **Frame 0 must use the same plates.** Teaser, R3, R6 and R7 now use NASA photos that are not in the Reels' current shot lists:
   - R6 does open on the ISS over India;
   - R7 opens on a Ladakh sky, and Andromeda arrives at beat 7.

   Either the producer opens those Reels on these plates (with the credit), or I swap the covers back to their frame-0 plates.
3. **IV-AI's face on Reel covers.** The LOG screen replaces the face on R1 to R7 (producer rule), so the emotion beat CLICK values is lost there. It is kept on the teaser, trailer and all thumbnails.
4. **Thumbnail A** (the control) has the weakest contrast: a Marigold word on a gold-watch plate. If Test & Compare is close, darken the plate further.
5. **Docs.** `brand/BRAND.md` still shows the Devanagari wordmark on the banner; update it when these files replace kit v2.
6. **Watermark** is square with a Night background (unchanged from v2). A transparent round version is a P3 follow-up.

## 7. Files

- `build.cjs`: the v3 build.
- `build-v2-original.cjs`: an untouched copy of kit-v2's script, for the diff.
- `cover-words.json`: the words.
- `render/`: 9 covers, 3 thumbnails (renamed to the new words):
  - `thumb-a-future-yes-past`
  - `thumb-b-time-bends`
  - `thumb-c-36-min-younger`
- `render/` also has the banner, `profile-picture-800.png`, `youtube-watermark-150.png`, `highlight-1-start-here-v3.jpg`, `instagram-profile-preview.jpg` and `check-report.json`.
- `render/preview/{before,after}/`: the true-size previews.
- `before-after.jpg` and `before-after.html`: the contact sheet.
- `tools/previews.py` and `tools/sheet.cjs`: build the previews and the contact sheet.
- `nasa-<id>/`: the NASA downloads.
