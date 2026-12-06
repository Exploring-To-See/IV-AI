# NASA GIBS Black Marble: Earth at night tiles, no key

| Field | Value |
|---|---|
| id | nasa-gibs-black-marble |
| url | https://www.earthdata.nasa.gov/engage/open-data-services-software/earthdata-developer-portal/gibs-api |
| kind | library |
| bucket | Dev workflow and code quality (`dev-workflow`) |
| status | active |
| summary | NASA's VIIRS Black Marble city lights as XYZ tiles, no key or fee, max zoom 8, PNG. NASA data is open (CC0 by default); acknowledge GIBS. |
| useWhen | A map should show cities lit up at night (nightlife, energy, population stories). |
| compare | Found by the 6 Dec 2026 Nightwatch Search lab research; URLs curl-checked. |
| tags | maps, imagery, night, nasa, nightwatch |
| priority | 0 |
| kit | — |
| repoPaths | `apps/nightwatch/components/lab/atlas.tsx` |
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

Raster source https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png with maxzoom 8; fade it out past zoom 7 into a street map.
