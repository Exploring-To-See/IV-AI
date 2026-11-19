# How IV-AI Office applies harness engineering

"The model decides what code to write. The harness governs when, where, and how it writes it. The harness doesn't make the model smarter. It makes the model's output reliable." (Learn Harness Engineering, walkinglabs/learn-harness-engineering, MIT, read at commit f7aa3b0 on 19 Nov 2026.)

IV-AI Office is a harness first and an office second. Every rule below is enforced in code (`engine/`), not asked for in a prompt.

## The course's five subsystems

| Subsystem | The course says | In IV-AI Office | Where |
|---|---|---|---|
| **Instructions** | Progressive disclosure, not one giant file | The business profile and house rules (they outrank everything), plus one short desk manual per agent. A desk sees its manual, its brief, the inputs it depends on and its own memory, nothing else | `roster.mjs` `deskManual`, `claude.mjs` `officeRules` |
| **State** | Progress persisted to disk so the next session picks up | An append-only event log; board, inbox, approvals, memory and the floor are all `reduce(events)`. A restart replays the log and puts interrupted tasks back on the board with their attempt returned | `state.mjs`, `harness.mjs` `init` and `runRequest({resume})`, `server.mjs` `FileStore` |
| **Verification** | Only runnable proof counts; the agent cannot declare victory | Two layers. Hooks in code (length, title, placeholders, unsourced numbers, claimed real-world actions) send work straight back with no model call. Then IV-Check, a separate call with its own manual, grades every acceptance criterion and fails invented facts. The maker never grades itself | `hooks.mjs`, `harness.mjs` `runTask`, `claude.mjs` `check` |
| **Scope** | One feature at a time, a definition of done | A request becomes at most 6 tasks; each task must carry acceptance criteria (the planner is forced to write them, `sanitizePlan` adds a default if missing); one task per desk at a time; dependencies only on earlier tasks, so no cycles | `harness.mjs` `sanitizePlan`, `work` |
| **Session lifecycle** | Init at start, clean state and a handoff at the end | A task starts with a brief mailed from the boss and ends with a handoff note for the next desk and lessons for the librarian; a task that fails twice is blocked, and everything that needed it is blocked too, so nothing is half-finished in silence | `harness.mjs` `runTask`, `fileLessons` |

## From loops to graphs (lectures 13 and 14)

- **Maker and checker are separate** (lecture 13, "Generator/Evaluator separation: why you can't let the model grade its own work"): the desk and IV-Check are different calls with different instructions.
- **The run is a graph, not a loop** (lecture 14): nodes are plan, each desk, the hooks, the checker and delivery; edges are the task dependencies; there is fan-out (desks in parallel, up to 4), fan-in (delivery waits for all), a conditional rollback edge (QA fail → rework) and human-approval nodes (approvals, the budget). State lives outside the model, in the log.
- **Anchors against Goodhart:** acceptance criteria are written before the work, by the planner, and checked by a different agent; the hooks are deterministic and cannot be argued with.
- **The four silent costs** (lecture 13): verification debt is paid by IV-Check on every piece; token blowout is capped by the call cap per request (40), the attempt cap (2) and the budget breaker; cognitive surrender is limited by approvals and the visible QA trail on every deliverable.

## Designs adopted from the Claude Code breakdown

The course's "Designs worth adopting" from its Claude Code harness breakdown, and what we took:

1. **Layer instructions by scope:** office rules, then desk manual, then the task brief.
2. **Staged compaction, lossless before lossy:** a desk gets its dependencies' handoff notes and full deliverables, and only its last 8 lessons; nothing is summarised away silently. (Long-running offices will need compaction of memory; that is roadmap.)
3. **Hooks for deterministic checks:** `hooks.mjs`, which runs before every QA call.
4. **Isolate subagent context:** every desk call starts fresh with only its own inputs; results come back through the boss.
5. **Append-oriented, replayable session storage:** the event log.

## Control plane (from Munder Difflin's hive)

Munder Difflin (HarnessMD/munder-difflin, MIT, commit fa9403c) puts a clone ("Michael") in charge of an office of agents with mailboxes, a blackboard and an approvals queue for critical items only. IV-AI Office keeps that shape for business work: Ishu is the only agent the owner briefs; every message between desks is a `mail.sent` event (the envelopes on the floor); desks never talk to each other directly; only spend, outbound actions and scope changes reach the owner.

## The org is part of the harness (v0.2)

Ishan, 19 Nov: "Rather than creating agents upfront, how about Ishu the boss, using the IV-AI repo and its stored data, skills, agents and workflows, prepares the team and agents for the business as per their need? And it keeps evolving and getting better like a real company does."

The team is now state, not code. That makes it the outermost loop of the harness (lecture 13: a loop needs a goal, a maker, a separate checker, memory and a timer):

| Loop part | In the company |
|---|---|
| Goal | The business profile and house rules |
| Maker | Ishu designs the team (`designOrg`) from the catalog, and plans each job onto it, bringing in contractors (`hire`) when nobody has the skills |
| Checker | Every job's evidence: IV-Check verdicts become per-person scorecards (tasks, first-time passes, sent back, blocked, jobs since last work) |
| Memory | The event log: every hire, retraining, promotion and departure, with its reason; each desk's lessons; adopted company playbooks |
| Timer | A retrospective after every delivery, or on demand ("Ask Ishu to review the team") |

