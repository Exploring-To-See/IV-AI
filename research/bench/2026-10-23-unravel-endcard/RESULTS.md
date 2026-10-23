# Benchmark 1: Unravel end card, HyperFrames vs the ffmpeg layer path

Run 23 Oct 2026 by the nightly self-improvement run (SKILLS-AUDIT next pass 4, the first Benchmarker run). Free paths only; no HeyGen or other paid calls.

## Brief (from the Unravel repo, branch `unravel-reel-01`)
Scene 8 of `production/script-v2.md`: **end card**, 13.0 to 15.0 s (2.0 s), 24 fps (`production/decisions.md`, 12 Oct). End card E2 on saffron (Gate 3 recommendation used in the rough cut): real `product.png` jar, white logo, "Passion for purity", pill "Shop now at unravelbeautysecrets.in". House rules: real product pixels, approved copy only, ease-out with no bounce on text or logo, review at 390 px, render the same frame twice and diff. Preview size 540×960.

Layout, colours and fonts for both stacks come from Unravel's own `composition/overlays/overlays.html`, so the comparison is about the motion and the build path, not the design.

## Stacks
- **A. HyperFrames** (`npx hyperframes@0.8.150 render --quality draft`, telemetry off): `hyperframes/index.html`, 45 lines, GSAP timeline. Jar rises 40 px and fades in (0 to 0.8 s, power2.out), logo fades in (0.3 to 0.9 s), tagline and pill rise 12 px in turn (0.6 and 0.8 s), hold to 2.0 s. Rendered at 1080×1920, scaled to 540×960 with ffmpeg lanczos.
- **B. ffmpeg layers (what the Unravel rough cut uses today)**: the filter from `tools/roughcut.py` lines 50 to 54: `endbg.png` held, `endfg.png` (logo, jar and text as one PNG) alpha-fades in from 0.15 to 0.65 s. Same 540×960 scale.

Remotion was not run: this run may not install packages beyond the HyperFrames CLI that IV-AI's CLAUDE.md names, so a Remotion leg waits for Ishan's yes.

## Measurements
| | A. HyperFrames | B. ffmpeg layers |
|---|---|---|
| Output | 540×960, 24 fps, 48 frames, 154 KB | 540×960, 24 fps, 48 frames, 96 KB |
| Render time | 22.2 s first run (includes the npx download), 8.5 s second run (7.2 s reported render, screenshot capture on software GL) | 2.4 s and 2.3 s |
| Steps | write one HTML file, one render command, one scale | render the two overlay PNGs from `overlays.html` first (a separate screenshot step, not timed here and not scripted in the Unravel repo), then one ffmpeg command |
| Determinism (two renders, framemd5) | identical | identical |
| Failures | none; the CLI notes BeginFrame capture was unavailable, so it fell back to screenshot capture | none |
| Cost | free | free |
| Evidence | `out/a-run1-540.mp4`, `out/sheet-390px.jpg` (top row) | `out/b-run1-540.mp4`, `out/sheet-390px.jpg` (bottom row) |

Stills at 0.25, 0.6, 1.0 and 1.9 s, 390 px wide: `out/sheet-390px.jpg`. Both end on the same frame; the real jar label is sharp in both, and every string matches the approved copy.

## Scores (1 to 5, Benchmarker rubric; Code2Video axes noted where they apply)
| Axis | A | B | Why |
|---|---|---|---|
| Fit to the brief | 5 | 4 | Both meet every house rule. The script asks for "calm ease-out motion"; A gives each element its own eased entrance, B is one 0.5 s fade of the whole card (Code2Video Temporal) |
| Phone review at 390 px | 5 | 4 | Same final frame. A builds the read order (jar, brand, tagline, CTA); in B everything arrives at once and the CTA is legible only after 0.6 s (Code2Video Composition and Engagement) |
| Effort | 4 | 4 | A is one file and one command, but the first render pulls the CLI from npm. B's command is shorter, but any layout change means re-shooting the PNG layers by a step the repo does not script |
| Cost | 5 | 5 | Both free |
| Risk | 4 | 4 | A needs npm, Chromium and Google Fonts at render time (bundling the fonts would remove the last). B depends on PNGs that can drift from `overlays.html` |
| **Total** | **23** | **21** | |

## Verdict
For Unravel Gate 8, build the end card (and the four text beats) as a HyperFrames composition and keep ffmpeg for assembly, grading and the loudness pass. A costs about 6 s more per render and gives a staged, ease-out end card that is editable as HTML; B stays the fallback when no Node or Chromium is available. This is one short brief scored by one reviewer: treat it as a first data point, not a ranking of the two tools.

## Next
- Ishan's pick of end card E1, E2 or E3 at Gate 7 decides which card Gate 8 builds; this composition is E2.
- A Remotion leg on the same brief once Ishan says yes to installing it in a cloud session.
- Bundle Jost and Cormorant Garamond with the composition so renders do not need Google Fonts.

## Rebuild
Copy `assets/brand/product.png` and `assets/brand/logo.png` from the Unravel repo into `hyperframes/assets/` (not committed here; the brand files live in Unravel), then from `hyperframes/`: `DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 npx hyperframes@0.8.150 render --quality draft --output ../out/a.mp4`.
