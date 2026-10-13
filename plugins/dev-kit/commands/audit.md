---
description: Audit squad for this project - backend, frontend, product sense, user personas, innovation scout - with a dated report
argument-hint: "[full | quick | personas | innovate | report | prompts]"
---

# /audit — audit squad

Mode: ${ARGUMENTS:-full}

State lives in `audit/state.json` (`current_day`, `last_audit`, personas). Create it on first run. Reports go to `audit/reports/<date>.md`.

## Routing
- `full` — all five agents in parallel.
- `quick` — backend and frontend auditors only, critical issues only.
- `personas` — persona auditor only.
- `innovate` — innovation scout only.
- `report` — summarise the latest report in `audit/reports/`.
- `prompts` — skip the squad; use the `codebase-audit` skill to build a bundle plus paste-ready prompts for an outside AI.

## The five agents (each reads real files, never memory)
1. **Backend auditor** (`backend-lead`): security holes (missing auth, injection, validation, rate limits, leaks, CORS, tokens), performance (N+1, indexes, unbounded queries, pagination, caching), data integrity (cascades, orphans, atomicity).
2. **Frontend auditor** (`frontend-lead`): tests on a budget Android and a current iPhone in their head: 360–430 px layouts, states, accessibility, performance, hooks, bundle size.
3. **Product sense auditor** (`product-pm`): user journeys not features; does every screen move the North Star; onboarding friction; what would make a user leave.
4. **User persona auditor**: 10 personas who fit this product's users, each at their journey day (1–7 discovery, 8–30 habit, 31–60 investment, 61–100 loyalty or churn). One first-person diary entry each; update satisfaction (1–10) and churn risk in `audit/state.json`.
5. **Innovation scout** (`growth-pm`, WebSearch): what shipped this month in this product's space and in AI tooling that the project should copy, skip or watch. Cite sources; never invent.

## Final report
P0 (fix now) / P1 (fix soon) / P2 (later) / Good patterns, each with `file:line` and a one-line fix; persona health table; top 5 actions. Increment `current_day`, set `last_audit`, save the report and commit it.
