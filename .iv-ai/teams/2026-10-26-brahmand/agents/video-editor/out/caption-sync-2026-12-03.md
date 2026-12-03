# Caption sync measured against the speech: Part 1, 3 Dec 2026

Desk: video editor + sound (lead desk, Thursday). Upgrade: the Bhaag scorecard line "captions readable at 390 px and in sync".

## What was built

`templates/brahmand-kit/tools/caption_sync.py`. It is free, runs offline and is deterministic. It uses faster-whisper (MIT, CPU, int8) and Whisper small from a local folder (`--model`, or env `IVAI_WHISPER_DIR`).

- **Measure.** The tool transcribes each line's slice of the voice audio with word timestamps. Settings: language hi, beam 5, temperature 0, and the line's own Devanagari as the prompt. It aligns the heard words to the TTS words, and the TTS words to the caption words, using consonant skeletons in one Latin space. Unmatched caption words (numbers, `km/s`, reordered words) keep the estimate, so nothing is invented. Output goes to `work/caption-sync.json`.
- **Refine.** Whisper's raw word starts are off. The tool corrects them on the audio: every voice onset after 0.15 s or more of silence (below −50 dBFS; Sarvam pauses are digital silence) is a word start and goes to the nearest heard word. Any other start that falls in silence moves forward to the voice.
- **Gate (`--check`).** Exits 1 when the chunk-onset p90 is above 0.12 s on anchored chunks, or above 0.25 s on all measured chunks.
- **Correct (`--apply`).** Writes `work/voices.asr.uncut.json` and `work/voices.asr.json` (with cuts applied, equal to `tighten.derive`). Word times come from the speech; chunks are rebuilt by `captions.build_chunks`; caption words and line times are identical.
- **Pipeline.** README step 1d (after voicing and cuts, before the master and render), plus a tools-table row. `voices_sarvam.py` now runs the measure at the end. It is skipped when faster-whisper is missing or `IVAI_CAPTION_SYNC=0`, and errors are only printed: a dead model path printed "caption sync did not run: ..." and voicing went on.

Timeline: Part 1 has `cuts.json`, so the measure runs on `voices.uncut.json` against the committed uncut `voice-mix.mp3`, the timeline those times are on.

## Findings on Part 1: the letter-count estimate is off by up to 1.4 s

229 caption words, 213 matched to heard words (93 %). 55 voice onsets after silence.

| Measure | n | median abs | p90 abs | max | over 0.10 s | over 0.20 s |
|---|---|---|---|---|---|---|
| Word start: estimate vs heard | 213 | 0.120 s | 0.787 s | 1.76 s | 55.4 % | 36.6 % |
| **Chunk onset: estimate vs heard (all)** | 52 | 0.115 s | **0.865 s** | 1.432 s | 53.8 % | 40.4 % |
| Chunk onset, anchored (reference = true onset, ±10 ms) | 31 | 0.023 s | **0.667 s** | 1.432 s | 41.9 % | 35.5 % |
| Chunk onset, Whisper-only reference | 21 | 0.170 s | 0.952 s | 1.36 s | 71.4 % | 47.6 % |
| Estimate vs true silence onsets (words) | 48 | 0.169 s | 0.859 s | 1.432 s | 54.2 % | 45.8 % |
| Whisper raw start vs true silence onsets | 55 | 0.148 s | 0.240 s | 0.437 s | 56.4 % | 14.5 % |

Why the estimate drifts: it divides each line's voiced time by the letters of the **caption**. The caption is shorter than what is spoken wherever a number or a unit is written as digits, or the script drops words:

- `*28 June 2009*` is spoken as "अट्ठाईस जून, दो हज़ार नौ": "Cambridge" and "Gubbare, champagne, khaana" show about 0.9 s early.
- `3 lakh km/s` is spoken as "तीन लाख किलोमीटर प्रति सेकंड", and the line also drops "तुम", "तुम्हें" and "ही": line 13 runs 0.9 to 1.4 s late.
- `3 lakh km` is spoken as "तीन लाख किलोमीटर": "ek second mein?" shows 0.89 s early.

Worst lines by chunk-onset p90: 13 (1.40 s), 1 (0.88 s), 14 (0.80 s), 5 (0.62 s), 6 (0.57 s). Lines whose caption matches the speech word for word are fine: lines 0, 7, 10, 12 and 15 are within 0.05 s.

The 11 Nov score of 2/2 checked only chunk boundaries and line starts. Line starts are exact because the estimate places them from the audio energy, so that check could not catch drift inside a line.

## The gate threshold, from the evidence

