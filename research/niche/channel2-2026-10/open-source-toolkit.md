# Open-source toolkit for a faceless map, data and animation explainer channel (R9)

Date: 26 Oct 2026. Author: researcher R9, team `2026-10-26-channel2`.
Question from Ishan: "find top open-source repos and websites" for the second YouTube channel (map-based explainers, inspired by @theindianorigin91).
Method: every repo's LICENSE file was fetched from raw.githubusercontent.com on 26 Oct 2026 and read at the top (copyright holder and licence name). Stars and last push come from the ungh.cc mirror of the GitHub API (the GitHub API itself was blocked from this machine), read on 26 Oct 2026; "last push" is `pushedAt` on any branch, so it is a proxy for "last commit". Terms pages (OSM, OpenFreeMap, NASA, World Bank, IMF, UN, OWID, Copernicus, Cesium, Bhuvan, Overpass, Wikimedia) were read on the same day. Anything not read is marked "not read".

## 1. Bottom line

1. The best engine for our pipeline is **D3 (d3-geo, ISC) drawing SVG maps**, driven by one paused GSAP timeline. It is synchronous and deterministic, so it fits HyperFrames' seek-per-frame renderer with no network and no WebGL risk. Use it for national, state, route and "highlight this region" maps.
2. Use **MapLibre GL JS (BSD-3) with self-hosted PMTiles** only for real-street or terrain zoom shots (the Kolkata-Howrah tunnel type of shot). It needs WebGL and tile loading, so it needs a one-hour spike test first (section 6).
3. **Do not use the live OSM tile server for rendering.** The OSM tile policy (read 26 Oct 2026) says "Offline use is not permitted" and defines bulk downloading as including "headless bots that pan and zoom". Our renderer is exactly that.
4. **Three popular names are not what they look like.** Our World in Data's Grapher code is no longer free to reuse (its LICENSE now says you "may not copy, modify, distribute ... or otherwise use any part of this codebase" without written permission; older MIT copies stay MIT). Mapbox GL JS is proprietary since v2. Cesium ion's free tier is "Personal and non-commercial use". IMF and UN content needs permission for commercial reuse.
5. **India maps need one legal rule baked into the pipeline:** the external boundary of India must come from Survey of India (SoI) data, never from community or default Natural Earth data. Zoomed-in infrastructure maps (a city, a river, a tunnel) never draw the external boundary, so they carry no map-law risk. Details in section 4.

## 2. Vetted table: map rendering and map data

