# Learn Harness Engineering (course) + harness-creator skill

| Field | Value |
|---|---|
| id | learn-harness-engineering |
| url | https://github.com/walkinglabs/learn-harness-engineering |
| kind | skill |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Free project-based course (14 lectures, 8 projects, 15 languages) on the environment around a coding agent: five subsystems (instructions, state, verification, scope, session lifecycle), loop engineering (maker/checker split, six loop primitives, four silent costs) and graph engineering, plus breakdowns of how Claude Code, Codex, Pi and DeepSeek build their harnesses. |
| useWhen | Designing or reviewing any agent system that must finish real work reliably: an agent team, a scheduled loop, a product like IV-AI Office, or a repo you want agents to work in across sessions. |
| compare | Installed 19 Nov 2026 (skill only; translations and the Codex agent file left out). The theory behind /team and IV-AI Office. Applied the same day: IV-AI Office checked against all 18 frontier-breakdown designs (apps/office/docs/HARNESS.md) and its codebase harness scored 20/100 -> 100/100 with the skill validator. Review its scripts before running them in a project; validate-harness only reads unless --html is passed. |
| tags | harness, agents, verification, loops, reference |
| priority | 0 |
| kit | dev-kit |
| repoPaths | `plugins/dev-kit/skills/harness-creator/SKILL.md`, `apps/office/docs/HARNESS.md`, `apps/office/AGENTS.md` |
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

**Kept.** Installed 19 Nov 2026 (skill only; translations and the Codex agent file left out). The theory behind /team and IV-AI Office. Applied the same day: IV-AI Office checked against all 18 frontier-breakdown designs (apps/office/docs/HARNESS.md) and its codebase harness scored 20/100 -> 100/100 with the skill validator. Review its scripts before running them in a project; validate-harness only reads unless --html is passed.

## How to use

Load dev-kit:harness-creator to create or audit a harness (AGENTS.md or CLAUDE.md, feature list, progress, init.sh, handoff); read references/multi-agent-pattern.md for coordinator teams. The course: README framework, lectures 13 (loops) and 14 (graphs), docs/en/harness-designs/claude-code. IV-Manager and IV-Kaizen in IV-AI Office carry the skill.

## Install and setup

```
node scripts/skills-sync.mjs --only learn-harness-engineering   (pinned f7aa3b0; vetted 19 Nov 2026)
```
