# Diagram Design (editorial diagrams skill)

| Field | Value |
|---|---|
| id | diagram-design |
| url | https://github.com/cathrynlavery/diagram-design |
| kind | skill |
| bucket | Design and UI taste (`design-ui-taste`) |
| status | active |
| summary | Draws about 45 diagram types (architecture, flowchart, sequence, timeline, swimlane, org chart, funnel, charts) as one self-contained HTML + SVG file in a brand's colours, with PNG/SVG export and imports from draw.io, Mermaid and Excalidraw. |
| useWhen | A diagram for a client proposal or PRD (HouseView, Flexon, Sojourn), an IV-AI architecture page, or a BitSense explainer still. |
| compare | Covers diagrams the design kit lacked; dataviz stays the chart method for dashboards, ascii-to-infographic for quick box drawings. |
| tags | diagrams, svg, proposals, brand |
| priority | 0 |
| kit | design-kit |
| repoPaths | `plugins/design-kit/skills/diagram-design` |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-18; stars: null; lastCommit: 2026-10-16; license: MIT; pinned: 550fd66edff058bc73056c3416b76d69cfe865ba |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-16 |
| updatedAt | 2026-10-18 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Covers diagrams the design kit lacked; dataviz stays the chart method for dashboards, ascii-to-infographic for quick box drawings.

## How to use

Ask for the diagram in plain words; it writes one HTML file. Run its scripts/self_check.py on the result; export with its export scripts.

## Install and setup

```
/plugin install design-kit@iv-ai   (pinned cathrynlavery/diagram-design@550fd66; refresh with node scripts/skills-sync.mjs --only diagram-design)
```
