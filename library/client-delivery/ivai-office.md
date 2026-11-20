# IV-AI Office (the IV-AI platform)

| Field | Value |
|---|---|
| id | ivai-office |
| url | https://claude.ai/artifact/6AiV69skttkGw4PsBGxdoK |
| kind | template |
| bucket | Client delivery playbooks (`client-delivery`) |
| status | active |
| summary | IV-AI product (v0.4, 20 Nov 2026): AI agent teams for any Indian business on Ishan server iv-ai. Ishu, the AI CEO, onboards founders by questionnaire, then leads with them as an equal partner through a living brief (targets, facts, decisions, one question at a time). IV-Manager (harness engineer) runs desks hired from the IV-AI library; IV-Check verifies, IV-Libra remembers, IV-Kaizen improves the team. Rs 499 Base plan on free models (founder free accounts, IV-AI pool, Ollama); paid models (Claude incl. Fable, GPT, Gemini Pro, Kimi, GLM, DeepSeek) on wallet credits for jobs the founder approves, charged at actual usage plus a 5% agentic fee. First office: ISHU AI Agentic Team, which also works in nightly Claude Code shifts (Ishu AI Team Room dashboard). |
| useWhen | Giving a business (or one of Ishan productions) an agent team it can brief, watch and collect work from; demoing IV-AI to buyers; or as the base for the hosted Office Cloud. |
| compare | /team builds a specialist team inside Claude Code for one task; IV-AI Office builds and grows a standing company for a business, hiring from the same roster and kits, with a harness, approvals and hosting. Inspired by munder-difflin (office and clone), learn-harness-engineering (harness, loops) and mailflare (hosting model); no code copied. |
| tags | agents, product, harness, platform, business, india |
| priority | 0 |
| kit | — |
| repoPaths | `apps/office/README.md`, `apps/office/docs/PLATFORM.md`, `apps/office/docs/MODELS.md`, `apps/office/engine/harness.mjs`, `apps/office/engine/brief.mjs`, `apps/office/platform.mjs`, `productions/ishu-ai/CHARTER.md`, `ops/ishu-ai-shift.md` |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | built |
| addedBy | iv-ai |
| addedAt | 2026-11-19 |
| updatedAt | 2026-11-20 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** /team builds a specialist team inside Claude Code for one task; IV-AI Office builds and grows a standing company for a business, hiring from the same roster and kits, with a harness, approvals and hosting. Inspired by munder-difflin (office and clone), learn-harness-engineering (harness, loops) and mailflare (hosting model); no code copied.

## How to use

Plan and money: apps/office/docs/PLATFORM.md. Models and sources: apps/office/docs/MODELS.md. Server setup: apps/office/docs/SETUP-STUDENT.md. Local: cd apps/office; npm install; ./init.sh; npm start; create an office with the admin token (README). Seed IV-AI own office: node scripts/tenant.mjs seed-ishu. Own team shifts: ops/ishu-ai-shift.md, instructions in productions/ishu-ai/INBOX.md, dashboard https://claude.ai/artifact/GfZGVTdEgrz5HVzwPY3REp. Demo: the artifact link.

## Install and setup

```
cd apps/office && npm install && npm start
```
