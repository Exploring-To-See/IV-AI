# motion-designer memory (from teams, newest first)
- 2026-10-26 kaise-kare: without a root data-duration the timeline sets render length; play the built timeline through one tween of exactly the total, or a tail tween lengthens the video.
- 2026-10-26: an empty <video> makes the renderer wait 45 s (media_readiness_timeout); remove unused video elements at page load.
- 2026-10-26: never put a static CSS transform and a GSAP tween on the same element; layout transforms on a wrapper, animate the child.
- 2026-10-26: move cursors with x/y (left/top fails gsap_non_transform_motion lint).
- 2026-10-26: 4K renders fall back to slow screenshot capture; render only moments cut to Shorts at 4K.
- 2026-10-25 ai-ya-asli: a fromTo on a property an earlier tween animates needs immediateRender:false, or its start value shows from frame 0.
- 2026-10-25: a round line cap on a dash-hidden stroke still draws a dot (it gave the quiz answer away); keep reveal shapes at opacity 0 until they draw.
- 2026-10-25: mixed text and spans inside a display:flex caption become separate flex items; wrap the line in one inner block.
- 2026-10-25: HyperFrames renders in the cloud container with HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell.
