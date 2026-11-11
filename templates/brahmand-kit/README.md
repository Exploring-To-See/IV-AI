# IV-AI Brahmand kit: one part, from voice script to video

The daily-part pipeline for IV-AI Brahmand (Ishan, 27 Oct 2026: "let's start"). One persistent three.js stage renders a whole part: the approved cast (Ishu, the 3D toy from `productions/brahmand/cast-v3/`; IV-AI, the probe from `cast-v2/`), the style-frame rooftop plate or the 3D cosmos, props, and a 2D overlay (English captions in Roman letters, chips, cards). Each frame comes out finished; ffmpeg joins frames and the mastered voice.

| Step | Command (PowerShell, repo root) | Output |
|---|---|---|
| 1. Voices (Sarvam Bulbul v4 Flash: Ishu = Kabir, IV-AI = Anand; about Rs 1 per 1,000 characters) | `python templates/brahmand-kit/tools/voices_sarvam.py <voice script .json> <part>/work` | `voices.json` (line times, caption chunks, word times), `mouth.json` (lip-sync letter per 30 fps frame), `voice-mix.wav` (dual-mono stereo, -14 LUFS) |
| 1b. Captions (free, local, no TTS call): rebuild chunks from the word times in `voices.json`, or check them | `python templates/brahmand-kit/tools/rechunk.py <part>` · `... --check` | `voices.json` chunks rebuilt by `tools/captions.py` (no `*key*` span split across chunks, no chunk under 0.33 s, caption words unchanged); `--check` exits 1 on an unbalanced span, a chunk under 0.33 s, more than 3 chunk starts in 1 s, or chunk text that differs from the words |
| 1c. Cut rhythm (free, local, no TTS call): tighten dead air in the voice track | `python templates/brahmand-kit/tools/tighten.py <part> --suggest 0.6` (measure pauses) · write `<part>/work/cuts.json` · `python templates/brahmand-kit/tools/tighten.py <part>` · `... --check` | `voices.json` and `mouth.json` re-derived from `voices.uncut.json` and `mouth.uncut.json` (kept on the first run) plus `cuts.json` (`{"cuts": [{"at", "remove", "why"}]}`, seconds on the uncut timeline, remove in whole 30 fps frames). Refuses a cut with a word or line start inside, any 10 ms window at or above -60 dBFS RMS or a sample at or above -50 dBFS, or a mouth not at rest. `--check` exits 1 when voices/mouth differ from uncut + cuts, a cut is not silent, the source audio changed, or the voices total, mouth frames and `voice-mix.wav` disagree by more than a frame. The voice mp3 is never rewritten: master.mjs applies the cuts. Rebuild captions on `voices.uncut.json`, then re-run tighten |
| 2. Master (free, local; render.mjs runs it when `voice-mix.wav` is missing, as in a fresh clone) | `node templates/brahmand-kit/tools/master.mjs <part>` | `<part>/work/voice-mix.wav` (dual-mono stereo, 48 kHz, -14 LUFS, true peak under -1.5 dBTP after the AAC encode; from `voice-mix-src.wav` or the committed `voice-mix.mp3`), `<part>/work/loudness.json` (before, after wav, after AAC test encode, sha256; commit it). With `work/cuts.json` it trims the cut spans out of the source sample-accurately (4 ms fade at each join, inside digital silence) before mastering and records the cuts, their sha256 and the source sha256; without one it behaves exactly as before. `render.mjs` re-masters when the local wav is not the one `loudness.json` records. Fails if the AAC test encode misses -14 +/- 0.5 LUFS or -1.5 dBTP |
| 3. Stills to check framing | `node templates/brahmand-kit/kit/render.mjs <part> --still 5,26,34` | `<part>/work/stills/` |
| 4. Preview (9:16, 540 x 960, 24 fps) | `node templates/brahmand-kit/kit/render.mjs <part>` | `<part>/renders/<id>-540x960.mp4` |
| 5. Final (after Ishan's go) | `node templates/brahmand-kit/kit/render.mjs <part> --w 1080 --h 1920 --fps 30` | `<part>/renders/<id>-1080x1920.mp4` |
| 6. Loudness check on the final file | `node templates/brahmand-kit/tools/master.mjs <part> --check <part>/renders/<id>-1080x1920.mp4` | PASS or FAIL (judge the full-length file; a short `--from/--to` range reads its own loudness) |

Frames are cached in `<part>/work/frames-<w>x<h>/` (gitignored): delete the frames of a range to re-render only that range (`--from`, `--to`).

| File | What |
|---|---|
| `kit/core.js` | the stage: renderer, bloom, the cosmos sky and stars, Saturn, light rigs (roof, space, party), the rooftop plate as a cropped background that follows the camera's zoom and pan, character caches (Ishu built once per pose and expression, lip sync swaps the face texture; poses blend over 0.3 s), IV-AI face and arm, overlay helpers (`richText` with *key* words in marigold, `pill`) |
| `kit/props.js` | the empty party room (an illustration), brass clocks that tick, the lit Earth with a light ray |
| `kit/stage.html`, `kit/render.mjs` | the page and the Node driver (Playwright, pinned in `productions/brahmand/brand/src`; falls back to a global install when that folder has no `node_modules`) |
| `tools/master.mjs` | voice mastering (applies `work/cuts.json`, dual-mono stereo, two-pass linear loudnorm, AAC test encode, `loudness.json`) and `--check` for any final file |
| `tools/tighten.py` | cut rhythm: applies `work/cuts.json` to `voices.json` and `mouth.json` from their `.uncut.json` originals, checks every cut is silent, `--suggest` measures pauses |
| `tools/voices_sarvam.py` | Sarvam voices + captions + mouths (reuses `tools/voices.py` timing logic) |
| `tools/captions.py`, `tools/rechunk.py` | caption chunking shared by both voice tools (balanced `*key*` spans, 0.33 s minimum) and the free rebuild/check of a part's chunks |
| `assets/plates/roof-tall-1920x2160.png` | the style-frame rooftop (cast-v2 `scenes.mjs`) with extra sky above, for 9:16 framing |
| `assets/photos/` | real photos with verified free licences only; `CREDITS.md` |

A part is a folder with a timeline module (`productions/brahmand/parts/ep01-part1/part1.js`): `setup(kit, data)` builds its props, `frame(kit, S, t)` sets the shot, characters and overlay for time t.
