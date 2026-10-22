---
name: iv-ai-library
description: Use Ishan's IV-AI library before doing any task - find the skills, repos, workflows, templates, prompts and lessons that fit, install and use them, and file anything new. Use whenever a task could benefit from a tool or lesson Ishan has already vetted, when asked "what do I have for X", when picking a stack for a job, or before installing a third-party skill.
---

# IV-AI library

The library is Ishan's vetted catalogue: what each entry is, when to use it, how to install and use it, how it compares with alternatives, its repo health, and a keep or drop reason. The `iv-ai-library` MCP server in this plugin serves it.

## Before any task
1. If the task is for a production, read its row in `productions/README.md` and its own house rules (the production repo's CLAUDE.md, brief or mission, LEARNINGS) first. They outrank the library, and they hold the facts a pick must fit: stage, language, format, what is already approved. Example: a "Bengali captions" ask on a reel whose approved voiceover is English is a translation job, not a speech-to-text one.
2. `compose_stack` with the task in plain words. It returns the entries to use, in order, with install and how-to-use steps, plus task words nothing covers. Report those uncovered words as gaps; don't fill them with guesses.
3. Read each pick's "Use when" and check it against the facts from step 1. Skip picks that don't fit; `get_entry` for the full record (captured text, comparison, repo health).
4. Give each recommended entry its real status from the record (`active`, `queued`, `archived`), never a blanket label.
5. At the end, say which entries you used.

## Finding things
- `search_library` with words, optionally `bucket`, `kind` (skill, repo, workflow, mcp, connector, prompt, template, learning, cheatcode, guide) or `status` (`live` default, `queued`, `archived`, `all`). Archived entries carry the reason they were dropped; don't reinstall them without a new reason.
- `list_buckets` for the map; `list_packs` and `get_pack` for curated stacks.

## Before installing anything new
`vet_folder` on a shallow clone, then the `skill-vetting` method (ishan-kit): read every SKILL.md, check licence, stars and last commit, pin the commit. Never run the repo's scripts while vetting.

## Filing something new
Use the `master-repo-librarian` skill (ishan-kit) in the IV-AI repo: every field, a keep or drop reason, then `node scripts/library.mjs build` and `node scripts/build_plugin.mjs`, then `reload_library`.

## Rules
- No invented facts. If the library has no entry for a need, say so and ask the Scout instead of guessing.
- Entries with status `queued` were filed from a link alone: open the link before relying on them.
- Paid calls, deleting, force-pushing, browser cookies and anything public need Ishan's yes first.
