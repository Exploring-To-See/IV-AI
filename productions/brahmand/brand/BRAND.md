# Brahmand: brand kit

The look promised in `../CHANNEL.md` section 8, as real files. CHANNEL.md wins if the two ever disagree: change it there first, then here, then rebuild. A proposal until Ishan approves it; nothing here is public, and the handles shown are unchecked (CHANNEL.md section 2).

![contact sheet](contact-sheet.png)

## 0. Direction

- **Reference style:** card 13, **Kurzgesagt** (flat vector science animation), from `research/styles/README.md` (`library/video-reel-production/editing-styles-15.md`): the closest of the 15 to "a Hindi Kurzgesagt". We borrow the qualities (flat vector, saturated colour on dark, recurring characters, constant gentle motion, calm narration), never their birds, palette or type. The card itself says to use our own characters and palette.
- **House style it builds toward:** `style-library` **S8 Diagram explainer with mascot** pushed further (S8 is the house style card 13 names): a persistent cast on screen while diagrams build, one continuous visual story rather than cut-heavy montage. Shorts borrow S8's karaoke caption idea in our own caption style (section 4).
- **Motion personality:** "Premium" from `motion-design` (350 to 600 ms, ease-out, no overshoot) for text and graphics, with ambient layers (twinkling stars, Pathik hovering) so frames are never dead. Characters get one rule from `emil-design-eng`: ease-out for anything that starts on a cue; ease-in-out only for on-screen travel. Details in section 6.

## 1. Colour tokens

| Token | Value | Use |
|---|---|---|
| Night | `#0B1026` | base background: deep space |
| Abyss | `#060915` | deepest shade, text outlines, vignettes |
| Panel | `#161D44` | cards, chips, source boxes on Night |
| Line | `#2A3366` | dividers, orbit lines |
| Starlight | `#F5F0E6` | main text, a warm white |
| Mist | `#A9B1D6` | secondary text, the Latin "BRAHMAND" |
| **Marigold** | `#FFB547` | **the one warm accent**: the key word, the CTA, the planet in the logo, the thing to look at |

Contrast (WCAG, computed by the build into `tokens.json`): Starlight on Night 16.6:1, Mist on Night 8.9:1, Marigold on Night 10.7:1, Starlight on Panel 14.3:1, Mist on Panel 7.7:1, Marigold on Panel 9.2:1, Night on Marigold 10.7:1. Every text pair passes AA for body text (4.5:1) with room to spare. On a light background use Night for text and `#E8912A` only for the logo's planet (not for text).

Ratio on a frame: about 70% Night/Abyss, 20% Starlight and illustration, 10% Marigold. One Marigold thing per frame gets the eye. Illustration tints (skin, hair, foil, metal, screen glow, planets) live in `src/tokens.mjs` under `art` and are never used for text or UI.

## 2. Type

Both faces are free under the SIL Open Font License 1.1, vendored in `fonts/` with their licences (`OFL-AnekDevanagari.txt`, `OFL-Mukta.txt`), from the Google Fonts repository. Both cover Devanagari and Latin, so Hindi and Hinglish sit in the same face.

| Role | Font | Size (on a 1080 or 1280 canvas) | Line height |
|---|---|---|---|
| Display: thumbnail words, titles, logo | **Anek Devanagari** 800, width 100 (variable file `AnekDevanagari-VF.ttf`: wght 100 to 800, wdth 75 to 125) | 110 to 150 | 0.95 Latin, 1.12 Devanagari |
| Captions (Shorts, Reels) | Anek Devanagari 800 | 88 to 96 | 1.08 |
| Big number (carousel) | Anek Devanagari 800 | 300 | 0.9 |
| Body, facts | **Mukta** 500 | 38 to 44 | 1.35 |
| Labels, pills, chips | Mukta 800 (ExtraBold), tracked 0.06em | 26 to 32 | 1.2 |
| Latin "BRAHMAND" in the logo | Anek Devanagari 800, width 118, tracked 0.42em | 25% of the Hindi size | |

