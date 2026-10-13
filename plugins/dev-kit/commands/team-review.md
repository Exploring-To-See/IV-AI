---
description: Parallel engineering team review of this codebase (algorithm, frontend, backend, product, QA), fixing what they find
argument-hint: "[all | algo | ui | backend | product | qa]"
---

# /team-review — full engineering team review

Scope: ${ARGUMENTS:-all}

Run the specialists in parallel (one message, several Agent calls), each reading the actual source, never guessing. First map the repo (frontend dir, server dir, engine or domain logic, docs) and the project's check commands. With a scope argument, run only that specialist.

1. **Algorithm** (`ai-algo-lead`) — the domain logic. Are calculations correct against the field's best references? Edge cases: new user, zero data, extreme values, returning user. Performance. Fix bugs; list gaps; report "before this review it could do X, now Y".
2. **Frontend** (`frontend-lead`) — type errors, unused imports, broken references; 375 px; loading, error and empty states; accessibility; design-system consistency (shared classes, tokens, 4 px spacing). Fix, then report.
3. **Backend** (`backend-lead`) — auth on every protected route, admin checks, validation on every write, parameterised queries, password hashing, token expiry, rate limits on auth, N+1 queries, indexes, unbounded queries, atomic writes, friendly errors. Fix, then report.
4. **Product** (`product-pm`) — does the code match the strategy docs? Contradictions, unclear or unmotivating copy, onboarding gaps. Suggest; don't build.
5. **QA** (`qa-release`) — hardcoded values that should be config, missing error boundaries, crash risks, build issues, env var handling; run the typecheck and tests.

## After all report
- One summary for the owner: findings, fixes applied, what's next.
- Commit fixes as "Team review: <date>" (only after the QA gate is green).
- Add new items to the project's task list.
