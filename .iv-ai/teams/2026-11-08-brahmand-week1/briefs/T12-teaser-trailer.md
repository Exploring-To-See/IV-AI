# T12 (video-editor): build the teaser "Meet IV-AI" (LOG 000) and the trailer "7 days of TIME"

- **Part folders (new):** `productions/brahmand/parts/ep01-teaser/`, `productions/brahmand/parts/ep01-trailer/`
- **Scripts:** `productions/brahmand/launch/kit-v2/LAUNCH-KIT.md`, section 6.
  - Teaser: about 20 s.
  - Trailer: about 30 s.
  - Voice text: `productions/brahmand/production/voice/teaser-tts.txt` and `trailer-tts.txt`. The captions come from the Roman lines in LAUNCH-KIT section 6.
- **Teaser:**
  - **Frame 0:** IV-AI mid-boot with "LOG 000" on its screen, its clock ticking ahead of a clock over India's coast below (kit Earth turned to India, as Reel 1 does). Hook text: MY CLOCK RUNS AHEAD OF YOURS.
  - **End:** "SEASON 1: TIME · STARTS SUNDAY", then the IV-AI BRAHMAND wordmark and "+ FOLLOW" in Reel 1's end-card style.
  - The Instagram cover is a separate file (`launch/kit-v2/out/cover-0a-meet-ivai.jpg`); you don't need to rebuild it.
- **Trailer:**
  - **Frame 0:** seven tiles, SUN to SAT, lighting one by one; text "7 DAYS. 7 TRUE STORIES OF TIME".
  - **The flashes:** one per story, as fast cuts, each about 2 to 3 s with its hook line.
    - Reel 1: use frames from `productions/brahmand/parts/ep01-reel1-v9/work/clips/` and the GPS clip.
    - Reels 2 and 3: use `production/clips-w1/r2-*` and `r3-*`.
    - Reels 4 to 7: animate their v3 covers (`productions/brahmand/launch/kit-v2/out/cover-r4..r7*.jpg`) with a slow push and light sweep.
  - "36 minutes younger" must show "NASA's calculation".
  - **End:** IV-AI BRAHMAND wordmark plus "SEASON 1: TIME · STARTS SUNDAY".
- **Common rules:** read `.iv-ai/teams/2026-11-08-brahmand-week1/briefs/_build-common.md` first.
