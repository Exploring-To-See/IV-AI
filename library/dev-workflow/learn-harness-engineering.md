# Learn Harness Engineering (course)

| Field | Value |
|---|---|
| id | learn-harness-engineering |
| url | https://github.com/walkinglabs/learn-harness-engineering |
| kind | guide |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Free project-based course (14 lectures, 8 projects, 15 languages) on the environment around a coding agent: five subsystems (instructions, state, verification, scope, session lifecycle), loop engineering (maker/checker split, six loop primitives, four silent costs) and graph engineering, plus breakdowns of how Claude Code, Codex, Pi and DeepSeek build their harnesses. |
| useWhen | Designing or reviewing any agent system that must finish real work reliably: an agent team, a scheduled loop, a product like IV-AI Office, or a repo you want agents to work in across sessions. |
| compare | The theory behind /team and IV-AI Office: /team already had maker/checker and gates; this course adds the five-subsystem checklist and the loop-to-graph view. IV-AI Office applies it end to end (apps/office/docs/HARNESS.md). Not installed: a course, MIT. |
| tags | harness, agents, verification, loops, reference |
| priority | 0 |
| kit | — |
| repoPaths | `apps/office/docs/HARNESS.md` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-19; stars: 25564; lastCommit: 2026-11-15; license: MIT; pinned: f7aa3b0 |
| overlap | — |
| origin | ishan |
| addedBy | ishan |
| addedAt | 2026-11-19 |
| updatedAt | 2026-11-19 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** The theory behind /team and IV-AI Office: /team already had maker/checker and gates; this course adds the five-subsystem checklist and the loop-to-graph view. IV-AI Office applies it end to end (apps/office/docs/HARNESS.md). Not installed: a course, MIT.

## How to use

Read the README framework, then lecture 13 (loops), lecture 14 (graphs) and docs/en/harness-designs/claude-code. Map each of the five subsystems to code, not prompts. Its skills/harness-creator scaffolds AGENTS.md, feature lists, init.sh and verification for a repo (vet before installing).
