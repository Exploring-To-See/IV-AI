# Gate: caption sync measured against speech (Part 1), 3 Dec 2026

Creative QA on the video editor's Thursday upgrade: `templates/brahmand-kit/tools/caption_sync.py` (new), the `voices_sarvam.py` hook, README step 1d, and the new untracked files in `productions/brahmand/parts/ep01-part1/work/` (caption-sync.json, voices.asr.json, voices.asr.uncut.json). Desk report: `.iv-ai/teams/2026-10-26-brahmand/agents/video-editor/out/caption-sync-2026-12-03.md`.

## Verdict: PASS WITH NOTES

Every desk claim reproduced. The measurement is real: three old caption onsets per spot-checked line sit inside the wrong word, and the ASR onsets land on the word, checked by my own method (ffmpeg silencedetect plus Whisper on each pause-bounded slice with no prompt). The gate has three weaknesses (notes 1 to 3) to fix before Part 1's renderer switches to `voices.asr.json`. Note 4 matters on Ishan's Windows machine.

## Scores

- **Sub-rubric "caption sync measured against speech": 2/2.** It is measured (Whisper word times plus silence onsets). A `--check` gate exists, sits in the pipeline as README step 1d, and the measure runs automatically at voicing. The correction is proven on Part 1: anchored p90 0.667 s before, 0.000 s after, with 4 of 4 spot-checked anchored onsets confirmed independently. Held at 2 with notes because a p90 gate lets a single chunk 1 s late pass (mutation 2).
- **Part 1 Bhaag line "captions readable at 390 px and in sync": 1/2 now** (was 2/2 on 11 Nov). The renderer still reads `voices.json`, which fails the new gate (anchored p90 0.667 s, all 0.865 s, worst 1.43 s late). Readable yes, in sync no. Back to 2/2 once `part1.js` reads the corrected times, the word-timed overlays (ghadi card at 100.8 s) are re-keyed, and stills and determinism are re-checked. The 11 Nov 2/2 only checked line starts and chunk boundaries, which the estimate gets right by construction.

## Evidence

### 1. The gate and determinism (scratch copies, never the repo part)
Part 1 copied twice to the scratchpad with tar, leaving out caption-sync.json and voices.asr*. Run with `IVAI_WHISPER_DIR=/tmp/claude-0/fw-small HF_HUB_OFFLINE=1`.

| Run | Command | Exit |
|---|---|---|
| run1 | `caption_sync.py <scratch>/run1/ep01-part1 --check` | **1** (`FAIL chunk-onset p90: anchored 0.667 s (max 0.12), all 0.865 s (max 0.25)`) |
| run1 | `... --apply` | 0 |
| run2 | `... --apply --check` | 1 (gate on the old times; `apply.check_after` PASS, `rechunk_check` PASS, 59 chunks, shortest 0.48 s, max 2 starts/s) |

sha256, repo vs run1 vs run2, all three identical:
- caption-sync.json `58e780d45e8daad6507ca894b38db4c99987a7a70acacee705154c08a613a879`
- voices.asr.json `0d40bf80cd4f3c89722252419d23f43262534fb39d3e998e7ecf49e9b6ec1951`
- voices.asr.uncut.json `a4591c0089150a1d87fce357eedbcac412d1025f2fc65c626f0586ac6dc0527e`

Summary numbers match the desk table exactly: 229 words, 213 matched; word p90 0.787 s; chunk onset all p90 0.865 s (n 52, max 1.432); anchored p90 0.667 s (n 31).

### 2. Spot check by my own method (lines 1, 13, 14)
Method: `ffmpeg -af silencedetect=noise=-50dB:d=0.15` on the committed uncut `voice-mix.mp3` for the voice onsets. Then faster-whisper on each slice between onsets with **no initial prompt** (`scratchpad/spot/seg.py`), to hear which word starts there.

