# Progress: IV-AI Office

Read this after `./init.sh` and before choosing work (see AGENTS.md, Startup Workflow).

- **Last Updated:** 2026-11-20
- **Current Objective:** milestone M0, the `iv-ai` server live with IV-AI's own office (f-007), once Ishan picks the free pool accounts, launch paid models and the server (docs/PLATFORM.md, Decisions).

## Current State
- Built and tested in demo mode: harness engine, onboarding and blueprint approval, Ishu -> IV-Manager -> desks, IV-Kaizen, model routing, multi-founder platform with encrypted keys and the wallet ledger, operator CLI, dashboard. Features f-001 to f-005 are done.
- f-006 (model-visible means logged) done: every prompt a model sees is in the office's `calls.jsonl`.
- v0.4 (20 Nov): f-017 models v2, f-018 the ₹499 Base plan with wallet credits and per-job spend approval, f-019 the living brief, all done. f-020 (IV-AI's own team in nightly Claude Code shifts, Team Room dashboard) is in progress until the first shift runs.
- Not yet run for real: live Claude or free-model calls (need Ishan's keys and his yes to spend), the Docker build, Razorpay.
- The server `iv-ai` is not set up yet (f-007, `docs/SETUP-STUDENT.md`).

## What was done (newest first)
- 2026-11-20, session 5: v0.4: models v2 (free-first, value and premium options, `docs/MODELS.md`), ₹499 Base plan, wallet credits with spend approval and the 5% agentic fee, living brief (engine, Brief tab, smoke steps), wallet chip, `[hidden]` panel fix; Ishu AI shifts (`../../ops/ishu-ai-shift.md`, scheduled 22:43 IST), `scripts/team-room.mjs`, Team Room dashboard.
- 2026-11-19, session 4: harness-creator applied to this app (AGENTS.md, CLAUDE.md, init.sh, feature_list.json, progress.md, session-handoff.md); frontier harness breakdowns mapped in `docs/HARNESS.md`; f-006 done (model-visible means logged).
- 2026-11-19, session 3: v0.3 platform: onboarding, manager and Kaizen, routing, billing, platform, CLI, `productions/ishu-ai/`, `docs/PLATFORM.md`, `docs/SETUP-STUDENT.md`.
- 2026-11-19, session 2: v0.2 living org (team designed from the IV-AI library, retrospectives).
- 2026-11-19, session 1: v0.1 office, demo artifact.

## Verification Evidence
| Date | Command and output |
|---|---|
| 2026-11-20 | `SMOKE=1 ./init.sh`: INIT OK; 31 tests pass; smoke: interview 19 steps, blueprint approved, rework, retrospective, brief targets added and met, Base plan shown, wallet recharged, no console errors, no overflow at 390 px |
| 2026-11-20 | Browser demo (staged copy of public/ and engine/): spend card with 10 options, Sonnet chosen, hold, charges and release in the log, Brief tab with 3 onboarding targets, no page errors |
| 2026-11-19 | `npm test`: 27 pass, 0 fail |
| 2026-11-19 | `test/smoke.mjs` against a fresh server: interview 20 steps, blueprint approved, question raised, rework seen, retrospective held, models shown, wallet recharged, no console errors, no overflow at 390 px |
| 2026-11-19 | `./init.sh`: INIT OK (static check, public catalog build, 28 tests) |
| 2026-11-19 | harness-creator `validate-harness.mjs --target apps/office`: 20/100 before this harness, 100/100 after |

## Next
1. f-020: the first Ishu AI shift (tonight 22:43 IST) must log a line, push `ishu-ai/shifts` and refresh the dashboard; then mark it done.
2. f-014 (staged memory compaction) can be done without the server; a good first shift item.
3. Ishan: the decisions in `docs/PLATFORM.md` (plan price, free pool accounts, launch paid models, server, CA).
4. Student: f-007 (server live), then f-008 (live models) and f-009 (Docker).
