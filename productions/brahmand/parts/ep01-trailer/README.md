# ep01-trailer: "7 days of TIME"

Launch trailer (posts Sat 21 Nov, the day before Reel 1). Script: `launch/kit-v2/LAUNCH-KIT.md` section 6 (hook H10). Built on Reel 1 v9: its timeline structure, the kit's `fx.mjs` motion system, IV-AI's layer, captions and end card. Team 2026-11-08-brahmand-week1, task T12.

| File | What |
|---|---|
| `trailer.js` | the timeline (`setup`, `prepare`, `frame`) |
| `promo.mjs` | helpers shared with `ep01-teaser` (identical copy) |
| `tools/est_voices.py` | Reel 1's timing builder, pointed at the LAUNCH-KIT Roman lines; rerun with `--voice/--words` for the real take |
| `work/` | `voices.json`, `mouth.json`, `voice-mix.wav` (music bed only), `clips/`, frames (gitignored) |
| `renders/ep01-trailer-540x960.mp4` | the 540×960 preview |

Render: `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-trailer` (repo root; move `work/frames-540x960` aside after code changes).

## Shots
Days follow the posting plan (LAUNCH-KIT: Sun 22 Nov = Reel 1 to Sat 28 Nov = Reel 7).

| Shot | From | What | Cut in |
|---|---|---|---|
| open | 0 | **Frame 0 = the cover.** Seven tiles, SUN to SAT, each a dimmed 9:16 window onto that day's v3 cover, with a hairline frame and the day above (no pills). IV-AI above them. Hook: 7 DAYS. 7 TRUE / STORIES OF **TIME**. A light sweep crosses the tiles on "true" | — |
| SUN r1a, r1b | line 4, "travel" | Reel 1's own frames (the phone on a night street, with IV-AI's LOG 001 layer), then the GPS clip d1. YOU TIME TRAVEL **EVERY DAY** | zoom, whip |
| MON r2a, r2b, r2c | line 5, "chaar", "aur" | r2-jet, then r2-cabin (the clock boxes), then r2-lab. THE CLOCKS CAME BACK **DISAGREEING** | whips |
| TUE r3a, r3b | line 6, "zameen" | r3-ivai-limb, then r3-chai, with falling muon streaks drawn over both. THESE SHOULDN'T GET PAST **660 M** | zoom, rise |
| WED r4 | line 7 | cover-r4-head-feet: slow push (×1.07) and a light sweep | sweep |
| THU r5 | line 8 | cover-r5-black-hole: push and sweep. Its "NASA's calculation" line gets a white rule drawn under it on "NASA", and the picture punches on "36" | whip |
| FRI r6 | line 9 | cover-r6-astronauts (the NASA photo credit on the cover stays in frame) | sweep |
| SAT r7 | line 10 | cover-r7-past (NASA/JPL-Caltech credit stays in frame) | whip |
| end | line 11 "IV-AI Brahmand" | Reel 1's end card: Earth, IV-AI rises in happy, all seven tiles light in turn. **IV-AI** BRAHMAND, SEASON 1: TIME, STARTS SUNDAY, + FOLLOW | rise |

During every flash, a SUN…SAT strip sits at the top: the day being shown is cyan with a rule, earlier days white, later days dim. These are the seven tiles "lighting one by one as each flash plays", in strip form. Full tiles at the top would sit on the covers' IV-AI.

## Clips used (no new paid calls)
- **Reel 1 frames:** `phone` and `d1` (the GPS clip), copied from `ep01-reel1-v9/work/clips/`.
- **Reels 2 and 3:** `r2-jet`, `r2-cabin`, `r2-lab`, `r3-ivai-limb`, `r3-chai`, from `production/clips-w1/`, extracted at 24 fps, 540×960 cover-crop.
  - `r3-hills` is not used: it shows an aurora over the Nilgiris, which would mislead.
- **Reels 4 to 7:** `launch/kit-v2/out/cover-r4..r7*.jpg`.

## Checks and deviations
- **Facts:**
  - The hook lines are the T4 cover words (`cover-words.json`). Each matches the audited claims: F12 and F13; F16 and F17; 660 m; N1 credited to NASA (claims audit, top fix 9); "Shukla aged less" (I2, F54).
  - Nothing new is claimed. The muon streaks are an illustration.
- **36 minutes:** whenever "36 MIN YOUNGER" is on screen, "NASA's calculation" is on screen too, and it is underlined when NASA is said.
- **Length: 37.7 s on estimated timings, against "about 30 s".**
  - At Reel 1's measured pace (2.46 words/s), the 81-word trailer script runs 35.3 s of speech plus a 2.2 s end hold.
  - Hitting 30 s needs either a faster read (about 3.1 words/s) or about 15 fewer words.
  - Everything is keyed to words, so a faster take shortens every shot automatically.
- **Earth credit:** on the end card only, the one shot that shows the kit Earth. The covers carry their own credits.
- **Trailer frame 0:** IV-AI shows its face, as `cover-0b-trailer` does, not a LOG number. LOG 000 belongs to the teaser, and the trailer has no log of its own.
- **The end card:** it adds "+ FOLLOW", as Reel 1's does, although the brief names only the wordmark and the season line. The season line is two lines (SEASON 1: TIME / STARTS SUNDAY), as in the teaser.
- Audio in this preview is the Reel 1 music bed only (estimated mode, no voice), measured -24.5 LUFS integrated, -10.2 dBFS peak. The real take is mixed by `tools/est_voices.py --voice` with loudnorm to -14 LUFS / -1.5 dBTP; measure the final mp4, not the wav.
- `work/frames-540x960-pre-scrimfix/` holds the frames from before the hook-card scrim fix (moved aside, not deleted); safe to remove.
