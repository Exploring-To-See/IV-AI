# IV-AI Office

An AI-native company for any business. You talk to **Ishu**, your clone who runs it. He reads your business and **designs the team from the IV-AI library** (the repo's roles, agent personas, skills and workflows, compiled into `engine/catalog.json`), plans each request onto that team, brings in a **contractor** when nobody has the skills, has **IV-Check** verify every piece against its acceptance criteria, and brings you the finished package. After every job he runs a **retrospective**, as a real company does: desks are retrained with their lessons (their playbook gets a new version), good routines become **company playbooks**, and he proposes hires, keeping contractors, promotions and departures from each person's scorecard. You watch it all on a pixel-art office floor: new hires walk in, agents walk to the QA lab and back, envelopes fly between desks, leavers walk out. Team changes and anything that would spend money, contact people or go public wait in **Approvals** for your yes.

Only three seats are fixed, because the harness needs them: Ishu, IV-Check (no unchecked work) and IV-Libra (memory).

Built 19 Nov 2026 from Ishan's brief (three @githubprojects reels: Munder Difflin, Learn Harness Engineering, Mailflare); v0.2 the same day, after Ishan asked for the team to be prepared per business from the IV-AI repo and to keep evolving. Product, harness and hosting decisions: [`docs/PRODUCT.md`](docs/PRODUCT.md), [`docs/HARNESS.md`](docs/HARNESS.md), [`docs/DEPLOY.md`](docs/DEPLOY.md). v0.1 event logs do not replay on v0.2 (desks were fixed then); start a fresh data folder.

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
| `engine/catalog.json` | The talent pool, built from the IV-AI repo by `scripts/build-catalog.mjs`: 28 roles (21 from the `/team` roster with their agent personas, 7 business roles from `engine/business-roles.mjs`), 109 skills with descriptions, 17 library workflows. Rebuild after the kits change; use `--public` for any build that leaves the private repo |
| `engine/roster.mjs` | The three fixed seats (Ishu, IV-Check, IV-Libra), the 15 hireable seats on the floor, company policy (base rules prepended to every desk, never retrainable), skill cards |
| `engine/harness.mjs` | The company: design the team, hire (rehiring alumni first), plan onto staff or contractors, parallel desks (one task each), hooks, separate checker, rework (2 attempts), blocked propagation, approvals, budget breaker, memory, the retrospective with its org policy, resume after a crash |
| `engine/state.mjs` | Event types and the reducer; the office, its org chart, scorecards and history are `reduce(events)` |
| `engine/hooks.mjs` | Deterministic checks before QA: length, title, placeholders, unsourced numbers, claimed real-world actions |
| `engine/providers/claude.mjs` | Claude engine: structured outputs per step, fallbacks on, effort per step, cost meter |
| `engine/providers/demo.mjs` | Demo engine: templates from your request, never invents numbers, scripts one rework |
| `server.mjs` | Node `http` server: event log on disk (JSONL), SSE stream, token auth, rate limit, static UI |
| `public/office.html` | The page (a body fragment; the server wraps it, the artifact publishes it as is) |
| `public/app.mjs`, `floor.mjs`, `sprites.mjs`, `md.mjs` | UI, the pixel floor, sprites drawn in code, safe Markdown |
| `test/engine.test.mjs` | 17 engine tests (`npm test`) |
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
| `POST /api/office {...}` | Business profile, house rules, `autoOrg` (let Ishu make team changes without asking); a first profile starts the company design |
| `POST /api/review` | Ask Ishu to review the team now |
| `GET /api/tasks/:id.md` | Download a deliverable |

## Tested (19 Nov 2026, v0.2)

- `npm test`: 17 of 17 pass: the catalog, the `--public` catalog leaking no names, company design from a profile, a full job (contractor in, QA rework, delivery, retrospective, keep approved), contracts ending, org policy (core fixed, minimum staff, seat cap), rehiring with memory, policy not retrainable, auto-org, approvals, blocked propagation, hooks, budget breaker, replay and resume, plan sanitising, Claude request shapes and model lookup.
- A six-job simulation (demo engine): contractors kept on merit, one departure per review after a long quiet spell, a former copywriter rehired with her memory, playbooks adopted and reused.
- Browser smoke against the server (demo engine): company designed, delivered, rework seen, retrospective held, approval logged, team on the org chart, no console errors, no horizontal scroll at 390 px.
- Production install (`npm ci --omit=dev`) of exactly what the Dockerfile copies: health, a request over the HTTP API, delivered with one rework.
- **Not yet tested:** the Docker image build (no Docker daemon in the build session) and the Claude engine against the live API (needs Ishan's key and his yes to spend).
