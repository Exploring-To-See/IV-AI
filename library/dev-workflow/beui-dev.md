# beUI

| Field | Value |
|---|---|
| id | beui-dev |
| url | https://beui.dev |
| kind | library |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Animated React components (Motion + Tailwind), about 150 of them: tilt card, bottom sheet, dynamic island, card folder, notification bell, follow button and more. Free library is MIT (github.com/starc007/ui-components); beUI Pro is paid. |
| useWhen | A React/Next project wants a ready animated component (magnetic button, expanding card, before-after slider). |
| compare | Vetted 3 Dec 2026: MIT, active, no network calls or installer scripts in the components read. Its bundled skill installs from a live registry, so it is not installed as a skill. First use: TiltCard on Nightwatch posters. |
| tags | react, components, framer-motion, shadcn |
| priority | 0 |
| kit | — |
| repoPaths | `apps/nightwatch/components/vendor/beui/tilt-card.tsx` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-12-03; stars: 2068; lastCommit: 2026-12-02; license: MIT; pinned: 149769ae7986dd06626c93dc0bc928492576028b |
| overlap | — |
| origin | ishan |
| addedBy | link-learn |
| addedAt | 2026-12-03 |
| updatedAt | 2026-12-03 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Vetted 3 Dec 2026: MIT, active, no network calls or installer scripts in the components read. Its bundled skill installs from a live registry, so it is not installed as a skill. First use: TiltCard on Nightwatch posters.

## How to use

Copy the component source by hand from the pinned commit (see apps/nightwatch/components/vendor/beui/README.md), inline its small helpers (lib/ease, use-hover-capable), keep LICENSE.upstream beside it. Needs the `motion` package. Do not use its shadcn registry, MCP or skill: they serve the newest version, not a pinned one.

## Install and setup

```
npm install --save-exact motion@12.43.0, then copy files from starc007/ui-components@149769ae7986dd06626c93dc0bc928492576028b
```
