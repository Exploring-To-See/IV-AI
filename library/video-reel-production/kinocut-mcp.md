# Kinocut: local FFmpeg editing MCP

| Field | Value |
|---|---|
| id | kinocut-mcp |
| url | https://github.com/KyaniteLabs/kinocut |
| kind | mcp |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Free Apache-2.0 local MCP server, Python client and kino CLI (formerly mcp-video) wrapping FFmpeg in about 200 typed tools: trim, captions, 9:16 reframe, audio, quality gates and Video Receipts. |
| useWhen | Trimming, captioning, reframing, normalising audio or quality-checking reel footage locally, with no paid cloud editor and no hand-written FFmpeg flags. |
| compare | Edits and gates footage that HyperFrames skills and Remotion official skills render; complements Reel breakdown and watch (which only analyse video). Local and free, unlike the HeyGen MCP connector or Adobe for creativity quick cuts. |
| tags | mcp, ffmpeg, video-editing, captions, local |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-15; lastCommit: 2026-10-12; license: Apache-2.0 |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-10-14 |
| updatedAt | 2026-10-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Edits and gates footage that HyperFrames skills and Remotion official skills render; complements Reel breakdown and watch (which only analyse video). Local and free, unlike the HeyGen MCP connector or Adobe for creativity quick cuts.

## How to use

1. Install FFmpeg, then run kino doctor. 2. Add the MCP to Claude Code. 3. Ask in plain language (trim to best 45 s, burn captions, make vertical). 4. Run release_checkpoint before publishing. Optional skill at skills/kinocut/SKILL.md.

## Install and setup

```
brew install ffmpeg   # or: sudo apt install ffmpeg
pip install kinocut
kino doctor
claude mcp add kinocut -- uvx --from kinocut kino --mcp
# Optional extras: pip install "kinocut[transcribe]" (Whisper captions), "kinocut[stems]", "kinocut[image]"
# HyperFrames tools also need Node.js 22+ and the hyperframes CLI on PATH
```

## Captured text

> Gives the video editor role a no-cost, local edit and probe tool next to HyperFrames renders (Unravel Gate 8 master, BitSense cuts). Licence not yet checked.
