# HeyGen official skills (avatar, video, translate)

| Field | Value |
|---|---|
| id | heygen-official-skills |
| url | https://github.com/heygen-com/skills |
| kind | skill |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Official HeyGen skills: heygen-avatar (reusable face and voice), heygen-video (presenter videos via the v3 Video Agent) and heygen-translate (dubbing with voice clone and lip-sync). |
| useWhen | BitSense-style episodes where your avatar presents, or dubbing a finished video. Skip it for product-only reels like Unravel. |
| compare | Skill layer over the HeyGen MCP connector you already have. Pairs with the HeyGen playbook and HeyGen cost traps. HyperFrames skills cover code-built motion graphics, not avatars. |
| tags | heygen, avatar, video-agent, translation, dubbing |
| priority | 0 |
| kit | video-kit |
| repoPaths | `plugins/video-kit/skills/heygen-avatar`, `plugins/video-kit/skills/heygen-video` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; lastCommit: 2026-07-14; license: MIT; stars: 443 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Skill layer over the HeyGen MCP connector you already have. Pairs with the HeyGen playbook and HeyGen cost traps. HyperFrames skills cover code-built motion graphics, not avatars.

## How to use

1. Keep HEYGEN_API_KEY unset so the skills use the HeyGen MCP connector. 2. Run heygen-avatar once; it saves an AVATAR-<NAME>.md. 3. Use heygen-video for each script. 4. Use heygen-translate for other languages. Watch credits.

## Install and setup

```
gh skill install heygen-com/skills heygen-avatar
gh skill install heygen-com/skills heygen-video
gh skill install heygen-com/skills heygen-translate
# pin: append @v3.1.0 --pin; user scope: --scope user
# or: git clone --depth 1 https://github.com/heygen-com/skills.git ~/.claude/skills/heygen-skills
# MCP instead of API key: claude mcp add --transport http heygen https://mcp.heygen.com/mcp/v1/
# CLI (only if using an API key): curl -fsSL https://static.heygen.ai/cli/install.sh | bash
```
