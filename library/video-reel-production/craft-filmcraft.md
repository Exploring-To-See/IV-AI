# FilmCraft (open-source Premiere Pro stand-in)

| Field | Value |
|---|---|
| id | craft-filmcraft |
| url | https://github.com/storytold/filmcraft |
| kind | mcp |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Video editing, colour and sound app with its own decoders, a headless CLI and an MCP server. |
| useWhen | A timeline edit is easier as an editor project than as code; check every render frame by frame. |
| compare | Free, offline and agent-drivable; alpha (Oct 2026), so outputs are checked before they ship. Adobe for creativity (official connector) stays the route for Adobe Express and Adobe-hosted features; HyperFrames stays the default reel engine. |
| tags | craft, open-source, mcp, adobe-alternative |
| priority | 1 |
| kit | — |
| repoPaths | `plugins/ishan-kit/skills/craft-apps`, `tools/craft` |
| basis | read |
| confidence | high |
| health | license: MIT OR Apache-2.0; lastCommit: 2026-10-14; checkedAt: 2026-10-14 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-14 |
| updatedAt | 2026-10-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Free, offline and agent-drivable; alpha (Oct 2026), so outputs are checked before they ship. Adobe for creativity (official connector) stays the route for Adobe Express and Adobe-hosted features; HyperFrames stays the default reel engine.

## How to use

Cloud: tools/craft/install.sh filmcraft, then ~/.craft/filmcraft/bin/filmcraft-cli --help. As MCP: claude mcp add filmcraft -- <path>/filmcraft-cli mcp. See the craft-apps skill.

## Install and setup

```
tools/craft/install.sh filmcraft   # Linux, pinned v0.8.0 with sha256
# Windows: ArtCraft Launcher, github.com/storytold/craft-launcher/releases/latest
```

## Captured text

> Ishan's note (15 Oct): these open-source Adobe stand-ins should be used wherever possible. Tested in a cloud session: v0.8.0 installs from the pinned, hash-checked build and its MCP server answers with 17 tools.
