# FLEXON frontend: progress

The conductor (main session) keeps this file current. A fresh session reads it first, then `CLAUDE.md`, then `docs/decisions.md`.

Last update: 26 Nov 2026, six agents relaunched after container restarts (D-14).

## Where we are

| Phase | State | Notes |
|---|---|---|
| 0 Setup | done | Branch `flexon-frontend`, reference docs, prototype downloaded through a browser (Vercel's bot check blocks plain downloads). |
| 1 Audit | done | `reference/walkthrough/` (25 pages), `reference/screens/` (236 states × 3 widths × 2 themes = 1,416 files, index in `INDEX.md`), `docs/00-audit.md`, `docs/feature-inventory.json` (160), `docs/route-graph.md`, contradictions C-04..C-39. |
| 2 Harness | in progress | Done: `CLAUDE.md`, five agents in `.claude/agents/flexon-*.md`, Stop hook, `scripts/verify.sh`. Running: `feature_list.json`, `feature-graph.md`, `state-machines.md`. |
| 3 Foundation | in progress | Done: Expo SDK 58 scaffold, tokens (prototype language), fonts, placeholder routes for all views, PWA post-export, static server, verify green, 54 e2e smoke tests. Running: engines (`src/lib`), contract + seed + storage (part 1). Waiting: mock adapter wiring (part 2), then component kit and `/_catalogue` after the design gate. |
| Design gate (L-16) | in progress | Research done (`docs/design/research.md`, 61 sources). Brief: `docs/design/demo-brief.md`. Three designers are building `docs/design/directions/{scorebug,pulse,courtlines}/`. Next: conductor reviews screenshots, builds `index.html` overview, publishes the artifact, Ishan picks. Then `docs/design/APPROVED.md` and new tokens. **Blocks the component kit and every screen.** |
| 4 Play | waiting on design gate | |
| 5 Referee | waiting on design gate | |
| 6 Organiser | waiting on design gate | |
| 7 Team owner | waiting on design gate | |
| 8 Ecosystem | waiting on design gate | |
| 9 Matchday simulation | not started | |
| 10 Hardening | not started | |
| 11 Handover | not started | |

## Skills (IV-AI kits)
Installed and used: superpowers set (`brainstorming`, `writing-plans`, `test-driven-development`, `systematic-debugging`, `requesting-code-review`, `verification-before-completion`, `subagent-driven-development`), `frontend-design`, `ui-ux-pro-max`, `design-dna`, `impeccable`, `emil-design-eng` (Emil Kowalski), agent-skills (`api-and-interface-design`, `performance-optimization`), `diagram-design`, `security-best-practices`, `ponytail`.
Missing: `harness-creator` (harness written by hand, D-06), `Graphify` (on demand only, not installed, D-06).

## Questions
Asked so far: see `docs/questions-log.md` (target at least 50). Open questions with defaults: `docs/00-audit.md` section 11 (37).

## How to resume
1. `git log --oneline | head` and `git status` in the repo root; the branch is `flexon-frontend`, pushed after every phase (D-01).
2. `cd flexon-frontend && npm ci && npm run verify`.
3. Check the table above for what is running or waiting; background agents do not survive a session restart, so re-check their output files on disk (`src/lib`, `src/contract`, `src/api`, `docs/`) before re-launching anything.
4. Never start screens before `docs/design/APPROVED.md` exists.

## Log
- 26 Nov: setup, audit, scaffold committed (`54f2379`) and pushed. Ishan allowed a full redesign with approval by demo (L-16). Engines, contract, harness docs and design research started.
- 26 Nov, later: container restarted three times; engines, contract and harness-doc agents were cut off and relaunched to resume from disk (commit `f9ee5ed`). Questions 5 to 12 answered. Design directions A Scorebug, B Pulse, C Court Lines briefed.
