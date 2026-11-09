# Common rules for the Week 1 builds (T10 to T12)

**Approved reference:** Reel 1 v9 (`productions/brahmand/parts/ep01-reel1-v9/`). Ishan approved its look and motion on 9 Nov. Match it.
- **Timeline structure:** `reel1.js`.
- **Motion system:** `fx.mjs`. Import it from `/templates/brahmand-kit/kit/fx.mjs`; it is identical to the part's copy.
- **Timing builder:** `tools/est_voices.py`. Copy it and point it at your script.
- **Renderer:** `templates/brahmand-kit/kit/render.mjs`, run from the repo root.
  - It loads the **first `*.js` file** in the part folder as the timeline, so helper modules must be `.mjs`.
  - It **never overwrites existing frames**. After a code change, move `work/frames-*` aside before a full render.
- **Cue lookups:** use `S.at(word, s.t0)`, the word's first occurrence at or after the shot's start, never occurrence numbers.

**House rules (P0):**
- **On-screen text is English only.** **Never "Kal" on screen**; the end card is "TOMORROW · LOG 00N" (Ishan, 9 Nov).
- **No pill or rectangle tags** (Ishan, 9 Nov). Use `fx.mjs`: headline, counter, callout with leader lines, tag (LOG readout), cut transitions.
- **Captions** are the spoken Roman Hinglish words, word by word, as in Reel 1.
- **One Marigold focus per frame.** Text never overlaps IV-AI or the caption band (y 740 to 800 U). Everything must read at 390 px wide.
- **Frame 0 = the cover:**
  - IV-AI (our kit layer, Ishan's render), large, with "LOG 00N" on its screen.
  - The hook card uses the cover words from `productions/brahmand/launch/kit-v2/src/cover-words.json`.
- **Facts:** only those in `productions/brahmand/scripts/ep01-parts/FACT-CHECK.md`, matching the script's Facts column. The claims audit (`scripts/ep01-parts/CLAIMS-AUDIT-2026-11-09.md`) wins over everything; for example, 4.6 km, not 4.7.
- **People:** no real person's likeness. Chandrasekhar is shown from behind, illustrated; Shukla only as an official credited photo, otherwise a name card.
- **Credits on screen:** keep the small "Earth maps: Solar System Scope, CC BY 4.0" line whenever Earth is shown. Credit any NASA image the same way.
- **Paid clips:** already generated, in `productions/brahmand/production/clips-w1/`. Make **no** paid calls yourself.
  - Extract frames into your part's `work/clips/<name>/` at 24 fps, 540×960 cover-crop, exactly as Reel 1 did:
    `ffmpeg -i X.mp4 -vf "fps=24,scale=-2:960:flags=lanczos,crop=540:960" -q:v 3 work/clips/<name>/f%05d.jpg`
  - Free clips from earlier builds: `productions/brahmand/shorts/public/brahmand/r1/` (c01 to c12). `c04-plane` is a window seat over clouds.
- **Voice:** not available yet; HeyGen's speech service is down. Build on estimated timings (`est_voices.py`). The real take drops in later.
- **Write scope:** only your part folder and `.iv-ai/teams/2026-11-08-brahmand-week1/agents/<your role>/out/`. No git commits. No paid, destructive, cookie-based or public actions. Never write a model identifier into a file.

**Deliver:**
- an 18-still contact sheet: `agents/<role>/out/stills.jpg`
- the **full 540×960 preview render**: `<part>/renders/<part>-540x960.mp4`
- a short README in the part folder listing shots, clips used and any deviations

**End with the REPORT block:** status, deliverables, acceptance with evidence, requests, lessons, skills_used.
