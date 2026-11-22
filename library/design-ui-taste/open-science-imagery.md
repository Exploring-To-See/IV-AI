# Open science imagery: Wikimedia Commons micrographs and Poly Haven textures

| Field | Value |
|---|---|
| id | open-science-imagery |
| url | https://commons.wikimedia.org/wiki/Category:Images_from_Dartmouth_Electron_Microscope_Facility |
| kind | library |
| bucket | Design and UI taste (`design-ui-taste`) |
| status | active |
| summary | Openly licensed real pictures for science and nature moments: public-domain electron micrographs (Dartmouth EM Facility: pollen, leaf epidermis, stomata), USGS mineral SEMs (kaolinite clay), CC0 skin histology by Mikael Häggström, CC0 split-end and hair micrographs, CC0 saffron and aloe photos, and Poly Haven CC0 soil, bark and mud textures. |
| useWhen | A site, reel or deck needs real microscopic or nature imagery (skin layers, hair, pollen, clay, leaves, soil) without paying for stock or generating fakes. |
| compare | Complements asset-poly-haven (3D/HDRI use) and free-asset-sources; this is the science-imagery route. Prefer it over AI-generated micrographs, which would be invented visuals. |
| tags | images, microscopy, cc0, public-domain, textures, unravel |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | researched |
| confidence | high |
| health | — |
| overlap | — |
| origin | claude |
| addedBy | — |
| addedAt | 2026-11-22 |
| updatedAt | 2026-11-22 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Complements asset-poly-haven (3D/HDRI use) and free-asset-sources; this is the science-imagery route. Prefer it over AI-generated micrographs, which would be invented visuals.

## How to use

Search Commons with the API (generator=search, namespace 6, prop=imageinfo with extmetadata) and keep only Public domain, CC0 or CC BY. Download thumbnails from thumb.wikimedia.org at a standard width (330, 500, 960) with a descriptive User-Agent and 25 s between files; originals and fast loops get HTTP 429. Poly Haven: api.polyhaven.com/assets?t=textures, files at dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/<slug>/<slug>_diff_1k.jpg. Log every file in a credits.json (licence, author, source) and show a credit line for CC BY. Captions describe what the picture is; never imply a product result (cosmetics-claims-check).

## Install and setup

```
None. Python urllib and Pillow for download and WebP conversion.
```

## Captured text

> Found 22 Nov 2026 for the Unravel website journeys (concern loupe, root to bloom, head to toe). Credits file: Exploring-To-See/Unravel website/plan/journeys/credits.json.
