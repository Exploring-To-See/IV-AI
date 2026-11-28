# FLEXON frontend: progress

The conductor (main session) keeps this file current. A fresh session reads it first, then `CLAUDE.md`, then `docs/decisions.md`.

Last update: 28 Nov 2026, all views built; matchday simulation run; fixing its defects; hardening running.

## Where we are

| Phase | State | Notes |
|---|---|---|
| 0 Setup | done | Branch `flexon-frontend`, reference docs, prototype downloaded through a browser (Vercel's bot check blocks plain downloads). |
| 1 Audit | done | `reference/walkthrough/` (25 pages), `reference/screens/` (236 states × 3 widths × 2 themes = 1,416 files, index in `INDEX.md`), `docs/00-audit.md`, `docs/feature-inventory.json` (160), `docs/route-graph.md`, contradictions C-04..C-39. |
| 2 Harness | done | `CLAUDE.md`, five agents in `.claude/agents/flexon-*.md`, Stop hook, `scripts/verify.sh`, `docs/feature_list.json` (209 features, 29 of them proposed; `node scripts/check-feature-list.mjs`), `docs/feature-graph.md`, `docs/state-machines.md`. |
| 3 Foundation | done | Scaffold, engines with the official rules (637 tests), contract and mock (137 methods), media API, hooks, tokens and kit with `/_catalogue`. verify 962 tests. |
| Design gate (L-16) | done | Approved: round 2 style Original+ (D-17). Law: `docs/design/APPROVED.md`. Review page: https://claude.ai/artifact/EZJ9x3yg3aUZTMvCVgkSZw. Unfinished alternative styles parked in `docs/design/directions/v2/v2-styles-wip.html`. |
| 4 Play | built, final QA pending | Browse views and match, entry and account views built with evidence in `docs/evidence/`. Open: PLAY-032 step 5 (no message for an entry waiting for a partner), PLAY-037 step 3 (theme persistence, being fixed by the owner builder), re-run of PLAY-012, PLAY-013, PLAY-014, PLAY-041 and NEW-007 after the D-21 wording. Design critique not run yet. |
| 5 Referee | building | Referee builder (DIST_DIR=dist-ref). |
| 6 Organiser | building | Three builders: ops (shell, Today, match control, entries, setup), create (list, wizard with photos, registration page, overview), run (players, teams, draw, schedule, league). |
| 7 Team owner | building | Owner builder, plus the theme persistence fix. |
| 8 Ecosystem | building | FLEXON home, Builds, Events, Venues, enquiries. |
| 9 Matchday simulation | run, fixes in progress | `e2e/matchday/`, report `docs/evidence/_matchday/report.md`: 7 of 8 steps pass at 390 and 1440. Fixing D1 (tie move alerts followers), D2/D3 (one role's tab must not sign out another: per-tab session in the mock), D4 (schedule date), D5 (hydration error). |
| 10 Hardening | running | Accessibility (axe), performance budget, native readiness (DIST_DIR=dist-hard). |
| 11 Handover | drafted | `HANDOVER.md`, PDF `docs/handover/FLEXON-handover-prototype-1.pdf`; review artifact with a link per role (D-30), `docs/handover/artifact.md`. To regenerate after phases 9 and 10. |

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
- 28 Nov: official rulebooks and analysis (D-20); motion rule (D-19); tie-breaks and late arrival official (D-21, D-22); rules gaps in scope (D-23); photos and registration link (D-25); coverage check, 246 features; ten extras (D-26). Play built. DIST_DIR for parallel builds. Six builders running.
- 28 Nov, later: review artifact published (D-27). Ishan asked for a separate link per role with no demo feel: one artifact, a plain-hash link per role, no dock on them, `#tools` for the dock (D-30). Matchday simulation reported; defects being fixed.
