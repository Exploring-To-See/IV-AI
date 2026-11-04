# Style frame: assets, licences, credits

Every file in this folder, where it came from and the terms it is under. Checked 26 Oct 2026. Nothing here is public.

| What | Where in this folder | Source | Licence / terms | Credit line to show |
|---|---|---|---|---|
| Saturn surface map | `assets/textures/saturn-2k.jpg` (2048 x 1024) | Solar System Scope, https://www.solarsystemscope.com/textures/ (`download/2k_saturn.jpg`) | **CC BY 4.0**. The textures page reads "Distributed under Attribution 4.0 International license: You may use, adapt, and share these textures for any purpose, even commercially." (read 26 Oct 2026) | "Saturn maps: Solar System Scope, CC BY 4.0, shaded and recoloured" (on the end card; also put it in the video description) |
| Saturn ring colour + alpha | `assets/textures/saturn-ring-alpha-2k.png` (2048 x 125) | same page, `download/2k_saturn_ring_alpha.png` | CC BY 4.0, as above | same line |
| Changes made to them | | | Required by CC BY: say what changed | Lit, shaded, contrast-deepened and warmed in our shader (`scene.js`); the ring map also casts our computed shadow on the planet |
| three.js r181 (0.181.2) | `assets/vendor/three/` (core build + EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass, MaskPass, Pass, Copy/LuminosityHighPass/Output shaders, RoundedBoxGeometry) | npm `three@0.181.2` tarball (registry.npmjs.org) | **MIT**, `assets/vendor/three/LICENSE` kept beside it | none needed on screen |
| GSAP 3.15.0 | `assets/vendor/gsap.min.js`, `black-hole/assets/vendor/gsap.min.js` | same file as `templates/reels/ai-ya-asli/` | GSAP Standard License (https://gsap.com/standard-license), as stated in the file header | none |
| Anek Devanagari (variable), Mukta Medium / ExtraBold | `assets/fonts/` (+ `black-hole/assets/fonts/Mukta-Medium.ttf`) | the brand kit, `productions/brahmand/brand/fonts/` | **SIL OFL 1.1**, licence files beside them | none |
| ब्रह्मांड wordmark | `assets/brand/wordmark.svg` | our brand kit (`brand/logo/wordmark.svg`) | ours | |
| Pathik's line "नमस्ते, तारा।" | inside `assets/audio/style-frame-mix.wav` (from 11.75 s) | generated offline with **Kokoro-82M** (`hexgrad/Kokoro-82M`), voice `hm_omega`, speed 0.92 (Pathik's voice, `brand/cast/pathik/CHARACTER.md`) | **Apache-2.0** model; no voice cloning of a real person | "Voice: AI (Kokoro)" if a platform asks; cartoons with AI voices need no altered-content label (CHANNEL.md section 9) |
| Sound bed (city hum, warm pad) | inside `assets/audio/style-frame-mix.wav` | synthesised by us with ffmpeg (brown noise, sine chord A-E-A-C#-E-A, tremolo, echo); recipe in README | ours | |
| Rooftop, city, Tara | `assets/art/*.png` (+ the SVG sources in `src/svg/`) | painted in code by `src/paint.mjs` | ours | |
| Sky, Milky Way, nebula, stars, dust, Pathik in 3D, foil normal map, screen face, black-hole plate | `scene.js`, `black-hole/index.html` | written by us (procedural, seeded) | ours | |

## Looked at, not used

| Source | Why not |
|---|---|
| ESA/Webb and ESA/Hubble images (CC BY 4.0, `library/motion-animation/asset-esa-webb-hubble.md`) | Optional in the brief. A real nebula photo behind Saturn would be misleading (Saturn's real sky is the Milky Way, not a close nebula), and the procedural sky already carries the backdrop. Keep Webb images for payoff shots where the image itself is the subject, with the full credit line on screen. |
| Poly Haven foil textures (CC0) | A procedural Voronoi "crumpled foil" normal map (in `scene.js`) looked right at Pathik's size, needs no download and stays seeded. Poly Haven stays the choice for close-ups that need real material scans. |
| oseiskar/black-hole (MIT code, CC BY-NC sky image) | Not vendored. The black-hole plate here is our own shorter shader (same idea: bend each ray in a Schwarzschild field, sample a disk where it crosses), so there is no vetting step and no non-commercial sky image to strip out. |
| NASA 3D Resources, Kenney Space Kit | Not needed for this shot (Pathik is fictional and built from primitives). |
