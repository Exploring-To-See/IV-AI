# Hook writer memory
- 2026-11-17 Brahmand: score each option on curiosity, specificity, stakes, brand fit (1 to 5); the hook text field, frame-0 visual and spoken line must say the same promise.
- 2026-11-17: in a 7-word hook put the number first and the condition last ("Map roz 10 km bhatakta, bina Einstein"); check that the first 2 s alone are honest.
- 2026-11-17: a spoken year costs three Devanagari TTS words; put the year on the frame-0 card and speak it in the next line.
- 2026-11-17: give the promise sentence its own line so timings.json shows its time directly.
- 2026-11-17: viewers can hide overlays (Shorts clear screen) and watch at 2x; the spoken line must carry the hook alone.
- 2026-11-24: count hook words with gen_parts.py words(), not by eye ("Tum har raat ateet dekhte ho" = 6 words, 2.45 s).
- 2026-11-24: a "?" inside a *key* span stops chunks() splitting the sentence; keep "?" outside the span.
- 2026-11-24: a spoken bridge must stay true for years: name where the long video is, not when, with a verb ("ek lambe video mein").
