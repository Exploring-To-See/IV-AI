# EcoScrap Happy Diwali v2: "From Scrap to Spark" (15 s, 9:16)

Remake after Ishan called v1 (one animated still) "very average" and asked for the best quality with all IV-AI skills.

## Idea
The brand's own tagline is the story. Research on 2025 Diwali ads (Social Samosa's 50-campaign roundup, adspyder) found the best ones lead with one small, meaningful moment and fit the brand into the celebration, using purpose as a story device, instead of a static greeting card. So: sparks fly off red-hot scrap metal → the sparks rise and burst into Diwali fireworks → a falling spark lights a diya → the flame blooms into the EcoScrap end card.

| Time | Shot (HeyGen text-to-video, 1080p) | On screen |
|---|---|---|
| 0.0–3.2 | Sparks fly off glowing scrap steel, slow motion | "EVERY SCRAP" |
| 3.0–6.3 | Sparks rise and burst into a gold chrysanthemum firework | "HOLDS A SPARK" (on the bloom) |
| 6.05–9.5 | A spark lights a clay diya; push-in on the flame | "NOTHING IS WASTED. / EVERYTHING CAN SHINE." |
| 8.9–9.6 | Flame bloom flash | |
| 9.1–15.0 | Bokeh plate with diyas and distant fireworks | Logo builds: emblem (blur-in, halo, two light sweeps), "Happy Diwali" handwritten reveal, ECOSCRAP wordmark, Renewables FZ-LLC, tagline, "Wishing you light, prosperity and a greener tomorrow" |

## Craft
- **Real-pixel logo over AI plates** (effects-playbook house rule): the emblem, wordmark, Renewables line and tagline are cut from the brand banner (2× Lanczos, luminance key, `project/assets/*.png`), never redrawn by AI.
- **Ken Burns** on every shot, one direction each; gold flash on each cut; deterministic gold-dust canvas (a pure function of time, so seek-safe); grain and vignette.
- HyperFrames 0.8.150 composition `project/index.html` (lint: 0 errors), rendered at 1080×1920, 30 fps, delivery quality.
- **Sound** (all from the HeyGen catalog): music `98cb90f52a104e03a3494fb6d6ef5bca` ("uplifting cinematic Indian festive, subtle build-up, festive percussion during fireworks, elegant emotional ending"), 14.0 to 29.2 s, so its swells land near 4 s (fireworks) and 10 s (logo) and its own ending closes the film. SFX: rapid crackle on the spark burst (0.48 s), crackle tail, air burst on the firework, cinematic whoosh impact on the flame bloom, ascending chime on the logo sweep. Mixed to -14.3 LUFS, -1.4 dBFS peak.

## HeyGen shots
`eccc2ded600f4d6db2fbfd5fb29611a5` scrap sparks · `8912688b60054ee5b45a2d089fa3a44b` sparks to fireworks · `a758016cadfa4ac6bc5a1930d6435970` diya lit by a spark · `4811a0d6dd3f40eda4b316cbe0ed9692` end-card plate (8 s). Cost: 19 credits (1,115 → 1,096); 31 for the whole production. The music wav is not committed (download it again by id).

## Re-render
`cd project && DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 npx hyperframes@0.8.150 render --fps 30 --quality delivery -o renders/master_silent.mp4 .`, then the ffmpeg mix in this README's history (`git log`).

## QA
1080×1920, 30 fps, 15.0 s, H.264 + AAC. Snapshots checked at every beat: text inside the 9:16 safe area, logo sharp, no AI-drawn text. Not heard by a person yet: listen once before posting. Not posted.

## v3 (8 Nov, later): Bollywood-style music and end-frame thumbnail
- **Ends on the logo card** (the fade to black is gone), and that last frame is `out/thumbnail-last-frame.jpg`. It is also embedded as the MP4's cover image (attached picture), which file browsers and some apps show. On Instagram, pick it under "Edit cover" → "Add from camera roll"; YouTube Shorts lets you pick a frame from the video; WhatsApp shows the first frame and has no cover option.
- **Music:** HeyGen catalog `c1209819fc0e456db43c798e4060d15a`, "upbeat Bollywood dance track, rhythmic tabla and dhol, romantic strings, festive energy", from 0 s. Its quiet intro sits under the sparks and the beat lands at about 5 s, on the firework. Mixed with the same SFX via `project/mix.sh`, -13.7 LUFS, -1.4 dBFS. Licence: HeyGen catalog music, for use in videos made with HeyGen tools on a paid plan; no film song is used.
- **Real Bollywood songs** belong to film labels (T-Series, Saregama, Sony and others): none are licence-free for a brand post. `out/...-sfx-only-for-instagram-music.mp4` has sound effects only, so a song can be added in Instagram's own music picker. Business accounts there mostly get Instagram's royalty-free library, not film songs.
- Files: `out/EcoScrap-Happy-Diwali-v3-bollywood-15s-1080x1920.mp4` (main), `out/EcoScrap-Happy-Diwali-v3-sfx-only-for-instagram-music.mp4`, `out/thumbnail-last-frame.jpg`.

## Download page
https://claude.ai/artifact/ETQQtRcDQ8hZ9VSWH55o6d (private): the two full-size 42 MB finals (with music, without music). Each is published as three parts under 15 MB (the per-file limit); the page rejoins them on the device, checks the SHA-256 against the original and then plays or saves it. Parts downloaded back and rejoined match the originals byte for byte.

## Delivered by email (8 Nov)
Both 42 MB finals (with music, and SFX only, each with the end-card cover embedded) uploaded to Ishan's HeyGen asset storage and emailed to him. Assets `3451531f601443f8811707a9313a3d31` (with music) and `db8bbb31058f474ba196988b7d59df47` (no music); unlisted links that anyone holding them can open. Checksums of the downloads match the files in `out/`.
