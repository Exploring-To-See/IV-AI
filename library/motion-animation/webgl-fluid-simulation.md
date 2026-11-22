# WebGL Fluid Simulation (PavelDoGreat): GPU ink and oil fluid in one script

| Field | Value |
|---|---|
| id | webgl-fluid-simulation |
| url | https://github.com/PavelDoGreat/WebGL-Fluid-Simulation |
| kind | repo |
| bucket | Motion and animation craft (`motion-animation`) |
| status | active |
| summary | A single-file WebGL fluid solver (script.js, about 1,650 lines, plain JavaScript, no build) with dye, curl, pressure, bloom and sunrays passes; the source of many ink-in-water web effects. |
| useWhen | A web page or code film needs a real fluid moment: oil swirling into water, ink blooming, gold dispersing into green (the Unravel 'unravel' moment, a hero transition, an ingredient blend). |
| compare | Nothing in the library does real fluid; the three.js and genjutsu entries do 3D and painted motion. Needs WebGL, so it is a desktop enhancement, never content. |
| tags | webgl, fluid, ink, canvas, mit, unravel |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-22; stars: 16900; lastCommit: 2024-11-12; license: MIT; pinned: a2d292931f19d9b3b9f564e23e6c32729d2121c3 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-11-22 |
| updatedAt | 2026-11-22 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Nothing in the library does real fluid; the three.js and genjutsu entries do 3D and painted motion. Needs WebGL, so it is a desktop enhancement, never content.

## How to use

Vendor script.js at the pinned commit with its MIT notice, then strip the promo popup, the app-store links and the Google Analytics ga() calls. Drive it from code instead of the pointer: scripted splats with fixed brand colours (gold dye on forest green, COLORFUL off, low DENSITY_DISSIPATION, moderate CURL), triggered by scroll progress. Load it lazily on desktop with a fine pointer and no reduced-motion or save-data flag; everyone else sees a still frame. For a film, seed the splats and step the solver at a fixed timestep per frame so renders repeat.

## Install and setup

```
Copy script.js from commit a2d292931f19d9b3b9f564e23e6c32729d2121c3 into the project (no package). Keep the LICENSE text beside it.
```

## Captured text

> Filed on 22 Nov 2026 from Ishan's screenshots (an Instagram reel and X posts listing design resources), asked for the Unravel Beauty Secrets website v2 and its future brand film. Instagram and X were not opened (they refuse automated readers); everything was checked from the names. Read README, LICENSE and the top of script.js: it carries a mobile promo section, Apple and Google Play links and ga('send', ...) analytics calls that must be removed. Last commit Nov 2024, but it is a finished single-file effect with no dependencies, so staleness is not a reason to drop it.
