# designer memory
- 2026-10-27 aaj-ka-zila: a vertical Short for YouTube keeps captions at y 1088-1275 and left of x 940, the credit line under the top chips (y 146), characters bottom 28%; put a map pin's label beside the pin and city labels above their dots.
- 2026-10-25 Chai Pe AI brand: turn logo and banner text into shapes (opentype.js) so SVGs open anywhere and the build can measure the safe area.
- 2026-10-25: draw mascots in code with poses as parameters, so every asset rebuilds from one source.
- 2026-10-25: white steam or light details vanish on light paper; use an ink outline with the light colour over a paper underlayer.
- 2026-10-25: thumbnail big words must shrink to fit; long words crashed into the device art.
- 2026-10-25: a background in the character's own body colour hides the character; use ink or paper behind it.
- 2026-10-25: brand green #21A366 on paper is 2.97:1 (under 3:1 for large text); mix 10% ink for type.
- 2026-10-26 Brahmand: opentype.js does not shape Devanagari; use harfbuzzjs (`productions/brahmand/brand/src/text.mjs`) for Hindi outlines (conjuncts, anusvara correct). In harfbuzzjs 1.x `setVariations` needs `new hb.Variation(tag, value)`.
- 2026-10-26: auto-fit text loops must measure a `width: max-content` element; a block's scrollWidth returns the box width.
- 2026-10-26: never use `top` as a global script variable in templates (collides with window.top; page never signals ready).
- 2026-10-26: draw mouths and blinks inside the head's own transform group so separate layer files line up in every pose by construction.
- 2026-10-26 channel 2: d3-geo fitExtent with a hand-made polygon picks the complement (wrong winding) and writes a 900 KB path; fit a small-area Mercator with centre, scale and translate instead, plus clipExtent.
- 2026-10-26: the world-atlas land layer has no country borders, so maps of coasts and world silhouettes carry no India-boundary risk; keep the numbered-badge corner (top-left 40 px) free of text in sheet panels.
- 2026-10-26: Hind and Tiro Devanagari Hindi (OFL) download from raw.githubusercontent.com/google/fonts and render Devanagari correctly in Chromium via @font-face; no harfbuzz needed for HTML/SVG text.
- 2026-10-26 ivai-cast: SVG strings built with a global defs list silently drop gradients/filters; finish defs per document and rebuild shared props fresh for every use.
- 2026-10-26: a child with `visibility: visible` overrides a parent's `visibility: hidden`; hide pose groups with `display`.
- 2026-10-26: `document.fonts.load` throws from a page set via setContent; write the HTML to a temp file and goto it.
- 2026-10-26: overlap the neck into the head and shift the pivot or a big head floats; ink on lit glass with rounded V mouths reads friendlier than glow-line mouths.
- 2026-10-26: a DOM-only lit frame (PNG layers, SVG plane, one state function of time) renders a 15 s 1080p scene in about 1.5 min with no WebGL, far cheaper than three.js frames.
- 2026-10-26: Whisper small never hears a spelled-out letter ("ए"); letter-by-letter lines need a human listen. loudnorm needs two passes for a dynamic mix.
- 2026-10-27 Ishan's rule (all channels): on-screen text is ENGLISH (Roman script) only, even for Hindi or Hinglish speech; no Devanagari on screen, thumbnails, banners or captions. Logos may keep a Devanagari secondary mark only if Ishan approves it.

## From team 2026-11-08-brahmand-week1
- A cover that is also a Short's first frame needs words inside x 80-940, y 280-1440, not just the 3:4 grid crop (the action rail covers x > 940).
- Check overlaps against real boxes (title, chip, the character's alpha bounds), never a wrapper column.
- Chromium can fail screenshots on pages with several 8000 px photos: img.decode() first, retry on a fresh page, work from 4000 px copies.
- For a long unbreakable cover phrase use Anek's width axis (~86%) and non-breaking hyphens rather than shrinking.
- images-api.nasa.gov is searchable without a key over https; descriptions name locations, which finds real India-from-orbit photos.
