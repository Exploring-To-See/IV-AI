# Nightwatch Search lab: research (6 Dec 2026)

Goal: make Search the show-off view, and still useful. Three opposite directions are built at `/lab/atlas`, `/lab/wall` and `/lab/radar` (code in `apps/nightwatch/components/lab/`).

## The three directions
| | Idea | Feels like | Best for |
|---|---|---|---|
| A Atlas | India at night from space (NASA city lights on a 3D globe). Tap a city: the camera flies in and tilts to street level; tap a night: card and Book. | Radio Garden, Google Earth | "Where is it happening?" The wow moment |
| B Wall | An endless poster wall you fling around; it leans with speed; search lights up the matches. | Codrops infinite canvas | Browsing by look, no goal |
| C Radar | Tonight as a clock (4 PM to 4 AM), each ring a city; a sweep flashes the nights; drag the hand to scrub time. | earth.nullschool, a club radar | "What starts at 11?" |

Recommendation: A as the Search view, with C's time dial as its filter.

## Stack used (all free, no keys)
- MapLibre GL JS 6.21.0 (BSD-3): globe, camera flights.
- OpenFreeMap dark tiles: free, no key, as-is terms. Backstop: self-host a Protomaps PMTiles India extract.
- NASA GIBS VIIRS Black Marble: night lights, max zoom 8, CC0, credited on the map.

## "The Google Maps engineer"
Not verified. The likely projects are OpenFreeMap (Zsolt Ero), Protomaps (Brandon Liu) and VersaTiles (Michael Kreil). None is confirmed as ex-Google. If Ishan finds the link, run it through `link-learn`.

## Other options looked at
- deck.gl 9.4.2 (MIT): arcs, heatmaps, 3D columns on MapLibre. Next step for Atlas ("crowd pulse" columns).
- globe.gl 2.46.2 (MIT): a quick three.js globe; less map detail.
- CesiumJS 1.148.1: real 3D terrain, but needs an ion token.
- Sentinel-2 cloudless (EOX): daytime satellite, non-commercial licence only, so not used.
- three.js 0.187 (WebGPU renderer), R3F 9.8.2, OGL 1.0.11: for a WebGL version of Wall.
- GSAP 3.15.1 (free), Motion 15.0.1, Lenis 1.3.30: motion.

## New web platform features worth using
- Scroll-driven animations: Baseline (Firefox 159).
- Cross-document view transitions and anchor positioning: Interop 2026 areas.
- CSS `random()` (Chrome 156), `progress()`, `text-box-trim`.
- WebGPU in all major browsers.

## Keep improving (check monthly)
web.dev "New to the web platform" · MDN Firefox release notes · Interop dashboard · MapLibre and deck.gl releases · Codrops · Awwwards Site of the Day · three.js forum (WebGPU) · Protomaps blog. Log each change in `docs/STATUS.md`.
