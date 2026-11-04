# IV-AI style frame (T17): Ishu and IV-AI at the hologram map table

**Watch:** `style-frame-960x540.mp4` (15 s, 30 fps, with sound; the 1920 x 1080 render is not kept in the repo, rebuild below). **Stills** (1920 x 1080, from the final render): `stills/frame-02.0s.png` (Ishu says his line, mouth open), `frame-04.4s.png` (IV-AI says hers), `frame-07.0s.png` (IV-AI draws the river), `frame-10.0s.png` (Ishu reacts, the corridor draws), `frame-13.6s.png` (end card). `stills/lipsync-ishu-1.55-2.35s.png` is 24 consecutive frames of Ishu's mouth.

## The shot

Night, a glass-walled control room above a city that is still being built (cranes, a viaduct on V-shaped piers). In the middle a glowing hologram map table of an invented city region (**no real place and no India border**). Ishu stands at the left, IV-AI hovers at the right.

| Time | Beat |
|---|---|
| 0 to 0.7 s | fade in; the table powers on (0.1 to 1.2 s), the city blocks rise with a stagger (0.6 to 2.5 s) |
| 1.0 to 3.1 s | **Ishu: "नमस्ते! मैं ईशु।"** (caption chip in kesar), his mouth follows his own voice |
| 3.5 to 5.8 s | **IV-AI: "और मैं आईवी-एआई।"** (caption chip in beam teal); it raises its arm to point from 4.9 s |
| 5.6 to 8.4 s | IV-AI **draws the river in light**: a beam from its fingertip to a bright point that runs along the river, with a 9-dot trail; the river line draws behind it; Ishu has gone to `think` (5.0 s) |
| 8.7 to 11.0 s | IV-AI **draws the rail corridor**: the dashed kesar line (proposed); the legend appears at 9.2 s: solid = बना हुआ (built), dashed = प्रस्तावित (proposed); Ishu cuts to `surprised` at 9.2 s |
| 11.0 to 12.4 s | labels "नदी" and "प्रस्तावित रेल कॉरिडोर" settle; IV-AI relaxes, Ishu holds the reaction |
| 12.4 to 15 s | Ishu smiles and waves; the **IV-AI wordmark, the Devanagari lockup and the tagline "नक्शा खोलो, सच देखो।"** fade in; a credit line from 13.3 s; fade to black 14.55 s |

The only two spoken lines are the ones above; everything else is sound design.

## How it is made (all free, all local, no GPU)

| Part | How |
|---|---|
| Characters | the cast PNG layers (`../cast/`): per pose a base, a blink and 9 mouth layers, swapped by one function of time; Ishu breathes (1.2% scale about his feet) and sways 0.4 deg; IV-AI hovers y +/- 8 px; the teal under-light on Ishu is a CSS gradient masked by his own base PNG |
| Room | `src/scene.mjs` paints it in SVG: blurred skyline with lit windows, two cranes, a viaduct on V piers, bokeh, glass mullions with a teal rim, counter wall and floor |
| Table | the back layer is a painted PNG (`assets/art/table-back.png`); the map plane is live SVG squashed to 0.26 and scaled 1.3 in CSS (river and rail reveal by `stroke-dashoffset` and a mask on the dashed rail); the city blocks are 46 absolutely positioned divs that rise |
| The beam | an SVG quadratic curve from IV-AI's fingertip (board point of the `point` pose, mirrored) to the point being drawn, with a blurred copy for glow; the point is `getPointAtLength` on the same river and rail paths that are being revealed |
| Time | **every frame is a pure function of time** (`draw(t)` in `index.html`): seeded values only, one GSAP proxy tween drives everything, the timeline registers after fonts and images decode |
| Mouths | `src/mouth.py` turns each voice track into one letter per 30 fps frame (loudness bands and spectral centroid), held at least 2 frames; this is amplitude, not phonemes |
| Voices | `src/voices.py`: Kokoro (Apache-2.0, free, local): Ishu `hm_psi` at 1.04 then +2 semitones; IV-AI `hf_beta` at 1.0 then a light chorus (`src/mix.sh` has the ffmpeg lines; the two fx passes are listed below) |
| Sound | `src/mix.sh`: pink-noise room tone, a soft pad (A and E, low octaves), a rising shimmer while the river draws, a lower one while the corridor draws, a soft pop at the reaction, a two-note chime when the corridor finishes; two-pass loudnorm to **-17.1 LUFS integrated, true peak -1.5 dBTP** (measured on the 960 x 540 file) |

