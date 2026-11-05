# IV-AI Brahmand shorts (Remotion, on the BitSense template)

Ishan, 5 Nov 2026: the faceless Reel 1 test "feels too AI and basic; with BitSense we were able to do much better". So Brahmand now runs on **BitSense's own template**, copied from `Exploring-To-See/Bitsense` (branch `claude/content-creation-skills-1txz28`, commit 8311801, `shorts/`): `src/template/` (episode = one JSON spec + word timings: footage, impact words, presenter in frames, accents, HUD, karaoke captions, end screen, SFX), `src/v4/`, `src/brand/`, `src/components/`, `public/fonts|sfx|textures`. BitSense's own episodes were not copied.

Brahmand changes to the copy: colours (`src/v4/tokens.ts`: Night `#0B1026`, marigold `#FFB547`), the end-card wordmark ("IV-AI BRAHMAND") and part chip ("PART n/7"), the host glow colour, and an optional `mark: "check"`, `size`, `w` on list cards. Same licence situation as BitSense (Remotion): keep this repo private.

## Reel 1 (`src/episodes/brahmand-r1/`)
- `make_spec.py` writes `episode.json` from `words.json` (every beat anchored to a spoken word). Run `python3 make_spec.py` after any change.
- Narration: Manav (ElevenLabs eleven_v4 via HeyGen, speed 1.1), 76.3 s; copy in `../parts/ep01-reel1-v6/media/narration-manav.mp3`.
- Footage: 12 HeyGen `text_to_video` clips (heygen-video-1, 6 s, 9:16, 768p, "quality"), cinematic photoreal, hands and objects only, no text: `public/brahmand/r1/c01..c12-*.mp4`. Prompts: `../parts/ep01-reel1-v6/CLIPS.md`. Plus NASA's Hawking photo (public domain; "Photo: NASA/Paul E. Alers" on screen).
- IV-AI host: `public/brahmand/r1/ivai-host.webm`, a transparent video of the satellite whose screen-face talks with the narration (`../parts/ep01-reel1-v6/tools/ivai_host.py`; regenerable, not committed). The template shows it in a new frame each beat (bust, news box, lens, facecam, circle, coin).
- Music and SFX: HeyGen's catalogue (`search_audio_sounds`), as BitSense did: bed "Astral Generated Music 2916dfd6" (mysterious documentary strings and piano), SFX in `public/brahmand/sfx/`. Room tone is generated pink noise.

## Commands (PowerShell-compatible; from this folder)
```
npm ci
$env:REMOTION_LOCAL_FONTS=1; npx remotion still src/index.ts BrahmandR1 out/r1/s.jpg --frame=300 --scale=0.5
$env:REMOTION_LOCAL_FONTS=1; npx remotion render src/index.ts BrahmandR1Music out/r1/BrahmandR1-preview-540x960.mp4 --scale=0.5
```
In the cloud container add `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`. Previews at 540×960 first; the 1080×1920 master after Ishan approves.
