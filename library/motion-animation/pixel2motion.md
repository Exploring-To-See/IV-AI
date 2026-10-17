# Pixel2Motion: logo to animated SVG skill

| Field | Value |
|---|---|
| id | pixel2motion |
| url | https://github.com/nolangz/pixel2motion |
| kind | skill |
| bucket | Motion and animation craft (`motion-animation`) |
| status | active |
| summary | MIT skill that vectorises a raster logo into minimal smooth SVG, then choreographs a logo animation with Disney's 12 principles, as standalone HTML with GIF or video previews and QA evidence. |
| useWhen | Making an animated logo sting, brand intro or end card from a flat PNG or JPG logo. |
| compare | Narrower and deeper than motion-design (LottieFiles) and Emil Kowalski skills: those teach motion principles for UI, this one ships a full logo vectorise-and-animate workflow. Output HTML can be dropped into HyperFrames skills compositions. |
| tags | logo, svg, animation, end-card, skill |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-15; lastCommit: 2026-08-21; license: MIT |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-10-14 |
| updatedAt | 2026-10-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Narrower and deeper than motion-design (LottieFiles) and Emil Kowalski skills: those teach motion principles for UI, this one ships a full logo vectorise-and-animate workflow. Output HTML can be dropped into HyperFrames skills compositions.

## How to use

1. Give the agent the logo image and 3 brand motion words. 2. It traces and QA-fits the SVG, writes a motion spec, then builds logo_motion.html. 3. Review the frame strip, then capture the HTML into the reel end card.

## Install and setup

```
Copy the repo folder into your skills directory (SKILL.md at its root).
python3 -m venv .venv
.venv/bin/pip install pillow numpy playwright
.venv/bin/python -m playwright install chromium
# Set CHROME_BIN if Chrome is not on the default path
```

## Captured text

> Fills the end-card and logo-sting step for the motion designer: Unravel's Gate 8 end card and Kendu or Sprint Society brand intros.
