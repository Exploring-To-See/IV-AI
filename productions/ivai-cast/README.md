# IV-AI cast and channel-2 brand kit (T17)

Ishan, 26 Oct 2026: "Can you make the character Ishu & IV-AI?" (he is choosing channel names around IV-AI: `research/niche/channel2-2026-10/names.md`). This folder is the two-character cast for **channel 2** (Hindi, faceless map and "how it's made" explainers; reusable on his other channels), the brand kit around them, and a 15 s lit style frame. A proposal for Ishan to approve; nothing here is public.

![contact sheet](contact-sheet.png)

**Watch:** `style-frame/style-frame-960x540.mp4` (15 s with sound). **Look:** `contact-sheet.png`. **Read:** `cast/README.md`, `cast/ishu/CHARACTER.md`, `cast/ivai/CHARACTER.md`, `BRAND.md`, `style-frame/README.md`.

## The two characters in one paragraph each

**Ishu (ईशु)**, the curious one with the cheeky eyebrow: a designed, adult cartoon of a young Indian man in everyday clothes (rust overshirt, cream tee, indigo jeans, white sneakers, a pen behind the ear), expressive eyebrows, a hard-hat-and-hi-vis variation for site episodes. **He is not a portrait of Ishan**: no reference photo was supplied, so nothing copies Ishan's face. **If Ishan sends a photo himself**, the head, jaw, hairline, brows, skin tone and glasses can be tuned to his likeness in `src/cast-ishu.mjs` and everything rebuilds; until then Ishu is a character. Voice: Kokoro `hm_psi` 1.04, +2 semitones; never a clone of Ishan's voice.

**IV-AI (आईवी-एआई)**, the AI who draws the maps: a glass orb head over a V of light, which together is the silhouette of a **map pin**; the face is made of the brand letters (two eyes, an **I** nose, a **V** mouth), in ink on lit glass so it cannot be mistaken for Pathik's screen; arms of light with glowing fingertips draw maps in the air; it works at a hologram map table. The pin is the channel's logo mark. Voice: Kokoro `hf_beta` 1.0 with a light chorus. Picked from three options on one sheet (`cast/ivai/options-sheet.png`; reasons in `cast/README.md`).

## Deliverables

| Path | What |
|---|---|
| `cast/` | both characters: 4 poses each (talk, think, surprised, point) as SVG + PNG, face crops, **9 Rhubarb mouth layers per pose** + blink as separate SVG + PNG layers (88 layers, alignment checked: 72 of 72 within 0 px), Ishu's site-visit outfit, `rig.js` + `rig.json` for HyperFrames, a sheet per character, the options sheet, the mouth-alignment sheet, `pair-sketch.png`; sheets with personality, Hinglish speech, catchphrase, "never does" and the Kokoro voice pick in `ishu/CHARACTER.md` and `ivai/CHARACTER.md` |
| `brand/` | tokens, logos (wordmark, Devanagari lockup, stacked, horizontal, pin mark, on-light), **profile picture 1080** (checked at 110 px and 48 px), **YouTube banner 2560 x 1440** (words and both figures inside the 1546 x 423 safe area, checked), **watermark 150**, the hologram **map-table prop**, the **thumbnail template** (1280 x 720, a map and both characters, URL-editable, Hinglish and Hindi examples, a 168 px check) |
| `style-frame/` | the 15 s HyperFrames style frame with sound: Ishu and IV-AI at the glowing map table, IV-AI draws a river and a rail corridor in light, Ishu reacts, one line each; `README.md` has the timeline, method, listen-check and limits |
| `BRAND.md` | the channel-2 look: palette tokens, type, logo, map conventions (**solid = built, dashed kesar = proposed**), captions, motion, layouts, do and don't |
| `contact-sheet.png`, `build-report.json` | one-page review and every automated check |
| `src/` | the single source: `build.mjs` (makes everything outside `style-frame/`), `cast-ishu.mjs`, `cast-ivai.mjs`, `art.mjs`, `options.mjs`, `lit.mjs`, `tokens.mjs`, `text.mjs`, `thumbnail.template.html`, `package.json` (pinned) |

