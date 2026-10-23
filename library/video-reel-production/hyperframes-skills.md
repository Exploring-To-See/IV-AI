# HyperFrames skills (HeyGen)

| Field | Value |
|---|---|
| id | hyperframes-skills |
| url | https://github.com/heygen-com/hyperframes |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Official HeyGen skills for HyperFrames, an HTML-to-MP4 video framework: a router, core, cli, animation, keyframes, audio, creative, media-use, registry and studio, plus 11 workflow skills (21 in all). |
| useWhen | Any reel, explainer, promo, captioned clip or motion graphic rendered in code, especially from Claude Code where the hosted connector cannot compose or render. |
| compare | Default video engine for new work (Unravel). Remotion official skills are the older engine behind BitSense; the HyperFrames by HeyGen connector is the hosted version. Animation layer builds on GSAP official skills. Benchmark 23 Oct (research/bench/2026-10-23-unravel-endcard): Unravel end card in HyperFrames vs the ffmpeg PNG-layer path the rough cut uses; both free and frame-identical across two renders; HyperFrames 23/25 vs 21/25 (staged ease-out reveal, editable HTML) at about 6 s more per render. Use HyperFrames for text beats and end cards, ffmpeg for assembly. |
| tags | video, hyperframes, heygen, reels, render |
| priority | 3 |
| kit | video-kit |
| repoPaths | `plugins/video-kit/skills/hyperframes`, `plugins/video-kit/skills/media-use` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; lastCommit: 2026-10-13; license: Apache-2.0; stars: 61600 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-23 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Default video engine for new work (Unravel). Remotion official skills are the older engine behind BitSense; the HyperFrames by HeyGen connector is the hosted version. Animation layer builds on GSAP official skills. Benchmark 23 Oct (research/bench/2026-10-23-unravel-endcard): Unravel end card in HyperFrames vs the ffmpeg PNG-layer path the rough cut uses; both free and frame-identical across two renders; HyperFrames 23/25 vs 21/25 (staged ease-out reveal, editable HTML) at about 6 s more per render. Use HyperFrames for text beats and end cards, ffmpeg for assembly.

## How to use

Start with /hyperframes; it picks a workflow and installs it on demand. Lint, preview and render with the hyperframes CLI. Use media-use only to resolve or search assets until a paid generation is approved.

## Install and setup

```
# Claude Code plugin
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
# standalone core set (agents, non-interactive)
npx hyperframes skills update
# interactive picker
npx skills add heygen-com/hyperframes
# needs Node >= 22; your pin: commit a9823f7
```
