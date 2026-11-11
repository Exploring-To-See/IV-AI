# Gate: Ep 01 Part 1 hook cut rhythm (creative QA, 2026-11-12)

Line: "Hook lands in 2 s with picture and words together" (IMPROVE.md section 3, Bhaag). Claimed 1/2 to 2/2.

**Verdict: PASS WITH NOTES.** Score 2/2. Part 1 total 11/16 (was 10/16 with Hook 1).

All numbers below were re-run by QA in scratch copies (`scratchpad/qa/A`, `B`, `C`, `N`), not copied from the editor's log.

## Verified
| Claim | Evidence (QA re-run) | Result |
|---|---|---|
| One cut at 2.2 s, 0.466667 s (22,400 samples, 14 frames) | `cuts.json` sha256 61ce4ea3...; `tighten.py --check`: window RMS -83.8 dBFS, peak -68.7 dBFS, no word inside, mouth X | PASS |
| Word times | voices.json: Aur 2.303, ek 2.503, aaya. 3.603, line 0 end 3.986, line 1 start 4.286, total 104.207 | PASS |
| Hook fade 4.036 to 4.436 s | `wordEnd(S,0,"aaya")` = line end 3.986 (last word) + 0.05; no other hard-coded story times left in part1.js (grep) | PASS |
| Master | two fresh scratch runs: wav sha256 eae5c7e6...b1d both times; loudness.json byte-identical to the repo one; AAC -14.05 LUFS / -1.82 dBTP | PASS |
| No cuts.json masters as before | scratch N with HEAD voices/mouth/loudness and no cuts: wav a77037b0...c847, loudness.json byte-identical to HEAD | PASS |
| uncut files = HEAD | voices.uncut.json = `git show HEAD:.../voices.json` (c94f0a58...), mouth.uncut.json = HEAD mouth.json (6fa68ee2...) | PASS |
| voice-mix.mp3 unchanged | `git diff --quiet HEAD` clean, sha256 bf0039fb... | PASS |
| tighten.py idempotent | applied twice in scratch A: voices.json b8113d63..., mouth.json 270f6b2c... both runs, equal to the repo | PASS |
| Checkers | `tighten.py --check` PASS; `rechunk.py --check` PASS (58 chunks, max 2 starts/s, shortest 0.50 s); `check-pack.mjs` PASS 0 failures, 2 known warnings | PASS |
| Desynced input | word 1 of line 3 moved +0.1 s in scratch B: `tighten.py --check` fails | PASS |
| No click | master wav, 300 samples either side of the join: max sample step 0.00018; after preview 2.05 to 2.30 s: steps only at the "Aur" onset (speech) | PASS |
| Breath | after preview: -45 dB gap 2.07 to 2.27 s (0.20 s, was 0.66 s), level slides -44 to -82 dB before the join, then "Aur" at 2.28 s: sounds like a breath, not a chop | PASS |
| Lip sync | mouth open vs wav energy (> -35 dB) per 30 fps frame: uncut 92.1 % agreement, best lag 0; cut 92.1 %, best lag 0. Strips at 2.2, 10, 50, 100 s line up | PASS |
| On-screen text at 390 px | after mp4 at 0.5, 2.3, 3.2, 3.9, 4.2, 4.4 s: hook ("Nobody came to the party") readable and English, held through "nahi aaya.", fading at 4.2, gone at 4.4 when the "28 June 2009 · Cambridge" pill comes in; no collision with the Hawking card or the pill | PASS |

## Why 2/2
Picture and hook text land at 0 s; by 2 s the voice has set up the party, and the twist "Aur ek bhi mehmaan nahi aaya" (2.30 to 3.99 s) is now spoken while the hook text is on screen. Before, the text faded at 2.4 to 2.8 s, before the twist was spoken. Note: the spoken twist still starts at 2.30 s; getting it under 2 s needs a script change and revoicing (paid), not a further cut.

## Notes (not blocking)
1. **Stale-wav promotion (medium, for the video editor).** master.mjs treats any voice-mix.wav whose sha256 is not in loudness.json as new voices and moves it to voice-mix-src.wav. With the new render.mjs stale trigger, an old local master made by a different ffmpeg build (Ishan's Windows) is promoted to source, re-mastered and cut again. Scratch C (one byte changed in the uncut master): render path would succeed with AAC -1.53 dBTP; only `tighten.py --check` catches it ("source audio changed"). Still better than before (render used an uncut wav out of sync). Fix idea: on the stale path render.mjs deletes the gitignored wav before mastering, or master.mjs promotes a wav only with a flag, and render.mjs runs `tighten.py --check`.
2. `before.as_is` in loudness.json now measures the cut source (-16.05 vs -16.04): label it, or measure the source uncut.
3. Render loop and mp3 safety: the trigger cannot loop (master records the new output sha, so the next compare matches; a failing master exits 1) and master.mjs never writes voice-mix.mp3.
4. Render-order md5 differences: pre-existing (QA memory 8 Nov: PSNR 57 dB on the first still after load; 11 Nov: depends on the previous render). Not caused by this upgrade, does not block it; it stays open on the Pipeline line "same frame renders twice identically". QA did not re-render stills tonight.
5. check-pack's Part 1 length is the timings.json estimate (108.98 s), not the voiced 104.207 s; flagged by the editor, still open.

No trivial fixes needed; README rows 1c and 2 match the code.
