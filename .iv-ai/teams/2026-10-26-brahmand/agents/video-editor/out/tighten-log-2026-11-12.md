# Ep 01 Part 1: hook cut rhythm (video editor + sound, 2026-11-12)

Target line (IMPROVE.md section 3, Bhaag): "Hook lands in 2 s with picture and words together". Before 1/2, after 2/2.

## Measured before
- Source: `work/voice-mix.mp3`, sha256 bf0039fb...0e5d52, 48 kHz mono, decodes to 5,024,353 samples = 104.674 s = voices.json total.
- Pause between "rakhi." and "Aur": -45 dB silence 2.092 to 2.736 s (0.644 s); digital zero 2.36 to 2.71 s. Measured onset of "Aur" 2.72 s.
- voices.json: "rakhi." 1.69, "Aur" 2.77, "ek" 2.97, "aaya." 4.07, line 0 end 4.453.
- Hook overlay ("Nobody came to the party") faded at a hard-coded 2.4 to 2.8 s, so it was gone before "ek bhi mehmaan nahi aaya" was spoken (stills t 3.2, 3.9, 4.3: hook off).

## The cut (`work/cuts.json`)
- at 2.2 s, remove 0.466667 s (14 frames at 30 fps, 22,400 samples). Inside the cut: max 10 ms window RMS -83.8 dBFS, sample peak -68.7 dBFS (limits -60 / -50), no word or line start, mouth letters all X.
- Left a 0.19 s breath (-45 dB edge 2.07 to new "Aur" onset 2.26 s).
- Other pauses over 0.6 s (`tighten.py --suggest 0.6`): 12.53-13.30 (0.77 s, turn to Ishu's "Kyun?"), 32.11-33.00 (0.89 s, beat after "naamumkin hai?"), 43.44-44.17 (0.73 s, turn to "Par pehle"), 92.76-94.33 (1.57 s, the scripted 1.2 s payoff hold for "7.5 laps") and five between 0.6 and 0.7 s. All are scripted `hold_after` beats at speaker turns or the payoff, not dead air: left as they are.

## After
- voices.json: "Aur" 2.303, "ek" 2.503 (measured onset about 2.40), "bhi" 2.763, "aaya." 3.603, line 0 end 3.986, line 1 start 4.286, total 104.207 s (within 90 to 120).
- part1.js `hook()` now fades from `wordEnd(S, 0, "aaya") + 0.05` = 4.036 to 4.436 s (new `wordEnd` helper next to `wordT`). Hook text is on screen for the whole promise. The "28 June 2009" pill (y 690 U) and the Hawking card (from y 264 U) do not collide with the hook (y 150 to 250 U); the card and the hook already shared the frame from 0.36 s.
- Literal times left in part1.js are relative durations (fades, 0.18 s shot lead) or cosmetic clocks (blinks, clock hands, the party room's motion run on absolute t); nothing story-keyed drifts.

## Master (`node templates/brahmand-kit/tools/master.mjs productions/brahmand/parts/ep01-part1`)
- wav -14.00 LUFS, -2.21 dBTP; AAC 160k test encode -14.05 LUFS, -1.82 dBTP: PASS.
- wav 5,001,953 samples = 104.207 s (5,024,353 minus 22,400). sha256 eae5c7e6...ff00fc on 5 runs. Join: max sample step 0.0002 within 300 samples of the join (no click).
- No cuts.json: wav a77037b0...cbc847 and loudness.json byte-identical to the committed ones (tested).
- loudness.json gains `cuts` (file sha256 61ce4ea3..., samples) and `previous_outputs` [a77037...], so an older local master is replaced, not mistaken for new voices; render.mjs re-masters when the local wav is not the recorded one.

## Checks
- `tighten.py --check`: PASS (voices total 104.207, mouth 3,127 frames = 104.233, wav 104.207). Negative tests: a cut at 2.6 s into "Aur" refused (RMS -9.8 dBFS, word inside, mouth C/D); a hand-edited total fails.
- `rechunk.py --check`: PASS (58 chunks, max 2 starts in 1 s, shortest 0.50 s).
- `check-pack.mjs`: PASS, 0 failures, 2 warnings (Parts over 90 s for some Instagram accounts; long video hashtags). Part 1 length in the pack is the timings.json estimate (108.98 + 1 s cover), not the voiced 104.207 s; flagged, not hand-edited.
- Determinism: the same still list rendered in two fresh sessions gives identical md5 for all 8 stills (t 2.733: 6a4756d4...). Open: a still's md5 depends on what the session rendered before it (t 2.733 first in a session efdffcdc..., after the list 6a4756d4..., after itself 7766d9a7...; differences sit in a 52 px strip at the left edge, 130 pixels over 16 levels).

## Evidence
- `hook-cut-sheet-2026-11-12.jpg`: before/after stills at the same story moments, spoken word, hook state, and a 0 to 6 s level timeline with the hook band.
- `hook-cut-before-0-6s-540x960-2026-11-12.mp4`, `hook-cut-after-0-6s-540x960-2026-11-12.mp4` (with audio).
