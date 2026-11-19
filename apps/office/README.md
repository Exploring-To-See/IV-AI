# IV-AI Office (the IV-AI platform)

AI agent teams for any Indian business, run from Ishan's own server (`iv-ai`). A founder chats with **Ishu, the AI CEO** (Claude Opus at high effort), who **onboards them with a questionnaire** instead of assuming: what they sell and how, registrations and GST, which departments they want help with (management to finance, tax, marketing, sales, operations, sourcing, support, people, legal, tech, data), which real people or suppliers to find, their way of doing business, and their budget. Ishu drafts a **blueprint**; once the founder approves, he hires the team from the **IV-AI library** (the repo's roles, agent personas, skills and workflows, compiled into `engine/catalog.json`). **IV-Manager**, a harness engineer running on the `harness-creator` skill, runs the desks day to day. **IV-Check** verifies every piece, **IV-Libra** keeps the memory, and **IV-Kaizen** reviews the team after every job on the best free model, forever. Every agent runs on a model picked for its job and the founder's tier: Claude Opus, Sonnet or Haiku, free and open models, and open media models. You watch it all on a pixel office floor.

Founders pay their AI providers directly, from their own accounts. The IV-AI wallet (closed-loop credits) pays the server share at cost plus IV-AI's 5% fee. The first office on the platform is IV-AI's own: the **ISHU AI Agentic Team** (`productions/ishu-ai/`).

**Read first:** [`docs/PLATFORM.md`](docs/PLATFORM.md) (the plan, the money, the rules, milestones, decisions) and [`docs/SETUP-STUDENT.md`](docs/SETUP-STUDENT.md) (server setup, step by step). Background: [`docs/HARNESS.md`](docs/HARNESS.md), [`docs/PRODUCT.md`](docs/PRODUCT.md), [`docs/DEPLOY.md`](docs/DEPLOY.md).

History: v0.1 (fixed desks) and v0.2 (Ishu builds and grows the team) on 19 Nov 2026, then v0.3 the same day: onboarding, the manager, IV-Kaizen, model routing, the multi-founder platform and the wallet. Older event logs do not replay; start a fresh data folder.

## Run it locally (PowerShell)

```powershell
cd apps/office
npm install
npm test                                  # 28 tests (or ./init.sh: static check + tests)
$env:OFFICE_WALLET_DEV = "1"; npm start  # demo engine for every office until its founder connects Claude
# in another terminal: create an office and get its owner token
Invoke-RestMethod -Method Post -Uri http://localhost:8787/api/admin/tenants -Headers @{ Authorization = "Bearer $(Get-Content data/admin-token)" } -ContentType 'application/json' -Body '{"name":"My test business"}'
```

Open http://localhost:8787, paste the token and answer Ishu. For live Claude, set the `OFFICE_PRICE_*` settings (see `.env.example`) and connect a Claude API key in **Office → Connections**.

## What is where

