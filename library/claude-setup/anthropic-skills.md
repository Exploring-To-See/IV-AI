# Anthropic official skills

| Field | Value |
|---|---|
| id | anthropic-skills |
| url | https://github.com/anthropics/skills |
| kind | skill |
| bucket | Claude setup and features (`claude-setup`) |
| status | active |
| summary | Official skills from Anthropic: frontend-design, canvas-design, theme-factory, skill-creator, and the document skills (pdf, docx, pptx, xlsx). IV-AI installs frontend-design, canvas-design and theme-factory (design-kit) and skill-creator (dev-kit); the document skills are built into Claude. |
| useWhen | Writing a new house skill (skill-creator), or giving Claude Code the same document and design skills claude.ai already has. |
| compare | Its pdf, pptx and xlsx skills supersede the copies in Sprint Society. frontend-design overlaps impeccable; keep impeccable as the critic. |
| tags | anthropic, official, skill-creator, documents |
| kit | design-kit |
| repoPaths | `plugins/design-kit/skills/frontend-design`, `plugins/dev-kit/skills/skill-creator` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; stars: 180300; lastCommit: 2026-10-09; license: Apache-2.0; pinned: 33375500bcea98d610eb30ce10ac4e59b89c390d |
| overlap | — |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Its pdf, pptx and xlsx skills supersede the copies in Sprint Society. frontend-design overlaps impeccable; keep impeccable as the critic.

## How to use

In claude.ai these are built in. In Claude Code, install only the ones a project needs.

## Install and setup

```
/plugin install design-kit@iv-ai   (pinned anthropics/skills@3337550; refresh with node scripts/skills-sync.mjs --only anthropic)
```