`hyperframes check` passes (lint 0 errors 0 warnings, runtime 0 errors, layout 0 issues, contrast 10/10). Render: **1 min 34 s** for 450 frames at 1920 x 1080 (`--quality looks`, software GL, no WebGL needed, 4-core CPU).

## What the listen-check says (Whisper small, from in-memory audio; not a human ear)

| Line | Whisper heard | Notes |
|---|---|---|
| Ishu, "नमस्ते! मैं ईशु।" | "नमस्ते मैं इशो" (after the shift) | the "!" instead of "।" is kept because Kokoro reads it cleaner |
| IV-AI, "और मैं, आई वी, ए आई!" | "और में आई बी आई" | **Whisper drops the letter ए** in every variant tried (eight spellings); Kokoro does say it, but a human must listen. The on-screen caption is the clean "और मैं आईवी-एआई।" |

Median pitch (autocorrelation, 26 Oct 2026): Ishu 149 Hz (`hm_psi` alone 129; Pathik and Botu's `hm_omega` 133), IV-AI about 185 to 194 Hz (Tara's `hf_alpha` 216). **Only four Kokoro Hindi voices exist, so "distinct" means the unused voice plus a light effect, a modest separation.** Ishan should listen before approving.

## Honest limits

- Characters are held drawings: pose changes are cuts (on beats), and arms do not move between them; the beam is the only live "arm". A richer rig (split arms, head turns) is the next build.
- Ishu's mouth uses 5 of the 9 letters in this line (X A B D E; loudness-driven); a real phoneme pass would use all 9.
- The map is schematic. It is not a real place and shows no external border; it shows the visual language only (solid built, dashed proposed).
- IV-AI's V mouths look best open; the rest shape (X) reads as a calm smile, not a neutral.
- One 15 s shot is not an episode: the production estimate for a full explainer is in `productions/channel2/` (storyboard team), not here.
- Fonts: Hind (OFL). No external images, textures or models: everything is drawn in code.

## Rebuild (PowerShell, from the repo root)

```powershell
npm install --prefix productions/ivai-cast/src
node productions/ivai-cast/src/build.mjs                       # the cast layers and brand (35 s)
# voices (Kokoro venv from productions/chai-pe-ai/demos/talking-characters/README.md)
cd productions\ivai-cast\style-frame
python src/voices.py                                            # assets/audio/ishu.wav and ivai.wav (the third argument overrides the text)
ffmpeg -y -i assets/audio/ishu.wav -af "asetrate=24000*1.122462,aresample=24000,atempo=0.890899" assets/audio/ishu-fx.wav
ffmpeg -y -i assets/audio/ivai.wav -af "chorus=0.7:0.85:28:0.22:0.25:1.3" assets/audio/ivai-fx.wav
python src/mouth.py                                             # assets/mouth.json
sh src/mix.sh                                                   # assets/audio/style-frame-mix.wav (needs a POSIX shell: Git Bash or WSL on Windows)
cd ..\..\..
node productions/ivai-cast/style-frame/src/scene.mjs            # room, table, cast layers, data.js
cd productions\ivai-cast\style-frame
$env:DO_NOT_TRACK = 1; $env:HYPERFRAMES_NO_TELEMETRY = 1
npx hyperframes@0.8.150 check .
npx hyperframes@0.8.150 render --quality looks --output renders/ivai-style-frame-1080.mp4 .
ffmpeg -y -i renders/ivai-style-frame-1080.mp4 -vf scale=960:540:flags=lanczos -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart style-frame-960x540.mp4
```

In the cloud container also set `HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`. Stills are single frames of the render, e.g. `ffmpeg -ss 7.0 -i renders/ivai-style-frame-1080.mp4 -frames:v 1 stills/frame-07.0s.png`.

## Files

| Path | What |
|---|---|
| `index.html` | the HyperFrames composition (state function, DOM layers, beam, captions, end card, audio) |
| `src/scene.mjs`, `src/voices.py`, `src/mouth.py`, `src/mix.sh`, `src/check_voices.py` | art, voices, mouth timeline, mix, listen-check |
| `assets/` | room, table, grain, cast layers actually used (Ishu: talk, think, surprised, point; IV-AI: talk, point, surprised, think), fonts, GSAP, `data.js` (map plane, blocks, mouth timeline), audio |
| `CREDITS.md` | licences |
