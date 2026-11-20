# IV-AI Office (the IV-AI platform)

AI agent teams for any Indian business, run from Ishan's own server (`iv-ai`). A founder chats with **Ishu, the AI CEO**, who **onboards them with a questionnaire** instead of assuming: what they sell and how, registrations and GST, which departments they want help with (management to finance, tax, marketing, sales, operations, sourcing, support, people, legal, tech, data), which real people or suppliers to find, their way of doing business, and their budget. Ishu drafts a **blueprint**; once the founder approves, he hires the team from the **IV-AI library** (the repo's roles, agent personas, skills and workflows, compiled into `engine/catalog.json`). **IV-Manager**, a harness engineer running on the `harness-creator` skill, runs the desks day to day. **IV-Check** verifies every piece, **IV-Libra** keeps the memory, and **IV-Kaizen** reviews the team after every job on the best free model, forever. Every agent runs on a model picked for its job: free models by default, paid ones only when the founder approves. You watch it all on a pixel office floor.

**Pricing (20 Nov 2026):** the **Base plan is ₹499 a month** and runs on free models (the founder's own free accounts first, then IV-AI's shared pool). Founders who want Claude (including Fable), GPT, Gemini Pro, Kimi, GLM or DeepSeek top up wallet credits; Ishu shows the likely and maximum cost of each job, nothing paid runs without the founder's yes, and they pay actual usage plus a 5% agentic fee. Ishu treats the founder as an equal partner: every chat can add targets, facts and decisions to a **living brief**. The first office on the platform is IV-AI's own: the **ISHU AI Agentic Team** (`productions/ishu-ai/`), which also works in nightly Claude Code shifts (`../../ops/ishu-ai-shift.md`).

**Read first:** [`docs/PLATFORM.md`](docs/PLATFORM.md) (the plan, the money, the rules, milestones, decisions), [`docs/MODELS.md`](docs/MODELS.md) (free and paid models, with sources) and [`docs/SETUP-STUDENT.md`](docs/SETUP-STUDENT.md) (server setup, step by step). Background: [`docs/HARNESS.md`](docs/HARNESS.md), [`docs/PRODUCT.md`](docs/PRODUCT.md), [`docs/DEPLOY.md`](docs/DEPLOY.md).

History: v0.1 (fixed desks) and v0.2 (Ishu builds and grows the team) on 19 Nov 2026, then v0.3 the same day: onboarding, the manager, IV-Kaizen, model routing, the multi-founder platform and the wallet; v0.4 on 20 Nov: the ₹499 Base plan on free models, wallet credits with per-job spend approval, models v2 and the living brief. Older event logs do not replay; start a fresh data folder.

## Run it locally (PowerShell)

```powershell
cd apps/office
npm install
npm test                                  # 31 tests (or ./init.sh: static check + tests)
$env:OFFICE_WALLET_DEV = "1"; npm start  # demo engine for every office until its founder connects Claude
# in another terminal: create an office and get its owner token
Invoke-RestMethod -Method Post -Uri http://localhost:8787/api/admin/tenants -Headers @{ Authorization = "Bearer $(Get-Content data/admin-token)" } -ContentType 'application/json' -Body '{"name":"My test business"}'
```

Open http://localhost:8787, paste the token and answer Ishu. For live Claude, set the `OFFICE_PRICE_*` settings (see `.env.example`) and connect a Claude API key in **Office → Connections**.

## What is where

