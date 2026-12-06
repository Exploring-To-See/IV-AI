# Protomaps / PMTiles: a whole map in one file you host

| Field | Value |
|---|---|
| id | protomaps-pmtiles |
| url | https://docs.protomaps.com/ |
| kind | library |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | Single-file vector tile archives (PMTiles, BSD-3 library) served from any static host or bucket; data ODbL. By Brandon Liu. Hotlinking their builds is discouraged: download and host your own extract. |
| useWhen | Owning the map instead of relying on a free tile server, e.g. an India extract on Vercel Blob or R2. |
| compare | Found by the 6 Dec 2026 Nightwatch Search lab research; URLs curl-checked. |
| tags | maps, tiles, self-host |
| priority | 0 |
| kit | — |
| repoPaths | — |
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

Download a build from maps.protomaps.com/builds, cut an India extract with the pmtiles CLI, host it, add the pmtiles protocol to MapLibre.
