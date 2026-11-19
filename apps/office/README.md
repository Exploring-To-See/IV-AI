# IV-AI Office

An AI-native office for any business. You talk to **Ishu**, your clone who runs the floor; he plans the work, hands it to a team of **IV-AI bots** at their desks (research, marketing, sales, design, video, engineering, finance, people, legal, support, data, front desk), has **IV-Check** verify every piece against its acceptance criteria, and brings you the finished package. You watch it happen on a pixel-art office floor: agents walk to their desks, envelopes fly between them, work goes to the QA lab and comes back for fixes. Anything that would spend money, contact people or go public waits in **Approvals** for your yes.

Built 19 Nov 2026 from Ishan's brief (three @githubprojects reels: Munder Difflin, Learn Harness Engineering, Mailflare). Product, harness and hosting decisions: [`docs/PRODUCT.md`](docs/PRODUCT.md), [`docs/HARNESS.md`](docs/HARNESS.md), [`docs/DEPLOY.md`](docs/DEPLOY.md).

| | |
|---|---|
| **Try it** | Private demo artifact (runs in your browser, sample outputs, no AI calls): see `docs/STATUS.md` for the link |
| **Run it** | `npm install` then `npm start` (demo engine), or with `ANTHROPIC_API_KEY` set for real work |
| **Host it** | One Docker container per business: `docker compose up -d --build` |

## Run it (PowerShell)

```powershell
cd apps/office
npm install
npm start                                   # demo engine: no key, no spend
# real work with Claude (each request costs API credits; the budget breaker caps it).
# Prices are $ per million tokens for your model, from Anthropic's pricing page.
$env:ANTHROPIC_API_KEY = "<your key>"; $env:OFFICE_PRICE_IN = "<input price>"; $env:OFFICE_PRICE_OUT = "<output price>"; $env:OFFICE_BUDGET_USD = "5"; npm start
```

Open http://localhost:8787 and paste the owner token the server prints (also saved in `data/owner-token`).

| Variable | Default | What it does |
|---|---|---|
| `PORT` | 8787 | HTTP port |
| `DATA_DIR` | `./data` | Where the event log and owner token live |
| `OFFICE_TOKEN` | generated | Owner token for the API and UI |
| `ANTHROPIC_API_KEY` | empty | Set it to run the Claude engine; empty runs the demo engine |
| `OFFICE_MODEL` | newest Opus | Model id for every step; empty asks the Models API for the newest Opus model your key can use |
| `OFFICE_PRICE_IN`, `OFFICE_PRICE_OUT` | none | $ per million input and output tokens for that model; required with a key, so the spend meter and budget breaker are right |
| `OFFICE_BUDGET_USD` | 5 | Spend cap before the office pauses and asks you |
| `OFFICE_PROVIDER` | auto | Force `demo` or `claude` |
| `OFFICE_PACE_MS` | 900 demo, 0 Claude | Pause between visible steps so you can watch |

## What is where

| Path | What |
|---|---|
| `engine/roster.mjs` | The 15 seats: Ishu, 12 desks, IV-Check, IV-Libra; each mapped to the IV-AI kit skills it would load; desk manuals; floor rooms |
| `engine/harness.mjs` | The run graph: triage, plan, parallel desks (one task each), hooks, separate checker, rework (2 attempts), blocked propagation, approvals, budget breaker, memory, resume after a crash |
| `engine/state.mjs` | Event types and the reducer; the office is `reduce(events)` |
| `engine/hooks.mjs` | Deterministic checks before QA: length, title, placeholders, unsourced numbers, claimed real-world actions |
| `engine/providers/claude.mjs` | Claude engine: structured outputs per step, fallbacks on, effort per step, cost meter |
| `engine/providers/demo.mjs` | Demo engine: templates from your request, never invents numbers, scripts one rework |
| `server.mjs` | Node `http` server: event log on disk (JSONL), SSE stream, token auth, rate limit, static UI |
| `public/office.html` | The page (a body fragment; the server wraps it, the artifact publishes it as is) |
| `public/app.mjs`, `floor.mjs`, `sprites.mjs`, `md.mjs` | UI, the pixel floor, sprites drawn in code, safe Markdown |
| `test/engine.test.mjs` | 9 engine tests (`npm test`) |
| `test/smoke.mjs` | Browser run against a live server (`npm run smoke`) |

## API

All routes except `/api/health` need `Authorization: Bearer <owner token>` (the SSE route also takes `?token=`).

| Route | Does |
|---|---|
| `GET /api/health` | Mode, model, business name |
| `GET /api/events?since=N` | Server-sent events: the log from `N`, then live |
| `GET /api/state` | The reduced state |
| `POST /api/say {text}` | Talk to Ishu; work becomes a request |
| `POST /api/chat/:agentId {text}` | Ask one desk a question |
| `POST /api/approvals/:id {decision}` | `approved` or `rejected` |
| `POST /api/office {...}` | Business profile and house rules |
| `GET /api/tasks/:id.md` | Download a deliverable |

## Tested (19 Nov 2026)

- `npm test`: 10 of 10 pass (end to end run, chat vs work, QA failure blocks dependants, hooks skip the checker, budget breaker and raise, replay and resume after a hang, model lookup, plan sanitising, hooks, Claude request shape with a fake client).
- Browser smoke against the server (demo engine): delivered, rework seen, approval logged, no console errors, no horizontal scroll at 390 px.
- Production install (`npm ci --omit=dev`) of exactly what the Dockerfile copies: health, a request over the HTTP API, delivered with one rework.
- **Not yet tested:** the Docker image build (no Docker daemon in the build session) and the Claude engine against the live API (needs Ishan's key and his yes to spend).