| Path | What |
|---|---|
| `engine/onboarding.mjs` | Ishu's questionnaire (20 questions, 5 sections, Indian businesses), answer validation (paid-model budget from ₹0; the Base plan is ₹499), the founder's profile and house rules, the demo blueprint rules |
| `engine/models.mjs` | Model routing: free options (founder's free accounts, IV-AI pool, Ollama), value and premium paid options with benefits and data notes, tiers, the checker floor; no model version ids (house rule). Research and sources: `docs/MODELS.md` |
| `engine/billing.mjs` | Money: the ₹499 Base plan, job estimates (likely and maximum), per-call charges plus the 5% agentic fee, wallet balance with holds, break-even helper |
| `engine/brief.mjs` | The living brief: targets, facts, decisions, Ishu's one-question-at-a-time gaps |
| `engine/catalog.json` | The talent pool built by `scripts/build-catalog.mjs` from the repo: 31 roles (21 `/team` roster + 10 business roles in `engine/business-roles.mjs`), 110 skills, 17 workflows. `--public` for customer builds |
| `engine/roster.mjs` | The five core seats (Ishu, IV-Manager, IV-Check, IV-Libra, IV-Kaizen), 15 hireable seats, company policy (not retrainable), default IV-AI names |
| `engine/harness.mjs` | The company: onboarding, blueprint approval, hiring, Ishu → manager → desks, contractors, hooks, the separate checker, rework, approvals, budget breaker, questions up the chain, IV-Kaizen's retrospective with org policy, per-agent model routing, resume after a crash |
| `engine/state.mjs` | Events and the reducer: everything on screen is `reduce(events)` |
| `engine/providers/prompts.mjs` | One set of prompts and output schemas for every model |
| `engine/providers/claude.mjs` | Claude: structured outputs, fallbacks, family and effort per call, cost meter |
| `engine/providers/openai-compatible.mjs` | Free and paid OpenAI-compatible models (Gemini, GLM, OpenRouter, Groq, Kimi, DeepSeek, OpenAI, Ollama): same prompts, schema-checked JSON, one retry |
| `engine/providers/demo.mjs` | Demo engine: no key, no spend, never invents numbers |
| `platform.mjs` | Many offices in one process: tenants, hashed tokens, encrypted API keys, wallet accrual |
| `server.mjs` | HTTP server: founder routes, admin routes, SSE, connections, billing, wallet |
| `scripts/tenant.mjs` | Operator CLI: create, list, `seed-ishu`, credit |
| `scripts/team-room.mjs` | Builds the Ishu AI Team Room dashboard data (team, targets, backlog, shifts) offline |
| `public/` | The dashboard: floor, chat with question cards, Brief tab, board, inbox, approvals (spend choices per job), org chart with models, Base plan and wallet, free accounts |
| `test/engine.test.mjs`, `test/platform.test.mjs` | 31 tests (`npm test`) |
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

## Tested (20 Nov 2026, v0.4)

- `npm test`: 31 of 31 pass, covering:
  - onboarding: the interview, answer validation (paid budget from ₹0), rejecting and redrawing the blueprint
  - routing v2: free-first by default, the founder's free accounts before IV-AI's pool, paid models only on an approved job or the founder's own key, the checker floor
  - credits: job estimates, the spend approval (free or a paid model), the hold, per-call charges plus the 5% fee, the switch to free at the maximum, the release of the rest; the ₹499 plan charged per 30 days and never on IV-AI's own office
  - the living brief: targets and decisions from chats, one question at a time, founder-added targets
  - the earlier org, harness, logging, open-model client and Claude provider tests
- Browser smoke against the platform server (demo engine): the operator creates an office; the founder answers the interview through the cards, approves the blueprint, gives a job, states a target in chat, adds and closes one in the Brief tab, sees the ₹499 plan and recharges the wallet. A desk question, QA rework and IV-Kaizen's retrospective all happen. No console errors, no horizontal scroll at 390 px.
- Browser demo: the first job asks how to run; the demo founder picks Claude Sonnet; ₹62 is held, ₹10.70 charged (usage plus fee, illustrative prices) and the rest returned.
- `scripts/tenant.mjs seed-ishu`: IV-AI's own office drafts a 12-desk blueprint across 11 departments, with a CA and freelancers to find.
- **Not yet tested:** live Claude and live free-model calls (they need Ishan's keys and his yes to spend), the Docker image build, and Razorpay (not built yet).
