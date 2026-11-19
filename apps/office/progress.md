# Progress: IV-AI Office

Read this after `./init.sh` and before choosing work (see AGENTS.md, Startup Workflow).

- **Last Updated:** 2026-11-19
- **Current Objective:** milestone M0, the `iv-ai` server live with IV-AI's own office (f-007), once Ishan confirms his answers and fee decisions.

## Current State
- Built and tested in demo mode: harness engine, onboarding and blueprint approval, Ishu -> IV-Manager -> desks, IV-Kaizen, model routing, multi-founder platform with encrypted keys and the wallet ledger, operator CLI, dashboard. Features f-001 to f-005 are done.
- f-006 (model-visible means logged) done: every prompt a model sees is in the office's `calls.jsonl`.
- Not yet run for real: live Claude or free-model calls (need Ishan's keys and his yes to spend), the Docker build, Razorpay.
- The server `iv-ai` is not set up yet (f-007, `docs/SETUP-STUDENT.md`).

## What was done (newest first)
- 2026-11-19, session 4: harness-creator applied to this app (AGENTS.md, CLAUDE.md, init.sh, feature_list.json, progress.md, session-handoff.md); frontier harness breakdowns mapped in `docs/HARNESS.md`; f-006 done (model-visible means logged).
- 2026-11-19, session 3: v0.3 platform: onboarding, manager and Kaizen, routing, billing, platform, CLI, `productions/ishu-ai/`, `docs/PLATFORM.md`, `docs/SETUP-STUDENT.md`.
- 2026-11-19, session 2: v0.2 living org (team designed from the IV-AI library, retrospectives).
- 2026-11-19, session 1: v0.1 office, demo artifact.

## Verification Evidence
| Date | Command and output |
|---|---|
| 2026-11-19 | `npm test`: 27 pass, 0 fail |
| 2026-11-19 | `test/smoke.mjs` against a fresh server: interview 20 steps, blueprint approved, question raised, rework seen, retrospective held, models shown, wallet recharged, no console errors, no overflow at 390 px |
| 2026-11-19 | `./init.sh`: INIT OK (static check, public catalog build, 28 tests) |
| 2026-11-19 | harness-creator `validate-harness.mjs --target apps/office`: 20/100 before this harness, 100/100 after |

## Next
1. f-014 (staged memory compaction) can be done without the server.
2. Ishan: confirm the four `_confirm` answers in `productions/ishu-ai/onboarding-answers.json` and the fee decisions in `docs/PLATFORM.md`.
3. Student: f-007 (server live), then f-008 (live Claude) and f-009 (Docker).
