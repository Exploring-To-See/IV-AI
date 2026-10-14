# claude-youtube

| Field | Value |
|---|---|
| id | claude-youtube |
| url | https://github.com/AgriciDaniel/claude-youtube |
| kind | skill |
| bucket | Social content and marketing (`social-marketing`) |
| status | active |
| summary | YouTube growth skill with 14 /youtube commands: channel audit, video SEO, retention scripts, hooks, thumbnail briefs, Shorts, calendar, analytics, repurposing, monetisation and competitor analysis. |
| useWhen | Publishing or optimising on YouTube: titles, descriptions, scripts, thumbnails, Shorts or a channel audit. |
| compare | The only YouTube-specific pack in the library. vyral viral-youtube-shorts goes deeper on Shorts hooks; marketingskills video is generic. |
| tags | youtube, seo, metadata, thumbnails, shorts |
| priority | 0 |
| kit | marketing-kit |
| repoPaths | `plugins/marketing-kit/skills/youtube` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; lastCommit: 2026-04-10; license: MIT |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** The only YouTube-specific pack in the library. vyral viral-youtube-shorts goes deeper on Shorts hooks; marketingskills video is generic.

## How to use

1. Copy the skill into ~/.claude/skills. 2. Run /youtube with a sub-command such as seo, script, thumbnail or audit. 3. It works from data you paste; set YOUTUBE_API_KEY only if you want live channel data.

## Install and setup

```
git clone https://github.com/AgriciDaniel/claude-youtube.git
cp -r claude-youtube/skills/claude-youtube ~/.claude/skills/claude-youtube
# optional live data: export YOUTUBE_API_KEY=...
# BitSense pins commit 84c3fa6
```
