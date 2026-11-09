# ep01-teaser: "Meet IV-AI" (LOG 000)

Launch teaser, about 20 s of speech (22.7 s with the end-card hold, on ESTIMATED timings). Script: `launch/kit-v2/LAUNCH-KIT.md` section 6 (hook H1). Built on Reel 1 v9: its timeline structure, the kit's `fx.mjs` motion system, IV-AI's layer, captions and end card. Team 2026-11-08-brahmand-week1, task T12.

| File | What |
|---|---|
| `teaser.js` | the timeline (`setup`, `prepare`, `frame`); the renderer loads it as the first `*.js` |
| `promo.mjs` | helpers shared with `ep01-trailer` (identical copy there): IV-AI with the LOG screen and boot ring, captions, hook card, kicker, Earth, the brass clocks placed in 2D, the day tiles and strip |
| `tools/est_voices.py` | Reel 1's timing builder, pointed at the LAUNCH-KIT Roman lines (one line per sentence). Rerun with `--voice X.mp3 --words W.json` when Manav's take exists |
| `work/` | `voices.json`, `mouth.json`, `voice-mix.wav` (music bed only), `clips/`, frames (gitignored) |
| `renders/ep01-teaser-540x960.mp4` | the 540×960 preview |

Render (PowerShell, repo root): `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-teaser`. Move `work/frames-540x960` aside after any code change; the renderer never overwrites frames.

## Shots (cues keyed to spoken words with `S.at(word, shotStart)`)
| Shot | From | What | Cut in |
|---|---|---|---|
| hook | 0 | **Frame 0 = the cover.** Kit Earth turned to India. IV-AI is mid-boot with LOG 000 on its screen and a cyan boot ring filling. Its brass clock (MINE) ticks ahead of, and gains on, a clock over India's west coast (YOURS · INDIA). Hook card: MY CLOCK RUNS **AHEAD** OF YOURS, which sinks out on "nikal" | — |
| intro | line 3 "Main IV-AI hoon" | Pull back to orbit. The boot completes (a cyan pulse) and the face comes on. LOG 000 readout with MEET IV-AI. On "Upar": UP HERE, TIME RUNS **A LITTLE DIFFERENTLY** | rise |
| gps · wing · limb · ooty | line 5, "true", "sunaata", "hindi" | Four fast cuts of IV-AI in the week's worlds, under one title: TRUE STORIES OF THE **UNIVERSE**, then IN HINDI | zoom, then whips |
| source | line 6 "Har fact" | IV-AI springs in; a reticle locks on its screen. EVERY FACT / WITH ITS **SOURCE** | zoom |
| end | line 7 "Pehla season" | Reel 1's end card: Earth, IV-AI happy. SEASON 1: TIME, then STARTS SUNDAY on "Sunday", then **IV-AI** BRAHMAND and + FOLLOW | rise |

## Clips used (no new paid calls)
- `d1`: IV-AI beside a GPS satellite, copied from `ep01-reel1-v9/work/clips/d1`.
- `r2-ivai-wing`, `r3-ivai-limb`, `r3-ivai-ooty`: from `production/clips-w1/`, extracted at 24 fps, 540×960 cover-crop (the `_build-common.md` command).

## Checks and deviations
- **On-screen text:** English only. One Marigold word per frame. No pills: the Earth credit is plain text.
- **Earth credit:** "Earth maps: Solar System Scope, CC BY 4.0" sits on the shots that show the kit Earth (hook, intro, end). It is left off the clip and stars-only shots: the Earth in the paid clips is generated, not Solar System Scope's map.
- **No facts or numbers on screen:** the claims audit clears the teaser (LAUNCH-KIT:178, no numbers).
  - "My clock runs ahead" is canon: IV-AI orbits at GPS height (F24, F28; audit section 7, item 1).
  - The clocks' visible gain (IV-AI's second hand runs 1.25× and starts 3 s ahead) is a picture of "ahead", not a measurement, as in Reel 1's gravity shot. No µs number is shown.
- **Timings are estimated** (Manav's measured pace, 2.46 words/s), so the length is 22.7 s against "about 20 s". The real take re-times everything.
- **The end card:** the brief's "SEASON 1: TIME · STARTS SUNDAY" is set as two lines (SEASON 1: TIME, then STARTS SUNDAY between rules), so each lands on its own spoken word and stays legible at 390 px. TIME is white, not Marigold, because the wordmark's IV-AI is the frame's Marigold.
- Audio in this preview is the Reel 1 music bed only (estimated mode, no voice), measured -26.3 LUFS integrated, -13.8 dBFS peak. The real take is mixed by `tools/est_voices.py --voice` with loudnorm to -14 LUFS / -1.5 dBTP; measure the final mp4, not the wav.
- `work/frames-540x960-pre-scrimfix/` holds the frames from before the hook-card scrim fix (moved aside, not deleted); safe to remove.
