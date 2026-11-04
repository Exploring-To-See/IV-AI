# Brahmand cast v2 and channel page: for Ishan's approval (T23)

Ishan, 27 Oct 2026: "Before making any further videos, first get the characters design, Brahmand page design, etc. confirmed by me... we need English text on screen... the space character that came and said 'Tara' will be IV-AI, and Tara will be a man, i.e. Ishu (rebuild as a cartoon character based on the image uploaded). Render cartoon options fit for the series and share with me."

**Look first:** `APPROVAL-SHEET.png` (one tall sheet: IV-AI, the four Ishu options side by side, the comparison, the likeness dials, every page design, the choices). Stills only, no video. Everything on screen is English (Roman script); no Devanagari in any file here. Nothing is public.

**Ishan's photo has not arrived in this session.** Every Ishu is a neutral designed face, not a portrait of Ishan. The likeness pass is a change of parameters, not a redraw (section 4).

## 1. What Ishan decides

| # | Choice | Options | Our pick |
|---|---|---|---|
| 1 | **Ishu style** | **A** lit painted 2D · **B** stylised 3D toy · **C** flat vector · **D** comic line | **B** (reasons in section 3); runner-up A |
| 2 | **Palette** | keep the teal overshirt + marigold tee + indigo jeans (carried from the brand), or change | keep |
| 3 | **Wordmark** | BRAHMAND (Latin, Anek 800 wide) with the planet-and-orbit mark, as shown, or ask for alternatives | as shown |
| 4 | **Tagline** | "The universe, told as a story" (English) or a Roman Hinglish line such as "Brahmand ko samjho, kahani ki tarah" | English |
| 5 | **Thumbnail look** | A: question + Saturn ("TIME TRAVEL: REAL?") · B: statement + black hole ("TIME RUNS SLOWER HERE"); A/B both | A/B both |
| 6 | **Profile picture** | the planet mark (shown) or IV-AI's face (`ivai/icon/`) | planet mark |
| 7 | **Photo** | send one clear front photo (and a side one if possible) for the likeness pass | needed |
| 8 | **Handles** | `@BrahmandHindi` / `@brahmand.hindi` appear in the mocks but are **not checked** (CHANNEL.md section 2) | check before printing |

## 2. IV-AI (`ivai/`, sheet `ivai/IVAI-SHEET.png`)

The probe from the style frame, unchanged in spirit and built from the same code (`src/three/ivai.js` follows `style-frame/scene.js`): crinkled gold foil (seeded Voronoi normal map, metalness 1, reflecting the scene), round screen face, dented dish on three struts, one good panel, one broken taped stub, boom arm with a gripper, riveted patch, scorch. Lit with the style frame's own sky shader, Saturn shaders, key Sun, warm Saturn bounce, cool rim and bloom (`src/three/cosmos.js` is lifted unchanged from `scene.js`).

New: the name **IV-AI** and a sprayed **"IV-AI" stencil** on the foil (English, replacing the Devanagari stencil), screen brows, a poseable boom arm (rest, talk, point, present, think, surprised), and the full mouth set.

| File | What |
|---|---|
| `hero-talk.png`, `hero-think.png`, `hero-surprised.png`, `hero-point.png` | 1920 x 1080 hero stills, 3D, lit like the style frame |
| `turnaround/front.png`, `three-quarter.png`, `side.png` | turnaround, transparent |
| `mouths/mouth-X.png` ... `mouth-H.png` | the 9 Rhubarb mouths on the model (close-ups) |
| `screen/mouth-*.png`, `screen/expr-*.png`, `screen/blink.png` | the raw 512 px screen textures the rig swaps (lip sync = swap the screen texture per frame) |
| `icon/ivai-icon-1024.png`, `-110.png`, `-48.png` | IV-AI at icon size (the face still reads at 48 px) |

## 3. Ishu: four options (`ishu/`)

All four come from **one rig** (`src/rig.mjs`): Ishu is described in 3D (joints, lofted torso, a head built from cross-sections, hair as a shell with a faded-sides and longer-top cut). The 2D styles project it at any turn (front, 3/4, side) and paint it (`src/paint2d.mjs`); the 3D style builds meshes from the same numbers (`src/three/ishu3d.js`). Same outfit idea in every option: adult, everyday, a distinct silhouette: an open teal overshirt with rolled sleeves and an upturned collar over a marigold tee, a small star pin, indigo jeans with turned-up hems, white sneakers.

Each option folder has `hero-rooftop.png` (1920 x 1080: Ishu on the style-frame rooftop, raised to fit a standing figure, with IV-AI hovering and gesturing back), `head-talk.png`, `head-think.png`, `head-surprised.png`, `mouths/` (X, A to H), `turnaround/` (front, 3/4, side) and `SHEET.png`. `ishu/likeness/LIKENESS-DIALS.png` shows the photo dials.

