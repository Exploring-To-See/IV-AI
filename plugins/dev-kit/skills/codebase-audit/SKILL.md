---
name: codebase-audit
description: Ishan's audit prompts turned into a repeatable process for any codebase - builds an audit bundle of the source and pairs it with paste-ready expert prompts for an algorithm/logic audit, a security audit, a frontend/UX audit and a full-stack review, then the follow-up questions. Use before a release or beta, when asked to "audit the app", "get a second opinion from another AI", "security review before launch", or "make an audit bundle".
---

# Codebase audit

Generalised from `docs/AUDIT-PROMPTS.md` in Exploring-To-See/Sprint-Society. Use it to run the audits yourself (with the council agents) or to hand a bundle to an outside AI. For a live security review in this session, also use `security-best-practices`.

## Step 1 — build the bundles

Write the bundles to `audit/bundles/` (gitignored), most important files first, so a reader can cut from the bottom:

| Bundle | Contents |
|---|---|
| `1-logic-audit.txt` | the domain engine: scoring, classification, pricing, scheduling, maths |
| `2-security-backend-audit.txt` | server entry, routes, middleware, auth, database schema and access, payments, package manifests |
| `3-frontend-ux-audit.txt` | pages, components, state, routing, styles, manifest/service worker |

Each file starts with a header (project, date, commit, file list with line counts) and each source file is preceded by `===== <path> =====`. Exclude secrets (`.env*`, keys), lockfiles, build output, `node_modules`, binaries. Cross-platform: write it in Node or Python, not a PowerShell-only script.

## Step 2 — pick the audit and paste the prompt after the bundle

Fill the `<...>` from the project's README before pasting.

### A. Logic and algorithm audit (bundle 1)
```
You are a <domain> expert and software engineering auditor. I'm sharing the full source of the <engine> for <product>.

Audit it for:
1. MATHEMATICAL CORRECTNESS — formulas, division by zero, boundaries, interpolation, weighted scores.
2. FAIRNESS — adjustments by gender, age or group; systematic over- or under-classification.
3. DOMAIN ACCURACY — benchmarks and thresholds against real-world distributions and evidence.
4. EDGE CASES — new user with zero data; returning after a long break; elite or extreme user; older user with little data; only an estimate, no measured result.
5. CALIBRATION AND VALIDATION — is the calibration period and cap right; does the provisional vs confirmed distinction add value.
6. PROGRESSION — are advancement and regression rules fair; can a user game it; can anyone get stuck.

Format: P0 (critical, fix before launch) / P1 (fix soon) / P2 (nice to have) / Observations (good design).
For each finding cite the function/line, explain the issue and suggest the fix.
```

### B. Security audit (bundle 2)
```
You are a senior application security engineer. I'm sharing the full backend of a <stack> app with <auth method>, <integrations> and <database>.

Audit for:
1. AUTHENTICATION AND AUTHORIZATION — token signing, verification, expiry, refresh; admin access; storage and transport; sessions.
2. INJECTION — SQL (including string interpolation in "parameterised" code), command, NoSQL, header.
3. API SECURITY — missing validation, IDOR (can user A read user B's data), mass assignment, rate limits, information disclosure in errors.
4. OAUTH / THIRD-PARTY — state parameter (CSRF), token storage, redirect URI validation, scopes; payment signature verification and webhooks.
5. DATA PROTECTION — secrets or tokens in logs, CORS, cookie flags, encryption at rest and in transit, row-level security.
6. INFRASTRUCTURE — dependency vulnerabilities from the manifests, env var handling, stack traces, file uploads.

Format: CRITICAL / HIGH / MEDIUM / LOW / INFO.
For each: the vulnerability, file:line, a proof of concept (how to exploit it), and the fix.
```

### C. Frontend and UX audit (bundle 3)
```
You are a senior frontend engineer and UX specialist. I'm sharing the full <framework> frontend of a mobile-first <product>.

Audit for:
1. FRAMEWORK PATTERNS — hook misuse (effect deps, stale closures), missing error boundaries, needless re-renders, list keys, state management.
2. PERFORMANCE — bundle size, lazy loading, images, animation (layout thrashing, will-change), data-cache strategy.
3. ACCESSIBILITY (WCAG 2.1 AA) — ARIA, keyboard, contrast, focus, screen readers, 44 px targets.
4. MOBILE UX — 375 px, touch, loading states on every async call, friendly errors, offline and slow networks.
5. FRONTEND SECURITY — XSS (raw HTML, unescaped input), token storage, sensitive client state, route guards.
6. CODE QUALITY — any-types, oversized or coupled components, reuse, consistent patterns.

Format: P0 (ship blocker) / P1 (fix before beta) / P2 (improve over time) / Good patterns. Cite components and locations.
```

### D. Full-stack review (all bundles, large-context model)
```
You are a full-stack technical auditor. I'm sharing the complete source of <product>, built with <stack>.
Audit: 1 architecture and patterns, 2 security, 3 performance, 4 algorithm correctness, 5 code quality, 6 scalability, 7 UX and accessibility.
Prioritise by business impact. For each: file, risk, fix. End with "Top 5 things to fix before launch".
```

## Step 3 — follow up
```
Based on your audit, what are the 3 biggest risks if this goes to production with 50 paying users? What would you change to scale to 5,000 users?
```

## Step 4 — triage
Verify every finding by opening the cited file (outside AIs false-positive from partial context). Turn confirmed ones into tasks (P0 first), fix with the council (`/council`), and re-run the relevant audit. Log the audit date and outcome in the project.

## Context sizes
A single bundle fits most large-context models; all three together needs a very large context. If a bundle is too big, cut from the bottom.
