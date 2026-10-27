# Aaj ka Zila: the daily Short template (IV-AI Bharat)

One JSON file and one command make a 30 to 45 second vertical Short: a hook card, a district map drawn by IV-AI's beam, number cards with their sources, a product photo with its licence line, a chart card, Ishu and IV-AI talking (their own mouth shapes, from their own voices), burned-in captions, an "agla zila?" end card, a credit line, an SRT and a description with sources. Free tools only (Kokoro voices, HyperFrames, ffmpeg). Nothing is uploaded and nothing is public: everything lands in `renders/<id>/`.

**Watch:** `example/channapatna-preview-540x960.mp4` (39.7 s, with sound). **Stills:** `example/stills/` (10 frames of the 1080 x 1920 final and `lipsync-ishu-1.0-1.4s.png`, 12 consecutive frames of Ishu's mouth opening on "Yeh"). **The proof it is true:** `example/FACTS.md`. **The input:** `example/zila.json`.

## The one command

PowerShell, from the repo root. First time only (Section "Set up once"), then for every new Short:

```powershell
$env:DO_NOT_TRACK = 1; $env:HYPERFRAMES_NO_TELEMETRY = 1
cd templates/shorts/aaj-ka-zila
node tools/make_short.mjs example/zila.json            # 540 x 960 preview (about 1.5 min on a 4-CPU box, with the check)
node tools/make_short.mjs example/zila.json --final    # 1080 x 1920 delivery (add --skip-voice to reuse the same voices)
```

Make a new Short by copying the example folder (`example/` to `shorts/<your-id>/`), changing `zila.json`, the two photos and `FACTS.md`, and running the same command on the new JSON. Flags: `--preview` is the default, `--final` renders 1080 x 1920, `--skip-voice` reuses `renders/<id>/work/` voices, `--skip-render` stops after the data, audio, SRT and description, `--check` runs `hyperframes check` on the project first, `--python <path>` picks the Python with Kokoro, `--out <dir>` changes the output folder.

Outputs in `renders/<id>/` (ignored by git): `<id>-preview-540x960.mp4` or `<id>-short.mp4` (with sound, mastered to -14 LUFS), `<id>.srt`, `<id>-description.txt` (title, sources, credits, hashtags), `timings.json` (the measured time of every stage), `work/` (voices, mouth timeline, mix) and `project/` (the HyperFrames project; open it with `npx hyperframes@0.8.150 preview renders/<id>/project` to look at any moment).

## Set up once (PowerShell, Windows)

```powershell
# 1. Node 22+ and ffmpeg on PATH (check: node -v ; ffmpeg -version)
npm install --prefix templates/shorts/aaj-ka-zila                     # d3-geo 3.1.1, pinned
# 2. Kokoro voices (free, local; about 330 MB the first time). Python 3.10 to 3.12:
py -3.12 -m venv $env:USERPROFILE\venvs\tts
& $env:USERPROFILE\venvs\tts\Scripts\Activate.ps1
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install kokoro==0.9.4 soundfile numpy
$env:HF_HUB_DISABLE_TELEMETRY = 1
# tools/make_short.mjs finds %USERPROFILE%\venvs\tts automatically; otherwise: $env:IVAI_PY = "C:\path\to\python.exe"
```

Same venv as `productions/chai-pe-ai/demos/talking-characters/README.md`; if it already exists, only step 1 is needed. Kokoro reads Hindi through espeak-ng, which the `espeakng-loader` wheel ships for Windows. HyperFrames is always called as `npx hyperframes@0.8.150` with telemetry off; on the cloud container `HYPERFRAMES_BROWSER_PATH` is set by the script when `/opt/pw-browsers/...` exists, and on Windows HyperFrames finds or downloads its own Chrome.

## What is on screen (all times come from the voices, not from a clock)

Length is whatever the voice lines add up to (0.3 s lead, 0.22 s between lines, 1.7 s tail): 39.7 s for Channapatna. A scene starts when its first line starts; scenes cross-fade over about 0.35 s. Cues (a number card, the pin, a chart bar) fire on the exact spoken word, found from the audio, so a new script re-times itself.

| Scene | What is on screen | Motion | Driven by |
|---|---|---|---|
| **hook** (from frame 0) | the product photo behind the question in 118 px Hind Bold, a kicker chip, a "one line" chip. Fully visible on frame 0 (it is the thumbnail frame) | photo pushes in 2% to 7% over 5 s; text settles 24 px in 0.4 s | `hook`, `photos[0]` |
| **map** | the state's districts drawn from LGD lines, the highlighted district's edge drawn live by IV-AI's beam (2.1 s), the camera eases into the region (3 s), neighbour names and two city dots, a kesar pin drops on the town with a label and a ripple | the beam leaves IV-AI's fingertip in an arc to the drawing point; trail of 9 dots; the pin falls 70 px (0.45 s, ease-out) | `map`, `place`, cues `map.draw`, `map.pin` |
| **facts** | a header sentence with its source, a "GI" seal, then two number cards (value, label, detail, **source tag on each**) | cards rise 46 px in 0.5 s on the word that says the number | `facts`, `numbers[0..1]`, cues `number.0`, `number.1` |
| **craft** | the second photo, a title, a spindle graphic whose bands of lac go on, two chips with their source tags | chips rise on their words; the spindle bands appear one by one; the photo pushes in 6% | `craft`, `photos[1]`, cues `chip.0`, `chip.1` |
| **chart** | the big third number, a title and source, a four-bar chart, one bar highlighted in kesar with a note | bars grow in 0.7 s staggered; the beam lands on the first bar, then on the highlighted one | `numbers[2]`, `chart`, cues `chart.draw`, `chart.highlight` |
| **end** | wordmark, tagline, "अगला ज़िला?", "Agla zila? Comment karo", a speech bubble ("Mera zila! likho"). The credit line stays on screen the whole video | each element rises 30 to 40 px; fade to black in the last 0.35 s | `end` |

Always on: the series chips (top), the **credit line** under them (photo author and licence, map data licence, "AI voices, characters are fictional"), the caption band (speaker chip + 2 lines at most, key word in the speaker's colour), Ishu bottom left, IV-AI bottom right with a mouth that follows their own audio, a slow grain, a vignette. Safe zones for YouTube Shorts: nothing important below y = 1500 except the characters, and captions sit at y 1088 to 1275 and stay left of x 940 (the right-hand buttons).

Characters: copied from `productions/ivai-cast/` (`assets/cast/`: Ishu talk, think, surprised; IV-AI talk, point; 9 Rhubarb mouth layers and a blink each). Pose follows the scene (Ishu thinks while IV-AI explains and is surprised at the chart highlight; IV-AI points while it draws). Mouth shapes switch per frame and hold at least 2 frames. The mouth timeline is from loudness and brightness, not phonemes (same method as the style frame; a Rhubarb pass would use all 9 shapes).

## `zila.json` field by field

| Field | What | Notes |
|---|---|---|
| `id` | folder and file name | letters, digits, dashes |
| `series` | `deva`, `roman`, `no` | the top chips |
| `place` | `name`, `state`, `lat`, `lon`, `kind`, `note_district` | the pin is projected from `lat`, `lon`; it must fall inside the highlighted district (check it; `example/FACTS.md` F8) |
| `hook` | `kicker`, `question` (`*word*` turns kesar), `sub` | the question is split into two balanced lines |
| `map` | `source` (GeoJSON of one state's districts, `properties.name`), `highlight`, `zoomTo` (districts the camera frames), `labels` (display names), `cities`, `stateLabel`, `note` | **only districts of one state or region; never a national outline** (Survey of India rule). The shipped file is Karnataka. For another state, cut that state's districts from the geoBoundaries IND ADM2 file the same way (`example/FACTS.md` F11; ODbL, keep the `attribution` field) |
| `numbers` | exactly 3: `value`, `label`, `detail`, `tag` | every number needs a **source tag** (the script refuses without one); numbers 1 and 2 are cards, number 3 is the big chart figure |
| `facts` | `head` (with `*kw*`), `tag`, `sealSmall` | the sentence above the cards, with its source |
| `craft` | `title`, `chips[2]` (`text`, `sub`, `tag`) | the "how it is made" beat |
| `chart` | `title`, `bars[]` (`label`, `value`, `highlight`, `note`), `tag`, `note` | 4 bars fit; one `highlight` |
| `photos` | `[ {id: "hook"}, {id: "craft"} ]` each with `file`, `crop` (x0, y0, x1, y1 in source pixels), `credit` (author, licence), `commons`, `note` | Wikimedia Commons or a government image; the licence line is printed on screen and in the description. Pick a licence you can honour (CC BY and CC BY-SA need the author line; CC0 and public domain do not) |
| `end` | `cta_deva`, `cta`, `sub`, `tagline` | |
| `credits` | 2 short lines | printed on every frame under the top chips; keep each under about 80 characters |
| `sources` | `label`, `date`, `url`, `used` (at least 2) | go to the description; open every page before listing it |
| `youtube` | `title`, `body[]`, `hashtags` | description text |
| `lines[]` | the voice | see below |

**Voice lines.** Each line: `who` (`ishu` or `ivai`), `scene` (hook, map, facts, craft, chart or end, each at least once and in that order), `tts` (**Devanagari** for Kokoro: English words must be spelt in Devanagari, numbers in words, "जी आई", "एंट्री"; a Roman line is read with English sounds), `caption` (Roman Hinglish; `*word*` is the key word), `cues` (`{"on": "2005", "do": "number.0"}` fires on the first spoken word that matches; `{"at": 0.4, ...}` is a fraction of the line). Cues needed: `map.draw`, `map.pin`, `number.0`, `number.1`, `chip.0`, `chip.1`, `chart.draw`, `chart.highlight`. Keep each line under about 7 s and the whole Short under 45 s (Kokoro speaks about 11 Devanagari characters a second at these speeds); 413 characters made 39.7 s.

**Voices** (`productions/ivai-cast/cast/*/CHARACTER.md`): Ishu = Kokoro `hm_psi` at 1.04 then +2 semitones; IV-AI = Kokoro `hf_beta` at 1.0 with a light chorus. Kokoro grades its own Hindi voices C; only four Hindi voices exist, so the two separate modestly. **A human must listen before anything goes public.** No real person's voice is cloned; Sarvam is not used.

## The pipeline and what each stage does

1. `tools/voices.py` (Kokoro): speaks every line, applies the voice effect, places the lines on one timeline, turns each character's own audio into one mouth letter per frame, and times every caption word from the voiced part of the audio (running letter count, so pauses do not shift the words).
2. `tools/mapgen.mjs` (d3-geo, Mercator): projects the districts into a 1000 x 1000 box, rewinds the rings, finds the zoom window, the pin, the city dots and the neighbour labels.
3. `tools/make_short.mjs`: validates the JSON (it refuses a number without a source, a photo without a credit line, a missing scene or cue), builds the HyperFrames project (`index.template.html` + `data.js` + assets), masters the sound, renders with the pinned CLI, muxes, writes the SRT and the description.
4. Sound: both voices, a pink-noise room, a soft pad, a tick at every scene change, a chime on the pin and the chart highlight, a rising sweep while the beam draws; two-pass `loudnorm` to -14 LUFS integrated, -1.5 dBTP (measured -14.2 LUFS, -1.5 dBTP on the example; linear mode lands within 0.2 LU), stereo (dual mono masters read 3 LU high if measured as mono).
5. The 540 x 960 preview is a real half-size render (the same page inside a 0.5 scale wrapper, a quarter of the pixels), not a downscaled final.

## Measured on the 4-CPU cloud container (27 Oct 2026, HyperFrames 0.8.150, software GL, 39.7 s, 1,192 frames, 413 characters)

| Stage | Time |
|---|---|
| Kokoro load (warm cache) | 5.4 s (first run ever: about 40 s) |
| Kokoro speaking 7 lines | 8.6 to 10.0 s (whole voice stage, with Python start: 20.5 s) |
| Mouth timeline + caption timing | 0.14 s |
| Map generation | under 1 s |
| Audio mix + two-pass loudnorm | 3.4 s |
| `hyperframes check` | 13.5 s |
| **Render 540 x 960 preview** | **52.7 s** (22.6 fps) |
| **Render 1080 x 1920 delivery** | **155.1 s** (7.7 fps, one worker; 39.5 MB at `--quality delivery`, 12.9 MB after a CRF 20 re-encode that took 26 s) |
| Mux | 1.7 s |
| One command, preview, from nothing (with `--check`) | 1 min 32 s |
| One command, final (voices reused) | about 2 min 40 s |

`example/timings.json` has these numbers. On GitHub Actions' 2-vCPU runners expect 1.2x to 2x these render times (compute-and-cadence.md A.4); see `productions/channel2/launch/ACTIONS-WORKFLOW-DESIGN.md`.

## Checks (all passed on the example)

`hyperframes check`: lint 0 errors (1 warning: file size, same as the other kits), runtime 0, layout 0 errors, contrast 64 of 64 text checks pass AA. Whisper small heard all seven lines as written (numbers as numerals). Ten stills of the final render (0 to 38 s, `example/stills/`) and a 12-frame strip of Ishu's mouth were opened and the problems found were fixed (see the lessons below). Final file: -14.3 LUFS integrated, LRA 4.4 LU, sample peak -1.3 dBFS after AAC.

## Lessons from building it (filed in `.iv-ai/memory/`)

- HyperFrames resets any transform on the composition root: scale a 540 x 960 preview with a wrapper div inside the root, not on `#root`.
- `String.replace` changes only the first match; a placeholder that also appears in a comment is replaced there and left in the attribute (zero-duration render). Use `replaceAll` and keep placeholders out of comments.
- Put the label of a map pin to the side of the pin and the city labels above their dots; centred labels collided with the district names.
- Chunk captions at 22 characters and 76 px; 26 characters wrapped to a second line at 78 px.
- Captions: a one-word chunk ("hai?") flashed for 0.2 s; the chunker now folds orphans into a neighbour.
- Wikimedia's upload host rate-limits shared proxies (HTTP 429); wait and retry with a descriptive User-Agent, and download one standard thumbnail size.

## Honest limits

- The district name is deliberately not on screen for Channapatna (Ramanagara or Bengaluru South: `example/FACTS.md` F9). The template has no field that forces a district name; add one only when the name is settled.
- Characters are held drawings with pose cuts; arms do not move between poses; the beam is the live arm. Mouth shapes come from loudness, not phonemes.
- The caption timing is by speech energy, not by a recogniser, so a long pause inside a word run can shift a chunk by a few frames. Whisper word timings would be tighter.
- Photos: the two Commons photos are CC BY-SA 4.0, which asks for the author line (printed) and share-alike on adaptations of the photo (the crops). Check the share-alike reading before monetising.
- The map has Karnataka's state edge from LGD data (2021), not a Survey of India sheet. It draws no national outline.
- One real Short proves the machine; "the template" rule of YouTube's inauthentic-content policy judges the channel, so vary the hook, the chart and the craft beat from Short to Short (`endless-engine.md` section 7.3 has seven day-formats; this template is the Monday one).
- Nothing here has been listened to by a human or uploaded.

## Files

| Path | What |
|---|---|
| `index.template.html` | the composition (1080 x 1920, 30 fps); never edited per Short |
| `tools/make_short.mjs`, `voices.py`, `mapgen.mjs` | the generator |
| `data/karnataka-districts.geojson` | 30 Karnataka districts (geoBoundaries, ODbL; attribution inside) |
| `assets/` | Hind (OFL), GSAP, grain, wordmark, the cast layers (3 Ishu poses, 2 IV-AI poses) |
| `example/` | `zila.json`, `FACTS.md`, two photos, preview mp4, stills, SRT, description, `timings.json` |
| `package.json` | d3-geo 3.1.1 |
