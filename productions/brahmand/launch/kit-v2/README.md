# launch/kit-v2: the IV-AI Brahmand launch kit (8 Nov 2026)

- `LAUNCH-KIT.md` (+ `IV-AI-Brahmand-Launch-Kit-v2.pdf`): the plan for Ishan. It covers setup, the look, the calendar, the scripts for the teaser and the trailer, the checklist, measurement, cost and decisions.
- `out/`: the files to upload. These are covers, thumbnails, the banner, the profile picture, the watermark, the "Start here" highlight, and the Instagram profile preview.
- `src/build.cjs`: builds everything in `out/` with Playwright.
  - Run it from `productions/brahmand`: `node launch/kit-v2/src/build.cjs`.
  - It uses the brand fonts, `cast-final/ivai/ivai-cutout.png` (Ishan's IV-AI render) and `plates/`.
- `plates/`: the cover backgrounds.
  - `r1`, `r2`, `r3`, `r4`, `r6`, `r7`, `tr` and `w-earth` are frames of our own HeyGen clips in `shorts/public/brahmand/r1/` (c06, c04, c10, c05, c09, c07, c12, c10). Each was taken with ffmpeg `-ss <t> -vf "scale=-2:1920:flags=lanczos,crop=1080:1920"`.
  - `r5` comes from our black-hole shader (`style-frame/black-hole/index.html`), via a copy that takes `?w=&h=&z=` for size and zoom. The steps are in `src/plates-black-hole.cjs`.
  - `w-bh` is the same shader at 1920×1080, zoom 1.
  - The banner uses `style-frame/stills/frame-9.4s.png`.

Nothing here is public.
