# Map data used in the channel 2 storyboard

| File | What | Source | Licence |
|---|---|---|---|
| `land-50m.json`, `land-110m.json` | Merged world land polygons (coast only, **no country borders**) as TopoJSON | `world-atlas` 2.0.2 (npm), which packages Natural Earth 1:50m and 1:110m land | world-atlas: ISC (Mike Bostock). Natural Earth: public domain, credit optional ("Made with Natural Earth"). Both read in `research/niche/channel2-2026-10/open-source-toolkit.md` section 2. |

Why land and not countries: the country files carry India's de facto outline, which is not Survey of India's. The land layer dissolves borders, so no India outline appears. No India external boundary is drawn anywhere in this project; see `STORYBOARD.md` section 11.

Build (dev only): `npm i` in `productions/channel2` installs `d3-geo` 3.1.1 (ISC) and `topojson-client` 3.1.0 (ISC). The sheet and thumbnail are rendered with Playwright (Apache-2.0). Fonts in `../fonts/`: Hind and Tiro Devanagari Hindi, SIL OFL 1.1, from the Google Fonts repository, licences alongside.
