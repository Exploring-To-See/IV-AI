# Graphify (codebase knowledge graph)

| Field | Value |
|---|---|
| id | graphify |
| url | https://github.com/Graphify-Labs/graphify |
| kind | skill |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | CLI plus /graphify skill that maps a folder (code, docs, PDFs, media) into a knowledge graph with query, path and explain commands. Code parsing is local tree-sitter, no LLM. |
| useWhen | A large or unfamiliar codebase where an agent keeps grepping or re-reading files to answer architecture questions. |
| compare | Nothing else in this library builds a code graph. It complements Superpowers and Agent Skills (Addy Osmani), which shape the coding process, and Ponytail, which keeps changes small; Graphify only cuts the cost of finding code. |
| tags | codebase, knowledge-graph, context, claude-code, cli |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-14; lastCommit: 2026-10-13; license: Apache-2.0 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-13 |
| updatedAt | 2026-10-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Nothing else in this library builds a code graph. It complements Superpowers and Agent Skills (Addy Osmani), which shape the coding process, and Ponytail, which keeps changes small; Graphify only cuts the cost of finding code.

## How to use

Install the CLI, run graphify install once, then /graphify . in Claude Code. Read graphify-out/GRAPH_REPORT.md, ask with graphify query, path A B or explain X, and run graphify update . after edits. Docs, PDFs and media use the model or an API key.

## Install and setup

```
uv tool install graphifyy      # or: pipx install graphifyy
graphify install               # registers the /graphify skill (Claude Code by default)
graphify install --project     # project-local install instead
# optional extras, e.g.: uv tool install "graphifyy[pdf]" or "graphifyy[mcp]"
# then in Claude Code: /graphify .
```
