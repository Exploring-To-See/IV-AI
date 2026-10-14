# Ponytail (lazy senior dev mode)

| Field | Value |
|---|---|
| id | ponytail |
| url | https://github.com/DietrichGebert/ponytail |
| kind | skill |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Makes Claude write the smallest change that fully solves the task: YAGNI, stdlib first, no unrequested abstractions; levels lite/full/ultra. |
| useWhen | A diff looks bloated, or you want the simplest working solution. |
| compare | The author's "about half the code" is their own benchmark on one model; judge by the diff. |
| tags | simplicity, yagni, code-review |
| priority | 0 |
| kit | dev-kit |
| repoPaths | `plugins/dev-kit/skills/ponytail`, `plugins/dev-kit/agents/code-simplifier.md` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; stars: null; lastCommit: 2026-10-13; license: MIT; pinned: 2961b52fc1fe6a5a87c7a959a79512e5c2f3ffe5 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-13 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** The author's "about half the code" is their own benchmark on one model; judge by the diff.

## How to use

/ponytail (or the code-simplifier agent) after tests pass. Skill only; its always-on hooks are left out.

## Install and setup

```
/plugin install dev-kit@iv-ai   (pinned DietrichGebert/ponytail@2961b52; refresh with node scripts/skills-sync.mjs --only ponytail)
```
