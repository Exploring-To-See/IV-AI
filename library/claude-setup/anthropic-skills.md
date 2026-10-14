# Anthropic official skills

| Field | Value |
|---|---|
| id | anthropic-skills |
| url | https://github.com/anthropics/skills |
| kind | skill |
| bucket | Claude setup and features (`claude-setup`) |
| status | active |
| summary | Anthropic skills repo: examples (frontend-design, canvas-design, theme-factory, skill-creator, mcp-builder, webapp-testing) plus the docx, pdf, pptx and xlsx skills behind Claude's file features. |
| useWhen | Writing a new house skill (skill-creator), building an MCP server, or giving Claude Code the document and design skills claude.ai already has. |
| compare | Its pdf, pptx and xlsx skills supersede the archived Sprint Society copies. frontend-design is the base impeccable grew from; keep impeccable as the critic. |
| tags | anthropic, official, skill-creator, documents, mcp |
| priority | 0 |
| kit | design-kit |
| repoPaths | `plugins/design-kit/skills/frontend-design`, `plugins/dev-kit/skills/skill-creator` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-13; lastCommit: 2026-10-09; license: Apache-2.0 (document skills source-available); stars: 180300 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-12 |
| updatedAt | 2026-10-13 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Its pdf, pptx and xlsx skills supersede the archived Sprint Society copies. frontend-design is the base impeccable grew from; keep impeccable as the critic.

## How to use

In claude.ai these are built in. In Claude Code, add the marketplace and install document-skills or example-skills, or copy only the folders a project needs. Use template/SKILL.md as the starting point for new skills.

## Install and setup

```
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
/plugin install example-skills@anthropic-agent-skills
```
