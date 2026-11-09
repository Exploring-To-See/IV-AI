# motion-designer memory (from teams, newest first)
- 2026-10-27 aaj-ka-zila: HyperFrames resets any transform on the composition root; render a 540x960 preview by setting root data-width/height to 540x960 and putting the 1080x1920 page in a child wrapper with transform:scale(0.5). It is a real half-size render: 52 s vs 156 s for the 1080x1920 final (1,192 frames, 4 CPUs).
- 2026-10-27: String.replace swaps only the first match; a {{PLACEHOLDER}} also named in a comment stays unreplaced in the attribute and the render fails with 'zero duration'. Use replaceAll and keep placeholders out of comments.
- 2026-10-27: a DOM-only 1080x1920 Short with 2 cast characters, a d3-geo map, a beam, cards and a chart renders at about 7.7 fps (final) on 4 CPUs; per-frame work is the caption/label DOM, so keep text nodes few. hyperframes snapshot --at t1,t2 (about 18 s) is the fast way to look at stills.
- 2026-10-27: d3-geo: rewind rings yourself and project vertices with a unit Mercator to fit a box; district polygons from LGD data come out right with non-scaling-stroke paths and a group transform for the zoom.
- 2026-10-27: pose cuts of the cast need a per-pose x offset when a pose is wider (Ishu surprised clipped the left edge by 33 px at 0.7 scale).
- 2026-10-26 kaise-kare: without a root data-duration the timeline sets render length; play the built timeline through one tween of exactly the total, or a tail tween lengthens the video.
- 2026-10-26: an empty <video> makes the renderer wait 45 s (media_readiness_timeout); remove unused video elements at page load.
- 2026-10-26: never put a static CSS transform and a GSAP tween on the same element; layout transforms on a wrapper, animate the child.
- 2026-10-26: move cursors with x/y (left/top fails gsap_non_transform_motion lint).
- 2026-10-26: 4K renders fall back to slow screenshot capture; render only moments cut to Shorts at 4K.
- 2026-10-25 ai-ya-asli: a fromTo on a property an earlier tween animates needs immediateRender:false, or its start value shows from frame 0.
- 2026-10-25: a round line cap on a dash-hidden stroke still draws a dot (it gave the quiz answer away); keep reveal shapes at opacity 0 until they draw.
- 2026-10-25: mixed text and spans inside a display:flex caption become separate flex items; wrap the line in one inner block.
- 2026-10-25: HyperFrames renders in the cloud container with HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell.
- 2026-10-26 style-frame: three.js + shaders run in HyperFrames here with software WebGL (about 1.6 s per 1080p frame for a full scene, ~12 min for 15 s); iterate with `hyperframes snapshot` (~20 s), render once at the end.
- 2026-10-26: drive 3D and DOM layers from one state(t) function through a single GSAP proxy tween; register the timeline only after textures and fonts load; seeded randomness only.
- 2026-10-26: a cube-map sky baked with mipmaps or pixel speckle turns stars into square blocks; draw point stars as a separate shader. A loud sun (900) in the environment map blows out gold foil; keep it ~30 to 160.
- 2026-10-26: build characters from joints (capsules, smooth closed curves), not hand-written paths; full-bleed WebGL canvas trips canvas_content_at_edge, mark it data-layout-allow-overflow.
- 2026-10-26: Kokoro reads "!" cleaner than "।" on a short Hindi line; check lines with Whisper from in-memory audio (PyAV rejects file paths in this container).
- 2026-10-27 Ishan's rule: on-screen text, captions, thumbnails and covers are ENGLISH (Roman script) only, even when speech is Hindi/Hinglish. Devanagari stays only in TTS input.

## From team 2026-11-08-brahmand-week1 (T9, Reel 1 motion pass)
- render.mjs loads the first *.js in a part folder as the timeline: helper modules there must be .mjs or live in the kit folder.
- render.mjs never overwrites existing frames: clear or move work/frames-* after any code change.
- Canvas letterSpacing with measureText: add the tracking back to word gaps or spaced caps lose their spaces.
- Look up cue words from the shot's start (S.at(word, s.t0)), not by occurrence number: robust to repeats and a new voice take.
- Blurred cut transitions need about 12 frame copies; 7 shows steps.
- Positions from kit.toScreen must be divided back by any 2D canvas zoom.
