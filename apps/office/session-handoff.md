# Session handoff

Rewrite this at the end of every session (AGENTS.md, End of Session).

## Last session
2026-11-20 (session 5): v0.4. f-017 models v2, f-018 ₹499 Base plan with wallet credits and per-job spend approval, f-019 living brief: all done and tested. f-020 (IV-AI's own team in nightly Claude Code shifts) set up: runbook `../../ops/ishu-ai-shift.md`, scheduled task at 22:43 IST, `productions/ishu-ai/INBOX.md`, `scripts/team-room.mjs`, Team Room dashboard (https://claude.ai/artifact/GfZGVTdEgrz5HVzwPY3REp).

## Blockers
- Live model calls need keys (IV-AI's free pool accounts, and paid accounts plus `OFFICE_PRICE_*` for credits) and Ishan's yes to spend.
- Free tiers' commercial-use terms (GLM Flash in particular) must be confirmed before the shared pool goes live (`docs/MODELS.md`).
- Razorpay live needs IV-AI's entity, bank account and KYC (CA first).
- No Docker daemon in the cloud build sessions; build the image on the server or a laptop.
- The 19 Nov Brahmand nightly run stopped on the usage limit; if shifts and the Brahmand run compete, pause the shift task first.

## Files touched
`engine/models.mjs`, `engine/billing.mjs`, `engine/brief.mjs` (new), `engine/harness.mjs`, `engine/state.mjs`, `engine/onboarding.mjs`, `engine/providers/{prompts,demo,openai-compatible}.mjs`, `platform.mjs`, `server.mjs`, `scripts/tenant.mjs`, `scripts/team-room.mjs` (new), `public/app.mjs`, `public/office.html`, `test/*.mjs`, `docs/PLATFORM.md`, `docs/MODELS.md` (new), `docs/SETUP-STUDENT.md`, `.env.example`, `README.md`, `AGENTS.md`, `feature_list.json`, `progress.md`.

## Recommended Next Step
The first shift tonight takes f-020's verification, then f-014 (staged memory compaction). On the server: `docs/SETUP-STUDENT.md` steps 1 to 6 (f-007).

## Next Session
Start with `./init.sh` (must print `INIT OK`), read `productions/ishu-ai/INBOX.md`, then the first `not-started` feature in `feature_list.json` whose dependencies are done.
