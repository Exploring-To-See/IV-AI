# Brahmand style frame (T15): can Brahmand look elite?

Ishan, 26 Oct 2026: the flat cast was "too basic", then "Test". This folder is that test: one 15 s, 1920 x 1080, 30 fps shot made entirely free in the cloud container, shown against the old flat look.

**Watch:** `style-frame-960x540.mp4` (with sound; the 1080p render is not kept in the repo, rebuild below). **Stills:** `stills/frame-*s.png` (1920 x 1080, taken from the final render; `frame-12.45s.png` is Pathik mid-word). **Before / after:** `compare.png`. **Bonus shader plate:** `black-hole/black-hole-plate-960x540.mp4` and `stills/black-hole-3.0s-half-res.png`.

## The shot

Night. A rooftop in an Indian city: a black water tank, string lights, chai in a cutting glass on the parapet (steam rising), apartment blocks with lit windows and their own tanks, cranes on the skyline, a plane's beacon blinking. Tara sits on the ledge, knees up, binoculars to the sky. The camera tilts up, the city glow falls away, a meteor crosses, the Milky Way opens and Saturn drifts down into frame with real light: a soft terminator, the rings' shadow on the planet, the planet's shadow on the rings, an atmosphere rim. Pathik glides in from the left side-on, his crinkled gold foil catching the light, turns his screen face to camera, blinks, and says "नमस्ते, तारा।" as the ब्रह्मांड wordmark glows in.

| Time | Beat |
|---|---|
| 0 to 3.6 s | rooftop, slow push-in; Tara breathes, bulbs flicker, steam, plane beacon |
| 3.6 to 7.8 s | tilt up (one camera for the 2D layers and the 3D sky); meteor at 5.2 s |
| 6 to 10.6 s | Saturn settles and drifts; Pathik glides in (7.0 to 10.6 s), side-on |
| 10.1 to 11.1 s | Pathik turns to camera; blink at 11.4 s |
| 11.75 to 13.3 s | "नमस्ते, तारा।" (Kokoro `hm_omega`, 0.92), his screen mouth opens on the loud frames |
| 12.6 to 15 s | wordmark glows in; credit line from 13.8 s; second blink at 13.9 s |

## Art direction (paint: brainstorm and theses, decided here because the team works without stopping)

- **Visual thesis: warm Earth, cold infinite sky.** The rooftop is lit by people (string lights, chai, windows: Marigold family); space is lit by one small, hard Sun. The tilt is the trip from one light to the other. One Marigold thing per frame still holds: the scarf on the roof, Saturn in space, the wordmark at the end.
- **Interaction (motion) thesis: one continuous camera, no cuts, everything breathing.** Slow ease-in-out on the tilt, ease-out on arrivals, no bounce; ambient motion in every frame (twinkle, steam, bulbs, hover, planet rotation) per BRAND.md section 6.
- **Craft moves that make it read as "elite":** light instead of outlines (rim + form shadow + contact shadow on every painted part), depth of field on the city (far blurred 2.4 px, mid 1.3 px, near sharp), haze and light pollution, real textures on the planet, physically based foil on Pathik, bloom, film grain re-rolled 15 times a second, a vignette, and a sound bed.

## What is shader and what is three.js

| Part | How it is made |
|---|---|
| Milky Way band, dust lanes, tonal nebula | **Fragment shader** (domain-noise FBM on the view direction), baked once into a 1024 cube map at load, then used as the scene background |
| Twinkling stars (18,000) | three.js `Points` with a **custom vertex/fragment shader** (magnitude, colour temperature, seeded twinkle) |
| Saturn's surface | three.js sphere with a **custom fragment shader**: Solar System Scope texture, soft terminator with a warm band, ring shadow (ray-plane test against the ring alpha map), limb darkening, atmosphere rim |
| Saturn's rings | three.js ring mesh with a **custom fragment shader**: ring colour/alpha map, planet shadow (ray-sphere test), lit side vs back-lit side |
| Atmosphere halo | **shader** on a back-face shell, additive, only on the day side |
| Pathik | **three.js** from primitives: rounded box with a seeded Voronoi crinkled-foil normal map (`MeshPhysicalMaterial`, metalness 1), lathe dish with a dent, struts, solar panel and broken taped stub with canvas textures, tube boom arm with gripper, glowing screen face (canvas textures: rest, blink, open), clearcoat glass |
| Lighting | three.js: key Sun, warm bounce from Saturn, cool rim, hemisphere fill, PMREM environment made from our own sky + Sun + Saturn glow (so the foil reflects the scene) |
| Post | three.js `EffectComposer`: `UnrealBloomPass`, `OutputPass` (ACES tone mapping) |
| Black-hole plate (`black-hole/`) | pure **WebGL fragment shader**, no three.js: each pixel's ray is bent in a Schwarzschild field, the disk is sampled where the ray crosses it (seen above and below the hole), Doppler beaming brightens the approaching side, procedural sky |
| Canvas 2D fallbacks | both compositions draw a gradient sky, stars and a shaded disc if WebGL is missing (`fallback2D` in `scene.js`; the `else` branch in `black-hole/index.html`) |
| Rooftop, city, Tara | 2D: SVG painted in code (`src/paint.mjs`), rasterised to PNG layers; animated in the DOM by the same state function that drives the 3D camera |

