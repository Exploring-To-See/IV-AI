# MPL S1 reel v2: credits and finish

The Monsoon Pickle League S1 highlight reel (`PICKLE_SOUND_REEL.mp4`, 17.5 s), with the credits Argho asked for and a finishing pass.
HyperFrames composition: `index.html` (19 s, 1080×1920, 30 fps). Preview: `preview-540x960.mp4`.

## v2.1 (6 Nov, "background and effects can be better")
Research: the 5 reference films (Global Sports Monsoon Pickleball Championship 4.0 After Movie, MLP Daytona Beach Recap, National Pickleball Day Hype, a cinematic pickleball film, a cinematic soccer commercial) could not be downloaded: YouTube asked for a sign-in (bot check) and Vimeo's player needs a login, so by house rule no cookies were used. Learned instead from written sports-edit breakdowns: flare overlays as transitions, speed ramp or freeze on the key moment, cuts on the beat, a build then drop then payoff structure, keep the bottom third clear.
What changed:
- **Arena stage** replaces the blurred-footage background for all credit cards: dark navy, four stadium lights switching on one by one with a flicker, a glowing pickleball court (red kitchen lines) drawn in, haze and rain. The lights switch off one by one at the end.
- **Flare bursts** (bright core + anamorphic streak) on every logo reveal and on big cuts.
- **Warm light-leak sweeps** alternate with **flash + zoom punch** on the cuts; no constant colour blobs over the action any more.
- **Impact freeze frames** with white frame, red speed stripes, desaturate-to-colour and a shake on the overhead smash (10.6 s) and the lunge (12.95 s).
- Footage graded once (contrast 1.12, saturation 1.22) with a light vignette.

## What it did in v2
- **Intro (0 to 3.3 s)**, over blurred, dimmed footage with rain: Kendu logo + "KENDU" wordmark + "Presents" → Monsoon Pickle League logo (slams in on the first cut) → "Co-powered by" Rajwada Group.
- **Action (3.3 to 13.8 s):** contrast and colour grade, vignette, drifting light leaks, a flash and push on every cut, "Monsoon Pickle League · S1" corner tag.
- **Gap fix:** the source edit has 0.7 s of black at 8.63 s; a "SEASON ONE" type beat covers it.
- **Outro (14.1 to 19 s):** "Organised by" Kendu Entertainment, Proflex Sports, VeloServe → "Community partner" Picklers Den → "Photos & film" @handle → fade.
- **Audio:** the reel's own track, loudness to -14 LUFS with a limiter (the source peaked at -0.4 dB).

## To finish
1. Put the 7 logo PNGs in `assets/logos/` and fill `LOGOS` at the top of the script (blank = labelled placeholder).
2. Set `PHOTOGRAPHER` to the photographer's Instagram id.
3. `npx hyperframes@0.8.150 lint`, snapshot, then render `-q delivery`, then audio: `-af "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false"`.

`assets/footage.mp4` and `renders/` are kept local (not committed).