| Path | What |
|---|---|
| `engine/onboarding.mjs` | Ishu's questionnaire (20 questions, 5 sections, Indian businesses), answer validation (₹2,500 minimum AI budget), the founder's profile and house rules, the demo blueprint rules |
| `engine/models.mjs` | Model routing: capabilities × free-first, balanced and premium tiers, connected accounts, the CEO and checker floors; no model version ids (house rule) |
| `engine/billing.mjs` | Money: server share, the 5% fee and its base, GST setting, wallet ledger, period charges, break-even helper |
| `engine/catalog.json` | The talent pool built by `scripts/build-catalog.mjs` from the repo: 31 roles (21 `/team` roster + 10 business roles in `engine/business-roles.mjs`), 110 skills, 17 workflows. `--public` for customer builds |
| `engine/roster.mjs` | The five core seats (Ishu, IV-Manager, IV-Check, IV-Libra, IV-Kaizen), 15 hireable seats, company policy (not retrainable), default IV-AI names |
| `engine/harness.mjs` | The company: onboarding, blueprint approval, hiring, Ishu → manager → desks, contractors, hooks, the separate checker, rework, approvals, budget breaker, questions up the chain, IV-Kaizen's retrospective with org policy, per-agent model routing, resume after a crash |
| `engine/state.mjs` | Events and the reducer: everything on screen is `reduce(events)` |
| `engine/providers/prompts.mjs` | One set of prompts and output schemas for every model |
| `engine/providers/claude.mjs` | Claude: structured outputs, fallbacks, family and effort per call, cost meter |
| `engine/providers/openai-compatible.mjs` | Free and open models (Gemini AI Studio, OpenRouter, Ollama): same prompts, schema-checked JSON, one retry |
| `engine/providers/demo.mjs` | Demo engine: no key, no spend, never invents numbers |
| `platform.mjs` | Many offices in one process: tenants, hashed tokens, encrypted API keys, wallet accrual |
| `server.mjs` | HTTP server: founder routes, admin routes, SSE, connections, billing, wallet |
| `scripts/tenant.mjs` | Operator CLI: create, list, `seed-ishu`, credit |
| `public/` | The dashboard: floor, chat with question cards, board, inbox, approvals, org chart with models, plan and wallet, connections |
| `test/engine.test.mjs`, `test/platform.test.mjs` | 28 tests (`npm test`) |
| `AGENTS.md`, `CLAUDE.md`, `init.sh`, `feature_list.json`, `progress.md`, `session-handoff.md` | The coding-agent harness for this app (harness-creator, 100/100): start here |
| `test/smoke.mjs` | Browser run of the whole platform flow against a live server |

## API

Founder routes take `Authorization: Bearer <owner token>`; admin routes take the admin token.

| Route | Does |
|---|---|
| `GET /api/health` | Platform up, office count |
| `GET /api/me` | This office: live or demo engine, connected accounts |
| `GET /api/events?since=N` | Server-sent events (the office's log) |
| `POST /api/say {text}` | Talk to Ishu (answers onboarding until the team exists; work after) |
| `POST /api/answer {qid, value}` | Answer an onboarding question (options or text) |
| `POST /api/chat/:agentId {text}` | Ask one desk |
| `POST /api/approvals/:id {decision}` | Approve or reject (the blueprint, team changes, outbound actions, budget) |
| `POST /api/office {...}` | House rules, `tier`, `aiBudgetInr`, `autoOrg`, `skin` |
| `POST /api/connect {connection, key}` / `POST /api/disconnect` | The founder's own accounts (key stored encrypted, never returned) |
| `GET /api/billing` | Plan estimate, wallet balance and ledger, connections needed |
| `POST /api/wallet/topup {inr}` | Dev only today (`OFFICE_WALLET_DEV=1`); Razorpay is milestone M1 |
| `POST /api/review` | Ask IV-Kaizen to review the team now |
| `GET/POST /api/admin/tenants`, `POST /api/admin/accrue` | Operator: list or create offices, run wallet accrual |

## Tested (19 Nov 2026, v0.3)

- `npm test`: 28 of 28 pass (incl. model-visible logging), covering:
  - onboarding: the interview, answer validation, rejecting and redrawing the blueprint
  - the chain of command, and per-agent routing (Ishu on Opus, desks on the free model when free-first, the checker on Claude, IV-Kaizen on the free model)
  - billing maths, and the open-model client against a fake HTTP server
  - the earlier org, harness and Claude provider tests
- Browser smoke against the platform server (demo engine): the operator creates an office; the founder answers 20 questions through the cards, approves the blueprint and gives a job. A desk raises a question through the chain, QA sends work back, IV-Kaizen runs the retrospective, models show on the org chart and the wallet recharge is recorded. No console errors, no horizontal scroll at 390 px.
- `scripts/tenant.mjs seed-ishu`: IV-AI's own office drafts a 12-desk blueprint across 11 departments, with a CA and freelancers to find.
- **Not yet tested:** live Claude and live free-model calls (they need Ishan's keys and his yes to spend), the Docker image build, and Razorpay (not built yet).
