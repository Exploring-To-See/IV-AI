# IV-AI Brahmand motion library (reusable clips)

Ishan, 4 Nov 2026: Ishu's body language in the HeyGen talking-photo test was "fixed and weird"; he wants natural 3D-character movement for Ishu and an interesting, Doraemon-style robot for IV-AI, and cheaper production without losing any quality.

**The idea:** animate each character from its approved image **once per gesture** (HeyGen image-to-video, model heygen-video-1, 1080p, 8 s), keep the clips here, and reuse them in every episode. Per line we only trim/loop a library clip to the line's length (free, ffmpeg) and re-sync the lips to the new audio (HeyGen lipsync, precision mode). New gestures are added only when a script needs one.

| Clip | From | What happens | Cost | Status |
|---|---|---|---|---|
| `ishu-01-explain.mp4` | `../reference/ishu-hero.png` | lowers the wave, explains with open palms, leans in, eyebrows up, grin | 7 credits (8 s, 1080p) | done 4 Nov |
| `ivai-01-playful-spin.mp4` | `../reference/ivai-satellite-exact.png` | bobs, tilts, full spin back to camera, panels flap, cable arm waves, face changes | 7 credits | done 4 Nov |

Measured 4 Nov: image-to-video costs about 7 premium credits per 8 s clip at 1080p (14 credits for the two). **Lip sync (precision) cost 1 credit for 8 s** (`test-ishu-01-explain-lipsync.mp4`: the explain clip re-synced to Ishu's Part 1 lines). Lip sync needs the audio and the clip within 15% of each other's length (so library clips are cut or looped to each line first). Lip sync works on Ishu (a human-like face); IV-AI's talking face is drawn by us on its screen, tracked in the clip.

## Clips to generate next (after Ishan's go)
Ishu (8 s each): `idle-listen` (nods, small reactions), `talk-calm`, `talk-excited`, `point-up` (to the sky / IV-AI), `think` (hand to chin), `surprised` (step back, hands up), `shrug-laugh`, `phone` (shows his phone), `wave-hello`, `wave-bye`.
IV-AI (8 s each): `hover-talk` (gentle bob, face front), `nod-yes`, `zoom-in` (flies into frame), `zoom-out`, `spin-happy`, `think-tilt`, `surprised-jolt`, `point-arm` (cable arm points), `orbit` (circles around), `sleepy/blink`.

About 20 clips x 7 credits = about 140 credits once, then reused for every part. IV-AI's face for talking lines is drawn by us on its screen (free) when the screen faces the camera; for the playful motion clips the generated face is kept.