Licence = the licence named in the LICENSE file fetched 26 Oct 2026 (SPDX name is my reading of the file's text). Stars and last push from the ungh.cc mirror, 26 Oct 2026.

| Name | URL | What it gives us | Licence (file read) | Stars / last push | How it plugs into HyperFrames | Risks |
|---|---|---|---|---|---|---|
| D3 | github.com/d3/d3 | Scales, shapes, interpolators, selections; the base for SVG maps and charts | ISC-style ("Copyright 2010-2023 Mike Bostock ... with or without fee") | 113,802 / 2026-10-21 | Build SVG in a script, then tween parameters with one paused GSAP timeline | None found; large API, learn only the parts we need |
| d3-geo | github.com/d3/d3-geo | Projections (Mercator, orthographic globe, conic), `geoPath`, graticules, `geoInterpolate` for routes | ISC-style (Mike Bostock) | 1,114 / 2024-06-28 | Pure SVG, no network, no GPU; seek a timeline that rotates or zooms the projection | Stable library, last push 2024; cannot draw street-level detail |
| d3-geo-projection | github.com/d3/d3-geo-projection | Extra projections (Robinson, Natural Earth, etc.) | ISC-style (Mike Bostock) | 1,155 / 2023-07-12 | Same as d3-geo | Last push 2023 |
| TopoJSON + world-atlas | github.com/topojson/topojson, github.com/topojson/world-atlas | Compact world land and country shapes (world-atlas is Natural Earth 4.1.0 as TopoJSON) | topojson BSD-3 (Michael Bostock); world-atlas ISC-style | topojson 4,906 / 2024-09-20; world-atlas stars not retrieved | Load the JSON as a local file, convert with `topojson-client` | Inherits Natural Earth default (de facto) boundaries, so India's outline is not SoI-conformant |
| Natural Earth (vector) | github.com/nvkelso/natural-earth-vector, naturalearthdata.com | Public-domain countries, states, rivers, coastline, lakes, populated places at 1:10m, 1:50m, 1:110m | Public domain ("Everything here is public domain"; "No permission is needed ... Crediting the authors is unnecessary") | 2,262 / 2024-04-22 (changelog top entry 5.2.0 dated 2022-06-02; site lists countries file 5.1.1) | Convert with Mapshaper to GeoJSON/TopoJSON, draw with d3-geo | Default boundaries are "de facto", not India's legal view. A 10m India point-of-view file exists (`ne_10m_admin_0_countries_ind.zip`, 4.9 MB, HTTP 200 on 26 Oct 2026), but it is NOT checked against SoI, so do not treat it as compliant |
| geoBoundaries | github.com/wmgeolab/geoBoundaries, geoboundaries.org | Admin level 0 to 3 boundaries for most countries, good for non-India countries | Repo LICENSE: code and derivative works CC BY 4.0 (full CC BY text included). Per-country source licences live in the data metadata and were NOT checked | 426 / 2026-04-15 | Download GeoJSON, simplify in Mapshaper, draw in D3 | Release types and per-country licences unread; India boundary not SoI-checked |
| DataMeet Maps (India) | github.com/datameet/maps, projects.datameet.org/maps | Community India states, districts, constituencies, municipalities, villages | Repo LICENSE is MIT (DataMeet India community); README says datasets are CC BY 4.0 "unless explicitly stated" | 487 / 2022-05-11 | Shapefile to GeoJSON with ogr2ogr or Mapshaper | The project page itself says "Data is not perfect there as many errors both in data and boundaries". Last push 2022. Community data, not SoI. Use only for internal (state/district) shapes after a legal check, never for India's external boundary |
| MapLibre GL JS | github.com/maplibre/maplibre-gl-js | Vector-tile map renderer in WebGL; camera moves (`jumpTo`, `flyTo`), 3D terrain, styles | BSD-3-style (Copyright 2023 MapLibre contributors) | 11,944 / 2026-10-26 | Needs a `hf-seek` listener that calls `jumpTo` then waits for the map to be idle; see section 6 | WebGL in headless Chrome and async tile loading, both untested by us; no ready-made HyperFrames adapter |
| PMTiles | github.com/protomaps/PMTiles | Single-file tile archive; static hosting, no server; MapLibre can read it | BSD-3 for the reference code; spec public domain/CC0; "Sample tilesets ... subject to their own license terms" | 3,099 / 2026-09-16 | Keep a regional `.pmtiles` file beside the composition so render needs no live network | Serving range requests from `file://` in the renderer is untested; check in the spike |
| Protomaps basemaps | github.com/protomaps/basemaps | Basemap styles and the tile-generation profile for OSM data | Code BSD-3; visual design CC0; tile schema from Tilezen | 768 / 2026-09-11 | Style for MapLibre over our PMTiles | Data under it is OSM (ODbL, attribution needed) |
| OpenMapTiles | github.com/openmaptiles/openmaptiles | Vector tile schema used by many free styles | Code BSD-3; design CC BY 4.0 "need to visibly credit OpenMapTiles.org" plus OSM | 3,208 / 2026-07-29 | Only if we use a style or tiles built on this schema | Credit requirement; MapTiler may grant paid exceptions |
| OpenFreeMap | github.com/hyperknot/openfreemap, openfreemap.org | Free public vector tiles and styles, "no limits on the number of map views", no keys | MIT (Zsolt Ero); data OSM; schema OpenMapTiles (credits above) | 6,280 / 2026-10-26 | MapLibre style URL, or use the weekly planet download | Terms (read 26 Oct 2026): "Don't collect data from the service in automated ways, except for offline downloads" of at most 3,000 tiles or 50 MB each, 4 parallel requests, unique User-Agent; "no warranties"; may stop any time. A render farm would be automated collection, so prefer our own PMTiles |
| OSM data and Overpass | openstreetmap.org/copyright, github.com/drolbr/Overpass-API | Roads, rail, rivers, buildings for any place | Data ODbL (attribution plus say it is ODbL); Overpass server code AGPL-3.0 | Overpass-API 937 / 2026-02-19 | Query once, save GeoJSON in the repo, draw with D3 | Public Overpass instance guideline: about 10,000 requests and 1 GB a day, HTTP 429 when limited. ODbL share-alike applies to a published database, not to a video, but keep the credit in description and end card. The page does not state exact wording for video |
| Planetiler / tilemaker | github.com/onthegomap/planetiler, github.com/systemed/tilemaker | Build our own regional vector tiles from an OSM extract | Planetiler Apache-2.0; tilemaker FTWPL ("DO WHAT THE ... YOU WANT TO") | Planetiler 2,232 / 2026-10-26; tilemaker 1,911 / 2026-10-21 | Offline step that makes the `.pmtiles` | Needs Java (Planetiler); not tested on Windows |
| Mapshaper | github.com/mbloch/mapshaper | Simplify, clip, dissolve, convert Shapefile/GeoJSON/TopoJSON, command line | MPL-2.0 (file-level copyleft; fine as a CLI tool) | 4,195 / 2026-10-23 | Prep step: shrink big boundary files before D3 draws them | None for our use |
| Turf.js | github.com/Turfjs/turf | Geometry maths in JS (buffer, along, distance, bearing) | MIT (Morgan Herlocker) | 10,526 / 2026-10-26 | Route lengths and points along a path for animated trackers | None found |
| deck.gl | github.com/visgl/deck.gl | WebGL layers: arcs, trips, heatmaps, on top of MapLibre | MIT-style (Vis.gl contributors) | 14,704 / 2026-10-26 | Optional later add-on for arc or trip animations | Another WebGL layer to make deterministic |
| kepler.gl | github.com/keplergl/kepler.gl | Point-and-click geospatial data exploration | MIT-style (kepler.gl contributors) | 12,065 / 2026-10-26 | Use to explore a dataset by eye, not to render video | Not a render engine |
| Leaflet | github.com/Leaflet/Leaflet | Light interactive raster-tile maps | BSD-2-Clause (Volodymyr Agafonkin) | 45,783 / 2026-10-26 | Poor fit: DOM markers and raster tiles, weak for cinematic camera | Raster tiles imply tile-server terms |
| CesiumJS | github.com/CesiumGS/cesium | 3D globe and terrain | Apache-2.0 (Copyright 2011-2026 CesiumJS Contributors) | 15,882 / 2026-10-26 | Skip | Cesium ion free tier is "Personal and non-commercial use" (pricing page read 26 Oct 2026); we also ruled out Google tiles |
| Mapbox GL JS | github.com/mapbox/mapbox-gl-js | Do not use | Proprietary: "licensed under the Mapbox TOS for use only with the relevant Mapbox product(s)" | 12,454 / 2026-10-26 | Skip | MapLibre is the open fork; do not mix up tutorials |

## 3. Vetted table: data animation, charts and explainer animation

| Name | URL | What it gives us | Licence (file read) | Stars / last push | How it plugs into HyperFrames | Risks |
|---|---|---|---|---|---|---|
| Observable Plot | github.com/observablehq/plot | Short code for clean SVG charts and some maps | ISC-style (Observable, Inc.) | 5,413 / 2026-09-01 | Render SVG once, animate marks with GSAP | Static output; animation is ours to write |
| Observable Framework | github.com/observablehq/framework | Static site generator for data apps | ISC-style (Observable, Inc.) | 3,669 / 2026-05-15 | Not needed for video | None |
| Vega-Lite | github.com/vega/vega-lite | Declarative charts from JSON | BSD-3 (University of Washington IDL) | 5,530 / 2026-10-21 | Agent-friendly spec to SVG | Less control over motion than D3 |
| Chart.js | github.com/chartjs/Chart.js | Canvas charts with built-in animation | MIT (Chart.js Contributors) | 67,760 / 2026-10-23 | Canvas animation runs on wall-clock time; would need `animation: false` and manual updates per seek | Extra work to make seek-safe |
| Apache ECharts | github.com/apache/echarts | Large chart library with maps and race-style charts | Apache-2.0 | 67,601 / 2026-10-13 | Same seek issue; backup for complex charts | Big bundle |
| RAWGraphs | github.com/rawgraphs/rawgraphs-app | Browser tool that exports vector charts | Apache-2.0 | 9,045 / 2026-10-08 | Export SVG, then animate in GSAP | Manual export step |
| bar_chart_race (Python) | github.com/dexplo/bar_chart_race | Bar chart race videos from a table | MIT (dexplo) | 1,454 / 2024-06-27 | Could output a clip, but D3 race in SVG is better for our pipeline | Last push 2024-06; matplotlib look |
| AntV Infographic | github.com/antvis/Infographic | Framework that renders infographics from templates, aimed at AI-written specs | MIT (Copyright 2025 AntV) | 7,043 / 2026-10-20 | Candidate for stat cards and timelines; render engine details NOT read | Young project (copyright 2025); needs a spike |
| Manim Community | github.com/ManimCommunity/manim | Maths and diagram animation in Python | MIT (3Blue1Brown LLC, plus LICENSE.community) | 41,887 / 2026-10-26; pyproject version 0.22.0, Python 3.11 or newer | Render a transparent clip, drop it into HyperFrames as a video layer | Windows install page not read; heavy for simple maps |
| Motion Canvas | github.com/motion-canvas/motion-canvas | Code-driven 2D animation with an editor | MIT (motion-canvas) | 19,489 / 2026-07-02 | Docs say rendering happens through the in-browser editor to an image sequence; no headless option documented | We already have HyperFrames; skip |
| Lottie (lottie-web) | github.com/airbnb/lottie-web | Plays After Effects animations on web | MIT (Bodymovin) | 32,282 / 2025-09-01 | HyperFrames has a Lottie adapter (`adapters/lottie.md` in our video-kit skills) | Last push 13 months ago |
| Rive runtime | github.com/rive-app/rive-wasm | Interactive vector animation runtime | MIT (Rive) | 1,016 / 2026-10-26 | Possible for icons; the Rive editor is a separate product, its terms not read | Low priority |
| three.js | github.com/mrdoob/three.js | 3D globe, terrain meshes | MIT (three.js authors) | 116,991 / 2026-10-26 | HyperFrames has a Three adapter: listen for `hf-seek`, render that time, hold setup in `window.__hf.buildReady` (our `adapters/three.md`) | Needs textures local and loaded before seek |
| GSAP | github.com/greensock/GSAP | Timeline and tweens (already our engine) | No LICENSE file at repo root. `package.json` says "Standard 'no charge' license"; README says "100% FREE ... even for commercial use" (Webflow-backed). The standard-license page itself could not be read | 29,772 / 2026-04-13 | Already in use | Not an OSI open-source licence; already a standing dependency, so note only |
| HyperFrames | github.com/heygen-com/hyperframes | Our renderer | Apache-2.0 | 72,930 / 2026-10-26 | n/a | Its README lists a `data-chart` block in its catalog; check our `hyperframes-registry` skill before writing chart scenes |
| Playwright | github.com/microsoft/playwright | Headless capture and test runs | Apache-2.0 | 98,574 / 2026-10-26 | Spike harness for MapLibre | None |

Not open source and not recommended: **Datawrapper** (its terms page, read 26 Oct 2026, says nothing about commercial use of free-plan charts, video use or export, and the free service "may be changed or cancelled"; ask support before relying on it) and **Flourish** (not read). Reuters' own team publishes Datawrapper charts at scale (secondary source, Online Journalism Blog), but that is a paid newsroom setup, not our case.

## 4. India: the map-law rule and the data we can use

What is already in the repo: `research/niche/topics-2026-10/india-world.md` records the Criminal Law Amendment Act 1961, s.2(2), which makes publishing an India map that does not match Survey of India maps punishable with up to 6 months' prison or a fine, on government complaint only. I did not re-verify that statute text in this task.

What I added (26 Oct 2026, all secondary or partial, official text not read):
- The OpenStreetMap wiki page on Indian government data says: "For political maps of India, the external boundary must match the ones published by Survey of India", and quotes SoI usage guidelines: "SoI published maps or SoI digital boundary data are the standard to be used." The official DST 2021 guideline text was not retrieved (dst.gov.in page returned empty; Khaitan summary does not mention the boundary rule).
- The 2021 Guidelines (DST, 15 Feb 2021) liberalised acquiring and producing geospatial data for Indian entities, and the National Geospatial Policy 2022 followed (secondary sources: Khaitan, DST news page, UPSC summaries). Foreign entities still need licensing. Accuracy thresholds apply to fine-scale data. Neither changes the boundary rule for political maps, as far as the sources say.
- SoI's "Outline Maps of India" page (read 26 Oct 2026) offers free downloads of outline maps with state boundaries and a zipped "International boundary vector data (Outline of India)", "generalized at 1:16m scale". The page shows no reproduction terms; its footer links to a Copyright Policy and Terms that I did not read. Footer text says "All rights reserved". So **using SoI files in a monetised video needs a terms check or a written request to SoI before we rely on them.**

Practical rule for the pipeline (my recommendation):
1. One file, `data/india-outline-soi.geojson`, built from the SoI outline vector. Every national map imports it. No other source may draw India's external boundary.
2. Neighbouring countries come from Natural Earth or geoBoundaries and are clipped to sit outside the SoI outline.
3. Internal state and district lines: SoI state boundaries first; DataMeet or geoBoundaries only after a spot check against SoI, because DataMeet says its own data has "many errors".
4. Prefer shots that never need the external boundary: city, river, tunnel, port, rail corridor. These carry no map-law exposure.
5. Add "Map not to scale; boundary as per Survey of India" to the end card of national-map videos (wording is my suggestion, to be checked by whoever reviews the legal risk).

India open data portals:
| Source | What it gives | Terms found | Verdict |
|---|---|---|---|
| data.gov.in | Government datasets | GODL-India: worldwide, royalty-free, commercial and non-commercial, adapt and publish, credit provider, source and licence with a link (OSM wiki quotes the gazette text; the data.gov.in licence page returned HTTP 503). Excludes things like trademarks, military insignia, and RTI s.8 data | Usable with credit; check each dataset's own notice |
| Bhuvan (ISRO/NRSC) | IRS imagery, thematic layers, terrain | Terms (read 26 Oct 2026): "provided for viewing purposes only", no copying, modifying or "derivative works" without written authorisation, no bulk downloads | Do not use for video |
| India WRIS | Rivers, basins, reservoirs, groundwater | Site returned HTTP 503; terms not read | Unknown; revisit |
| MoSPI | National statistics | Policy page returned HTTP 503; terms not read | Unknown; revisit |
| RBI DBIE | Banking and macro series | Page returned almost no text; terms not read | Unknown; revisit |

## 5. Facts, data and media sources (licence status)

| Source | Reuse status found (26 Oct 2026) | Use for the channel |
|---|---|---|
| Our World in Data (data and charts) | Charts with the CC BY stamp: "use, reproduce, and distribute ... provided you cite us"; data OWID produced is CC BY; "Most of the data ... comes from third-party providers", so check each provider; credit both OWID and the provider | Yes for OWID-made charts and data, with the provider check. Do not copy the Grapher code |
| World Bank Open Data | CC BY 4.0 is the default for World Bank-produced open datasets, commercial use allowed with attribution; microdata and third-party sets carry other licences | Yes, check the label on each dataset |
| Wikidata | Structured data is CC0 | Yes for facts, coordinates, dates |
| Wikimedia Commons | Per-file licence; credit the creator, not the uploader; check trademark and personality rights | Yes, file by file, log the licence |
| NASA imagery | "generally are not subject to copyright in the United States" but logos excluded; commercial use must not imply endorsement; identifiable people need permission; third-party material excluded | Yes with credit, no logos in thumbnails |
| Copernicus Sentinel data | Free access; credit "Copernicus Sentinel data [Year]", or "Contains modified Copernicus Sentinel data [Year]" if altered | Yes |
| Terrain tiles on AWS (Mapzen/Joerd) | Bucket `elevation-tiles-prod`, anonymous listing; attribution text is required per source (SRTM and 3DEP "courtesy of the U.S. Geological Survey"). Joerd repo last push 2021-03-22 | Yes for hillshade or 3D terrain, with the attribution block |
| NASA Worldview | App code under NASA Open Source Agreement 1.3 (stars 1,950, last push 2026-10-26); imagery follows NASA rules above | Browse for imagery, not for code reuse |
| IMF | Statistical data may be copied and published, but "For any potential commercial reuse of IMF Data, email copyright@imf.org"; publications are "personal, noncommercial usage only" | Ask permission first; otherwise skip |
| UN site content | "personal, non-commercial use, without any right to resell or redistribute" ; dataset-specific terms may differ | Skip unless a dataset states otherwise |

## 6. Recommended stack (8 items) with integration plans

Rule for all: HyperFrames renders frame by frame from a paused timeline, so nothing may depend on wall-clock time or live network. Our own docs say the same for 3D: "Render from HyperFrames time, not wall-clock time", listen for `hf-seek`, "Load ... assets ... before render-critical seeking", and hold slow setup with `window.__hf.buildReady` (video-kit `hyperframes-animation/adapters/three.md`). Previews at 540x960 first.

1. **D3 (d3-geo, d3-scale, d3-shape, d3-interpolate) as the default map and chart engine.**
   - Draw the projection and paths as SVG inside the composition from local GeoJSON/TopoJSON; no fetch at seek time.
   - Put projection rotation, scale, route progress and highlight opacity on one paused GSAP timeline; use `geoInterpolate` and stroke-dash for moving routes.
   - Check with `npx hyperframes check` and `snapshot --at` at first, mid and final frames.
2. **Map data pack: Natural Earth + world-atlas, geoBoundaries, and the single SoI India outline (section 4).**
   - Fetch once, convert and simplify with Mapshaper, commit the small files under `data/`.
   - Keep a `SOURCES.md` ledger with licence and credit line per file.
   - Block any other file from drawing India's external boundary.
3. **MapLibre GL JS over our own PMTiles (Protomaps basemap style, or OpenFreeMap style over a downloaded extract) for street-level and terrain shots.**
   - Spike (about one hour, 540x960): Playwright or `hyperframes preview`, one scene that calls `map.jumpTo` from an `hf-seek` listener and resolves only when the map reports it is idle; register the first load on `window.__hf.buildReady`.
   - Test three unknowns: WebGL works in the render browser (the CLI has a `--browser-gpu` flag), PMTiles range requests work from the project folder, and frames are identical across two renders.
   - If any fails, fall back to a pre-rendered image sequence or to D3 only.
4. **Prep toolchain: Mapshaper, Turf, Planetiler or tilemaker, PMTiles CLI.**
   - Planetiler/tilemaker builds a regional `.pmtiles` from an OSM extract; Mapshaper simplifies shapes; Turf computes route lengths and points along lines.
   - All offline, run once per topic, outputs committed or stored under `data/`.
   - Windows: Mapshaper and Turf are Node (fine); Planetiler needs Java; run the heavy build on Ishan's PC or in the cloud box and keep only the output.
5. **Charts: Observable Plot (SVG) with D3; ECharts as backup.**
   - Make the chart as SVG, then reveal marks with GSAP (bar growth, line draw, counter tween).
   - Check the `data-chart` block in the HyperFrames registry (listed in its README) before writing a custom one.
   - Leave Chart.js and ECharts animation off; drive state from the timeline.
6. **three.js globe or terrain (optional, second wave).**
   - Texture: Natural Earth raster or NASA imagery; elevation: Terrarium tiles from the AWS bucket (decode as red x 256 + green + blue / 256 minus 32768).
   - Follow `adapters/three.md`: `hf-seek` listener, local textures, `buildReady` for heavy mesh builds.
   - Use `--ghost` in `keyframes` to prove WebGL motion.
7. **Manim Community (optional) for diagram-heavy explainers.**
   - Render a short clip with a transparent background; import as a video layer.
   - Only when a concept needs maths or geometry that SVG makes slow to build.
   - Install on a machine with Python 3.11 or newer; the Windows install page was not readable, so test first.
8. **Facts layer with a source ledger: OWID, World Bank, Wikidata, Commons, NASA, Copernicus.**
   - Every number on screen gets a row: figure, source, URL, licence, date fetched, credit line.
   - Credits go in the description and the end card (OSM, OpenMapTiles if used, Natural Earth optional, Copernicus, USGS, OWID plus provider).
   - IMF, UN and Bhuvan stay out until permission or terms say otherwise.

Left out on purpose: Cesium (non-commercial free tier), Mapbox (proprietary), Leaflet (raster tiles, weak camera), kepler.gl (exploration only), deck.gl (revisit once the MapLibre spike passes), Motion Canvas (editor-driven), owid-grapher (not free to reuse), Datawrapper/Flourish (not open, terms unclear).

## 7. Five websites for inspiration (learn from, never copy)

| Site | Checked | What to learn |
|---|---|---|
| The Pudding, pudding.cool | Read 26 Oct 2026: calls itself a digital publication of visual data stories; numbered stories #226 down to #200, with filters including Video and Audio; recent titles include "kevin bacon" (Oct 2026) and "english vocab lists" (Jul 2026) | One question per story, one clear visual device per question; turn a dry dataset into a human hook |
| Information is Beautiful, informationisbeautiful.net | Read 26 Oct 2026: "Distilling the world's data, information and knowledge into beautiful infographics and visualizations"; categories include Dataviz & Design, Science & Health | Dense but readable layouts; how to keep a source line and a "how to read this" cue on every graphic |
| Reuters Graphics, graphics.reuters.com | Site itself could not be fetched here. Existence and approach confirmed only by secondary coverage (Design Week; Online Journalism Blog; Datawrapper blog): a graphics desk of designers, coders and cartographers making maps and charts under deadline | Newsroom discipline: a plain title that states the finding, annotated maps, a visible source and date |
| Observable D3 gallery, observablehq.com/@d3/gallery | Page returned HTTP 429; a search listing showed the collection with 147 entries, including world choropleth, bivariate choropleth, versor dragging and orthographic globe notebooks | Working code for every map and chart type we plan to build in D3; read the code, then write our own |
| Kontinentalist, kontinentalist.com | Read 26 Oct 2026: Singapore-based, "We tell data-driven stories about Asia"; part of Potato Productions | Closest regional match: Asia-focused data stories, a model for an India-and-neighbours angle |

Also useful: Our World in Data (chart design plus the reuse rules above). Could not be read this session: FlowingData and Visual Capitalist (both HTTP 403).

## 8. What this means for Ishan

- You can start storyboarding now. The visual language (a clean map, one highlighted region or line, a number counting up, a source line) is buildable with D3 and GSAP in our existing HyperFrames setup, with no paid tool and no licence blocker.
- The one real fork is street-level maps. They look best with MapLibre, but we have not proved it renders in our pipeline. Approve a one-hour spike before promising that look in a storyboard; until then storyboard national, state and route maps in D3.
- The legal check that matters most is not a software licence. It is India's map law. Decide now whether to (a) ask Survey of India for written reproduction terms for its outline file, and (b) keep early episodes at city or corridor scale where the external boundary never appears. I recommend both.
- Three well-known names are traps for a monetised channel: OWID's code, IMF and UN data, and Bhuvan imagery. The data layer above avoids them.
- Nothing here costs money. Planetiler needs Java and Manim needs Python 3.11 or newer on your Windows PC if you choose to use them; none is needed for the first episode.

## 9. Gaps

- Official DST/SoI text of the external-boundary rule, SoI reproduction terms, and the 1961 Act text were not read in this task (secondary sources only).
- Not read (HTTP 503 or empty): data.gov.in licence page, India WRIS, MoSPI, RBI DBIE, GSAP standard-license page, Manim Windows install page, FlowingData, Visual Capitalist, graphics.reuters.com, Flourish.
- geoBoundaries per-country licences and release types not checked; Natural Earth India point-of-view file not compared with SoI.
- OSM attribution wording for video was not stated on the copyright page; confirm on the Attribution Guidelines page.
- Stars and last push come from a third-party mirror, not GitHub itself; last push is not the same as last release.
- MapLibre-in-HyperFrames, PMTiles from the project folder, and Planetiler on Windows are untested.

## 10. Sources (all read 26 Oct 2026 unless marked)

LICENSE files, raw.githubusercontent.com: maplibre/maplibre-gl-js (main/LICENSE.txt), d3/d3, d3/d3-geo, d3/d3-geo-projection, topojson/topojson (LICENSE.md), topojson/world-atlas, Leaflet/Leaflet, visgl/deck.gl, keplergl/kepler.gl, CesiumGS/cesium (LICENSE.md), nvkelso/natural-earth-vector (LICENSE.md), protomaps/PMTiles, protomaps/basemaps (LICENSE.md), openmaptiles/openmaptiles (LICENSE.md), wmgeolab/geoBoundaries, datameet/maps, hyperknot/openfreemap (LICENSE.md and README.md), observablehq/plot, observablehq/framework, chartjs/Chart.js (LICENSE.md), apache/echarts, vega/vega-lite, rawgraphs/rawgraphs-app, dexplo/bar_chart_race, antvis/Infographic, ManimCommunity/manim (LICENSE and pyproject.toml), motion-canvas/motion-canvas, airbnb/lottie-web (LICENSE.md), rive-app/rive-wasm, mrdoob/three.js (dev/LICENSE), mbloch/mapshaper, Turfjs/turf, onthegomap/planetiler, systemed/tilemaker (LICENCE.txt), drolbr/Overpass-API (COPYING), owid/owid-grapher (LICENSE.md), nasa-gibs/worldview (LICENSE.md), heygen-com/hyperframes (README.md and LICENSE), mapbox/mapbox-gl-js (LICENSE.txt), greensock/GSAP (README.md, package.json), tilezen/joerd (docs/attribution.md), microsoft/playwright.
Stars and last push: https://ungh.cc/repos/<owner>/<repo> (mirror of the GitHub API).
Terms and policy pages: operations.osmfoundation.org/policies/tiles/ ; openstreetmap.org/copyright ; openfreemap.org/tos/ ; naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/ ; naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_admin_0_countries_ind.zip (HTTP header check) ; projects.datameet.org/maps/ ; surveyofindia.gov.in/pages/outline-maps-of-india ; wiki.openstreetmap.org/wiki/India/Government_of_India ; wiki.openstreetmap.org/wiki/Open_Geospatial_Data_from_Government_of_India ; khaitanco.com (New Guidelines on Liberalisation of Acquisition and Production of Geospatial Data) ; dst.gov.in (National Geospatial Policy 2022, page returned no text; used only through search summaries) ; bhuvan.nrsc.gov.in ; datacatalog.worldbank.org/public-licenses ; ourworldindata.org/faqs ; imf.org/en/About/copyright-and-terms ; un.org/en/about-us/terms-of-use ; wikidata.org/wiki/Wikidata:Licensing ; commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia ; nasa.gov/nasa-brand-center/images-and-media/ ; ads.atmosphere.copernicus.eu/licences/ec-sentinel ; registry.opendata.aws/terrain-tiles (via search) ; dev.overpass-api.de/overpass-doc/en/preface/commons.html ; cesium.com/platform/cesium-ion/pricing/ ; datawrapper.de/terms ; motioncanvas.io/docs/rendering/ ; maplibre.org/maplibre-gl-js/docs/.
Inspiration sites: pudding.cool ; informationisbeautiful.net ; kontinentalist.com ; observablehq.com/collection/@d3/gallery (search listing) ; Reuters Graphics via designweek.co.uk, onlinejournalismblog.com, datawrapper.de/blog/reuters-jon-mcclure-ben-welsh (search results only).
Repo files used for the HyperFrames integration notes: `plugins/video-kit/skills/hyperframes-animation/adapters/three.md`, `plugins/video-kit/skills/hyperframes-keyframes/SKILL.md`, `plugins/video-kit/skills/hyperframes-cli/references/preview-render.md`, `research/niche/topics-2026-10/india-world.md`.
