# T9 (motion-designer): replace the pill tags and lift the animation in Reel 1 v9

**Ishan, 9 Nov, on the Reel 1 preview** (`productions/brahmand/parts/ep01-reel1-v9/renders/ep01-reel1-v9-540x960.mp4`): "Overall right direction. The tagging of things in small rectangle boxes looks very bad, out of place, AI-ish and unreadable. It could be improved using Claude motion graphics and other skills and agents in IV-AI. Same goes for the basic animations. Enhance it. Overall it looks good."

## Inputs
- **Timeline:** `productions/brahmand/parts/ep01-reel1-v9/reel1.js`
  - Canvas-2D overlay (`kit.g`) on a three.js stage. Units: `U` = 1 at 540×960.
  - Helpers: `pill`, `richText` from `/templates/brahmand-kit/kit/core.js`; `chip()`, `slam()`, `hookCard()`, `captions()` in the file.
  - The original is kept at `reel1-v9a-before-motion.js.txt`.
- **Timings:** `work/voices.json`, estimated; a real voice replaces them later, so key every cue to word times through `S.w(word)` as now.
- **Brand:** `productions/brahmand/brand/BRAND.md`. Tokens: Night #0B1026, Abyss, Panel, Starlight, Mist, Marigold #FFB547 (one Marigold thing per frame), cyan for "IV-AI data". Fonts: Anek Devanagari and Mukta.
- **Script and facts:** `productions/brahmand/scripts/ep01-parts/v6-ivai-log/REEL1.md`. On-screen text stays **English**, with the same facts and numbers.
- **Bible:** `productions/brahmand/scripts/SERIES-BIBLE-v2.md`, section 5 and the frame-0 rule. Frame 0 stays the cover: IV-AI large, LOG 001 on its screen, the hook card.

## Skills to load first
- `plugins/video-kit/skills/motion-design/SKILL.md`
- `plugins/video-kit/skills/emil-design-eng/SKILL.md`
- `plugins/video-kit/skills/animation-vocabulary/SKILL.md`
- `plugins/ishan-kit/skills/effects-playbook/SKILL.md`
- `plugins/ishan-kit/skills/style-library/SKILL.md` (for example S8, the diagram explainer with mascot)
- `plugins/video-kit/skills/hyperframes-animation/SKILL.md` (techniques reference only; the kit is canvas and three.js)
- your memory, `.iv-ai/memory/motion-designer.md`

## Do
1. **Build a small motion-graphics module**, `productions/brahmand/parts/ep01-reel1-v9/fx.js`, reusable by Reels 2 to 7, replacing every pill or chip tag. For example:
   - kinetic headline type (Anek, staggered word or line reveals, masked wipes)
   - **number counters** that roll up to the key figure (+38 µs, 20,200 km, 10 km)
   - **callout labels with leader lines** that point at the thing they name, drawn with a stroke-on line, not boxes
   - unit and label typography with clear hierarchy (big number, small unit, Mist sub-label), readable at 390 px on a phone
   - a section or series ID that does not look like a chip (for example a thin rule plus tracked caps, or a small LOG readout in IV-AI's cyan "data" style)
   - transitions between shots: match moves, a light sweep, a quick whip or zoom-through, so cuts feel designed
   - easing per the motion-design skill: ease-out for entries, no bounce on text, 350 to 600 ms
2. **Upgrade the "basic animations".**
   - IV-AI's entries and exits, with secondary motion (overshoot only on the character, not on text).
   - Camera moves that ease and carry through cuts.
   - The map shot: circles drawn on with stroke animation; the dot pulse made richer.
   - The clocks: hands ticking with a satisfying settle.
   - The +38 µs moment: build-up, hit, and a hold long enough to read.
3. **Keep:**
   - the captions (word-by-word, already liked; you may refine their style a little)
   - frame 0 / the cover look
   - all facts
   - the Earth credit line (keep it readable, small)
   - IV-AI's likeness
   - render speed reasonable (under 0.5 s a frame at 540×960)
4. Apply it all in `reel1.js`. **No chip or pill tags** may remain except the credit line.

## Check
- From the repo root: `node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-reel1-v9 --still 0.2,5,11,18,27,35,44,50,57,65,73,78,87,94,100,108,113,120`
- Make a before/after contact sheet with old stills and new: `agents/motion-designer/out/before-after.jpg`. Render the old ones from `reel1-v9a-before-motion.js.txt` by swapping files temporarily, or use the stills already in `work/stills/` before you overwrite them; copy them first.
- Render one short motion sample, the +38 µs key moment: `--from 70 --to 80`, written to `renders/`.
- Do **not** run the full render; the orchestrator does that.

## Accept
- Zero `pill(`/`chip(` tag uses left in `reel1.js`, except the credit line.
- Every text element is readable at 390 px wide.
- One Marigold focus per frame.
- No text overlaps IV-AI or the captions band (y 740 to 800 U).
- Stills plus a 10 s motion sample rendered.
- `fx.js` documented at the top, so Reels 2 to 7 can reuse it.

## Rules
- Write only in `productions/brahmand/parts/ep01-reel1-v9/` and `.iv-ai/teams/2026-11-08-brahmand-week1/agents/motion-designer/out/`.
- No paid calls, no git commits, no model identifiers in files.

End with the REPORT block from the team brief format: status, deliverables, acceptance, requests, lessons, skills_used.
