# IV-AI (आईवी-एआई): brand kit for channel 2

A proposal for Ishan to approve; nothing here is public. Channel names are still open (`research/niche/channel2-2026-10/names.md`: **IV-AI Bharat** is the recommended channel name, **Ishu aur IV-AI** the series name, `@ivai` and `@IVAI` are taken); the kit works for any of them, and for a future umbrella ("IV-AI Studio"). Handles shown anywhere are unchecked.

![contact sheet](contact-sheet.png)

## 0. Direction

- **Feel:** India's infrastructure, drawn honestly. Warm slate (concrete at night) instead of Brahmand's night blue; **teal light** for IV-AI and for what exists; **kesar (saffron-orange)** for Ishu's warmth and for what is only planned. Not Brahmand's marigold-on-night-blue and not the Chai Pe AI palette.
- **Look:** the lit style of `productions/brahmand/brand/BRAND.md` section 11: no outlines in scenes, a warm key, a cool rim, soft form shadows, grain, characters in places. Outlines appear only in text strokes for captions. Everything here is drawn in code (`src/`), so poses, colours and layouts are parameters.
- **The honesty rule is the brand:** on every map, **solid line = built / running, dashed kesar line = proposed / under construction.** IV-AI says it aloud, the legend shows it, thumbnails use it. The reference account's precision ("proposed, not built") becomes a visible habit of this channel.

## 1. Colour tokens

| Token | Value | Use |
|---|---|---|
| Ink | `#171B23` | base background: warm slate |
| Abyss | `#0E1117` | deepest shade, caption strokes, vignettes |
| Slate | `#222833` | cards, chips, the table plinth |
| Line | `#3A4352` | dividers, grid lines, contour lines |
| Paper | `#F3EEE4` | main text, a warm white |
| Mist | `#A9B2C0` | secondary text |
| **Beam** | `#19D3C5` | accent 1: IV-AI's light, "built / running", the thing to look at, the key word |
| **Kesar** | `#F2792C` | accent 2: Ishu's warmth, "proposed / under construction", the CTA, the thumbnail's second line |

Contrast (WCAG 2.x, computed by the build into `brand/tokens.json`): Paper on Ink 14.92:1, Mist on Ink 8.06, **Beam on Ink 9.17, Kesar on Ink 6.20**, Paper on Slate 12.80, Mist on Slate 6.92, Beam on Slate 7.87, Kesar on Slate 5.32, Ink on Beam 9.17, Ink on Kesar 6.20. Every text pair above passes AA for body text (4.5:1). **On a light background** use Ink for text and `#0E9A8F` for the teal; Beam on Paper is only 1.63:1 and Kesar on Paper 2.41:1, so neither is ever used as text on paper (the `wordmark-on-light` file does this). Ratio on a frame: about 70% Ink/Slate, 20% Paper and illustration, 10% Beam and Kesar together; one accent should lead per frame.

Illustration tints (skin, hair, shirt, glass, core) live in `src/tokens.mjs` under `art` and are never used for text or UI. The rim lights are `#7DEFE3` (beam) and `#9FB4FF` (sky), warm key `#FFC46B`.

## 2. Type

**Hind** Bold 700 / SemiBold 600 / Regular 400 (Indian Type Foundry, SIL OFL 1.1, vendored in `fonts/` with `OFL-hind.txt`): one clear Devanagari and Latin family, the same files the storyboard team vendored in `productions/channel2/fonts/`. Chosen over Brahmand's Anek Devanagari so the two channels never look alike; the specimen test (26 Oct) put Hind Bold's Devanagari beside Anek 800 and Anek Condensed.

| Role | Font | Size (1080 or 1280 canvas) | Line height |
|---|---|---|---|
| Thumbnail words, titles | Hind Bold | 110 to 176 (auto-shrinks to fit) | 1.02 |
| Captions | Hind Bold | 84 to 92 | 1.25 (Devanagari matras need it) |
| Body, facts, legend | Hind SemiBold / Regular | 30 to 44 | 1.35 |
| Chips and labels | Hind Bold | 28 to 32 | 1.1 |

