# FLEXON frontend: progress

The conductor (main session) keeps this file current. A fresh session reads it first, then `CLAUDE.md`, then `docs/decisions.md`.

Last update: 27 Nov 2026, design approved (Original+, D-17). Component kit next.

## Where we are

| Phase | State | Notes |
|---|---|---|
| 0 Setup | done | Branch `flexon-frontend`, reference docs, prototype downloaded through a browser (Vercel's bot check blocks plain downloads). |
| 1 Audit | done | `reference/walkthrough/` (25 pages), `reference/screens/` (236 states × 3 widths × 2 themes = 1,416 files, index in `INDEX.md`), `docs/00-audit.md`, `docs/feature-inventory.json` (160), `docs/route-graph.md`, contradictions C-04..C-39. |
| 2 Harness | done | `CLAUDE.md`, five agents in `.claude/agents/flexon-*.md`, Stop hook, `scripts/verify.sh`, `docs/feature_list.json` (209 features, 29 of them proposed; `node scripts/check-feature-list.mjs`), `docs/feature-graph.md`, `docs/state-machines.md`. |
| 3 Foundation | in progress | Done: scaffold, engines (466 tests), contract part 1 and 2 (132 methods in the mock, hooks, `mockControls`; verify 679 tests, e2e 54). Running: tokens from the approved design, component kit, `/_catalogue`; waitlist rule D-18. |
| Design gate (L-16) | done | Approved: round 2 style Original+ (D-17). Law: `docs/design/APPROVED.md`. Review page: https://claude.ai/artifact/EZJ9x3yg3aUZTMvCVgkSZw. Unfinished alternative styles parked in `docs/design/directions/v2/v2-styles-wip.html`. |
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
4. Screens follow `docs/design/APPROVED.md`.

## Log
- 26 Nov: setup, audit, scaffold committed (`54f2379`) and pushed. Ishan allowed a full redesign with approval by demo (L-16). Engines, contract, harness docs and design research started.
- 26 Nov, later: container restarted three times; engines, contract and harness-doc agents were cut off and relaunched to resume from disk (commit `f9ee5ed`). Questions 5 to 12 answered. Design directions A Scorebug, B Pulse, C Court Lines briefed.
- 27 Nov: usage limit and two more restarts. Engines done (`2b6f86b`), contract part 1 done (`6f96b70`), harness docs done. Round 1 design published; answers 13 to 17 logged; round 2 briefed. Three acceptance steps need updating to the curated seed (PLAY-022.1, PLAY-005.4, PLAY-025.1).
- 27 Nov, evening: Original+ approved (D-17); waitlist rule answered (D-18). Mock backend done (`bbdbcd8`).
