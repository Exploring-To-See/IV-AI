# ep01-trailer: trailer v2, "Welcome to the Brahmand"

The channel intro, posted Sat 21 Nov and also used as the **YouTube channel trailer**, so it carries no date and no "7 days". It replaces "7 days of TIME" (orchestrator, 10 Nov, from Ishan's brief; v1 is in git, commit 8f913b0).
- **Script:** `launch/kit-v2/LAUNCH-KIT.md` section 6, "Trailer v2" (13 sentences).
- **Voice:** Manav, `production/voice/out/trailer-manav.mp3`. Real word timings are in `work/voices.json`; total 27.26 s.
- **Built on Reel 1 v9:** its timeline structure, the kit's `fx.mjs` motion system and IV-AI's layer.

Ishan's brief, as applied:
- IV-AI Brahmand is a channel of true stories about the whole universe, in Hindi. IV-AI is **shown** telling them; no on-screen word or copy names that role.
- Nothing hints at any change to IV-AI's body or form.
- **No burned-in captions:** short English kinetic type carries the words. `work/captions.srt` is the closed-caption file to upload.

| File | What |
|---|---|
| `trailer.js` | the timeline: `setup`, `prepare`, `frame` |
| `promo.mjs` | helpers shared with `ep01-teaser`; this copy imports `./fx.mjs` |
| `fx.mjs` | a copy of `templates/brahmand-kit/kit/fx.mjs` (the motion designer's redesign of 10 Nov), taken just before the render. Copy it in again if the kit changes |
| `tools/est_voices.py` | timing builder, run in real mode with the Manav take |
| `assets/nasa-*/` | the two NASA images and their `record.json` (the NASA Image and Video Library API response) |
| `work/` | `voices.json`, `mouth.json`, `voice-mix.wav` (voice + bed, loudnorm), `captions.srt`, `clips/r2-cabin`, frames (gitignored), `old-v1/` (v1 frames and render, moved aside) |
| `renders/ep01-trailer-540x960.mp4` | the 540×960 preview |

## Commands (repo root)
- **Preview render:** `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-trailer`.
  - Move `work/frames-540x960` aside after any code change; the renderer never overwrites frames.
- **Cover plate:** `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-trailer --still -1 --w 1080 --h 1920`.
  - Time −1 is plate mode: frame 0 without IV-AI, words or credits.
  - Copy it to `launch/kit-v2/plates/tr2.jpg`.
  - Then build the cover from `productions/brahmand` with `launch/kit-v2/src/build.cjs` (set `NODE_PATH` to `brand/src/node_modules` and `OUT` to a scratch folder; copy only the trailer cover into `out/`).

## Shots (cues keyed to spoken words with `S.at(word, shotStart)`; a new picture about every 2 s)
| Shot | Starts on | Picture | Words on screen |
|---|---|---|---|
| hook | 0 (frame 0 = the cover) | IV-AI with LOG 000 on its screen over the kit Earth's night side, India facing, city lights, stars beyond | WELCOME / TO THE / **BRAHMAND** |
| intro | "Main IV-AI hoon" | same shot, continuous. IV-AI turns to camera: the LOG leaves its screen in a cyan pulse and the eyes come round | LOG 000 readout (fx `tag`), I'M **IV-AI** |
| orbit | "Din mein do baar" | Earth small. A cyan orbit draws twice round it, hidden behind the planet; IV-AI rides the head | **2** ORBITS A DAY (counter) |
| ask | "aur sawaal" | IV-AI close over Earth's limb. Three glowing question marks drop into its screen and stay there, small | I COLLECT **QUESTIONS** |
| time | "Time kaise" | the kit's brass clock, close and low: a push in on the hands, the second hand sweeping (the season shot is wide and ticking) | HOW DOES / **TIME** FLOW? |
| stars | "Taare kaise" | the Cat's Paw Nebula, a star-forming region (NASA/JPL-Caltech, Spitzer), slow push | HOW ARE / **STARS** BORN? + credit |
| bh | "Black hole" | our black-hole shader plate (`launch/kit-v2/plates/r5.png`) | WHAT'S INSIDE / A **BLACK HOLE?** |
| india | "Aryabhata" | IV-AI swings over night India (kit Earth) | FROM **ARYABHATA**, then TO **CHANDRAYAAN**. Only one name is Marigold at a time: ARYABHATA turns white when "Chandrayaan" is said |
| moon | "India ki apni" | the Moon (NASA Goddard visualization from LRO data), with IV-AI gliding past | INDIA'S OWN / **SPACE STORIES** TOO + credit |
| brahmand | "Ye hai Brahmand" | a big pull-back: Earth shrinks from 2.6 to 60 units away, the starfield opens, IV-AI small beside it | THIS IS THE / **BRAHMAND** (hero word) |
| universe | "universe" | IV-AI beside the kit's Saturn | TRUE STORIES / OF THE **UNIVERSE**, then IN HINDI (kit kicker) |
| source | "Har fact" | four fact lines draw on; each gets a cyan citation mark [1] to [4] on "source" | EVERY FACT, / **SOURCED** |
| season | "Pehla season" | a kit brass clock ticking | SEASON 1: / **TIME** |
| daily | "Roz ek story" | the kit Earth turning through a day | A NEW STORY / EVERY DAY |
| end | "Chalo, upar chalte hain" | the camera tilts up; IV-AI climbs out of the top of the frame | **IV-AI** BRAHMAND, + FOLLOW (no date) |

Cuts are the kit's designed cuts (zoom, whip, sweep, rise).

## Images and licences
- **NASA Images and Media Usage Guidelines,** read 10 Nov 2026 at nasa.gov/nasa-brand-center/images-and-media/:
  - NASA content is "generally ... not subject to copyright in the United States";
  - "used in a factual manner that does not imply endorsement" it "may be used without needing explicit permission";
  - "NASA should be acknowledged as the source".
  - Neither record below is marked as third-party copyright, and neither image shows a person or a NASA insignia.
- **`assets/nasa-PIA22568/`: "Cat's Paw Image 1".**
  - Record: JPL, secondary creator NASA/JPL-Caltech, created 23 Oct 2018.
  - Original 5000×1848, kept full size so the 1080×1920 final needs no upscale.
  - Credit in frame: "The Cat's Paw Nebula, a star-forming region, in infrared (Spitzer). Image: NASA/JPL-Caltech".
  - Source: https://images.nasa.gov/details/PIA22568
- **`assets/nasa-GSFC_20171208_Archive_e001862/`: "Waxing Gibbous".**
  - Record: GSFC. A Goddard visualization made with Lunar Reconnaissance Orbiter (LOLA) elevation data.
  - Image 2400×2400. The disc was measured at centre (1206, 1208), radius 1048, and is drawn clipped to the disc.
  - Credit in frame: "The Moon, visualized from Lunar Reconnaissance Orbiter data. Image: NASA's Goddard Space Flight Center".
  - Source: https://images.nasa.gov/details/GSFC_20171208_Archive_e001862
- **Our own pictures:**
  - the black-hole plate (`style-frame/black-hole` shader, via `launch/kit-v2/plates/r5.png`);
  - the kit's Earth, whose texture credit "Earth maps: Solar System Scope, CC BY 4.0" is on every shot that shows it;
  - the kit's Saturn and brass clock;
  - Ishan's IV-AI render;
  - no AI-generated clip any more: the "time" shot is the kit's brass clock (10 Nov; it was `r2-cabin`). No paid call.

## Checks and notes
- **Facts:**
  - F24: two orbits a day at GPS height; IV-AI's height is series canon.
  - Aryabhata and Chandrayaan are names only: no dates, no mission photos.
  - The three questions are questions. Nothing else is claimed.
- **No "7 days" material:** no week tiles, no Reel covers, no Sunday.
- **On-screen text:** English only, and one Marigold word or phrase per frame.
- **Layout:**
  - Words sit inside the Shorts text-safe box (x 40 to 470, y below 720 in 540×960 units), apart from the small credits at the very bottom.
  - Dark bands behind type fade at both ends, so there is no hard edge on plain star backgrounds.
- **Kit Earth tweaks for this part:**
  - the light-ray tube from Reel 1 is hidden;
  - city-light emission is raised to 2.3 on night-side shots and set back to the kit's 0.55 elsewhere.
- **Cover:** `launch/kit-v2/out/cover-0b-trailer.jpg` is rebuilt by `build.cjs` from this part's frame-0 plate (`plates/tr2.jpg`), with IV-AI where the video has it and LOG 000 on its screen. Words: `Welcome to the <em>Brahmand</em>` in `cover-words.json`.
