# Reel 2: "The clocks came back disagreeing" (LOG 002)

Built by the video-editor on team 2026-11-08-brahmand-week1 (task T10, 9 Nov 2026) to match the approved Reel 1 v9
(`../ep01-reel1-v9/`): same kit stage, same `fx.mjs` motion system (imported from `/templates/brahmand-kit/kit/fx.mjs`),
same word-by-word captions, same credit line.

- **Script:** `scripts/ep01-parts/v6-ivai-log/WEEK1.md`, section "Reel 2" (draft 3, claims-audit fixes already in it).
- **Shot list:** `production/PRODUCTION-PLAN.md`, section "Reel 2".
- **Timeline:** `reel2.js` (the only `*.js` here, so `render.mjs` loads it).
- **Timings:** `tools/est_voices.py` (copied from Reel 1 v9; only the script section, KEY and SPOKEN tables changed) writes
  `work/voices.json`, `work/mouth.json` and `work/voice-mix.wav` (music bed only). **ESTIMATED**: there is no voice yet.
  When the take exists: `python -I tools/est_voices.py --voice X.mp3 --words W.json`. Every cue is keyed to a spoken word
  with `S.at(word, s.t0)`, so the real take re-times the whole reel.
- **Render** (repo root): `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-reel2`
  → `renders/ep01-reel2-540x960.mp4`. Frames are cached in `work/frames-540x960/` and never overwritten: move that
  folder aside after any change to `reel2.js` or the timings.

## Shots (estimated times)

| Start (s) | Shot | Script row | What we see | Picture source |
|---|---|---|---|---|
| 0.00 | hook | 1 | Frame 0 = the cover: the 1970s lab, IV-AI large with "LOG 002" on its screen, hook card THE CLOCKS CAME BACK *DISAGREEING*. Then IV-AI drifts to the doorway and peers in; reticles lock on the box's readout and the rack's; FLOWN ≠ LAB (drawn sign, blinking) | paid `r2-lab` (frames 1 to 126) |
| 6.29 | jet | 2 | Whip back in time: the year rolls 2026 → **1971**; HAFELE & KEATING | paid `r2-jet` |
| 9.68 | wing | 2b | IV-AI beside the wing; LOG 002 readout (SEASON 1 · TIME); TOLD LIKE A *HEIST* | paid `r2-ivai-wing` |
| 13.74 | cabin | 3 | THE PLAN · OCT 1971 · **4** ATOMIC CLOCKS on commercial flights; leader-line callout CESIUM CLOCK, STRAPPED IN; IV-AI peers through the cabin window (clipped to the glass); the question | paid `r2-cabin` |
| 22.36 | sr1905 | 4 | Two kit clocks: IN THE PLANE (ticks slower, speed lines) vs ON THE GROUND; EINSTEIN, 1905 · MOVING CLOCK: *SLOW* · AS SEEN FROM OUTSIDE | kit clocks |
| 31.01 | sr1915 | 5 | The plane climbs out of the gravity rings over Earth's limb, its small dial speeding up; EINSTEIN, 1915 · HIGHER UP, CLOCK RUNS *FAST* | kit Earth + drawn plane |
| 36.23 | catch | 6 | Two meters, SPEED − and HEIGHT +, needles wrestling; IV-AI looks from one to the other; WHO *WINS?* | kit (drawn) |
| 44.77 | twist | 7 | Pull out: Earth spins; a west → east arrow draws on; THE TWIST | kit Earth |
| 49.00 | planes | 8 | Same globe (no cut): EASTBOUND with long speed lines, FASTER THAN EARTH; WESTBOUND with short ones, SLOWER THAN EARTH | kit Earth + drawn planes |
| 56.45 | bet | 9 | THE BET: PREDICTION · EAST TRIP − (lose time) · WEST TRIP + (gain time) | kit (drawn) |
| 61.99 | lab2 | 10 | Back to the frame-0 lab (frames 40 to 126): RESULT DAY · COMPARED WITH THE US NAVAL OBSERVATORY; reticles and ≠ again; IV-AI at the doorway | paid `r2-lab` |
| 68.81 | reveal | 11, 12 | **KEY:** MEASURED −59 ns (east) and **+273 ns** (west, Marigold, shockwave, punch) roll up big; PREDICTED −40 ns / +275 ns slide in beside them; IV-AI's eye-glint | kit typography |
| 80.58 | billion | 13 | 1 ns · ONE BILLIONTH OF A SECOND; a 1-second bar splits 10, 100, 1,000 ways; one sliver pulled out: 1 / 1,000,000,000; TINY, YET CLOSE TO THE THEORY | kit (drawn) |
| 87.46 | timeline | 14 | Timeline stamps tick forward: OCT 1971 → 1972 (PUBLISHED IN SCIENCE, a drawn page with only "Science 1972") → 2010 (NIST: CLOCKS 33 CM APART) → 2022 (JILA: ACROSS 1 MM); the newer clocks glow | kit (drawn) |
| 95.46 | flight | 15 | DELHI TO *MUMBAI* · SAME KIND OF JET. SAME PHYSICS.; IV-AI flies alongside, mirroring the 1971 shot | free `c04-plane` |
| 101.01 | watch | 16 | A kit clock on a drawn leather strap as the wristwatch, ticking; YOUR CLOCK RUNS A *LITTLE* DIFFERENT TOO · TOO SMALL FOR ANY WRISTWATCH | kit clock |
| 107.83 | loop | 17 | IV-AI loops round Earth and winks; THE CLOCKS: *2 TRIPS* ROUND THE WORLD → ME: EVERY DAY. *NO TICKET.* | paid `r2-ivai-loop` |
| 113.57 | tease | 18 | End card: TOMORROW · LOG 003 (cyan readout), THE PARTICLES THAT SHOULDN'T REACH YOU (headline), IV-AI BRAHMAND, + FOLLOW | kit Earth |

