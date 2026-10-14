# IV-AI /team: an AI team for any task

| Field | Value |
|---|---|
| id | iv-ai-team |
| url | https://github.com/Exploring-To-See/IV-AI/tree/main/plugins/team-kit |
| kind | agent |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Type /team <task> and the main session acts as Ishan's clone: it searches this library, hires 2-6 specialists from a roster of 21 roles, writes a task ledger, runs them in parallel waves, routes their questions, gates on QA and Ishan's approval rules, reports once and saves lessons. |
| useWhen | Any task that needs more than one specialist: a reel or episode, a feature, a campaign, an audit, a proposal, or learning from links. |
| compare | Generalises the Sprint Society council and Munder Difflin's hive to Claude Code (orchestration stays in the main session, depth 1). |
| tags | team, orchestration, agents, iv-ai |
| priority | 2 |
| kit | team-kit |
| repoPaths | `plugins/team-kit` |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | built |
| addedBy | — |
| addedAt | 2026-10-13 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Generalises the Sprint Society council and Munder Difflin's hive to Claude Code (orchestration stays in the main session, depth 1).

## How to use

Install team-kit plus the other kits, then /team <task>. /team status shows the board; /team resume <id> continues; /team roster lists the roles. The hive lives in .iv-ai/teams/<date>-<slug>/.

## Install and setup

```
/plugin marketplace add Exploring-To-See/IV-AI
/plugin install team-kit@iv-ai
```
