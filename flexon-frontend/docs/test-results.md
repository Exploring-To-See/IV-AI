# Test results, prototype 1 (28 Nov 2026)

| Run | Command | Result |
|---|---|---|
| Unit and build checks | `DIST_DIR=dist-polish npm run verify` | Pass: 1,203 tests in 77 suites; typecheck, lint, mock export and the Supabase export check (no mock code in the bundle) |
| Full feature suite, all specs, 390 / 768 / 1440 | `PORT=4930 DIST_DIR=dist-final npx playwright test e2e/features --workers=3 --trace off` | 703 passed, 6 failed, 17 skipped (44 min). The 6 failures were specs already updated for the final design fixes, run against the build from before them |
| Targeted rerun on the fixed build | `PORT=4940 DIST_DIR=dist-polish npx playwright test` on ECO-001/002/003/008, NEW-004, NEW-005, NEW-007, ORG-HOME, ORG-027, ORG-044, ORG-055, OWN-013, OWN-014, PLAY-012, PLAY-023, PLAY-045, REF-001, SYS-a11y | 92 passed, 0 failed, 7 skipped |
| Matchday simulation | `npx playwright test e2e/matchday --project=phone-390 --project=desktop-1440 --workers=1` | 2 of 2 (8 of 8 steps at each width); see `docs/evidence/_matchday/report.md` |
| Review artifact (one file, deep path, strict CSP) | `node scripts/build-artifact.mjs && npx playwright test -c playwright.artifact.config.ts --workers=1` | 4 of 4, including four role tabs signed in side by side |
| Accessibility | `e2e/features/SYS-a11y.spec.ts` (axe, WCAG 2.1 A/AA, 22 routes, light and dark, 390 and 1440) | 0 serious or critical; see `docs/accessibility.md` |

Skipped tests are intentional: the ECO-008 WhatsApp link (number pending from Ishan) and checks that apply to one width only.