| | A Lit painted 2D | **B Stylised 3D toy** | C Flat vector | D Comic line |
|---|---|---|---|---|
| How | the style-frame Tara repaint carried to a man: no outlines, soft shadow, warm key, cool rim, grain; about 5.5 heads tall | three.js meshes, soft vinyl skin, sheen cloth, painted face texture; about 3.4 heads tall | Kurzgesagt-like flat fills, one hard shadow shape, crisp rim line, dot eyes; big round head, about 4 heads tall | ink outlines, cel shadow with halftone, marigold rim, inked features; about 7 heads tall |
| Fit with IV-AI | good: matches the painted rooftop; flat next to the 3D foil | **best**: same renderer, light and reflections | fair | fair |
| Lip-sync readability | fair: small face in wide shots | **best**: biggest face; mouths are texture swaps | good | fair: good up close |
| Render cost | PNG layers, nothing per frame | one WebGL render per frame | PNG layers | PNG layers |
| Photo likeness | good | good (as a caricature) | weak | best (line caricature) |

The judgements are ours. **Recommendation: B.** He shares IV-AI's light and reflections, so the pair reads as one world; his face is the largest and clearest for lip sync on a phone; every mouth and expression is a texture swap; and a photo carries through the dials as a friendly caricature (hair, brows, beard, glasses, face shape). The cost is render time (below). Runner-up: **A**, if Ishan prefers the painted rooftop look of the style frame. The page mocks in section 5 use B.