| Chunk | Old (voices.uncut.json) | New (voices.asr.uncut.json) | Silence end (ffmpeg) | What is heard there |
|---|---|---|---|---|
| L1 "Gubbare, champagne, khaana," | 7.103 | 8.010 | 8.016 | 6.95 to 7.98 "केमब्रिच" (Cambridge), 8.00 to 9.01 "गबारे". Old is **inside "Cambridge", 0.91 s early** |
| L1 "sab taiyaar tha." | 10.243 | 10.910 | 10.917 | 10.03 to 10.90 "काना", 10.90 to 11.79 "सब". Old is inside "khaana", 0.67 s early |
| L13 "Khade ho ya rocket mein" | 75.932 | 74.862 | (74.681 = "tum") | 74.86 to 75.76 "करे हो". Old is in "ya rocket mein", 1.07 s late |
| L13 "bhaag rahe ho," | 77.982 | 76.622 | none (mid-speech) | 76.62 to 77.55 "बाग रहे हो". Old falls after the next pause, in "light tumhe", 1.36 s late |
| L13 "light hamesha lagbhag *3 lakh*" | 79.102 | 77.670 | 77.670 | 77.60 to 80.05 "लाइट तुमे हमेशा लगबग"; 79.10 to 80.05 is only "...लगबग". **1.43 s late** |
| L13 "*km/s* se chalti dikhegi." | 81.842 | 80.890 | (80.071 = "teen laakh") | 80.89 onward "किलो मीटर प्रती सेकंट से ही चलती"; 81.84 onward "से ही चलती". 0.95 s late |
| L14 "*ek second* mein?" | 86.555 | 87.440 | 87.441 | 85.71 to 87.42 "तीन लाग किलोमीटर", 87.42 to 88.30 "एक सेकिन में". Old is inside "teen laakh kilometer", 0.89 s early |

All 4 anchored new onsets sit within 7 ms of ffmpeg's silence end. The 3 mid-speech new onsets sit at the heard word. Every old onset is in the wrong word.

### 3. Caption words and rules (my script plus the tools)
For both `voices.asr.json` against `voices.json` and `voices.asr.uncut.json` against `voices.uncut.json`: word lists identical in every line; line start, end, caption and tts identical; top-level keys identical (plus `caption_sync`); total identical; chunk text equals the words with `*` stripped; word times strictly increasing and inside each line. 59 chunks; shortest 0.480 s (rule 0.33 s); at most 2 chunk starts in any 1 s (rule 3).
- `rechunk.py <file> --check`: rc 0 on voices.asr.json, voices.asr.uncut.json and voices.json.
- `tighten.py productions/brahmand/parts/ep01-part1 --check`: rc 0.
- `voices.asr.json` is **byte-equal** to `tighten.dump_voices(tighten.derive(voices.asr.uncut.json, mouth.uncut.json, cuts))`. The desk's "equal to tighten.derive" claim holds.

### 4. Part 1 committed files unchanged
`git diff --quiet HEAD -- productions/brahmand/parts/ep01-part1`: no diff. Blob hashes, HEAD and working tree, are equal for voices.json (fbb35c1), voices.uncut.json (23cf788), voice-mix.mp3 (3d288c6), cuts.json (9bbde7c), mouth.json (24c0cd1), mouth.uncut.json (1b500b2) and loudness.json (47125e1). Only the 3 new files are untracked.

### 5. The voices_sarvam.py hook cannot fail voicing
Read: the call is the last statement of `main()`, after voices.json is written; the whole body is inside `try/except Exception`; the subprocess has a 1800 s timeout. Exercised with a harness that imports `voices_sarvam` and calls `caption_sync(work)` (scratchpad `hook/t.py`). Every case printed and returned: `IVAI_CAPTION_SYNC=0` (silent return); `faster_whisper` hidden (`sys.modules[...] = None`, prints "skipped"); `subprocess.TimeoutExpired`; `OSError`; `find_spec` raising `ValueError`; a real run on a work folder with no audio (prints "did not run: no voice audio"). Not caught: `KeyboardInterrupt` (correct).

### 6. Sheet and docs
`caption-sync-sheet-540x960-2026-12-03.png`, viewed: 6 strips, English-only labels (quoted captions in Roman Hinglish), legend clear, times readable at 540 px. The footer and legend are small grey text, readable but faint. No em dashes in the desk report, the sheet script or the README diff. The single em-dash character in caption_sync.py is inside a strip() character set (code, correct).