## Decisions (proposals, reasons)

| Decision | Choice | Why |
|---|---|---|
| IV-AI form | Pin Orb (glass orb + V of light = a map pin) | the logo, the silhouette, the face and the job are one drawing; distinct from Botu (chai glass robot) and Pathik (foil probe with a screen face) |
| Palette | ink slate `#171B23`, **beam teal `#19D3C5`** (IV-AI, built), **kesar `#F2792C`** (Ishu, proposed) | India-infrastructure feel (concrete at night, hologram light, saffron warmth); not Brahmand's night blue + marigold; teal and orange are complements, so the two characters read apart at 64 px; contrast table in `BRAND.md` |
| Type | Hind Bold / SemiBold / Regular (OFL) | one clean Devanagari + Latin family, the same files the storyboard team vendored; different from Brahmand's Anek |
| Map rule | solid line = built, dashed kesar line = proposed | makes the reference account's "proposed, not built" precision a visible brand habit; IV-AI says it every episode |
| Look | lit 2D (no outlines, key + rim, grain), DOM-only style frame | Brahmand lit style v2; the style frame needs no WebGL and renders in 1 min 34 s |
| Voices | `hm_psi` +2 semitones (Ishu), `hf_beta` + chorus (IV-AI) | the only two of Kokoro's four Hindi voices not used by Tara, Pathik, Botu or Dadi; honest: modest separation, a human must listen |

## Checks (all in `build-report.json`)

| Check | Result |
|---|---|
| Mouth layers stack on the base | 72 of 72 combinations within 0 px of the in-head mouth, all inside the face |
| Banner | text boxes and both figures inside the 1546 x 423 safe area |
| File sizes | 105 of 105 PNGs the expected size |
| Contrast | every text pair >= 5.3:1 on Ink and Slate; Beam and Kesar are never text on paper (1.63 and 2.41) |
| Style frame | `hyperframes check`: lint 0/0, runtime 0, layout 0 issues, contrast 10/10; 15.0 s, 30 fps; audio -17.1 LUFS, true peak -1.5 dBTP |
| Pixel looks | every render was opened and fixed (see lessons in the report): layer ghosting, neck gap, wrong shoe, missing gradients in reused SVGs, label collisions |

## Honest limits and what Ishan should do

- **Listen to the two lines.** Whisper heard Ishu's as "नमस्ते मैं इशो" and IV-AI's as "और में आई बी आई" (Whisper small never hears the letter ए in "आई वी ए आई"); a human ear decides. Kokoro has four Hindi voices, so "distinct" is a modest separation.
- **Approve or change the look**, the palette and the tagline "नक्शा खोलो, सच देखो।" (a proposal).
- **Send a photo** if Ishu should look like Ishan (optional; the character stands alone without it).
- **Names:** `@ivai` and `@IVAI` are taken and a company called IV.AI exists (`names.md`); search the Indian trade marks register before printing the pin or wordmark.
- Characters are held drawings with pose cuts and baked arms; a split-arm rig and head turns are the next build. Mouths in the style frame come from loudness, not phonemes (Rhubarb would do phonemes).
- The sample map is schematic and not a real place; it draws no external border, in line with the Survey of India rule noted in `research/niche/topics-2026-10/india-world.md`.
- Nothing was run on a GPU; Wan2GP talking models are untested on these characters.

## Rebuild

PowerShell, from the repo root (about 35 s for everything but the style frame; style-frame steps are in `style-frame/README.md`):

```powershell
npm install --prefix productions/ivai-cast/src                       # harfbuzzjs 1.6.2 + playwright 1.63.0, pinned
npx --prefix productions/ivai-cast/src playwright install chromium     # once per machine
node productions/ivai-cast/src/build.mjs
```
