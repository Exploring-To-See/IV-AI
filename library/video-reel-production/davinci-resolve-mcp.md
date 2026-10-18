# DaVinci Resolve MCP (samuelgursky)

| Field | Value |
|---|---|
| id | davinci-resolve-mcp |
| url | https://github.com/samuelgursky/davinci-resolve-mcp |
| kind | mcp |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Local MCP server that drives DaVinci Resolve through its scripting API: 37 grouped tools (390 in full mode) for editing, media pool, render setup, markers and grading helpers. v4.13.7. |
| useWhen | Footage-heavy edits on Ishan's Windows PC: event recaps, Sprint Society runs, talking-head reels, conforming a cut. |
| compare | Runs only beside a local Resolve, so not in cloud sessions. HyperFrames stays the default for designed motion; Kinocut and ffmpeg cover cloud-side trims and captions. Needs Resolve Studio, or free 21.0.x via its in-app bridge; free 21.1+ does not work. |
| tags | mcp, davinci-resolve, video-editing, windows |
| priority | 0 |
| kit | — |
| repoPaths | `tools/resolve/README.md` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-18; stars: null; lastCommit: 2026-10-17; license: MIT; pinned: 90eba8cdf4df333beb4ce41fe0ab198b8fa7d125 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-16 |
| updatedAt | 2026-10-18 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Runs only beside a local Resolve, so not in cloud sessions. HyperFrames stays the default for designed motion; Kinocut and ffmpeg cover cloud-side trims and captions. Needs Resolve Studio, or free 21.0.x via its in-app bridge; free 21.1+ does not work.

## How to use

Open Resolve with a project, then ask in plain words ("list the timelines", "add markers from this beat sheet", "set up a 1080x1920 H.264 render").

## Install and setup

```
See tools/resolve/README.md (PowerShell): clone, checkout the pinned commit, python install.py --clients claude-desktop, set DAVINCI_RESOLVE_MCP_UPDATE_MODE=never.
```
