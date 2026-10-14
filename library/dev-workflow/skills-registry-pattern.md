# Skills registry with priority ladder and pinned sync

| Field | Value |
|---|---|
| id | skills-registry-pattern |
| url | https://github.com/Exploring-To-See/Bitsense/blob/claude/content-creation-skills-1txz28/SKILLS.md |
| kind | workflow |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Your pattern for managing many skills in one repo: SKILLS.md ranks who wins when skills disagree (P0 house rules to P4 on demand), records resolved conflicts, and a manifest drives skills-sync.mjs to install pinned commits. |
| useWhen | Setting up skills for any new project with more than a handful of skills. |
| compare | Pairs with the skill vetting method (Unravel) for deciding what goes in. |
| tags | skills, registry, pinning, conflicts |
| priority | 0 |
| kit | — |
| repoPaths | `SKILLS.md`, `scripts/skills-sync.mjs` |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Pairs with the skill vetting method (Unravel) for deciding what goes in.

## How to use

Copy SKILLS.md and scripts/skills-sync.mjs, list the sources with pinned commits, run node scripts/skills-sync.mjs, and log changes in the changelog.

## Install and setup

```
node scripts/skills-sync.mjs        # install or refresh
node scripts/skills-sync.mjs --check  # check upstream updates
```
