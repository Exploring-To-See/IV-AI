# DESIGN.md format and linter (google-labs-code)

| Field | Value |
|---|---|
| id | design-md-format |
| url | https://github.com/google-labs-code/design.md |
| kind | repo |
| bucket | Design and UI taste (`design-ui-taste`) |
| status | active |
| summary | A format spec for describing a visual identity to coding agents: YAML design tokens (colors, typography, rounded, spacing, components) plus markdown rationale in one DESIGN.md, with a CLI (@google/design.md) that lints token references and WCAG contrast and diffs two versions. |
| useWhen | A brand or client project needs one design source that every agent reads (website, HyperFrames film, social posts), for example Unravel's forest green and gold, Inter and Source Serif 4 system. |
| compare | design-dna extracts a JSON profile from images or URLs; ui-ux-pro-max suggests palettes and pairings. DESIGN.md is the hand-off file that holds the decided system, so it complements both rather than replacing them. |
| tags | design-system, tokens, brand, contrast, agents, spec |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-22; stars: 29000; lastCommit: 2026-11-17; license: Apache-2.0; pinned: db977b3c1d1f309269f43d5d17ae828d54bd6ae3 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-11-22 |
| updatedAt | 2026-11-22 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** design-dna extracts a JSON profile from images or URLs; ui-ux-pro-max suggests palettes and pairings. DESIGN.md is the hand-off file that holds the decided system, so it complements both rather than replacing them.

## How to use

Write DESIGN.md by hand at the project root from the existing tokens (Unravel: website/plan/hive/agents/designer/out/tokens.json and design-system.md): front matter with the exact hex values and type scale, then Overview, Colors, Typography, Components sections saying why each value exists and where it may not be used (gold text on cream, for example). Point the site build, the film brief and the social templates at it. The format needs no tool.

## Install and setup

```
None for the format. The linter (npx @google/design.md lint DESIGN.md) is third-party code: vet a pinned version first (0.4.1 seen on 22 Nov 2026) before running it.
```

## Captured text

> Filed on 22 Nov 2026 from Ishan's screenshots (an Instagram reel and X posts listing design resources), asked for the Unravel Beauty Secrets website v2 and its future brand film. Instagram and X were not opened (they refuse automated readers); everything was checked from the names. Read README and tree at db977b3 (examples: atmospheric-glass, paws-and-paths, totality-festival, each with DESIGN.md, design_tokens.json and tailwind.config.js). Nothing run.