Cuts into each shot: designed `fx.cutFx` types (whip, zoom-through, rise, light sweep); the two whips into 1971 and back
to the lab run backwards (rewind). The planes shot continues the twist's globe with no cut, as Reel 1 does for its map.

## Clips used
- Paid (already generated, `production/clips-w1/`): `r2-lab`, `r2-jet`, `r2-ivai-wing`, `r2-cabin`, `r2-ivai-loop`.
- Free: `shorts/public/brahmand/r1/c04-plane.mp4`.
- Frames extracted exactly as Reel 1: `ffmpeg -i X.mp4 -vf "fps=24,scale=-2:960:flags=lanczos,crop=540:960" -q:v 3 work/clips/<name>/f%05d.jpg`
  (folders `lab`, `jet`, `wing`, `cabin`, `loop`, `plane`). Shots longer than their clip play it slower, as in Reel 1.

## Facts on screen (FACT-CHECK IDs)
F12 (Oct 1971, four cesium clocks, commercial flights, twice round the world, US Naval Observatory comparison),
F13 (−59 / +273 ns measured, −40 / +275 predicted, Science 1972), F6 and F10 (1905, moving clock slow, for an outside
observer), F19 and F20 (1915, clocks faster higher up; NIST 2010, 33 cm), F22 (JILA 2022, 1 mm), F11 (only atomic clocks
catch it), F14 (Earth spins west to east; the eastbound plane is faster than Earth in the centre's frame), F15 (1 ns = one
billionth of a second). No uncertainties on screen (as CLAIMS-AUDIT notes). No real people, logos or liveries.

## Deviations and notes
- **Length:** with the draft-3 script (279 words) the estimated reel is 122 s, not the plan's ~104 s, and the key number
  lands at about 73 s, after the 44 to 65 s window the T4 packaging asked for. The real voice will move this; trimming is a
  script decision (not made here).
- **"Kal" on screen:** the spoken "Kal:" in row 18 is captioned "Tomorrow:" (`CAP_SWAP` in `reel2.js`) to keep the house
  rule "never Kal on screen". Reel 1 v9 still captions "Kal:". One line to revert if captions must stay verbatim.
- **Frame-0 world:** the brief puts frame 0 in the lab (`r2-lab`); the Instagram cover `cover-r2-flying-clocks.jpg` shows
  the plane over clouds. Same IV-AI, LOG 002 and cover words; only the background differs.
- **c04-plane is an outside view** of a jet over dusk clouds, not a window seat, so row 15 shows the plane from outside with
  IV-AI flying alongside; "over India" is only in the caption.
- **Row 16 wristwatch:** the kit's brass clock on a drawn strap (no wrist or hand), per the plan's "kit clock as a
  wristwatch, hand only".
- **≠, + and −** are drawn as strokes: the brand fonts were not checked for "≠", and a glyph minus with a halo read as a chip.
- The "≠" readouts in the lab are tracked by hand-measured keyframes (frames 20, 40, 63, 95, 126); the cabin window and
  box by frames 1 and 63 (126 extrapolated).