Every frame is a pure function of time (`state(t)` in `index.html`): seeded randomness only, no clocks, one GSAP proxy tween drives the 3D render and the DOM layers together, textures load before the timeline registers. `hyperframes check` passes (lint 0 errors 0 warnings; contrast 1/1; the only layout note, a canvas touching the frame edge, is intended full-bleed art and is marked `data-layout-allow-overflow`; the runtime shows only a software-WebGL "GPU stall due to ReadPixels" console notice, harmless).

### Pathik: 3D or 2D?

**3D, built from primitives in three.js.** The brief's test was "catching the planet's light": a 3D foil surface with a crinkle normal map and an environment map of the actual scene glints as he turns, and the turn to camera is a real rotation, which a 2D render would have to fake per angle. He keeps his design (gold-foil box, round screen face with #BDF2FF eyes, dish on struts, one good panel, one broken taped stub, boom arm, "पथिक-१" stencil, riveted patch, scorch). Cost: his screen face is a canvas texture, so the mouth set for long dialogue needs the 9 Rhubarb shapes drawn into it (easy: the 2D face art already exists in `brand/cast/pathik/`).

### Tara: repainted lit 2D

Same design (27, teal hoodie, marigold scarf, bun with marigold scrunchie, star stud, binoculars), now built from joints (capsules for limbs, smooth blobs for torso and hair) so poses are parameters, and painted with light: warm key from the string lights, cool sky rim from behind, soft form shadows, contact shadow, grain. She was **not** made 3D: a painted 2D character next to 3D cosmos is the Kurzgesagt-adjacent mix that keeps her expressive and cheap to pose.

## Brand evolution

Added as a proposal in `../brand/BRAND.md` section 11 (lit style v2): no outlines in scenes (light makes the edges), shading allowed on characters, characters in places with depth of field, cosmos in three.js + shaders, five new illustration tints (rim sky `#9FB4FF`, hair rim `#8C7BD6`, warm key `#FFC46B`, city haze `#F09A70`, foil albedo `#E8AC4E`). Colours, type, logo, captions and motion timings are unchanged.

## How long would a 15-minute episode take in this style? (honest estimate)

