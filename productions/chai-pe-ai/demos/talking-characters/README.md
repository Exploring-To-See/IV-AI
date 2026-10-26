# Talking characters demo: Botu + Kulhad Dadi, no human voice

Ishan (26 Oct 2026): "Try if the characters can talk rather than me." This is the proof. It is a 17.8 s vertical Short in which two cartoon characters hold a Hinglish conversation in their own AI voices, their mouths move in sync with their own lines, and the captions are burned in. Everything is free and runs locally: it was made on a 4-core CPU with no GPU, no login and no paid call.

**Watch:** `demo-540x960.mp4` (540×960 preview with audio). Stills: `stills/` (`contact-sheet.jpg` = the 1080×1920 frames; `lipsync-botu-4.2-5.0s.png` = 24 consecutive frames of Botu's mouth).

Research behind it (TTS options, licences, paid list, Wan2GP talking models, YouTube rules): `research/niche/topics-2026-10/ai-voices-and-talking-characters.md`.

## The script

Series pill **BEWAKOOF SAWAAL** (CHANNEL.md S5), question "Chand pe din kitna lamba?"

| # | Who | Caption (Hinglish, Roman) | What the TTS reads (Devanagari) |
|---|---|---|---|
| 1 | Dadi | Botu, *chand* pe ek din / kitna lamba hota hai? | बोटू, चाँद पे एक दिन कितना लंबा होता है? |
| 2 | Botu | Dadi, lagbhag *29.5* din! / 15 din dhoop, / phir 15 din *raat*. | दादी, लगभग साढ़े उनतीस दिन! पंद्रह दिन धूप, फिर पंद्रह दिन रात। |
| 3 | Dadi | Arre baap re! / Itne mein toh poora *mahina* / nikal jaata hai. | अरे बाप रे! इतने में तो पूरा महीना निकल जाता है। |
| 4 | Botu | Bilkul! Chand ka *ek din*, / hamara *ek mahina*. | बिल्कुल! चाँद का एक दिन, हमारा एक महीना। |

End card: "Agla sawaal? Comment karo!"

**Fact and source:** NASA Scientific Visualization Studio, "100 Lunar Days" (https://svs.gsfc.nasa.gov/12739/): a day "is the length of time between two noons or sunsets. That's 24 hours on Earth, 708.7 hours (29.53 Earth days) on the Moon", and the mean lunar day is 29.5306 Earth days. "15 din dhoop, 15 din raat" is half of 29.5 each, rounded, which is why line 2 starts with "lagbhag". The on-screen chip reads "1 chand din ≈ 29.5 dharti din · Source: NASA Scientific Visualization Studio". Put the link in the caption when posting.

## How it is built (one folder, five small scripts)

```
tools/script.json        the dialogue: characters (voice, speed), lines (Devanagari chunks for the TTS, matching Roman caption chunks)
tools/make_voices.py     Kokoro speaks each line -> audio/lines/*.wav, audio/botu.wav, audio/dadi.wav (one track per character),
                         audio/mix-raw.wav, audio/timeline.json (line + caption times; caption breaks placed on Whisper word timings)
tools/master_audio.py    two-pass ffmpeg loudnorm -> assets/dialogue.wav (-14 LUFS, true peak -1.5 dBTP, 48 kHz stereo) + silence report
tools/mouth_timeline.py  each character's own track -> one mouth shape per frame (X closed, A small, B mid, C wide, O round)
                         -> audio/mouth.json and assets/demo-data.js
tools/make_characters.py assets/botu-talk.svg (brand Botu without his smile), assets/dadi.svg (new), assets/mouths.js (mouth + blink SVG)
tools/check_asr.py       listen-check: Whisper transcribes every line and prints the character error rate vs the script
index.html               the HyperFrames composition (1080x1920, 30 fps, 17.8 s); reads demo-data.js and mouths.js, plays dialogue.wav
```

In the composition, each mouth shape is its own SVG layer laid over the character's art board, and the timeline makes hard switches at the frame where the shape changes, with no tweening between mouths, as in hand-drawn animation. The speaker leans in and their name tag turns Masala. Both characters breathe and blink at fixed times. Captions use the brand style (Baloo 2 ExtraBold, white, 6 px Ink outline, keyword in Masala; ease-out, no bounce). Botu lands with his one damped bounce.

## Redo it on Windows (PowerShell, from the repo root)

```powershell
cd productions\chai-pe-ai\demos\talking-characters
py -3.12 -m venv $env:USERPROFILE\venvs\tts          # Kokoro needs Python 3.10 to 3.12
& $env:USERPROFILE\venvs\tts\Scripts\Activate.ps1
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install kokoro==0.9.4 soundfile scipy faster-whisper
$env:HF_HUB_DISABLE_TELEMETRY = 1                      # first run downloads Kokoro (about 330 MB) and Whisper small (about 0.5 GB), no login
python tools/make_voices.py
python tools/master_audio.py                           # needs ffmpeg on PATH: winget install Gyan.FFmpeg
python tools/mouth_timeline.py
python tools/make_characters.py
python tools/check_asr.py                              # optional listen-check
$env:DO_NOT_TRACK = 1; $env:HYPERFRAMES_NO_TELEMETRY = 1
npx hyperframes@0.8.150 check
npx hyperframes@0.8.150 snapshot --at 2,5.5,11,17.3
npx hyperframes@0.8.150 render --quality draft --output renders/draft.mp4
ffmpeg -y -i renders/draft.mp4 -vf scale=540:960:flags=lanczos -c:v libx264 -crf 24 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart demo-540x960.mp4
```

Look at the 540×960 preview first, then render the final with `render --quality delivery`. Kokoro's Hindi uses espeak-ng, and the `espeakng-loader` wheel ships it for Windows, so there is nothing else to install. If the caption breaks land on the wrong word, check that `faster-whisper` is installed; without it the script falls back to pauses, then text length.

**New episode:** edit `tools/script.json` (keep the same number of `tts` chunks and `caption` chunks per line), run the four scripts in order, then change the title, pill and fact chip in `index.html` and set the root `data-duration` to the new total (`audio/timeline.json` → `duration`, rounded up).

## What was used, and every licence

| Thing | Licence | Note |
|---|---|---|
| Kokoro-82M TTS (`hexgrad/Kokoro-82M`, `kokoro` 0.9.4, `misaki` 0.9.4) | Apache-2.0 (code and weights) | Voices `hf_alpha` (Dadi, speed 0.9) and `hm_omega` (Botu, speed 1.0). Stock voices; nobody's voice was cloned. |
| espeak-ng (via `espeakng-loader` 0.2.4) | GPL-3.0 (espeak-ng) | Used as a tool to turn Hindi text into phonemes. Not shipped in this folder. |
| PyTorch (CPU) | BSD-style | runtime |
| faster-whisper 1.2.1 + Whisper "small" weights | MIT | Only for caption timing and the listen-check; nothing it outputs is in the video |
| ffmpeg | LGPL/GPL build | loudness, encoding |
| HyperFrames CLI 0.8.150 | (HeyGen's terms) | renders the composition; telemetry off |
| GSAP 3.15 (`assets/vendor/gsap.min.js`) | GSAP Standard License (https://gsap.com/standard-license), as stated in the file header | Same file as `templates/reels/ai-ya-asli/` |
| Baloo 2, Inter (`assets/fonts/`) | SIL OFL 1.1 (licence texts alongside) | Brand fonts |
| Botu (`assets/botu-talk.svg`) | Chai Pe AI brand asset | A copy of `brand/botu/wave.svg` with the smile and the wave lines removed by `make_characters.py`; the mouth is drawn on top. If the brand Botu changes, rerun the script (it fails loudly if the smile path changed). |
| Kulhad Dadi (`assets/dadi.svg`), mouths, moon, layout | Original, made for this demo | Drawn in code to Botu's build rules (BRAND.md section 4): Ink outlines, round shapes, Masala cheeks. Two new illustration-only tints for her clay cup: `#C4653A`, `#A44F2C`. A proposal: she joins the cast only if Ishan says so (then add her to CHANNEL.md and `brand/src/`). |
| Fact | NASA SVS page above | |

## Checks (26 Oct 2026)

- `hyperframes check`: passes. 0 lint errors, 0 runtime, 0 layout and 0 motion findings. The only warnings are the caption keyword contrast (Masala on Paper 2.39:1). As in `ai-ya-asli`, the auditor ignores the 6 px Ink outline that carries the brand captions. The fact chip's "29.5" was changed to Ink on a Masala highlight to clear 3:1.
- **Loudness** of `demo-540x960.mp4`: **-14.0 LUFS integrated, -1.4 dBFS peak** (ebur128). The master file is -14.0 LUFS / -1.5 dBTP; AAC encoding adds about 0.1 dB. First pass found the render at -11.3 LUFS: the mono master was being played on both stereo channels (+3 dB). The fix was to master as dual-mono stereo, now built into `master_audio.py`.
- **Silences** over 0.2 s fall only where intended: the 0.5 s lead-in, the 0.25 to 0.37 s gaps between lines and phrases, and the 1.2 s tail. No line is clipped.
- **Lip sync:** the rendered frames from 4.2 to 5.0 s show exactly the planned shape sequence `XXXXCCCCCBBBBAAXXAAAAAAA` (`stills/lipsync-botu-4.2-5.0s.png`). The mouth timeline and the audio come from the same wav, so they cannot drift.
- **Listen-check (Whisper small, CPU), character error rate per line:** Dadi 13%, Botu 13%, Dadi 6%, Botu 10% (`audio/asr-check.json`). Most errors are near-misses ("चाँद" heard as "चान्त", "साढ़े" as "सारे", "लगभग" as "लगबभक").
- **Choosing voices by score:** for Botu, `hm_omega` beat `hm_psi`, and speed 1.0 did best. For Dadi, `hf_alpha` (6 to 13%) beat `hf_beta` (8 to 17%). The first script had "दो हफ़्ते" in Botu's line, which every voice garbled ("तो हाँते", 26 to 30% error). Rewriting it as "पंद्रह दिन" brought the line to 13%.

## Honest quality notes

- **Voice: 6/10.** Clear and understandable Hindi, but Kokoro grades its own Hindi voices C. The read is careful and newsreader-like, with little playfulness: "Arre baap re!" lacks the surprise a person would put in. Dadi at speed 0.9 sounds mature but not old. Botu sounds like a pleasant young man, not a robot (pitch-shifting him is an option, but it costs clarity). There is no true Hinglish: English words have to be written in Devanagari, and a Roman-script line is read with English phonemes. Very short lines (under about 10 tokens) can sound weak, so bundle them.
- **Mouths: 7/10.** Loudness-driven, so the timing is right but the shapes are generic: a loud "m" can open the mouth, and "o" is guessed from the voice's brightness. Fine for a cartoon. For phoneme-accurate shapes, run Rhubarb Lip Sync (MIT) with `--recognizer phonetic` on the same wavs and feed its A to H/X letters into the same timeline.
- **Picture: 8/10.** On brand and readable at phone size. Bodies stay still apart from breathing and the speaker lean. Arm gestures and eyebrow moves would add life.
- **Overall:** good enough to test Bewakoof Sawaal Shorts with characters. Not good enough for a flagship long video. For those, keep Ishan's voice (CHANNEL.md section 4) or upgrade the TTS (below).

## Upgrade path

1. **Free, on Ishan's GPU:** Chatterbox Hindi finetune (MIT), MOSS-TTS v1.5 (Apache-2.0, multi-speaker, in Wan2GP) and Veena (Apache-2.0, Hinglish-native). Swap the voice step only and keep everything else. Indic Parler-TTS (Apache-2.0) needs Ishan's Hugging Face login to accept its gate.
2. **Fully animated talking Botu:** Wan2GP InfiniteTalk (Apache-2.0) or MiniMax H3 Ref2VA with the wavs from `audio/lines/` and a Botu pose PNG. Test one clip first: these are models trained on people, and a cup-headed robot is unproven.
3. **Paid, only with Ishan's yes:** Sarvam Bulbul v4 Flash (₹1 per 1,000 characters, Indian languages, code-mixed text), ElevenLabs Starter ($6/month; the free plan bars commercial use), HeyGen Voice Turbo ($0 until 30 Nov 2026, needs his account).

## Chatterbox comparison (CPU, 26 Oct)

The same four lines were run through Chatterbox Multilingual (`chatterbox-tts` 0.1.7, MIT, base multilingual checkpoint, `language_id="hi"`, its built-in default reference voice) on the same 4-core CPU, in a separate scratch venv (not in the repo). The Hindi finetune needs Resemble's own loader code, so it was not tried.

| Line | Audio | Time to make | Whisper CER | What happened |
|---|---|---|---|---|
| 1 | 4.6 s | 22.9 s | 13% | fine |
| 2 | 7.0 s | 29.4 s | 91% | said the line, then **babbled extra made-up words** |
| 3 | 8.5 s | 34.8 s | 111% | same: invented speech after the line |
| 4 | 3.8 s | 17.3 s | 13% | fine |

Verdict: on CPU it is about 4 to 6 times slower than real time, and half the lines ran past the script with invented words. That is unusable without a human checking every take. Kokoro made all four lines in seconds with none of these errors, so the demo uses Kokoro. On Ishan's GPU, test the Hindi finetune with a proper reference voice (one we own, never a real person's voice without consent), and listen to every take. The pip package also needed `setuptools<81` (its watermark module imports `pkg_resources`), and every output carries Resemble's inaudible "Perth" watermark.