SVG files have their text turned into outlines by HarfBuzz (`src/text.mjs`, harfbuzzjs), so Devanagari conjuncts and matras are right and the files open anywhere. Do not use opentype.js for Hindi.

## 3. Logo

- **The mark** is IV-AI's face as a **map pin**: a glass orb with a V point, two eyes, an **I** nose and a **V** mouth. The letters I and V are the identity; the pin says "maps". Files: `brand/logo/pin-mark.svg/.png`.
- **Wordmark:** a rounded **I** (the nose) and a rounded **V** (the mouth) in Beam, then a Paper hyphen and "AI" in Hind Bold; the Devanagari lockup **आईवी-एआई** sits under it in Mist. The I and V are custom geometry with the font's own stem weight, so they sit in the line with the A and I. `wordmark`, `wordmark-on-light`, `logo-horizontal`, `logo-stacked` (with the tagline).
- **Tagline (proposal):** "नक्शा खोलो, सच देखो।" (Roman: "Naksha kholo, sach dekho."): open the map, see what is true. Different on purpose from Brahmand's "...kahani ki tarah".
- Clear space: the height of the I on every side. Minimum size: 120 px wide for the wordmark; below that use the pin.
- The **existing company IV.AI** (iv.ai, Los Angeles) is unrelated; a distinctive second word in the channel name (Bharat, Explains, Ishu) is the plan, and the Indian trademark register should be searched before printing anything (`names.md`).

## 4. Profile picture, banner, watermark

- **Profile picture** (`brand/profile-picture.png`, 1080 x 1080): the pin on a slate disc with a kesar ring. Checked at 110 px and 48 px (`profile-picture-at-110px.png`): eyes, I and V still read at 110 px; at 48 px it is a teal pin with a kesar ring, which is the intended fallback.
- **YouTube banner** (`brand/youtube-banner.png`, 2560 x 1440): Ishu and IV-AI pointing at the wordmark and the tagline, everything with words and both figures inside the centre **1546 x 423** safe area (`youtube-banner-safe-area-guide.png`, red dashes; the build checks the text boxes and figures). Contour lines, a teal river and a dashed kesar corridor are decoration outside it.
- **Watermark** (`brand/youtube-watermark.png`, 150 x 150, transparent): the pin alone.

## 5. Map conventions (the part that is a rulebook)

| Thing | Look |
|---|---|
| Built / running | solid line: Paper (rail), Beam (river, existing roads); stations are Ink dots with a Paper ring |
| Proposed / under construction | **dashed Kesar line** with a soft glow; label chip in Kesar: "प्रस्तावित" |
| Water | Beam glow line over a darker teal sea |
| City | warm glowing blocks (`#FFD58A` glow) rising from the plane in Beam glass |
| Borders | **none for India's outer boundary** unless the Survey of India outline is used (Brahmand's rule from the India-world research); city, state-interior, river and corridor maps are preferred; a map that is not a real place says so on screen ("Sample map") |
| Legend | shown the first time a dashed line appears and at the end card |

The sample map in this kit (`src/art.mjs`, `MAP`) is **schematic and not a real place**: a coast, a river, a city, one built rail line and one proposed corridor, so the look can be judged without any geography claim.

## 6. Caption style

Hind Bold 84 to 92 px on a 1920 or 1080 canvas, Paper, the key word in Beam or Kesar, 16 px Abyss text stroke (`-webkit-text-stroke: 16px; paint-order: stroke fill;`), two lines at most. A speaker chip above the line: **ईशु in Kesar, आईवी-एआई in Beam**, Ink text. Fade and rise 12 px in 250 ms, ease-out; hard cut between phrases.

## 7. Motion

