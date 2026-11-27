# FLEXON frontend: progress

The conductor (main session) keeps this file current. A fresh session reads it first, then `CLAUDE.md`, then `docs/decisions.md`.

Last update: 27 Nov 2026, design round 2 started (D-15, D-16).

## Where we are

| Phase | State | Notes |
|---|---|---|
| 0 Setup | done | Branch `flexon-frontend`, reference docs, prototype downloaded through a browser (Vercel's bot check blocks plain downloads). |
| 1 Audit | done | `reference/walkthrough/` (25 pages), `reference/screens/` (236 states × 3 widths × 2 themes = 1,416 files, index in `INDEX.md`), `docs/00-audit.md`, `docs/feature-inventory.json` (160), `docs/route-graph.md`, contradictions C-04..C-39. |
| 2 Harness | done | `CLAUDE.md`, five agents in `.claude/agents/flexon-*.md`, Stop hook, `scripts/verify.sh`, `docs/feature_list.json` (209 features, 29 of them proposed; `node scripts/check-feature-list.mjs`), `docs/feature-graph.md`, `docs/state-machines.md`. |
| 3 Foundation | in progress | Done: Expo SDK 58 scaffold, tokens (prototype language), fonts, placeholder routes, PWA post-export, static server; engines in `src/lib` (466 tests, 22/22 golden vectors); contract part 1 (298 schemas, about 130 client methods, relational seed, Supabase stub, generated `docs/api-contract.md`). Running: contract part 2 (mock adapter behaviour in `src/api/mock/`, hooks in `src/api/hooks/`, `mockControls`). Waiting on the design gate: tokens for the approved look, component kit, `/_catalogue`. |
| Design gate (L-16) | in progress, round 2 | Round 1 (A Scorebug, B Pulse, C Court Lines) published at https://claude.ai/artifact/EZJ9x3yg3aUZTMvCVgkSZw. Ishan approved the new structure and the name FLEXON PLAY, but not a look: he prefers the earlier design's personality and wants richer visuals (D-15, D-16). Round 2 brief: `docs/design/demo-brief-round2.md`. Stage 1 running: `docs/design/directions/v2/v2.html`, style Original+. Stage 2: add styles Night Session and Fresh Court to the same file, then republish the artifact (add v2 at the top of `index.html`) and ask again. **Blocks the component kit and every screen.** |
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
- 27 Nov: usage limit and two more restarts. Engines done (`2b6f86b`), contract part 1 done (`6f96b70`), harness docs done. Round 1 design published; answers 13 to 17 logged; round 2 briefed. Three acceptance steps need updating to the curated seed (PLAY-022.1, PLAY-005.4, PLAY-025.1).
