# IV-AI Office (AI-native office product)

| Field | Value |
|---|---|
| id | ivai-office |
| url | https://claude.ai/artifact/6AiV69skttkGw4PsBGxdoK |
| kind | template |
| bucket | Client delivery playbooks (`client-delivery`) |
| status | active |
| summary | IV-AI product built 19 Nov 2026: an AI company for any business. Ishu (Ishan clone) designs the team from the IV-AI library (a catalog of the repo roles, skills and workflows) to fit the business, brings in contractors when nobody has the skills, and after every job runs a retrospective: desks retrained (versioned playbooks), playbooks adopted, hires, promotions and departures proposed from scorecards. IV-Check verifies every piece; approvals gate team changes and anything outbound; all live on a pixel office floor. Event-sourced harness, self-hosted in Docker, demo mode with no key. |
| useWhen | Giving a business (or one of Ishan productions) an agent team it can brief, watch and collect work from; demoing IV-AI to buyers; or as the base for the hosted Office Cloud. |
| compare | /team builds a specialist team inside Claude Code for one task; IV-AI Office builds and grows a standing company for a business, hiring from the same roster and kits, with a harness, approvals and hosting. Inspired by munder-difflin (office and clone), learn-harness-engineering (harness, loops) and mailflare (hosting model); no code copied. |
| tags | agents, product, harness, office, org-design, business |
| priority | 0 |
| kit | — |
| repoPaths | `apps/office/README.md`, `apps/office/engine/harness.mjs`, `apps/office/scripts/build-catalog.mjs`, `apps/office/docs/PRODUCT.md` |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | built |
| addedBy | iv-ai |
| addedAt | 2026-11-19 |
| updatedAt | 2026-11-19 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** /team builds a specialist team inside Claude Code for one task; IV-AI Office builds and grows a standing company for a business, hiring from the same roster and kits, with a harness, approvals and hosting. Inspired by munder-difflin (office and clone), learn-harness-engineering (harness, loops) and mailflare (hosting model); no code copied.

## How to use

Try the demo artifact. Run it: cd apps/office; npm install; npm start (demo) or set ANTHROPIC_API_KEY, OFFICE_PRICE_IN and OFFICE_PRICE_OUT for real work. Rebuild the talent pool after kits change: node apps/office/scripts/build-catalog.mjs (add --public for any build that leaves the private repo). Host: docker compose up -d --build. Read apps/office/README.md and docs/PRODUCT.md, HARNESS.md, DEPLOY.md.

## Install and setup

```
cd apps/office && npm install && npm start
```