| Thing | Rule |
|---|---|
| Text in / out | 450 ms ease-out `cubic-bezier(0.23, 1, 0.32, 1)` in, 250 ms out, rise 12 to 24 px, never bounce |
| Map drawing | IV-AI's fingertip leads: the line draws at the fingertip with a beam from the hand to the point, a 9-dot trail, ease-out over 2.3 to 2.8 s; labels appear after the line finishes |
| City | blocks rise from the plane with a stagger (0.55 s each) |
| Camera | one slow push-in (4.5% over the shot), ease-in-out; hard cuts between scenes |
| Ambient | IV-AI hovers y +/- 8 px (3.6 s sine), Ishu breathes 1.2%, hologram flickers 4 to 6%, grain re-rolls 15 times a second |
| Blink | 4 frames at 30 fps every 2.5 to 5 s (not during a wide D mouth) |
| Mouth | hard switch per frame, hold each shape at least 2 frames, no tween |
| Reaction | Ishu's pose cuts to `surprised` the moment something unexpected draws; eyebrows lead |

## 8. Layouts

- **Thumbnail** (`brand/templates/thumbnail.html`, 1280 x 720): a 2-line question at the top left (line 1 Paper, line 2 Kesar, 0 to 5 words, never the full title), the hologram table with a built-vs-proposed map in the centre, Ishu bottom-left reacting, IV-AI top-right pointing at the table; the bottom-right corner is empty (YouTube's timestamp). Edit by URL: `thumbnail.html?l1=Bana ya&l2=sirf plan?&ishu=surprised&ivai=point&outfit=site&lang=hi`. Examples: `thumbnail-example-map.png` (Hinglish), `thumbnail-example-hindi.png` (Devanagari: the pair is a ready A/B test), and the 168 x 94 check. Big words shrink to fit (they measure a `width: max-content` element).
- Margins: 56 px on the thumbnail, 72 px on 1080 canvases. Chips are full pills.

## 9. Do and don't

| Do | Don't |
|---|---|
| Ink base, Beam for what exists, Kesar for what is planned | A third accent colour; Beam or Kesar as text on paper |
| A source on every number on screen | Numbers without a source; rounding dishonestly |
| Solid vs dashed, every time | A dashed line described as built |
| Characters in places (the table, a control room, a site) | Characters on a flat teal background (IV-AI vanishes) |
| IV-AI says "yeh mere paas nahi hai" when it is unknown | A character claiming certainty it does not have |
| Ishu in the hard hat for factory and site episodes | Hard hats and vests for every episode |

## 10. Files

| Path | What |
|---|---|
| `brand/tokens.json` | colours, tints, motion, contrast table |
| `fonts/` | Hind Bold, SemiBold, Regular, Anek Devanagari (specimen only), Mukta (not used), licences |
| `brand/logo/` | `wordmark`, `wordmark-on-light`, `logo-horizontal`, `logo-stacked`, `pin-mark` (SVG + 2x PNG) |
| `brand/profile-picture.svg/.png`, `profile-picture-at-110px.png` | 1080 x 1080 avatar and the legibility check |
| `brand/youtube-banner.svg/.png`, `youtube-banner-safe-area-guide.png` | 2560 x 1440 |
| `brand/youtube-watermark.svg/.png` | 150 x 150 |
| `brand/props/map-table.svg/.png`, `ivai-with-map-table.svg/.png` | the hologram map table (1000 x 600 box, transparent) and IV-AI with it |
| `brand/templates/thumbnail.html` + 2 examples + 168 px check | thumbnail template |
| `cast/` | Ishu + IV-AI (poses, faces, layers, rig, sheets, options, pair sketch): see `cast/README.md` |
| `style-frame/` | the 15 s lit style frame (HyperFrames project) |
| `contact-sheet.png`, `build-report.json` | one-page review; all checks |
| `src/` | `build.mjs`, `cast-ishu.mjs`, `cast-ivai.mjs`, `art.mjs`, `options.mjs`, `lit.mjs`, `tokens.mjs`, `text.mjs`, `thumbnail.template.html` |

## 11. Rebuild

PowerShell, from the repo root:

```powershell
npm install --prefix productions/ivai-cast/src                       # harfbuzzjs 1.6.2 + playwright 1.63.0, pinned
npx --prefix productions/ivai-cast/src playwright install chromium     # once per machine
node productions/ivai-cast/src/build.mjs                               # about 35 s
```

It prints four checks (banner text and figures inside the safe area, 72 mouth checks, 105 file sizes, contrast) and writes `build-report.json`. Look at `contact-sheet.png` after every change. The style frame has its own rebuild steps in `style-frame/README.md`.
