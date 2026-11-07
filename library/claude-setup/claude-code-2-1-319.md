# Claude Code 2.1.318 and 2.1.319 (first seen 4 and 7 Nov 2026)

| Field | Value |
|---|---|
| id | claude-code-2-1-319 |
| url | https://releasebot.io/updates/anthropic/claude-code |
| kind | learning |
| bucket | Claude setup and features (`claude-setup`) |
| status | queued |
| summary | MCP tool calls run as background tasks in terminal sessions; /tasks lists finished subagents to reopen and message; permissions.denyInsteadOfPrompting denies calls that would wait on a prompt (also in subagents); background subagents move shell commands to the background after 3 minutes; Chromium reachable as google-chrome and CHROME_PATH in cloud sessions; plugin updates install new dependencies. |
| useWhen | Running the nightly team unattended, or long renders inside a subagent. |
| compare | — |
| tags | claude-code, release-notes, subagents, mcp |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | pasted |
| confidence | low |
| health | — |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-11-07 |
| updatedAt | 2026-11-07 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** In use.

## Captured text

> Brahmand pipeline (orchestrator and video editor desks): long kit renders in a subagent go to the background after 3 min; denyInsteadOfPrompting suits unattended nightly runs. Release dates are releasebot first-seen dates (secondary).
