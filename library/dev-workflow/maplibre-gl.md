# MapLibre GL JS: open-source WebGL maps with a globe view

| Field | Value |
|---|---|
| id | maplibre-gl |
| url | https://maplibre.org/maplibre-gl-js/docs/ |
| kind | library |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | BSD-3 WebGL map renderer (v6.21.0, 4 Dec 2026). Globe projection via setProjection({type:'globe'}), flyTo camera moves, GeoJSON circle and symbol layers, HTML markers. |
| useWhen | A view needs an interactive map or globe with motion (fly in, tilt, fly out), with no paid key. |
| compare | Found by the 6 Dec 2026 Nightwatch Search lab research; URLs curl-checked. |
| tags | maps, webgl, globe, nightwatch |
| priority | 0 |
| kit | — |
| repoPaths | `apps/nightwatch/components/lab/atlas.tsx`, `apps/nightwatch/scripts/copy-maplibre-worker.mjs` |
| basis | read |
| confidence | high |
| health | — |
| overlap | — |
| origin | claude |
| addedBy | nightwatch-search-lab |
| addedAt | 2026-12-06 |
| updatedAt | 2026-12-06 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Found by the 6 Dec 2026 Nightwatch Search lab research; URLs curl-checked.

## How to use

npm install --save-exact maplibre-gl@6.21.0. Under Next.js 16 (Turbopack) the worker must be served from public: copy dist/maplibre-gl-worker.mjs at build time and call setWorkerUrl('/maplibre/maplibre-gl-worker.mjs'). Give the map container an explicit height: MapLibre sets it position:relative.