Why these: Anek is contemporary, wide and very heavy at 800 with true Devanagari design (not a Latin face with Hindi bolted on), and its width axis lets one family do condensed thumbnail lines and wide logo caps. Mukta is a calm, very legible humanist text face in both scripts. Both are by Ek Type. The Chai Pe AI faces (Baloo 2, Inter) are deliberately not reused, so the two channels never look alike. A type specimen of the 10 candidates compared (Poppins, Rajdhani, Martel Sans, Mukta, Khand, Teko, Anek, Yatra One, Eczar, Tiro) was made while choosing.

SVG files have their text turned into outlines by HarfBuzz (`src/text.mjs`, harfbuzzjs), which shapes Devanagari properly (conjuncts like ब्र and ह्म, the matra and anusvara of मां). The Chai Pe AI kit's opentype.js does not shape Devanagari, so do not copy that route for Hindi.

## 3. Logo

![wordmark](logo/wordmark.png)

- **Wordmark:** ब्रह्मांड in Anek Devanagari 800, with the **anusvara dot (the bindu over मां) replaced by a small Marigold ringed planet**, and BRAHMAND under it in wide tracked caps. The dot-as-planet is the whole idea: the universe sits inside the word. It is found and swapped automatically in `src/art.mjs` `wordmark()`.
- **Logo, horizontal and stacked:** Pathik's head in a Night disc with a Marigold ring, beside or above the wordmark and the Hindi tagline "ब्रह्मांड को समझो, कहानी की तरह।".
- **On light backgrounds:** `wordmark-on-light` (Night text, Line caps, a deeper marigold planet).
- Clear space: the height of the planet on every side. Minimum size: 120 px wide for the wordmark; below that use the profile badge.
- Tagline in Latin for captions and descriptions: "Brahmand ko samjho, kahani ki tarah."

## 4. Caption style (burned into every Short and Reel)

![caption style](caption-style.png)

- Anek Devanagari 800, 92 px on 1080, Starlight, one key word in Marigold, Roman Hinglish (CHANNEL.md section 7).
- Edge: CSS `-webkit-text-stroke: 18px #060915; paint-order: stroke fill;` (9 px of Abyss shows outside the letters, so captions hold on bright planets too).
- 2 lines max, 3 to 5 words a line, centred, in the band y 1060 to 1300 on 1920: clear of the top bar, the right-hand buttons and the bottom description.
- A Marigold chip above names the speaker (TARA or PATHIK). The speaker's head tilts toward the listener; the listener blinks and breathes.
- Motion: each caption phrase fades and rises 12 px in 250 ms ease-out; no bounce, no word-by-word pop. Hard cut between phrases is fine.

## 5. The cast

Tara (the curious one) and Pathik (the one who knows): sheets, voices, rig and the reasons for the pick are in `cast/README.md`, `cast/tara/CHARACTER.md` and `cast/pathik/CHARACTER.md`.

| Character | Voice (Kokoro) | Look |
|---|---|---|
| Tara | `hf_alpha`, speed 1.05 | 27, stargazer, teal hoodie, marigold scarf, bun, binoculars |
| Pathik | `hm_omega`, speed 0.92 | battered gold-foil probe, dented dish, screen face, one broken solar panel |

Build rules: flat vector, a thin Abyss outline (8 px on the 1024 board) on every part, one shadow tone per part, no gradients on characters, Marigold only on the one accent per character (Tara's scarf, scrunchie and earrings; Pathik's sparks). Poses are parameters in `src/cast.mjs`: add a pose there, never redraw by hand in another tool.

## 6. Motion

