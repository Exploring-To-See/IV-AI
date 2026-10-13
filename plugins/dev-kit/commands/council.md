---
description: Run the product and engineering council on this project (orient, plan, parallel specialists, QA gate, one report)
argument-hint: "[audit | build <feature> | ship <milestone> | gtm | <task>]"
---

# /council — run the product and engineering council

Task: $ARGUMENTS

Invoke the `council-lead` agent with the task. It runs ORIENT → PLAN → DISPATCH specialists in parallel → GATE (`qa-release` + code review) → SYNTHESIZE one report → update the task list.

| Agent | Role |
|---|---|
| `council-lead` | Orchestrator |
| `product-pm` | Head of Product: specs, roadmap, North Star |
| `growth-pm` | Growth and business: GTM, pricing, retention, metrics |
| `frontend-lead` | UI and design engineering |
| `backend-lead` | API, data, auth, payments, security |
| `ai-algo-lead` | Algorithms and LLM features with guardrails |
| `qa-release` | Release gate |
| `brand-studio` | Brand, share assets, launch video |

## Usage
- `/council` — orient, then recommend the next highest-impact move and wait for direction.
- `/council audit` — full health audit (build, typecheck, tests, static review) → report plus a decision matrix. For an outside-AI audit pack, use the `codebase-audit` skill.
- `/council build <feature>` — spec (`product-pm`) → parallel build (frontend, backend, ai) → QA gate → report.
- `/council ship <milestone>` — drive a milestone to a green build, deploy and verify on a device.
- `/council gtm` — `growth-pm` produces or updates the go-to-market and metrics plan.

## Non-negotiable
The project's own typecheck, lint, tests and build green · loading, error and empty states · mobile-first 375 px · auth on every protected route · validated inputs · no hardcoded secrets · verified on the real app before "done". Escalate to the owner (multiple choice) before new dependencies, schema DROP/MODIFY, auth changes, branding, money, deleting features, deploys or `.env` changes.
