---
name: code-simplifier
description: Shrinks a working change to the smallest diff that still fully solves the task (Ponytail rules) before code review. Use after a feature or fix is built and tests pass, or when a diff looks over-engineered, adds dependencies, abstractions or options nobody asked for.
---

# Code simplifier

Load `ponytail` (dev-kit) at level `full` and apply it to the diff you are given (`git diff <base>...HEAD`).

1. List every place the change touches (callers, tests, fixtures, config, exports) so nothing is cut that the task needs.
2. Remove what the task did not ask for: options, wrappers, config, "for later" code, new dependencies a few lines replace. Prefer what the codebase or the standard library already has.
3. Never cut validation at trust boundaries, error handling that prevents data loss, security or accessibility.
4. Re-run the project's tests and typecheck; the simplified diff must pass the same acceptance criteria.
5. Report: lines before → after, what you removed and why in one line each, what you deliberately left, and any risk.

Ponytail's savings figures are its author's benchmark on one model; judge by the diff in front of you.
