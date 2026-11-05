# Reel 1 v5: faceless explainer style test (5 Nov 2026)

Ishan, 5 Nov, after the Reel 1 v3 sample: Ishu's lip sync and body language looked fake; the voices were bad; the sample was flat. He chose (multiple choice): **faceless explainer** (no talking faces; the screen shows what is being explained; IV-AI only as the channel mascot), an **ElevenLabs narrator audition** (`../../voice-test/round4/`), and **music + SFX** on every Reel.

This folder is the first 25 s of Reel 1 v5 (`../../scripts/ep01-parts/v5-dense/`, lines 1 to 4) in that style:
- 10 cuts in 26.6 s (a new picture every 2 to 3 s): the date slams in over the party room, NASA's Hawking photo with a slow push, three one-word close-ups (champagne, balloons, food), a motion-graphic timeline for "invitations sent after the party", the empty room with a ticking clock, a hard cut to Earth for the reveal, three proof icons (planes, labs, your phone), the IV-AI mascot end card.
- Big word-by-word captions (the spoken word lights up; key words in marigold), hook text in the first frame.
- Music and SFX are synthesised by `tools/audio_mix.py` (no third-party audio, nothing to license): an A-minor synth bed at 96 BPM, silence and clock ticks for "Koi nahi aaya", a riser and boom for the reveal, a beat after it; whooshes on cuts, thuds on the date, pops on the icons. The music ducks under the voice.
- Narrator: Rick (round 4, file 3) as a **stand-in** until Ishan picks a voice; swapping the voice means re-timing `work/voices.json` from the new take's word timestamps and re-running the mix.

Files: `reel1-test.js` (the shots), `tools/audio_mix.py`, `work/voices.json` (word timings), `work/voice-mix.mp3`, `STYLE-TEST-frames.jpg` (contact sheet), `renders/ep01-reel1-v5-test-540x960.mp4` (local; renders are not committed).
Rebuild: `python productions/brahmand/parts/ep01-reel1-v5-test/tools/audio_mix.py productions/brahmand/voice-test/round4/raw/3-rick.wav`, then `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-reel1-v5-test --w 540 --h 960 --fps 24`.

QA: a speech-to-text pass on the final mix heard every phrase over the music; the music sits about 9 dB under the voice in the pauses. Cost: nothing beyond the audition (10 HeyGen credits).
To check by ear: whether each narrator says "अट्ठाईस" (28) clearly; the recogniser heard "18th" in three takes, which may be its own error.
