# Superpowers (obra)

| Field | Value |
|---|---|
| id | superpowers |
| url | https://github.com/obra/superpowers |
| kind | skill |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Software development method for coding agents: 15 composable skills covering brainstorming, plans, subagent execution, TDD, debugging, code review, worktrees and verification. |
| useWhen | Any software build in Claude Code: planning a feature, debugging, reviewing, or running parallel subagents. |
| compare | Covers the process side of a build; impeccable and the design skills cover the UI side. Your Sprint Society agent council is a team of roles, while Superpowers is the method those roles can follow. |
| tags | dev, planning, tdd, debugging, subagents |
| priority | 2 |
| kit | dev-kit |
| repoPaths | `plugins/dev-kit/skills/brainstorming`, `plugins/dev-kit/skills/writing-plans` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; lastCommit: 2026-10-09; license: MIT |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Covers the process side of a build; impeccable and the design skills cover the UI side. Your Sprint Society agent council is a team of roles, while Superpowers is the method those roles can follow.

## How to use

1. Install the plugin. 2. Brainstorm the feature, then run writing-plans. 3. Execute with subagent-driven-development or executing-plans. 4. Use systematic-debugging for bugs and verification-before-completion before claiming done.

## Install and setup

```
/plugin install superpowers@claude-plugins-official
# or
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```