### 7. Mutations (scratch copies, `--check`)
| # | Mutation | Expected | Result |
|---|---|---|---|
| m1 | voices.uncut.json replaced by the corrected voices.asr.uncut.json (the "switched" Part) | PASS | PASS, rc 0 (all p90 0.000, anchored 0.000, n 32) |
| m2 | one chunk (L13 "light hamesha", anchored) moved **+1.0 s** | FAIL | **PASS, rc 0** (p90 0.000, max 1.000). The p90 gate does not see one bad chunk |
| m3 | 7 chunks of lines 13 and 14 moved **+0.30 s** | FAIL | **PASS, rc 0** (all p90 0.241 against a 0.25 limit; anchored p90 0.002, since only 2 of the 32 anchored chunks moved) |
| m4 | voice-mix.mp3 replaced by 104.7 s of digital silence | FAIL | FAIL, rc 1, but for the wrong reason: Whisper, prompted with the script, "heard" **46 of 229 words in pure silence** (L7 3/3, L12 3/3), and their random times broke the all-chunk p90 (2.918 s). Anchored n 0 counted as 0.0 s |
| win | m1 with `PYTHONIOENCODING=cp1252` (Windows stdout when piped or redirected) | runs | **rc 1, UnicodeEncodeError** on the first per-line print (Devanagari "heard:") |

## Notes (for the desk; none fixed by QA)

1. **The gate is blind to outliers and to local drift (m2, m3).** One chunk 1 s late passes, and a whole line 0.3 s late passes. Add a max rule (for example, any anchored chunk over 0.20 s fails, or any chunk over 0.50 s) or a per-line p90, and re-run m2 and m3 to prove it.
2. **No coverage floor, and the prompt invents words (m4).** On silence the initial prompt made Whisper emit script words that aligned. Fail or warn when the matched share falls below about 80 % or anchored n is 0. Drop heard words whose span is silent, since `snap()` keeps a start that has no voiced hop after it. Without this, `--apply` on a bad or mismatched audio file would write invented times.
3. **The hook can measure stale audio.** `resolve()` prefers `voice-mix-src.wav`, then `voice-mix.mp3`, then `voice-mix.wav`, and uses `voices.uncut.json` whenever cuts.json exists. Re-voicing Part 1 (or any Part with a committed mp3 or cuts) through `voices_sarvam.py` writes a new voice-mix.wav and voices.json. The hook then measures them against the OLD mp3 and voices.uncut.json, and the numbers are wrong without any error. Pass the fresh audio and voices file from the hook, or refuse when voices.json is newer than the chosen audio.
4. **Windows: the hook will always print "did not run" on Ishan's machine.** `voices_sarvam.py` runs the tool with `capture_output=True`. On Windows a piped child's stdout is cp1252, and the per-line print of Devanagari raises UnicodeEncodeError (reproduced with PYTHONIOENCODING=cp1252). A PowerShell `> log` redirect fails the same way. Fix: `sys.stdout.reconfigure(encoding="utf-8")` in caption_sync.py, or `env={**os.environ, "PYTHONIOENCODING": "utf-8"}` plus `encoding="utf-8"` in the hook's `subprocess.run`. Voicing itself is not affected.
5. The `--apply` "after" numbers are 0.000 by construction (desk says so). The sheet header "0.86 s before -> 0.00 s after" should say so too, for example "after (by construction)". The independent proof is the anchored set and this gate's spot checks.
6. `--apply` writes the files even when `rechunk_check` fails, and the exit code reflects only the old-times gate. Exit non-zero when `apply.rechunk_check` or `apply.check_after` is FAIL.
7. README 1d says the default "downloads 'small' once". That is a network fetch. Name the local-folder route first (`--model` or `IVAI_WHISPER_DIR`) and say it is a one-time free download.
8. Minor: `resolve()` on a `work` folder with no voices.json looks in `work/work`, so the error message names the wrong path. The sheet legend and footer text are faint at 540 px.

## Before switching the renderer (desk's own list, agreed)
Fix notes 1 and 2 and re-run m2, m3 and m4. Then replace voices.uncut.json and re-run tighten, re-key `part1.js` word-timed overlays (the ghadi card at 100.8 s), render stills at every text beat for lines 1, 13 and 14 at 390 px, run determinism.mjs, and QA again.
