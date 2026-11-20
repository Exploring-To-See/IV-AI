# Claude Code 2.1.327 to 2.1.329: /status flags broken skills, /tasks shows scheduled tasks

| Field | Value |
|---|---|
| id | claude-code-2-1-329-tasks |
| url | https://claudekit.io/en/updates/claude-code-2-1-327/ |
| kind | learning |
| bucket | Claude setup and features (`claude-setup`) |
| status | queued |
| summary | 17 to 19 Nov 2026 (secondary trackers ClaudeKit and Havoptic): 2.1.327 /status lists broken agent, skill, command and output-style files, `claude mcp add-json <name> -` reads stdin, shell start-up may run before the first Bash approval (CLAUDE_CODE_DISABLE_SHELL_HEAD_START=1 turns it off); 2.1.329 /tasks shows scheduled tasks and forks, /status flags marketplaces without auto-updates. |
| useWhen | Checking the iv-ai marketplace for broken skill or agent files after a build, or watching the nightly scheduled task from a terminal. |
| compare | — |
| tags | claude-code, release-notes, skills, scheduled-tasks |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | pasted |
| confidence | low |
| health | — |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-11-20 |
| updatedAt | 2026-11-20 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** In use.

## Captured text

> All desks (pipeline): run /status after node scripts/build_plugin.mjs to catch a broken skill file in the iv-ai plugins; the marketplace auto-update flag matters for Ishan's install.
