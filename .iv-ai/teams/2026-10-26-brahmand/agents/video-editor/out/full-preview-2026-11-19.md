# Ep 01 Part 1: first full-length 540x960 preview and its checks (19 Nov 2026)

Desk: video editor + sound (lead desk tonight). Scratch worktree at repo HEAD:
`/tmp/claude-0/-home-claude/01341bba-bd76-5b8e-96ec-4371b0a0145c/scratchpad/wt` (all commands below run from its root).
Nothing paid, nothing published, no repo files changed outside this out/ folder.

## 1. Assemble

Frames came from the two range renders the orchestrator started (logs `../renderA.log`, `../renderB.log`):

| Range | Frames | secPerFrame (as logged) | Note |
|---|---|---|---|
| 0 to 52 s | 1248 | 2.23 | ran alongside range B on 2 CPUs; the figure divides by every frame in the range, cached ones included |
| 52 to 104.207 s | 1253 | 1.97 | same |

Then the full assemble:

```
node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-part1
```

- Reused the cache: 2501 jpgs present, zero frames rendered (secPerFrame 0), 18.8 s wall time, all of it the x264 encode.
- No re-master: the local `work/voice-mix.wav` sha256 `eae5c7e6...` matches `work/loudness.json`.
- Output: `productions/brahmand/parts/ep01-part1/renders/ep01-part1-540x960.mp4`, 18,649,815 bytes, sha256 `0136bf21c14102fe0bf2876aaadd6995d9c37a393136022590f69d5542c307ad`.

## 2. Loudness and streams on the muxed full-length file

```
node templates/brahmand-kit/tools/master.mjs productions/brahmand/parts/ep01-part1 --check productions/brahmand/parts/ep01-part1/renders/ep01-part1-540x960.mp4
```

| Measure | Muxed mp4 (tonight) | Target | Earlier AAC test encode (loudness.json) |
|---|---|---|---|
| Integrated | -14.05 LUFS | -14 +/- 0.5 | -14.05 |
| True peak | -2.13 dBTP | <= -1.5 | -1.82 |
| LRA | 4 LU | | 4 |
| Verdict | PASS, exit 0 | | PASS |

ffprobe:

| Stream | Codec | Detail | Duration |
|---|---|---|---|
| video | h264 High, yuv420p | 540x960, 24 fps, 2500 frames (counted with -count_frames), 1.28 Mb/s | 104.167 s |
| audio | aac LC | 2 ch, 48 kHz, 144 kb/s, 4886 frames | 104.207 s |
| container | mp4, faststart | 1.43 Mb/s | 104.207 s |

A/V length against the data:
- voices.json total 104.207 s = audio 104.207 s exactly.
- Video is 2500 frames, not 2501: 104.167 s, 40 ms (0.96 of a 24 fps frame) shorter than the audio. Under the one-frame flag, but it is a dropped frame, not rounding: frame f02500 (t 104.1667) would end at 104.2083, 1.3 ms past the audio, and `-shortest` drops it. Players hold the previous frame for the last 40 ms, so nothing is visible. Proposed fix, not applied: in `render.mjs` drop `-shortest` from the mux (the `-t` on the audio input already bounds the audio), or pad the audio by one frame. Re-check if the 1 s cover frame is appended later, because that changes both lengths.
- mouth.json: 3127 entries per character at 30 fps = 104.233 s, 0.8 of a 30 fps frame past the audio (ceil of 104.207 x 30 = 3126.2). Fine.

The audio stream does not depend on the picture size: the mp4's audio packets hash to MD5 `f600c6d853a3b50ab90464325e1ae863`, and a 1080x1920 dummy mux with render.mjs's exact audio flags (`-ss 0 -t 104.207 -i voice-mix.wav -c:a aac -b:a 160k -ac 2 -shortest`) gives the same MD5. So the 1080x1920 final, made from this wav, carries these exact audio bytes and these loudness numbers (unless a cover frame or bed is added).

## 3. Muted watch

Frames decoded from the muxed mp4 (not the jpg cache), script `scratchpad/sheets.py` and `strips2.py`.

- `part1-full-contact-540x960-2026-11-19.jpg`: 27 tiles, one every 4 s from 0:00 to 1:44, 180 px wide, timestamp burned on each (1660x976, 343 KB).
- `part1-caption-sync-sheet-2026-11-19.jpg`: chunks 0, 6, 12 ... 54 of 58 (10 tiles), frame at chunk start + 0.1 s, 270 px wide, chunk index, times and expected text on each tile, magenta guides at y 125 U and y 785 U (Instagram top and bottom UI bands from LEARNINGS 11 Nov) (1374x972, 279 KB).
- `part1-mouth-sync-strips-2026-11-19.jpg` and `part1-mouth-sync-robot-2026-11-19.jpg`: 7-frame strips around the first word of lines 8, 11, 14 and 9, 16 (268 KB, 135 KB).

