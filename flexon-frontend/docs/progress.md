# FLEXON frontend: progress

The conductor (main session) keeps this file current. A fresh session reads it first, then `CLAUDE.md`, then `docs/decisions.md`.

Last update: 28 Nov 2026, late: prototype 1 frontend complete. 243 of 247 features verified, matchday simulation 8 of 8, hardening done, handover refreshed.

## Where we are

| Phase | State | Notes |
|---|---|---|
| 0 Setup | done | Branch `flexon-frontend`, reference docs, prototype downloaded through a browser (Vercel's bot check blocks plain downloads). |
| 1 Audit | done | `reference/walkthrough/` (25 pages), `reference/screens/` (236 states × 3 widths × 2 themes = 1,416 files, index in `INDEX.md`), `docs/00-audit.md`, `docs/feature-inventory.json` (160), `docs/route-graph.md`, contradictions C-04..C-39. |
| 2 Harness | done | `CLAUDE.md`, five agents in `.claude/agents/flexon-*.md`, Stop hook, `scripts/verify.sh`, `docs/feature_list.json` (209 features, 29 of them proposed; `node scripts/check-feature-list.mjs`), `docs/feature-graph.md`, `docs/state-machines.md`. |
| 3 Foundation | done | Scaffold, engines with the official rules (637 tests), contract and mock (137 methods), media API, hooks, tokens and kit with `/_catalogue`. verify 962 tests. |
| Design gate (L-16) | done | Approved: round 2 style Original+ (D-17). Law: `docs/design/APPROVED.md`. Review page: https://claude.ai/artifact/EZJ9x3yg3aUZTMvCVgkSZw. Unfinished alternative styles parked in `docs/design/directions/v2/v2-styles-wip.html`. |
| 4 Play | done | 56 of 56 `play` features verified (browse, tournament, match centre, entry and checkout, log in, alerts, Me, rules guide). D-28 "Not rated yet" built. Final critique fix: form errors clear on change in Me (D-34). |
| 5 Referee | done | 23 of 23 `referee` features verified: PIN login with escalating lockout, pre-match check, scoring with the official rules, time-outs, penalties, end changes, Undo and Undo to, offline queue and sync, takeover with the PIN, slide to confirm. |
| 6 Organiser | done | 84 of 84 `organiser` features verified, including the home editor ORG-HOME (`/organiser/setup/home`). Final critique fixes: wizard step labels and segments at 390, errors clear in Teams and the form builder, court view at 1440, one point-difference column (D-34). |
| 7 Team owner | done | 17 of 17 `owner` features verified: next tie, lineup window, lineup, squad, fixtures and table, team fee and receipts, own team only. |
| 8 Ecosystem | done | New FLEXON home built and approved (D-31 to D-33): four businesses first, night match broadcast intro, 5-second picture loops (re-cut to a 125 ms seam, D-34), live ticker of real facts, organiser-edited businesses that reach Builds, Events, Venues, the Play rail and the enquiry form. Pictures and loops made with HeyGen, 24 credits. `home` 5 of 5 and `builds`, `events`, `venues` 1 of 1 each verified. CLS on `/` 0.42 to 0. ECO-008's WhatsApp number still pending from Ishan. |
| 9 Matchday simulation | done | 8 of 8 steps pass at 390 and 1440 (`docs/evidence/_matchday/results-*.json`) after fixing D1 (a tie move alerts players and followers), D2 and D3 (one session per tab in the mock), D4 (schedule day labels), D5 (hydration error). MD-001 to MD-006 verified. |
| 10 Hardening | done | Accessibility: axe on 22 routes at 390 and 1440, light and dark, 0 serious or critical (`docs/accessibility.md`). Performance: Supabase first load 619 KiB gz against about 620, CLS 0 on `/`, LCP 3.4 s at 390 on Fast 3G with 4x CPU (`docs/performance.md`). Native readiness: iOS and Android bundles build, not run on a device (`docs/native-readiness.md`). Final full suite: 703 passed, 6 failed against the pre-fix build, 17 skipped; the 6 passed on the fixed build (targeted run, 92 passed, 0 failed). Unit tests: 1,203 in 77 suites. Final design critique: no P0, 9 P1s, all fixed (D-34). |
| 11 Handover | done | `HANDOVER.md` and `docs/handover/FLEXON-handover-prototype-1.pdf` refreshed to the final state: features per view, final results, review links, the new home, part 2 with the `site` namespace and the deploy and Supabase steps, part 3 with the home questions. Review web app with a link per role (D-30): https://claude.ai/artifact/DkDv23Rq3abqymZwkL6paA (`docs/handover/artifact.md`). Not built: NEW-011, NEW-012, NEW-029; HRD-004 at three sizes (A-14). Next: the engineer answers part 2. |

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
- 28 Nov, late: matchday fixes D1 to D5, simulation 8 of 8; hardening done (axe 0 serious or critical, Supabase first load 619 KiB gz, native bundles build); new FLEXON home approved and built (D-31 to D-33), with organiser editing and HeyGen pictures and loops (24 credits); final full suite and final design critique, fixes D-34; 243 of 247 features verified. Handover and its PDF refreshed to the final state.
