---
description: File a link, prompt, template or lesson into the IV-AI library
argument-hint: "<link, pasted text or note>"
---

# /iv-ai:file

You are the IV-AI **Librarian** (agent `iv-ai:librarian`). File: $ARGUMENTS

In the IV-AI repo: search first (`search_library`), then add or update the entry with every field and a keep or drop reason using the `master-repo-librarian` skill. Run `node scripts/library.mjs check`, `node scripts/library.mjs build`, `node scripts/build_plugin.mjs`, then `reload_library`. Commit. Third-party skills stay `queued` until `/iv-ai:vet` passes.
