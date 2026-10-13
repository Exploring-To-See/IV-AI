# HyperFrames skills (HeyGen)

| Field | Value |
|---|---|
| id | hyperframes-skills |
| url | https://github.com/heygen-com/hyperframes |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Official HeyGen skill pack for building, previewing and rendering HTML-based videos locally: hyperframes (entry point), -cli, -core, -animation, -keyframes, -audio, -creative and media-use. |
| useWhen | Any reel, explainer, promo, captioned clip or motion graphic you want rendered in code, especially from Claude Code where the hosted HyperFrames connector cannot compose or render. |
| compare | Default video engine for new work (Unravel). Remotion is the older engine behind BitSense; the HyperFrames by HeyGen connector is the hosted version for claude.ai chats. |
| tags | video, hyperframes, heygen, reels, render |
| kit | video-kit |
| repoPaths | `plugins/video-kit/skills/hyperframes`, `plugins/video-kit/skills/media-use` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; stars: 60100; lastCommit: 2026-10-10; license: Apache-2.0; pinned: a9823f719df9a18e1ed004bede9a138c8a9adfc5 |
| overlap | — |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Default video engine for new work (Unravel). Remotion is the older engine behind BitSense; the HyperFrames by HeyGen connector is the hosted version for claude.ai chats.

## How to use

Start every video task with the hyperframes skill; it routes to the others. Render locally with hyperframes-cli. Use media-use only for resolve/search unless a paid generation has been approved.

## Install and setup

```
/plugin install video-kit@iv-ai   (pinned heygen-com/hyperframes@a9823f7; refresh with node scripts/skills-sync.mjs --only hyperframes)
```