- **0.12 s p90 on anchored chunks.** At a silence onset the reference is the audio itself (10 ms hops). 0.12 s is about 3 frames at 24 fps and about 4 at 30. It sits between the lip-sync limits commonly cited from ITU-R BT.1359: detectable when sound leads by about 45 ms or lags by about 125 ms, acceptable to about 90 ms and 185 ms.
- **0.25 s p90 on all measured chunks.** Mid-speech word starts can only come from Whisper. Whisper's own p90 error at the true onsets was 0.24 s, so a tighter gate there would fail on measurement noise alone.

Part 1 today fails both: anchored 0.667 s and all-chunk 0.865 s. `--check` exited 1.

Added after the Creative QA gate (same night):

- **Outliers.** Any one anchored chunk more than 0.25 s off its onset fails, and so does any line whose chunk-onset p90 is above 0.25 s. QA's m2 (one chunk 1.0 s late) and m3 (7 chunks 0.30 s late) used to pass and now fail.
- **Coverage.** The tool always exits 1, and `--apply` writes nothing, when under 80 % of caption words match the heard speech or no chunk starts on a true onset. Heard words with no voiced 10 ms hop in their span are dropped: on pure silence, the prompt had made Whisper "hear" 46 script words.
- **`--apply`.** It writes nothing and exits 1 unless `rechunk.py`'s checks and the gate both pass on the corrected times.
- **Hook.** The voicing hook passes `--voices work/voices.json --audio work/voice-mix.wav`, so it measures the fresh voicing, never an older mp3. It also sets UTF-8 for Windows.

## The correction, proven on Part 1 (`--apply`)

| | before (voices.json, letter count) | after (voices.asr.json) |
|---|---|---|
| Chunk onset p90, all measured | 0.865 s (n 52) | 0.000 s (n 53), max 0.003 s |
| Chunk onset p90, anchored (true onset) | 0.667 s (n 31) | 0.000 s (n 32), max 0.003 s |
| `rechunk.py --check` | PASS, 58 chunks, shortest 0.50 s, max 2 starts/s | PASS, 59 chunks, shortest 0.48 s, max 2 starts/s |
| Caption words / line times | n/a | identical (checked word by word) |
| Gate | FAIL | `check_after` PASS |

Honest limits:

- The "after" numbers are measured against the same reference the correction used, so they are zero by construction. The independent part is the anchored set: 32 chunks now start on the true voice onset after a pause, where 10 of 31 before were 0.36 to 0.91 s early and 1 was 1.43 s late.
- Mid-speech starts after `--apply` carry Whisper small's own error. At silence onsets that error was a median 0.15 s before the snap. Mid-speech accuracy is not independently measured.
- 16 caption words (7 %) are unmatched and keep the estimate, clamped so times never run backwards: "*28", "2009*", "*3", "km/s" (partly), "jaise" (reordered), "ke" and others.

Visual: `caption-sync-sheet-540x960-2026-12-03.png` shows the 6 worst chunks. Each strip is the waveform with the current caption onset (dashed marigold), the `--apply` onset (green) and the true onsets (grey). The script that draws it sits next to the sheet.

## Recommendation (not switched tonight)

Part 1's renderer still reads `voices.json`. I did not switch it, for three reasons:

1. `part1.js` keys shots and two word-timed overlays to `voices.json`. The "ghadi" bridge card at 100.8 s is one of them, and it would move.
2. Switching means replacing the committed `voices.uncut.json` with the ASR version, re-running `tighten.py`, rendering, and re-checking stills and determinism.
3. Creative QA should watch line 13 and the hook at 390 px first.

The improvement itself is large and verified on the anchored set.

## Determinism and commands

- Ran `caption_sync.py productions/brahmand/parts/ep01-part1 --apply --check` twice (the first run exited 1 on the gate as expected; the second ran without `--check` and exited 0). `caption-sync.json` was byte-identical across the two runs: sha256 `58e780d45e8daad6507ca894b38db4c99987a7a70acacee705154c08a613a879`.
- `voices.asr.json` sha256 `0d40bf80cd4f3c89722252419d23f43262534fb39d3e998e7ecf49e9b6ec1951`. `voices.asr.uncut.json` sha256 `a4591c0089150a1d87fce357eedbcac412d1025f2fc65c626f0586ac6dc0527e`. Both were identical across the two runs.
- `rechunk.py --check` passed (rc 0) on `voices.asr.json`, `voices.asr.uncut.json` and Part 1's `voices.json`. `tighten.py --check` on Part 1 passed (rc 0).
- About 1.6 minutes per run on 2 CPU threads.
