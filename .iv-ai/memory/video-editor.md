# video-editor memory (shared with motion-designer for HyperFrames work)
- 2026-10-27 aaj-ka-zila: cue spoken-word events (a number card, a pin) from the voice itself: running letter count over the voiced part of each line gives word times without a recogniser; chunk captions at 22 characters and 76 px and fold one-word orphans into the neighbour chunk (a lone 'hai?' flashed for 0.2 s).
- 2026-10-27: loudnorm in linear mode lands within 0.2 LU of -14 (measured -14.2 to -14.3 LUFS) and AAC adds sample-peak overshoot (-1.3 dBFS after encode vs -1.5 target); measure the final file, not the wav.
- 2026-10-27: Wikimedia upload.wikimedia.org returns HTTP 429 to the shared proxy; wait 10+ s, send a descriptive User-Agent, take one standard thumbnail width (1280 or 1920).
- 2026-10-27: GitHub Free private repos cannot use environment required reviewers; build an approval gate from two manual workflow_dispatch workflows (render, then upload-private with the run id and a typed phrase).
- 2026-10-26 kaise-kare: without a root data-duration the timeline sets render length; play the built timeline through one tween of exactly the total, or a tail tween lengthens the video.
- 2026-10-26: an empty <video> makes the renderer wait 45 s (media_readiness_timeout); remove unused video elements at page load.
- 2026-10-26: never put a static CSS transform and a GSAP tween on the same element; layout transforms on a wrapper, animate the child.
- 2026-10-26: move cursors with x/y (left/top fails gsap_non_transform_motion lint).
- 2026-10-26: 4K renders fall back to slow screenshot capture; render only moments cut to Shorts at 4K.
- 2026-10-25 ai-ya-asli: a fromTo on a property an earlier tween animates needs immediateRender:false, or its start value shows from frame 0.
- 2026-10-25: a round line cap on a dash-hidden stroke still draws a dot (it gave the quiz answer away); keep reveal shapes at opacity 0 until they draw.
- 2026-10-25: mixed text and spans inside a display:flex caption become separate flex items; wrap the line in one inner block.
- 2026-10-25: HyperFrames renders in the cloud container with HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell.
- 2026-10-26 voices: a mono voice master played on both stereo channels reads +3 LU; master dual-mono stereo when the target is -14 LUFS.
- 2026-10-26: place caption breaks with Whisper word timings matched by running letter count, not the longest pause.
- 2026-10-27 Ishan's rule: on-screen text, captions, thumbnails and covers are ENGLISH (Roman script) only, even when speech is Hindi/Hinglish. Devanagari stays only in TTS input.

## From team 2026-11-08-brahmand-week1 (Week 1 builds)
- Draw +, − and ≠ as strokes; a display-size "−" glyph with a halo reads as a pill.
- The kit's day/night terminator is fixed in world space: move the camera to show the lit side, don't rotate the Earth.
- Name extracted clip folders by the key the timeline uses (a mismatch 404s mid-render).
- Fact-check every on-screen line against FACT-CHECK before the full render, not after.
- Promo parts can share helpers as a sibling promo.mjs (stays out of render.mjs's first-*.js pick).
- Hook-card backing gradients must fade at both ends, or they leave a hard edge on plain star backgrounds.