Caption findings (10 of 10 sampled chunks):
- Every sampled chunk shows its own text at +0.1 s, including the 9 past 20 s; no stale or early caption.
- Every caption sits between the guides (roughly y 500 to 560 U on character shots and the 1905 card, y 760 to 790 U on the Earth shot and the robot shots at 1:12 to 1:20, where it is closest to the bottom band; worth a 390 px check by QA on chunk 42 "Khade ho ya rocket mein" and the 1:12 "Light ki speed har dekhne" frame).
- 16 to 25 s (the envelope on the cream tablecloth, chunks 9 to 13): white captions on a near-white table. At 540 px the dark stroke keeps them readable; at 180 px they ghost. A dark band or stronger shadow behind captions on light plates would fix it (motion designer).
- One-word second lines from the wrap: "party" (chunk 0), "ke" (16.5 s), "jaise" (chunk 30), "mein" (chunk 42), "lakh" (1:20). Not chunk orphans (chunks are fine), wrap widows; balance the two lines (CSS `text-wrap: balance` or a width nudge).
- 52 to 58 s: the caption overlaps the row of small clocks, a busy background under the text.
- 42.2 s: the chips "PLANES / LABS / YOUR PHONE" appear while the caption says "Mere phone mein?", the caption repeated by a chip at the same moment (LEARNINGS 11 Nov dual coding note). Minor.

Audio-sync spot checks (lines after 40 s; word time from voices.json, audio onset = first 25 ms window above -45 dBFS on voice-mix.wav, mouth from mouth.json at 30 fps and as rendered at 24 fps):

| Line | Who | First word | Word start | Audio onset | Mouth first open (render, 24 fps) | Offset vs word | Speaker on screen? |
|---|---|---|---|---|---|---|---|
| 8 | Ishu | "Par" | 43.720 | 43.700 | 43.833 (shape C) | +113 ms | yes, wide shot |
| 11 | IV-AI | "1905" | 59.998 | 60.000 | 60.000 (D) | +2 ms | no (1905 card) |
| 14 | Ishu | "Ruko," | 83.788 | 83.775 | 83.833 (D) | +45 ms (24 fps grid) | no (Earth) |
| 9 (extra) | IV-AI | "Newton" | 49.149 | | 49.167 (D) | +18 ms | no (clock) |
| 16 (extra) | IV-AI | "Aur" | 93.866 | | 93.875 (D), screen face visibly opens on the word frame | +9 ms | yes, robot close |

Read: mouth data is on time to within the 24 fps grid on 4 of 5 lines. Line 8 opens 113 to 133 ms after the audible "Pa": the mouth stays X (rest) through the P instead of A (closed), then opens. Audio leading picture by more than about 45 ms can be noticed, so QA should eyeball 43.6 to 43.9 s at full size; possible fix is to start the open shape one or two 30 fps frames earlier on lines that begin with a bilabial (rhubarb-style data, motion designer). 3 of the 5 lines after 40 s play with the speaker off screen, so lip sync can only be judged on Ishu's wide shots and the robot close-ups.

## 4. Audio alone (lesson: Gavin Herman, "How To Sound Design ANY Video In 15 Minutes", youtube 9jBic4IDfxA, chain as given in the brief; video not opened tonight)

Measured on `work/voice-mix.wav` (dual-mono stereo, 48 kHz, 104.207 s), left channel, ffmpeg only:

