# AGENTS.md: IV-AI Office (the IV-AI platform)

A directory page for any coding agent (Claude Code, Antigravity, Codex) or person working on this app. Keep it under 100 lines: facts live in `docs/`, state lives in the files below. The repo-wide rules in `../../CLAUDE.md` also apply and win on conflict.

## What this is
AI agent teams for Indian businesses on Ishan's server `iv-ai`: Ishu (AI CEO) onboards founders, IV-Manager runs desks hired from the IV-AI library, IV-Check verifies, IV-Kaizen improves the team. Plan: `docs/PLATFORM.md`. Code map: `README.md` ("What is where").

## Startup Workflow (before writing code)
1. Run `./init.sh`. It must end with `INIT OK`. If it fails, fixing it is your first task.
2. Read `progress.md` (Current State, Next) and `session-handoff.md` (Blockers, Next Session).
3. Open `feature_list.json`; pick the first feature with status `not-started` whose `dependencies` are all `done`, or continue the one `in-progress`.
4. Read only the docs that feature needs: `docs/PLATFORM.md` (product and money), `docs/HARNESS.md` (engine design), `docs/SETUP-STUDENT.md` (server), `docs/DEPLOY.md` (hosting).

## Invariants (never break these; tests guard most of them)
- No model version ids or prices in files: Claude families resolve at runtime; prices come from settings.
- The Base plan runs on free models. Paid models run only on the founder's own API key or on wallet credits for a job the founder approved (spend gate). Never wire consumer Claude subscriptions (Pro, Max) into the server.
- The wallet is closed-loop: it pays only IV-AI's own services (the plan, paid model usage IV-AI runs for approved jobs, the agentic fee, GST). Never route money to third parties through it.
- Nothing leaves an office without approval: posting, sending, paying, filing, contacting people, paid media.
- Company policy (`BASE_RULES` in `engine/roster.mjs`) is code; agents can retrain playbooks, never policy.
- No invented facts: unknowns are `[NEED: …]`; hooks and IV-Check enforce it.
- Model-visible means logged: every prompt a model sees is recorded (`calls.jsonl` per office).
- Never commit keys, tokens, `data/`, `.env`. Customer builds use `node scripts/build-catalog.mjs --public`.
- `engine/` stays isomorphic (no Node imports) except `engine/providers/`; the browser demo depends on it.

## Verification Commands
| Command | What it proves |
|---|---|
| `./init.sh` | Install check, syntax check of every module (static check), all unit tests |
| `npm test` | 31 engine and platform tests (`test/*.test.mjs`) |
| `SMOKE=1 ./init.sh` | Also starts a throwaway server and runs the full browser flow (`test/smoke.mjs`; needs Playwright) |
| `node scripts/build-catalog.mjs --public --out /tmp/c.json` | The customer catalog leaks no private names (also a unit test) |

## Definition of Done
A feature is done only when all of these hold:
- Its `verification` in `feature_list.json` passes, run by you in this session, and `./init.sh` ends with `INIT OK`.
- New behaviour has a test (unit, or a step in `test/smoke.mjs` for UI flows).
- Docs that describe it are updated (README table, `docs/PLATFORM.md` milestones, `docs/HARNESS.md` if the engine changed).
- `feature_list.json` has `status: "done"` and an `evidence` string (command and result), and `progress.md` has a Verification Evidence line.

## One feature at a time
Work on exactly one feature from `feature_list.json`. Stay in scope: if you find another problem, add it as a new `not-started` feature with dependencies instead of fixing it now. Never mark a feature done to move on, and never edit a feature's `verification` to make it pass.

## Scope boundary
- Stay in scope: work inside `apps/office/`. Do not change the kits (`plugins/`), skill pins (`SKILLS.md`), other apps or `productions/` from a feature here; propose it in `session-handoff.md` instead.
- Do not run paid model calls, real payments or anything public without Ishan's yes (repo `CLAUDE.md`).
- Generated files are rebuilt, not hand-edited: `engine/catalog.json` and `engine/ishu-ai-answers.json` come from `scripts/build-catalog.mjs`.

## State files
- `feature_list.json`: features with `id`, `name`, `description`, `status` (`not-started`, `in-progress`, `blocked`, `done`), `dependencies`, `verification`, `evidence`.
- `progress.md`: Current State, What was done (newest first), Verification Evidence, Next.
- `session-handoff.md`: Blockers, Files touched, Next Session. Rewrite it at the end of every session.

## End of Session (before ending)
1. Run `./init.sh`; record its result in `progress.md` under Verification Evidence.
2. Update the feature's `status` and `evidence`; rewrite `session-handoff.md`.
3. Commit with a message that names the feature id. Push only to the branch you were given.
4. Leave no running servers and no uncommitted generated files (except `data/`, which is ignored).
5. Clean restart: the next session must be able to start from a fresh `git clone` with `./init.sh` alone. If it cannot, write the missing step into `init.sh`, not into chat.
