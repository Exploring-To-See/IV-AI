---
name: craft-apps
description: Use the open-source Craft apps (storytold, MIT or Apache-2.0) as free, agent-drivable stand-ins for Adobe tools - PhotoCraft (Photoshop), VectorCraft (Illustrator), FilmCraft (Premiere Pro), EffectCraft (After Effects), LightCraft (Lightroom), PdfCraft (Acrobat), DesignCraft (InDesign) and FigCraft (Figma) - from a CLI or MCP server, in cloud sessions or on Ishan's computer. Use when a task needs image, vector, video, motion, raw photo, PDF, layout or interface work that would otherwise need an Adobe app or a paid API.
---

# Craft apps

Eight open-source desktop apps from github.com/storytold, written from scratch in Rust; each README says clean-room (from public specs and observed behaviour, not Adobe's code or assets) and "not affiliated with Adobe". Every app has a headless CLI and a stdio MCP server, runs on Windows, macOS, Linux and (most) in the browser, and is dual-licensed MIT or Apache-2.0. All are **alpha** (October 2026): use them, but check every output before it ships.

## Which app for what

| App | Stands in for | Good for in Ishan's work | Checked 15 Oct |
|---|---|---|---|
| EffectCraft | After Effects | Motion graphics, effects, Lottie import and export, H.264/HEVC/ProRes/WebM renders; lower thirds, title cards, transitions | CLI renders frames and H.264; MCP 27 tools |
| PhotoCraft | Photoshop | Layered stills, PSD read and write, covers and thumbnails, cleanup, format conversion | MCP 25 tools |
| VectorCraft | Illustrator | Logos, icons, vector graphics for events and brands | MCP 32 tools |
| FilmCraft | Premiere Pro | Timeline edits, colour and sound, with its own decoders (no FFmpeg) | MCP 17 tools |
| LightCraft | Lightroom | Raw development of photo shoots (event photos, packshots) | MCP 330 tools |
| PdfCraft | Acrobat | Combine, split, extract, redact, forms, OCR, optimise; proposal and pitch PDFs | combine and text extraction tested; MCP 163 tools |
| DesignCraft | InDesign (pre-alpha) | Page layout and PDF export for print (try only; print-pipeline is the house default) | MCP 25 tools |
| FigCraft | Figma | Interface mock-ups and prototypes, React code export from components | MCP 18 tools |

## Where they sit next to the house tools
- **Reels:** HyperFrames stays the default engine (SKILLS.md P1) and ffmpeg the finisher. Use EffectCraft for an effect HyperFrames can't do cleanly (a named After Effects effect, a Lottie round-trip), render the element with alpha, then composite it.
- **Real product pixels:** Unravel's rule still holds. A Craft render never redraws a label.
- **Adobe's own connector** (Adobe for creativity) is still the route for Adobe Express documents and Adobe-hosted features; the Craft apps cover offline desktop work for free.
- **Paid generation:** the Craft apps make no paid calls by themselves. Any AI feature inside them that calls a paid service needs Ishan's yes, like any other paid call.

## Install
- **Cloud session (Linux):** `tools/craft/install.sh` (all) or `tools/craft/install.sh effectcraft pdfcraft`. Versions and sha256 are pinned in `tools/craft/versions.json`; a hash mismatch stops the install. The CLIs land in `~/.craft/<app>/bin/<app>-cli`.
- **Ishan's computer (Windows):** the ArtCraft Launcher installs and updates every app: github.com/storytold/craft-launcher/releases/latest (`artcraft-launcher-<ver>-windows-x64-portable.zip`, unzip and run). Each app's own portable zip is on its releases page too.

## Use
- **In a cloud session, call the CLI directly.** Examples:
  - `effectcraft-cli --project scene.ecproj render --comp "Title" --out title.mov --prores 4444 --channels rgba` (with alpha), `render-frame --time 1 --out f.png`, `script file.jsx` (After Effects-style JavaScript object model)
  - `pdfcraft-cli combine a.pdf b.pdf --out deck.pdf`, `extract`, `split`, `text`, `audit` (finds fake redactions)
  - `photocraft-cli convert in.psd out.png`
  - Every CLI lists its commands with `<app>-cli --help` and `commands`.
- **As an MCP server** (Claude Code, Claude Desktop): `claude mcp add effectcraft -- <path>/effectcraft-cli mcp`. Scope file access where the app supports it (`pdfcraft-cli mcp --root <folder>`, `vectorcraft-cli mcp --automation-read-root <dir> --automation-write-root <dir>`).
- **Review like any other output:** frame-by-frame contact sheet for video, a still at every text beat, loudness for anything with sound, and a before/after pair for fixes (the production's QA list). Alpha software: if a render looks wrong, fall back to the house tool and log it in `docs/LEARNINGS` of that production.

## Keeping them current
The nightly self-improvement run checks each app's latest release, reads the release notes, and prepares any version bump (new sha256) on an `improve/<date>` branch. Bumps land on main only when Ishan says "merge improvements".