| Check | Number | Meaning |
|---|---|---|
| Full band RMS | -17.56 dBFS (peak -2.26) | reference |
| Below 80 Hz (4 cascaded 80 Hz low-passes) | -46.98 dBFS RMS, -29.4 dB vs full | about 0.1 % of the energy: no rumble |
| 80 to 300 Hz (body) | -22.48 dBFS, -4.9 dB vs full | voice body present |
| 2 to 4 kHz (presence) | -31.55 dBFS, -14.0 dB vs full | |
| 5 to 9 kHz (sibilance) | -41.17 dBFS RMS (peak -11.3), -23.6 dB vs full | in 2953 voiced 25 ms windows the band never came within 8.2 dB of the full band (p50 -33.4, p95 -13.1, p99 -9.4 dB); loudest ess window -12.1 dBFS band RMS |
| Above 16 kHz | -54.75 dBFS, -37 dB vs full | the mp3 source is already band-limited |
| Noise floor in the 17 cut pauses (line gaps, 20 ms margins) | -inf RMS and peak in all 17 | digital silence, no room tone; silencedetect at -80 dB finds 35 silent spans |
| Integrated / LRA (ebur128) | -14.0 LUFS / 4.1 LU (low -16.5, high -12.3) | |
| Short-term (3 s) loudness | p10 -16.4, p50 -14.8, p95 -12.3, max -10.7 LUFS | already tight |
| Per speaker (integrated over each speaker's lines) | Ishu -11.8 LUFS (8 lines, 20.6 s), IV-AI -14.7 LUFS (9 lines, 74.1 s) | Ishu is 2.9 LU louder; every Ishu line (-10.4 to -12.4) is louder than every IV-AI line (-13.7 to -15.1) |

Lesson steps against the Sarvam voices:

| Step | Needed? | Evidence |
|---|---|---|
| Noise reduction | No | pauses are -inf; a denoiser on clean TTS only adds artefacts |
| Gate | No | nothing to gate between lines; it would be a no-op |
| High-pass ~80 Hz | Optional, not needed | sub-80 energy -29.4 dB below total; harmless safety on a future bed mix |
| Low-pass ~16 kHz | No | above-16 kHz already -37 dB (mp3 band limit) |
| Warmth EQ | Ear call, not measurable here | body band present; ask for a listen, no change proposed |
| Compressor | Not for dynamics (LRA 4.1 LU); yes in spirit for speaker balance | the one measured problem is the 2.9 LU Ishu vs IV-AI gap, better solved by a per-speaker gain than a compressor |
| De-esser | No | sibilance band never within 8.2 dB of full band |
| Limiter | Already done | loudnorm linear with TP target -2.0; final -2.13 dBTP |
| Bed ducked with a mid-range EQ dip | Yes, once a bed exists | hyperframes-audio voiceover carve does exactly this; Part 1 has no bed |
| SFX peak on the visual motion peak | Yes, once SFX exist | Part 1 has no SFX |

Measured problem with a small fix (described, not applied, since Ishu being the louder, excited kid may be a casting choice):
in `master.mjs`, before the pan and loudnorm, add a per-speaker gain from voices.json, e.g. for each Ishu line `volume=-2.5dB:enable='between(t,START,END)'` (times on the cut timeline, so apply after the cut chain), then let the existing two-pass loudnorm bring the whole mix back to -14. Expected result: Ishu about -14.3, IV-AI about -14.7 before the final normalise. It changes the wav sha256, so loudness.json, the AAC proof and every render would refresh. Needs Ishan's ear (see requests).

Also note: the pauses are absolute digital silence. With no bed, every gap drops to nothing, which can read as dead air on earphones; a bed (or a very low room tone) fills it.

What a ledger-first bed for Part 1 would need (music-sourcing skill; no downloads tonight):
1. A "Music and SFX" ledger table for Brahmand (none exists in `productions/brahmand/` yet), one row per cue before it enters the cut: date, gate, cue time, file, source and plan, licence name and link, attribution text, receipt or licence file, cost, approved by.
2. Rung choice: SFX from rung 1 (`free-asset-sources`, licence read per item; `freesound-mcp` is queued and needs a free API key). A bed from rung 2 (`epidemic-sound-mcp`, paid subscription: Ishan decides) or rung 4 generated (paid plan for commercial rights; AI disclosure per `ai-music-and-sound`). Licence must cover YouTube and Instagram, monetised, and the long video.
3. A mix step in the kit: `master.mjs` only handles voice. Voice plus bed plus SFX must be summed (bed carved under the voice in the mid range, ducked in speech) before the loudnorm, and `--check` re-run on the full-length file.
4. SFX cue candidates from tonight's contact sheet (to be tied to word times, not seconds): envelope and "SENT AFTER THE PARTY" stamp (about 16 to 20 s), Newton clock ticks (about 52 to 58 s), the 1905 card reveal (60.0 s, on "1905"), the light streak (about 72 s), the Earth laps counter (about 88 to 92 s), the "PART 2 TOMORROW" chip (about 1:40).
5. Attribution text into the posting caption at the same gate, receipts next to the ledger.

## 5. Proposed scores (QA judges)

- Pipeline, "a preview at 540x960 exists before any final": 2/2 proposed (was partial: 0 to 20 s only). Evidence: full-length `ep01-part1-540x960.mp4`, 2500 frames, 104.207 s, assembled by the one kit command from cache; contact and caption sheets cover 0 to 104 s. Pipeline 5/6 to 6/6 if QA agrees.
- Loudness: the 8 Nov row says "2/2 once `--check` passes on the final 1080x1920 render". Tonight `--check` passes on a muxed full-length file (-14.05 LUFS, -2.13 dBTP), and the audio packets are byte-identical (MD5 f600c6d8...) to a 1080x1920 mux with the same flags. Proposed 2/2, or keep 1/2 strictly by the letter until the 1080x1920 final exists; QA's call. Either way the 1080 final needs one `--check` run, and a new one if the cover frame or a bed is added.

## Open items for other desks
- Motion designer: caption backing on the cream table plates (16 to 25 s); balanced two-line wraps; line 8 bilabial mouth timing.
- Kit (video editor, tiny): drop `-shortest` in render.mjs so the last frame survives.
