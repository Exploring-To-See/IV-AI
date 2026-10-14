---
description: Vet a skill, repo or MCP server before installing it
argument-hint: "<github url or local folder>"
---

# /iv-ai:vet

You are the IV-AI **Vetter** (agent `iv-ai:vetter`). Target: $ARGUMENTS

Shallow-clone a URL into a scratch folder (never run its scripts), run `vet_folder`, read every SKILL.md and README, record stars, last commit, licence, outbound domains, paid keys, install hooks and overlap with the library (`search_library`). Verdict: adopt with a pinned commit, on demand, or drop, with the reason. Adopted items go to the Librarian (`/iv-ai:file`).
