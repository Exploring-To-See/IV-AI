# Agent Skills (Addy Osmani)

| Field | Value |
|---|---|
| id | agent-skills-osmani |
| url | https://github.com/addyosmani/agent-skills |
| kind | skill |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | 25 lifecycle skills for coding agents; IV-AI installs the 9 that Superpowers lacks: interview-me, api-and-interface-design, observability-and-instrumentation, performance-optimization, ci-cd-and-automation, shipping-and-launch, documentation-and-adrs, deprecation-and-migration, context-engineering, plus its checklists. |
| useWhen | API design, observability, performance, CI/CD, launches, ADRs, migrations, or setting up an agent's context. |
| compare | Its TDD, planning, review and debugging skills duplicate Superpowers and are left out. Its orchestration-patterns reference shaped /team. |
| tags | engineering, lifecycle, checklists |
| priority | 0 |
| kit | dev-kit |
| repoPaths | `plugins/dev-kit/skills/interview-me`, `plugins/dev-kit/references` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; stars: null; lastCommit: 2026-10-10; license: MIT; pinned: 1be8e34187e34647bb83adc3a1323b26ae6f6abe |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-13 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Its TDD, planning, review and debugging skills duplicate Superpowers and are left out. Its orchestration-patterns reference shaped /team.

## How to use

They load on their own at the right stage; the checklists are in plugins/dev-kit/references/.

## Install and setup

```
/plugin install dev-kit@iv-ai   (pinned addyosmani/agent-skills@1be8e34; refresh with node scripts/skills-sync.mjs --only agent-skills)
```
