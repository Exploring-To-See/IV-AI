# Adobe Leonardo: contrast-based colour scales (web app, library and agent skill)

| Field | Value |
|---|---|
| id | adobe-leonardo |
| url | https://github.com/adobe/leonardo |
| kind | library |
| bucket | Design and UI taste (`design-ui-taste`) |
| status | queued |
| summary | Adobe's open-source tool for generating colour scales from target contrast ratios: the web app leonardocolor.io, the @adobe/leonardo-contrast-colors library (Theme, Color, BackgroundColor, contrast) and a leonardo-colors agent skill in the repo. Exports CSS custom properties and W3C design tokens. |
| useWhen | Building or checking a brand palette that must pass WCAG text contrast, especially one with light and dark modes (Unravel's day-to-night journeys: forest green and gold at day and dusk brightness). |
| compare | Coolors and Realtime Colors pick or preview palettes and check contrast after the fact; Leonardo generates the shades from the contrast target, which is what a two-brightness brand system needs. ui-ux-pro-max suggests palettes but does not compute contrast scales. |
| tags | color, contrast, wcag, palette, tokens, adobe |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-22; stars: 2200; lastCommit: 2026-07-08; license: Apache-2.0; pinned: eb6481da40df27654ac8efa42038007f6fad2431 |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-11-22 |
| updatedAt | 2026-11-22 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Coolors and Realtime Colors pick or preview palettes and check contrast after the fact; Leonardo generates the shades from the contrast target, which is what a two-brightness brand system needs. ui-ux-pro-max suggests palettes but does not compute contrast scales.

## How to use

Now, no install: open leonardocolor.io in a browser, enter the brand forest green and gold as key colours, set the cream and the dusk backgrounds, ask for ratios 3 (large type and UI), 4.5 (body text) and 7, and export CSS custom properties into the project's tokens file. Use the theme brightness setting for the day and night views. Later: vet skills/leonardo-colors for agents.

## Install and setup

```
Web app: none. Skill: not installed; pin eb6481da40df27654ac8efa42038007f6fad2431 and copy skills/leonardo-colors with LICENSE if approved. Library: npm i @adobe/leonardo-contrast-colors (1.1.0 seen) only after vetting.
```

## Captured text

> Filed on 22 Nov 2026 from Ishan's screenshots (an Instagram reel and X posts listing design resources), asked for the Unravel Beauty Secrets website v2 and its future brand film. Instagram and X were not opened (they refuse automated readers); everything was checked from the names. Read README, package.json and skills/leonardo-colors/SKILL.md. leonardocolor.io fetched: it is the Leonardo app; the page does not state a price or login.
