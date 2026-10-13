# HeyGen official skills (avatar and Video Agent)

| Field | Value |
|---|---|
| id | heygen-official-skills |
| url | https://github.com/heygen-com/skills |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Official HeyGen skills for avatar creation and scripted presenter video through HeyGen's Video Agent (heygen-video, heygen-avatar). |
| useWhen | BitSense-style episodes where your talking photo avatar presents. Skip it for product-only reels like Unravel. |
| compare | Skipped for Unravel (no presenter) but listed as a BitSense candidate. Kept for avatar work now that the HeyGen MCP is connected. |
| tags | heygen, avatar, video-agent |
| kit | video-kit |
| repoPaths | `plugins/video-kit/skills/heygen-avatar`, `plugins/video-kit/skills/heygen-video` |
| basis | read |
| confidence | medium |
| health | checkedAt: 2026-10-13; stars: 476; lastCommit: 2026-07-14; license: MIT; pinned: 1bd5e4d33a028dfed3abf504c5e3dd644fb9ea8a |
| overlap | — |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Skipped for Unravel (no presenter) but listed as a BitSense candidate. Kept for avatar work now that the HeyGen MCP is connected.

## How to use

Use through the HeyGen MCP connector only. Never the curl | bash CLI installer, never Quick Shot mode, and no paid call without Ishan's approval (gated-production, heygen-playbook).

## Install and setup

```
/plugin install video-kit@iv-ai   (pinned heygen-com/skills@1bd5e4d; refresh with node scripts/skills-sync.mjs --only heygen-skills)
```
