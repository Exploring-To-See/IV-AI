# Reel 3 (LOG 003): "These shouldn't get past 660 m"

IV-AI Brahmand, Week 1, Tuesday. Built by T11 (team 2026-11-08-brahmand-week1, video-editor) on 9 Nov 2026 on the brahmand kit, matching the approved Reel 1 v9 (`../ep01-reel1-v9/`): the same timeline structure, `fx.mjs` motion system, designed cuts and word-keyed cues. `fx.mjs` here is a copy of `templates/brahmand-kit/kit/fx.mjs` as of 10 Nov 05:27 (T9b: the telemetry-plate LOG readout `tag()` and the dimension-line `kicker()`, which this reel's kickers now use); re-copy it before a final render if the kit copy changes again.

- **Script:** `scripts/ep01-parts/v6-ivai-log/WEEK1.md`, "Reel 3" (draft 3, with T3's fixes). Shot list: `production/PRODUCTION-PLAN.md`, "Reel 3".
- **Voice:** Manav's real take, `production/voice/out/reel3-manav.mp3` (95.7 s) with `reel3-words.json`, aligned sentence by sentence onto the Roman script by `tools/est_voices.py` (`templates/brahmand-kit/kit/align_voice.py`), mixed with the Reel 1 bed at -14 LUFS into `work/voice-mix.wav`. Length: **97.1 s**.
- **Captions:** none burned in (Ishan, 10 Nov). Closed captions ship as `work/captions.srt` (Roman Hinglish, numbers as digits). Muted viewers follow the English on-screen lines, at least one every 6 to 8 s.
- **Status:** 540 x 960 preview only. No final render until Ishan approves.

## Commands (PowerShell, repo root)

```
# from the part folder: the real take (prints ALIGN FAILED if sentence counts differ)
python -I tools/est_voices.py --voice ../../production/voice/out/reel3-manav.mp3 --words ../../production/voice/out/reel3-words.json
# from the repo root
node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-reel3 --still 0,57.2,76.9,96.8
node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-reel3            # renders/ep01-reel3-540x960.mp4
```

The renderer never overwrites frames: after any change to `reel3.js` or the timings, move `work/frames-540x960/` aside first.

## Shots (script row: what we see; how it is built)

| Row | Shot | Built with | Entered by |
|---|---|---|---|
| 1 | **Frame 0 = the cover.** Night sky over painted Nilgiri ridges with Ooty's lights; IV-AI large, "LOG 003" on its screen; a muon falls past it with its 2.2 µs ring timer running out and pops at the end of the 660 m ruler, far above the hills. Hook card: THESE SHOULDN'T GET PAST **660 M** (cover words). | kit only | — |
| 1b | "Phir bhi ye Ooty mein...": streaks fall through the air down to the hills. YET IN OOTY THEY REACH **THE GROUND**. | `r3-hills` frames 1 to 24 only (the first 1.0 s), slowed with frame blending, sky desaturated; kit streaks | zoom |
| 2 | IV-AI at the atmosphere's edge; LOG 003 readout; **EINSTEIN** HAS THE ANSWER | `r3-ivai-limb` | rise |
| 3 | A cosmic ray comes in and hits the top of the atmosphere; a spray of muons. Callouts COSMIC RAY, TOP OF THE ATMOSPHERE; **MUONS** ARE BORN | kit Earth limb (credit line on) + 2D | zoom |
| 4 | One muon close up, its ring timer running out; **2.2 µs**, AVERAGE LIFE | kit | whip |
| 5 | SPEED OF LIGHT 300,000 KM/S; the ruler drops with a muon and stops at **660 m** | kit (the hook's world) | sweep |
| 6 | The muon's timer hits zero at the ruler's end, far above the hills; a dashed gap to the ground; GONE LONG BEFORE **THE GROUND** | kit, same world, no cut | none |
| 7 | **1940**, ROSSI & HALL, COUNTED MUONS | `r3-bench1940` (hands only) | whip |
| 7b | A mountain, then a city: ECHO LAKE 3,240 M, DENVER 1,616 M; muons fall onto both counters, each arrival flashes | kit diagram | rise |
| 8 | MUONS REACHED **DENVER** TOO; COUNTS ROUGHLY MATCHED TIME DILATION; Denver's clicks as tally marks (no numbers) | kit, same diagram | none |
| 9 | FASTER THAN **99%** OF LIGHT SPEED; the muon's clock hand slows at "slow" | kit | whip |
| 10 | **Key number: ×7 SLOWER** lands big (counts ×1 → ×7, punch, shock ring), IV-AI eye-glint; note OUR ARITHMETIC: 1 ÷ √(1 − 0.99²) = 7.09 | kit | zoom |
| 11 | The ruler stretches past the struck-out 660 m down to Ooty's ridge: **4.6 KM**, AT LEAST · FASTER MUONS GO FURTHER | kit, the hook's world | sweep |
| 12 | Two clocks: MUON'S CLOCK one lap, 2.2 µs; OUR CLOCK laps on, **MUCH LONGER** | kit | whip |
| 13 | 1940 · ROSSI & HALL: COUNTS MATCHED **TIME DILATION**, ROUGHLY (kit type over the blurred bench clip; no chip) | kit + `r3-bench1940` frames 60 to 126, blurred | rise |
| 14 | IV-AI over Ooty's hills into a tube hall; STILL COUNTED **TODAY**, then OOTY · TIFR, **GRAPES-3**, WORLD'S LARGEST MUON TELESCOPE, TIFR, 2021; "ILLUSTRATION" top left | `r3-ivai-ooty` | zoom |
| 15 | GRAPES-3's counter rows as a kit grid of tubes lighting in ripples; IV-AI's muon lights one tube cyan; NEARLY **4,000** COUNTERS; "ILLUSTRATION" | kit | zoom |
| 16 | Chai on a hill-station balcony, a falling streak; IV-AI peeks in; EVERY MUON CAUGHT IN OOTY, A TINY **TIME TRAVELLER** | `r3-chai` + kit IV-AI | sweep |
| 17 | A muon streaks past IV-AI; IV-AI follows it with its eyes, then sulks; FASTER THAN ME. **A LITTLE JEALOUS** | kit | rise |
| 18 | End card: TOMORROW · LOG 004, YOUR HEAD IS OLDER THAN YOUR FEET, then **IV-AI** BRAHMAND + FOLLOW | kit | none |

## Clips used

From `production/clips-w1/` (paid, already generated; extracted at 24 fps, 540 x 960 cover-crop into `work/clips/<name>/`): `r3-ivai-limb` (row 2), `r3-bench1940` (rows 7 and 13), `r3-ivai-ooty` (row 14), `r3-chai` (row 16), `r3-hills` (row 1b, frames 1 to 24 only). No free r1 clips were needed. No paid calls were made for this build.

## Deviations and notes

- **"Tomorrow:", not "Kal":** the sign-off starts "Tomorrow:" in WEEK1.md (orchestrator, 9 Nov); the TOMORROW · LOG 004 readout types on at that word. Two earlier renders (estimated timings, burned-in captions) were superseded and moved out of the repo.
- **`r3-hills`:** only its first 1.0 s is used, played at about 0.45x with frame blending over the 2.2 s of row 1b, and its sky is desaturated and darkened, because even frames 1 to 24 carry a faint green and violet cast that grows into the aurora.
- **Row 11 picture:** the script asks for the ruler to reach the ground. Our 4.6 km is a minimum (0.99 c), so the ruler is drawn not to scale and the sub-line says AT LEAST · FASTER MUONS GO FURTHER (F51's own wording).
- **Row 12:** "ours" shows no number (the script gives none); its clock laps 7 times for one of the muon's, which is the ×7 already stated.
- **Row 8:** the Denver counter shows tally marks, not counts, so no invented numbers.
- **Row 15:** the GRAPES-3 hall and grid are illustrations, labelled ILLUSTRATION.
- **Earth credit** ("Earth maps: Solar System Scope, CC BY 4.0") shows on row 3, the only shot with the kit Earth. The Earth in `r3-ivai-limb` is generated, not from those maps.
- **Key number timing:** ×7 lands at 56.7 s on the real take, inside T4's 44 to 65 s window.
- **Alignment:** `SPOKEN` in `tools/est_voices.py` matches how Manav reads the numbers (TIFR 1 word, km "kilometre" 1, 1,616 "sixteen hundred sixteen" 3), so every sentence's spoken-word count equals the take's and cue words land on the right take word.
- **Audio:** voice + the Reel 1 bed. No SFX yet: the plan's "mystery pulse" bed and the eye-glint chime on ×7 are still to add.
