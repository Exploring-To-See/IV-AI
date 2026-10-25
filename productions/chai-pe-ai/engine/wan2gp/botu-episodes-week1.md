# Botu scenes, week 1 (Wan2GP prompts written by Claude)

Every scene: image-to-video, start image = the named Botu pose PNG, 9:16 (720×1280 or the nearest the model offers), 6 to 8 s, no text in the image (captions are added in HyperFrames), no real people. Keep the style line on every prompt so the week looks like one show.

Style line: `cute 3D cartoon, soft rounded shapes, warm evening light, Indian roadside chai stall, cream and chai-brown palette with orange accents, gentle camera, Pixar-like but simple`

| # | Used in (day: see `launch/CALENDAR-30.md`) | Start pose | Prompt (add the style line) | Sound |
|---|---|---|---|---|
| 1 | `s1-ai-ya-asli-chai-photo` intro | `thinking` | small round robot whose head is a glass of cutting chai stands behind a tiny chai stall, steam above his head curls into a question mark, he tilts his head at two framed photos on the counter, slow push-in | stall ambience, kettle bubbling |
| 2 | `s2-leave-application` intro | `wave` | the chai-glass robot pours chai from a steel kettle with one hand while a glowing phone floats beside him showing empty chat bubbles that pop in one by one, he looks pleased | pouring chai, soft pop sounds |
| 3 | `s3-prompt-battle-diet` intro | `pointing` | the chai-glass robot stands between two chai glasses on the counter, one plain and cloudy, one golden with perfect foam, he points at the golden one and nods | small ding |
| 4 | `s4-scam-voice-clone` intro | `surprised` | an old keypad phone on the stall counter rings and glows red, the chai-glass robot jumps back slightly, steam above his head turns into a small warning triangle, then he calmly puts the phone face down | phone ringing, then quiet |
| 5 | `s5-phone-sun-raha` intro | `thinking` | night at the chai stall, string lights, the chai-glass robot leans on the counter looking at a smartphone with a tiny ear drawn on its screen, he shrugs and smiles | crickets, distant traffic |
| 6 | Every reel outro | `wave` | the chai-glass robot waves goodbye from behind his chai stall as the shutter slowly comes down, steam forms a small heart | shutter roll, soft chime |

Negative prompt (if the model takes one): `text, letters, watermark, logo, human face, extra limbs, distorted glass, blurry`

When a scene drifts off-model, re-run it with the same seed and a lower motion strength rather than rewriting the prompt.
