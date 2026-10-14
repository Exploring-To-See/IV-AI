# IV-AI plugin and MCP server

| Field | Value |
|---|---|
| id | iv-ai-plugin |
| url | — |
| kind | plugin |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | IV-AI's six agents (Librarian, Scout, Vetter, Composer, Orchestrator, Benchmarker), seven commands and a zero-dependency MCP server with 8 library tools: search, get entry, buckets, compose a stack, packs, vet a folder, reload. |
| useWhen | Any Claude Code session that should use Ishan's library first, run a mission on a production, or vet a skill before installing it. |
| compare | Rebuilt 14 Oct 2026 from the 13 Oct chat's plugin (which was lost with that chat), now generated from library/library.json so it can't drift. Complements team-kit's /team, which does the execution. |
| tags | iv-ai, mcp, plugin, agents, library |
| priority | 2 |
| kit | iv-ai |
| repoPaths | `plugins/iv-ai`, `scripts/build_plugin.mjs` |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | built |
| addedBy | — |
| addedAt | 2026-10-14 |
| updatedAt | 2026-10-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Rebuilt 14 Oct 2026 from the 13 Oct chat's plugin (which was lost with that chat), now generated from library/library.json so it can't drift. Complements team-kit's /team, which does the execution.

## How to use

Install, then /iv-ai:mission <production>, /iv-ai:compose <task>, /iv-ai:vet <repo>, /iv-ai:study <creator>. Rebuild its data after library changes: node scripts/build_plugin.mjs.

## Install and setup

```
/plugin marketplace add Exploring-To-See/IV-AI
/plugin install iv-ai@iv-ai
```
