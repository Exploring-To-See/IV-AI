# Session handoff

Rewrite this at the end of every session (AGENTS.md, End of Session).

## Last session
2026-11-19 (session 4): harness files for this app; frontier harness breakdowns mapped; f-006 model-visible logging.

## Blockers
- Live model calls need Ishan's Claude API key (and Gemini or OpenRouter keys for free tiers) and his yes to spend.
- Razorpay live needs IV-AI's entity, bank account and KYC (CA first).
- No Docker daemon in the cloud build sessions; build the image on the server or a laptop.

## Files touched
`AGENTS.md`, `CLAUDE.md`, `init.sh`, `feature_list.json`, `progress.md`, `session-handoff.md`, `docs/HARNESS.md`, `engine/harness.mjs`, `engine/providers/claude.mjs`, `engine/providers/openai-compatible.mjs`, `platform.mjs`, `test/engine.test.mjs`.

## Recommended Next Step
Student, on the server: `docs/SETUP-STUDENT.md` steps 1 to 6 (f-007). Without the server: f-014, staged memory compaction.

## Next Session
Start with `./init.sh` (must print `INIT OK`), then the first `not-started` feature in `feature_list.json` whose dependencies are done: f-007 on the server, or f-014 (memory compaction) if working without the server.
