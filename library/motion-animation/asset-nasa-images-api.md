# NASA Image and Video Library API: real space photos without a key

| Field | Value |
|---|---|
| id | asset-nasa-images-api |
| url | https://images-api.nasa.gov/ |
| kind | library |
| bucket | Motion and animation craft (`motion-animation`) |
| status | active |
| summary | Searchable without a key over https. Descriptions name locations, so real 'India from orbit' ISS photos are findable. Use them under NASA's media guidelines, with the credit line on the image. |
| useWhen | A cover, thumbnail or shot needs a real space or Earth-from-orbit photo instead of a generic AI plate. |
| compare | Adds to asset-esa-webb-hubble (CC BY 4.0) and asset-nasa-3d-resources. |
| tags | nasa, images, assets, covers, public-domain |
| priority | 2 |
| kit | — |
| repoPaths | `productions/brahmand/launch/kit-v2/src` |
| basis | team run |
| confidence | high |
| health | — |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | — |
| updatedAt | 2026-11-09 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Adds to asset-esa-webb-hubble (CC BY 4.0) and asset-nasa-3d-resources.

## How to use

- Search https://images-api.nasa.gov/search?q=...&media_type=image.
- Fetch the asset manifest and use the ~orig file over https (http gives a 301 stub).
- Keep a 4000 px copy plus record.json (id, title, credit), and gitignore the originals.
- Put the credit line on the image and in the post description. No NASA logo, no implied endorsement.

## Captured text

> Used for the Brahmand v3 covers (9 Nov 2026): the ISS over southern India, airglow, the Ax-4 Dragon, Andromeda (GALEX) and New Delhi at night. The ids and credits are in launch/kit-v2/DESIGN-REVIEW.md.