The model proposes; code decides what is allowed (`validChange` in `harness.mjs`):

- **Fixed core.** Ishu, IV-Check and IV-Libra cannot be retired, promoted or retrained. No checker means no company.
- **Company policy is not trainable.** Retraining rewrites a desk's playbook only. The base rules (no invented facts, `[NEED: …]` markers, nothing leaves without approval) are prepended in code to every desk, before the playbook, every time.
- **Low-risk changes are automatic and logged:** retraining a desk with its lessons (a new playbook version) and adopting a playbook. Contractors leave when their job ends unless they are proposed for a permanent seat.
- **People changes need the owner:** hiring staff, keeping a contractor, promoting, letting someone go. They are approval cards with the evidence as the reason, unless the owner turns on "Let Ishu decide".
- **Scope limits:** 15 seats on the floor (the company cannot outgrow its office), never fewer than 2 staff, at most one departure per review in the demo rules, skills only from the catalog, roles only from the catalog or designed with a stated mandate.
- **Institutional memory survives turnover:** when a role is needed again, a former colleague with a clean record is rehired before a stranger, and comes back with their lessons and playbook version.

Where this goes next: score playbook versions against each other (did v3 raise first-time passes over v2?) and roll back a retraining that made a desk worse, the same keep-or-revert ratchet as Karpathy's autoresearch loop in lecture 13.

## Checked against the course's frontier breakdowns (v0.3)

The course's August 2026 section "Frontier Harness Design Breakdowns" (Pi, Claude Code, Codex, DeepSeek Harness; read at f7aa3b0) ends each product with "Designs worth adopting". IV-AI Office against all 18:

| Source | Design | IV-AI Office |
|---|---|---|
| Claude Code | Layer instructions by scope | Yes: company policy (code) → house rules → desk playbook → skill cards |
| Claude Code | Staged compaction, lossless before lossy | **Gap**: desks get their last 8 lessons. Planned as f-014 |
| Claude Code | Hooks for deterministic checks | Yes: `hooks.mjs` before every QA call |
| Claude Code | Isolate sub-agent context | Yes: every desk call starts fresh with only its inputs |
| Claude Code | Append-oriented, replayable sessions | Yes: the event log |
| Pi | Pluggable compaction strategy | **Gap**, with f-014: compaction will be a strategy the office config picks |
| Pi | Session tree instead of forced summaries | Yes: state is a replay of the log, not a summary |
| Pi | Prompt-cache friendly, skills on demand | Partly: each desk gets only its own skill cards; prompt caching not tuned yet (prompts are short; measure on live runs) |
| Pi | Let the agent modify its own harness | Yes, within limits: IV-Kaizen rewrites playbooks and proposes team changes; policy, hooks and seat caps stay in code |
| Codex | AGENTS.md as a ~100-line directory page | **Done in v0.3**: `apps/office/AGENTS.md` (58 lines) for the people and coding agents building the platform |
| Codex | Specify invariants, not implementation | Yes: AGENTS.md "Invariants" and `BASE_RULES`; tests guard them |
| Codex | Worktree isolation | For the builders: one feature at a time on a branch; offices are isolated by tenant folders |
| Codex | Send only context deltas | Not needed yet: each step is one structured call, not a long chat |
| Codex | Sub-agents for context isolation | Yes: manager → desks, checker separate, Kaizen separate |
| DeepSeek | Every loop step is an event | Yes: plan, brief, start, submit, hooks, check, rework, done, mail, retro, approvals |
| DeepSeek | Capability seams, not concrete tools | Yes: `models.mjs` capabilities and the provider interface (Claude, open models, demo) |
| DeepSeek | Model-visible means logged | **Done in v0.3**: every prompt a model sees goes to the office's `calls.jsonl`, linked from a `model.call` event (size, hash) |
| DeepSeek | Append-only session logs | Yes |

The same skill also audits the platform's own codebase for the people and coding agents who build it: `harness-creator`'s validator scored `apps/office` at 20/100 before, and 100/100 after AGENTS.md, `init.sh`, `feature_list.json`, `progress.md` and `session-handoff.md` were added.

## Observability is the floor

The office floor is the trace viewer. Each animation is an event: a desk walking to the QA lab is `task.submitted`, a red bubble is `task.blocked`, a flying envelope is `mail.sent`, a glowing monitor is a task in progress. The Log tab shows the same events in words with harness counters (events, tasks with criteria, hook runs, QA passes and send-backs, lessons filed, model calls, tokens, cost).

## What is not done yet

- No eval set yet. Next: run 10 real requests, keep the briefs and the QA verdicts, and build a `skill-creator`-style eval (with and without the harness) plus a Benchmarker run against one plain chat on the same brief.
- Desks have no tools in v0.1 (no web search, no code execution), so research desks must mark facts `[NEED: …]` rather than look them up. Adding Claude's server-side web search and fetch tools to the research desk is the first tool to add.
- Memory grows without compaction; fine for weeks, not for years.
- Anthropic's Managed Agents could host each desk's loop and sandbox instead of this server; the provider interface (`plan`, `make`, `check`, `deliver`, `triage`, `chat`) is where that swap would go.