**Render times (measured here, 4 CPUs, software WebGL, median of 3, 1920 x 1080, `build-report.json` renderSpeed):** IV-AI alone 1.8 s per frame; IV-AI + Ishu B 3.8 to 4.6 s per frame across two runs (this rebuilds Ishu's meshes and face texture every shot, so it is an upper bound); a 2D Ishu layer 1.0 to 1.1 s to build and rasterise once (in a video the pose and mouth layers are rasterised once and reused). For scale: the style frame's full scene took about 1.6 s per frame here. A GPU (Ishan's PC) should be much faster; not measured. Whole build: 185 s (IV-AI 24 s, Ishu options 69 s, page 36 s, sheets 56 s).

## 4. What Ishan's photo will set (the likeness pass)

Every option reads the same `LIKENESS` object in `src/rig.mjs`. A photo sets these; nothing else changes:

| Parameter | What it controls |
|---|---|
| `skin` | skin tone (one colour; shade, lit side, blush and lip are derived) |
| `face.width`, `face.length` | face width and length |
| `face.jaw`, `face.chin`, `face.cheek` | jaw width (round to square), chin, cheekbones |
| `hair.style`, `hair.color`, `hair.volume`, `hair.hairline` | side-part, quiff, crop, wavy, receding, buzz; colour; volume; hairline height |
| `brows.weight`, `brows.arch`, `brows.color` | eyebrow thickness, arch, colour |
| `beard`, `moustache` | none, stubble, short, full; moustache on or off |
| `glasses` | none, round, rect |
| `eyes.size`, `eyes.spacing`, `eyes.color` | eye size, spacing, iris colour |
| `nose.width`, `nose.length` | nose width and length |
| `ears` | ear size |

`ishu/likeness/LIKENESS-DIALS.png` turns these dials on options B and A to show the range (beard, glasses, receding hairline, square jaw, skin tones). **None of those heads is Ishan.** Never guess his appearance; set the dials only from his photo.

## 5. Brahmand channel page (`page/`, English only, uses Ishu option B)

| File | What | Checks |
|---|---|---|
| `logo/mark.svg/.png` | the mark: a marigold ringed planet on a thin orbit with one star (replaces the Devanagari bindu-planet) | |
| `logo/wordmark.svg/.png`, `wordmark-on-light.svg` | BRAHMAND, Anek Devanagari 800 (its Latin), width 118, tracked; text turned into outlines (HarfBuzz, `brand/src/text.mjs`) so the SVGs need no fonts | |
| `logo/lockup-horizontal`, `lockup-stacked`, `lockup-on-light` (.svg/.png) | mark + wordmark + tagline "THE UNIVERSE, TOLD AS A STORY" | |
| `profile-picture-1080.png`, `.svg` | the mark on Night with a few stars | tested at 110 and 48 px: `profile-picture-size-test.png`, `profile-picture-at-110px.png`, `-48px.png` (on dark and light) |
| `youtube-banner-2560x1440.png` | 3D sky + Saturn, IV-AI, lockup, cadence chip, Ishu | `youtube-banner-safe-area-guide.png`: red = 1546 x 423 safe area, blue = the desktop strip; the build checks the lockup is inside (`build-report.json` bannerSafeArea.inside = true) |
| `youtube-watermark-150.png`, `.svg` | the mark on a 72% Night disc, transparent | |
| `thumbnail/thumbnail.html` | thumbnail template, 1280 x 720, edit by URL: `?l1=TIME TRAVEL:&l2=REAL?&chip=EINSTEIN SAYS YES&bg=../assets/bg-thumb-saturn.png&ishu=../assets/ishu-surprised.png&ivai=../assets/ivai-point.png` (`mirror=1` turns Ishu round, `zoom=1.12` crops the background); big words shrink to fit | |
| `thumbnail/thumb-ep01-a-time-travel-real.png`, `thumb-ep01-b-time-runs-slow.png` | two thumbnails for episode 1 (text from `scripts/ep01-parts/POSTING.md`, Ishu + IV-AI faces, a cosmic visual), bottom-right kept clear for the timestamp | `thumbs-at-168px.png` |
| `reel-cover/reel-cover.html` | Reel/Short cover template 1080 x 1920, edit by URL (`text`, `key` word, `part`, `series`, `bg`, `ishu`, `ivai`, `flip`, `guide=1`) | `reel-cover-guide.png`: red = 4:5 feed crop (1080 x 1350), blue = 3:4 profile-grid crop (1080 x 1440), white = text safe |
| `reel-cover/reel-cover-example.png`, `reel-cover/grid/cover-1..9.png` | the example and the 9 covers (week 1 cover texts from `POSTING.md`, plus "Meet Ishu and IV-AI" and a launch tile) | |
| `instagram-grid-mock.png` | the first 9 tiles of the profile grid (3:4 crops of the covers) | |
| `caption-style-frame.png` | English captions over the cosmos: speaker chip, 2 lines, one Marigold key word, Abyss stroke, band y 1020 to 1300 | |
| `mock-youtube-channel.png`, `mock-instagram-profile.png` | how the two pages would look (static; a generic UI, no platform logos; "0 followers", "new channel": no invented numbers) | |
| `assets/` | the transparent character renders and backgrounds the templates use | |

Notes: the "3:4 profile grid" crop follows Instagram's change of the profile grid to 3:4 tiles in early 2025, from memory; check it in the app before posting. The cadence chip ("New part every day · Full episode every Saturday") is the 27 Oct plan in the decision log. Saturn appears in the banner, thumbnails and covers: credit "Saturn maps: Solar System Scope, CC BY 4.0, shaded and recoloured" in the channel and video descriptions (`style-frame/CREDITS.md`). The black-hole visual is the style frame's illustrative shader plate (not a scientific render); its built-in caption line is cropped off in the thumbnail.

## 6. Still pending

- **Ishan's photo** for the likeness pass (section 4), then re-render the chosen option and the page assets (one command).
- His choices in section 1. After approval: CHANNEL.md section 6, `brand/BRAND.md` (a v3 section for the English-only wordmark and the new cast), the week-1 storyboard (T21) and the posting PDF use the approved cast.
- Animation rig for the chosen option (blink and mouth layers exist as code; HyperFrames timing is the next build). For B: arms and head are posable in code per shot; a split rig for in-shot arm motion is the next step.
- Handles unchecked; voices unchanged by this task.

## 7. Honest limits

- The 2D turnarounds are projections of the rig, so the side views are sketches (simple profile, no real lip shapes in profile).
- B's beard and moustache are painted on the face texture; a sculpted beard would need a mesh.
- The painted rooftop is the style frame's art raised 230 px with a new painted floor; the 3D sky behind it is our procedural sky (not a real part of the sky).
- Nothing was rendered on a GPU; all numbers are from this container.

## 8. Rebuild (PowerShell, from the repo root)

```powershell
npm install --prefix productions/brahmand/brand/src              # playwright + harfbuzzjs, pinned (once)
npx --prefix productions/brahmand/brand/src playwright install chromium
node productions/brahmand/cast-v2/src/build.mjs                  # everything, about 3 min here
node productions/brahmand/cast-v2/src/build.mjs ivai             # or one part: ivai | ishu | page | sheet
```

The build starts one Chromium with software WebGL, serves `productions/brahmand/` locally, loads `src/stage.html` once (sky bake, foil textures, environment maps) and asks it for each 3D still; 2D art is SVG painted in code; sheets are HTML laid out and captured in strips. `build-report.json` keeps the timings, the render-speed measurement and the banner check.

| Source | What |
|---|---|
| `src/rig.mjs` | Ishu's rig: LIKENESS dials, outfit, proportions per style, expressions, mouths, poses, `buildFigure` |
| `src/paint2d.mjs` | the 2D projector and the A, C, D painters |
| `src/three/cosmos.js`, `ivai.js`, `ishu3d.js`, `src/stage.html` | the 3D stage: style-frame sky/Saturn/env, IV-AI, Ishu B |
| `src/scenes.mjs` | the rooftop hero plate |
| `src/page.mjs` | mark, wordmark, page designs, templates, mocks |
| `src/sheets.mjs`, `src/options-info.mjs`, `src/build.mjs`, `src/util.mjs` | sheets, option texts, the build, helpers |