Measured here: this 15 s shot (plus the shader plate) was one long working session, much of it building reusable pieces (the planet shader, the sky, Pathik's rig, the painting helpers). The **1920 x 1080 render took 11 min 47 s on this 4-core CPU with software WebGL** (one worker, about 1.6 s per frame, 450 frames); the half-resolution black-hole plate (180 frames) took 4 min 52 s. These are our measurements; the team's hours below are estimates, not measurements.

A 15-minute episode is about 900 s, roughly 150 shots at Kurzgesagt-like pacing (a new shot every 5 to 7 s).

| Work | Estimate |
|---|---|
| One-off kit (pays back over every episode): 8 to 10 painted Tara poses with mouth sets for 2 head angles, Pathik's 9 mouth shapes on his screen, 4 to 5 reusable places (rooftop, lab/desk, launch pad, orbit, deep space), planet presets for every planet, a diagram/label layer in the lit style | 4 to 6 working days |
| Per episode, shots that reuse the kit (about 100: new camera, new planet or prop, dialogue) | about 20 to 30 min each, 35 to 50 hours |
| Per episode, new hero shots (about 10 to 15: a new place or a special effect like the black hole) | 2 to 4 hours each, 25 to 50 hours |
| Script, fact check, voices, edit, review | 1 to 2 days |
| Render (27,000 frames) | about 12 hours on this cloud CPU if every frame cost what this shot did (27,000 x 1.6 s); far less on Ishan's PC with a GPU (hardware WebGL), not yet measured |

So: **the first episode in this full style is about 2.5 to 3 weeks; later episodes about 1.5 to 2 weeks each**, which misses the "1 a week" cadence in CHANNEL.md section 5. Recommendation: use the full lit style for the cold open, chapter openers and payoff shots (about 20 to 25% of runtime) and a cheaper "lit diagram" style for the explanation middle (the same palette, rim light and grain, but flat diagrams and the painted cast on simple backgrounds). That should bring an episode to about a week once the kit exists. Shorts in this style are cheap: they are cut from the episode's shots.

## Rebuild (PowerShell, from the repo root)

```powershell
npm install --prefix productions/brahmand/brand/src            # playwright, pinned (once)
node productions/brahmand/style-frame/src/paint.mjs              # repaint the rooftop layers -> assets/art/*.png (+ src/svg/)
cd productions/brahmand/style-frame
$env:DO_NOT_TRACK = 1; $env:HYPERFRAMES_NO_TELEMETRY = 1
npx hyperframes@0.8.150 check .
npx hyperframes@0.8.150 render --quality looks --output renders/style-frame-1080.mp4 .   # about 12 min here
ffmpeg -y -i renders/style-frame-1080.mp4 -vf scale=960:540:flags=lanczos -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart style-frame-960x540.mp4
npx hyperframes@0.8.150 render --quality looks --variables '{\"res\":0.5}' --output renders/bh.mp4 black-hole
cd ../../..
# stills are single frames of the render, e.g. ffmpeg -ss 14.5 -i renders/style-frame-1080.mp4 -frames:v 1 productions/brahmand/style-frame/stills/frame-14.5s.png
# (compare.mjs wants stills/frame-01.5s.png and stills/frame-14.5s.png)
node productions/brahmand/style-frame/src/compare.mjs            # compare.png
```

In this cloud container also set `HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.

**Audio** (`assets/audio/style-frame-mix.wav`, -16 LUFS, true peak -1.5 dBTP): Kokoro `hm_omega` at 0.92 says "नमस्ते, तारा!" (the "!" instead of "।" made Kokoro read it cleanly; Whisper heard "नमस्ते तारा"; with "।" it heard "ताराई"), placed at 11.75 s over a bed synthesised in ffmpeg (brown-noise city hum fading out by 7.5 s, an A major sine pad with tremolo and echo fading in with the tilt). The mouth spans in `index.html` (`MOUTH`) are the frames where the voice's RMS is above 25% of its peak, held at least 2 frames.

## Files

| Path | What |
|---|---|
| `index.html` | the HyperFrames composition (state function, DOM layers, end card, audio) |
| `scene.js` | the cosmos: sky shader, stars, Saturn shaders, Pathik, lights, bloom, Canvas 2D fallback |
| `src/paint.mjs` | paints the rooftop layers; `src/svg/` keeps the SVG sources |
| `src/old-flat.html`, `src/compare.mjs` | the "before" frames from the existing flat kit, and `compare.png` |
| `assets/` | vendored three.js and GSAP, Saturn textures, fonts, wordmark, painted layers, audio |
| `black-hole/` | the shader plate composition (own project; `res` variable for fast previews) |
| `CREDITS.md` | every asset's source, licence and credit line |

## Known limits and next steps

- Tara is a still painting with breathing and a tiny sway; a real episode needs her poses and mouth set repainted in this lit style (planned in the kit estimate).
- Pathik's single line was heard only through Whisper (it reads "नमस्ते तारा"), not by a human ear; Ishan should listen. His mouth is two shapes (open / smile), not the full 9-shape set.
- Saturn is real-textured but the camera view of it is stylised (sun and ring tilt chosen for the picture), not an astronomical render.
- The black-hole plate is illustrative (a thin-disk toy model with beaming), good for a look test, not a science-accurate render.
- Stars are procedural and not any real constellation; do not use this sky to illustrate a real part of the sky.
