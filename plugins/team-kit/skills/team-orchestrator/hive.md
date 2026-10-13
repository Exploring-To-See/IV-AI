# The hive: on-disk layout, messages and memory

Adapted from Munder Difflin's `HIVE.md` (agent long-term memory, a blackboard, mailboxes with speech acts, a task ledger, an append-only log, a single writer for shared files) to Claude Code, where the main session is both the orchestrator and the router.

## Layout (in the project you are working on)

```
.iv-ai/
  memory/<role>.md            long-term memory per role, across teams (the role appends lessons; you prune)
  teams/<YYYY-MM-DD>-<slug>/
    brief.md                  goal, deliverables, definition of done, constraints, assumptions
    roster.md                 who was hired, why, skills, library entries, output folder
    board.md                  the blackboard: plan, waves, decisions, open questions (only the orchestrator writes it)
    tasks.json                the ledger (id, owner, deps, brief, accept, status, attempts, result)
    briefs/<task>.md          one self-contained brief per task (agents read files, never paraphrases)
    agents/<role>/out/        each role writes only here (single writer per folder)
    mail/<ts>-<id>.json       one file per message (never a shared mailbox file)
    log.jsonl                 append-only event log
    decisions.md              one line per decision: date, decision, why, who
    ledger.md                 every paid call: date, tool, task, cost, result (normally empty)
    report.md                 the final report
```

## Message (speech acts, FIPA-lite)

```json
{ "id": "2026-10-13T10-02-11Z-a1b2", "conversation": "T3", "in_reply_to": null,
  "from": "scriptwriter", "to": "fact-checker | orchestrator | ishan",
  "act": "request | inform | propose | query | agree | refuse | done",
  "subject": "short summary", "body": "markdown", "hops": 1,
  "requires_reply": true, "needs_human": false, "created_at": "ISO-8601" }
```

- Only `request`, `query` and `propose` need a reply; `inform` and `done` end a thread.
- Each reply adds a hop. At 3 hops the orchestrator decides or escalates.
- Re-seeing a processed id does nothing.
- `needs_human` is true only for the standing-rule gates (paid, destructive, cookies, public) or a scope change.

## Memory

- Start of a task: the role reads `.iv-ai/memory/<role>.md`.
- End: its `lessons` go back into that file (merge duplicates, keep it under ~150 lines, newest first).
- Lessons that would help any project (a cost trap, a tool gotcha, a preference of Ishan's) also go into the IV-AI library as `learning` entries through `master-repo-librarian`.

## Escalation policy (the control surface)

Resolve yourself: clarifications, which skill or template to use, ordering, retries, small scope trims that keep the definition of done.
Escalate to Ishan: spend, destructive operations, cookies, anything public, a change to the definition of done, a conflict between two P0 rules.