| Thing | Rule |
|---|---|
| Text in / out | 450 ms ease-out `cubic-bezier(0.23, 1, 0.32, 1)` in, 250 ms out; rise 12 to 24 px; never bounce |
| Camera | slow push-ins over 3 to 6 s, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`; hard cuts between scenes |
| Ambient | stars twinkle (opacity 0.3 to 0.9 over 2 to 5 s, random), planets rotate slowly; something always moves |
| Breathing | Tara's body scales 1 to 1.015 over 3.2 s (sine) |
| Hover | Pathik moves y +/- 6 px over 4 s; his dish rotates +/- 2 degrees out of phase |
| Blink | 4 frames closed at 30 fps, every 2.5 to 5 s at random; not during a wide-open D mouth |
| Mouth | hard switch per frame, hold each shape at least 2 frames, never tween between mouths |
| Speaker | head tilts 2 to 4 degrees toward the listener over 300 ms ease-out |

## 7. Layouts

- **Thumbnail** (`templates/thumbnail.html`, 1280 x 720): a big question in 2 lines (line 1 Starlight, line 2 Marigold), 0 to 5 words that never repeat the full title; one striking cosmic visual on the right; one character face, bottom left, looking at the visual; the bottom-right corner left empty for YouTube's timestamp. Check at 168 x 94 (the build exports `thumbnail-example-at-168px.png`). Edit by URL: `thumbnail.html?l1=Time travel&l2=sach mein?&visual=black-hole-clock&char=tara&pose=surprised` (add `&lang=hi` for Devanagari lines). Examples: `thumbnail-example-time-travel.png` (Hinglish) and `-hindi.png` (टाइम ट्रैवल / सच में?): the pair is a ready A/B test (only the script changes).
- **Carousel** (`templates/carousel.html`, 1080 x 1350): top bar (series pill + n/total), one fact per slide with a huge number, a short Hinglish explanation and a **source box on every fact slide**, footer with ब्रह्मांड, the handle and "Swipe karo". Layouts `cover`, `fact`, `cta`. Edit the `DECK` object. The example deck "Samay ke sach" uses two facts read on 26 Oct 2026: GPS satellite clocks gain about 38 microseconds a day (+45 from weaker gravity, minus 7 from speed; Richard Pogge, Ohio State University, "Real-World Relativity: The GPS Navigation System"), and Venus turns once in 243 Earth days but orbits the Sun in 225 (NASA Science, "Venus: Facts").
- **Margins:** 72 px on 1080 canvases, 56 px on the thumbnail. Corner radius 18 to 28 px on cards, full pill on chips.
- **YouTube banner:** everything with words sits in the centre 1546 x 423 safe area (`youtube-banner-safe-area-guide.png`, red dashes; the build checks the text boxes are inside). Planets and orbit lines are decoration outside it.

## 8. Do and don't

| Do | Don't |
|---|---|
| Night base, one Marigold thing per frame | Rainbow nebulas, gradients on text, a second accent colour |
| Our own diagrams; NASA/ESA images with credit where the licence allows | AI-image slideshows; "NASA is hiding" framing; shocking thumbnails |
| A source on every fact (carousel source box, script FACT CHECK) | Numbers without a source, rounded dishonestly |
| Pathik credits real missions by name | Pathik claiming a real mission's discovery as his own |
| Characters on Night, Panel or a planet scene | Tara on a teal background (her hoodie disappears) |
| Ease-out, calm and precise | Bouncing text, wobble, whoosh on every cut |
| Kids could watch, but it is made for adults: set "not made for kids" | Childish voices, baby faces, slapstick |

## 9. Files

| Path | What | Size |
|---|---|---|
| `tokens.json` | colours, illustration tints, motion, contrast table | |
| `fonts/` | Anek Devanagari (variable), Mukta 500/600/800, OFL licences | |
| `logo/wordmark.svg/.png`, `wordmark-on-light` | ब्रह्मांड + BRAHMAND | 2x PNG, transparent |
| `logo/logo-horizontal.svg/.png`, `logo-stacked.svg/.png` | Pathik badge + wordmark + tagline | 2x PNG, transparent |
| `profile-picture.svg/.png` | YouTube + Instagram avatar: Pathik's head in a Marigold ring | 1080 x 1080 |
| `youtube-banner.svg/.png` | channel art, text inside the safe area | 2560 x 1440 |
| `youtube-banner-safe-area-guide.png` | the same with the safe area drawn (do not upload) | 2560 x 1440 |
| `youtube-watermark.svg/.png` | video watermark (Pathik badge) | 150 x 150, transparent |
| `templates/thumbnail.html` + 2 examples + 168 px check | thumbnail template | 1280 x 720 |
| `templates/carousel.html` + `carousel-example-{cover,fact1,fact2,cta}.png` | carousel template and example deck | 1080 x 1350 |
| `templates/caption-style.html`, `caption-style.png` | caption style frame | 1080 x 1920 |
| `templates/visuals/` | black hole + clock, ringed planet (SVG) | |
| `cast/` | Tara + Pathik: poses, faces, layers, mouth sets, blink, rig, sheets, pairings (see `cast/README.md`) | 1024 x 1024 board |
| `contact-sheet.png` | everything on one page | 2400 wide |
| `build-report.json` | checks: sizes, banner safe area, mouth alignment, contrast | |
| `src/` | `build.mjs` (makes every file above), `cast.mjs`, `art.mjs`, `pairings.mjs`, `text.mjs`, `tokens.mjs`, `package.json` | |

## 10. Rebuild

PowerShell, from the repo root:

```powershell
npm install --prefix productions/brahmand/brand/src                  # harfbuzzjs 1.6.2 + playwright 1.63.0, pinned
npx --prefix productions/brahmand/brand/src playwright install chromium   # once per machine
node productions/brahmand/brand/src/build.mjs
```

It prints four checks (banner text inside the safe area, 72 mouth checks, 106 file sizes, contrast) and writes `build-report.json`. Look at `contact-sheet.png` after every change.

- **New thumbnail:** open `templates/thumbnail.html?l1=...&l2=...&char=pathik&pose=think` in Chrome and screenshot the 1280 x 720 box, or add a line to `shots` in `src/build.mjs`. Add new visuals as SVG files in `templates/visuals/`.
- **New carousel:** copy `templates/carousel.html`, edit `DECK` (every fact needs `source`), export each slide with `?slide=<id>`.
- **Before posting anything:** Ishan approves the cast and the look; handles `@brahmand.hindi` / `@BrahmandHindi` are checked as free.

## 11. Lit style v2 (proposal from the T15 style frame, 26 Oct; Ishan approves)

Gate A judged the flat cast "too basic". The style frame in `../style-frame/` (`compare.png` shows old against new) proposes this evolution. Until Ishan approves it, sections 1 to 10 stand; nothing above is deleted.

| Rule in v1 | v2 (lit style) | Why |
|---|---|---|
| Thin Abyss outline on every part | **No outlines** in scenes. Edges come from light: a crisp cool rim on the side facing the sky, a soft form shadow away from the key light. Outlines stay only for stickers, thumbnails at 168 px and the profile badge. | Outlines flatten depth; rim light separates a character from a dark sky better. |
| One shadow tone per part, no gradients on characters | Per part: base, soft shadow (blurred), warm lit side, crisp rim, contact shadow, baked film grain. Built by `part()` in `../style-frame/src/paint.mjs`. | This is what reads as "lit, textured" rather than clip art. |
| Characters on Night, Panel or a planet scene | Characters live **in places** (a rooftop, a lab, a launch pad) with depth of field: near sharp, mid blurred 1.3 px, far blurred 2.4 px plus haze. | Places give the story and the scale. |
| Cosmos as flat SVG visuals | Cosmos in **three.js + shaders**: textured planets with a soft terminator, ring shadows and an atmosphere rim; a shader Milky Way; twinkling point stars; bloom. Pathik in 3D with gold foil. | Real light on real shapes is the "elite" jump. |

New illustration tints (never for text or UI):

| Token | Value | Use |
|---|---|---|
| Rim sky | `#9FB4FF` | cool rim light from the night sky on characters and props |
| Hair rim | `#8C7BD6` | rim on Tara's hair |
| Warm key | `#FFC46B` | string lights, chai, practical lights; pools of light on walls |
| City haze | `#F09A70` at 30 to 40% | light pollution low on the horizon |
| Foil gold (3D) | albedo `#E8AC4E` with metalness 1 | Pathik's crinkled foil; it takes its colour from what it reflects |

Unchanged: the palette above (Night base, one Marigold thing per frame), the type, the logo, captions, the motion timings, the cast designs (Tara: 27, teal hoodie, marigold scarf, bun, binoculars; Pathik: battered gold-foil probe with a screen face).
