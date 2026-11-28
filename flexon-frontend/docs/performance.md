# Performance (hardening, phase 10)

Budget, what was measured, what changed and what is left. Every number here was measured in this pass unless the row says otherwise.

## Budget

The first load of the home route `/` should be about **620 KB of gzipped JavaScript** or less: the scripts its HTML loads before anything else. The brief's starting figure was 888 KB.

## How it was measured

- **First-load JavaScript:** the `<script src>` tags of the exported `index.html`, each file compressed with gzip level 9 and brotli quality 11 (a small Node script in the pass's scratch folder; not part of the repository). KiB = 1,024 bytes.
- **Builds:** "before" is commit d72d873, the last commit before the hardening work, exported from a clean copy (`git archive`) with a hard-linked copy of the same `node_modules`. A first attempt with a symlinked `node_modules` gave a broken export (Tailwind unprocessed, unstyled pages), and its numbers were thrown away. "now" is this working tree. Both use the mock adapter (what e2e and the demo use) and the Supabase adapter (what production ships). Both ran `npm run build:web`.
- **LCP, TBT, CLS:** Playwright's Chromium with CDP throttling: 4x CPU slowdown, and Fast 3G as Chrome DevTools and Puppeteer define it (562.5 ms latency, 1.44 Mbit/s down, 675 kbit/s up). 390x844 mobile viewport, DPR 2, cache off, service worker blocked, so every load is cold. Served by `scripts/serve-dist.mjs` behind a gzip level 6 proxy, because nginx compresses and `serve-dist` does not. LCP and CLS come from `PerformanceObserver`. TBT is the sum over long tasks after FCP of the time past 50 ms, until the main thread has been quiet for 5 s. Each figure is the median of 3 cold loads. The whole set was run twice (round 1, round 2) to show how much it moves. The machine is a shared 4-core container that other agents were also using, so TBT carries noise.

## First-load JavaScript of `/`

| Build | Files | gzip | brotli | Fonts preloaded |
|---|---|---|---|---|
| Before (d72d873), mock | 5 | 868 KiB | 692 KiB | 5 TTF, 404 KiB |
| Before (d72d873), Supabase | 5 | 795 KiB | 634 KiB | 5 TTF, 404 KiB |
| Start of this pass (cd92774: self-hosted WOFF2 subsets, granular chunks, zod with English only), mock | 16 | 773 KiB | n/a | 5 WOFF2, 83 KiB |
| Gesture handler off the web (this pass), mock | 16 | 706 KiB | 575 KiB | 83 KiB |
| **Now: slim Reanimated entry (this pass), mock** | 16 | **681 KiB** | 557 KiB | 83 KiB |
| **Now, Supabase (production)** | 19 | **614 KiB** | 498 KiB | 83 KiB |

What the browser downloaded on a cold load of `/` (encoded bytes, gzip level 6, from the LCP runs below): before, JS 881 KiB, fonts 412 KiB, 1,317 KiB in all. Now, JS 711 KiB, fonts 91 KiB, 827 KiB in all. The before figure matches the brief's 888 KB (881 KiB is about 902 KB).

**Against the budget:** first-load JavaScript is down 187 KiB (22%) in the mock build and 181 KiB (23%) in the Supabase build, and fonts are down from 404 KiB to 83 KiB. The production (Supabase) build is at 614 KiB, inside about 620. The mock build is at 681 KiB, about 60 KiB over. 79 KiB of that is the mock backend and its seed data, which only the mock build carries (see "What is left").

## LCP, TBT and CLS at 390 (Fast 3G, 4x CPU)

| Route | Build | Round | Load event | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | before | 1 | 9,118 ms | 1,652 ms | 1,652 ms | 2,005 ms | 0.420 |
| `/` | before | 2 | 8,998 ms | 1,652 ms | 1,652 ms | 1,650 ms | 0.420 |
| `/` | now | 1 | 6,204 ms | 1,624 ms | 1,624 ms | 1,324 ms | 0.420 |
| `/` | now | 2 | 6,273 ms | 1,612 ms | 1,612 ms | 1,412 ms | 0.420 |
| `/play` | before | 1 | 9,103 ms | 1,580 ms | 11,752 ms | 2,598 ms | 0.052 |
| `/play` | before | 2 | 9,090 ms | 1,572 ms | 11,920 ms | 2,530 ms | 0.052 |
| `/play` | now | 1 | 6,244 ms | 1,584 ms | 8,360 ms | 1,781 ms | 0.052 |
| `/play` | now | 2 | 6,242 ms | 1,576 ms | 8,224 ms | 1,477 ms | 0.052 |

Mock builds (the demo is what is deployed for review today). Reading the numbers:
- The load event comes about 2.9 s sooner on both routes (about 9.1 s to about 6.2 s): about 490 KiB less to download.
- On `/`, LCP is the first paint of the static HTML in both builds (about 1.6 s), so it did not change.
- On `/play`, LCP moved from about 11.8 s to about 8.3 s. The LCP element there is drawn after hydration and the first data read, so the JavaScript still sets it.
- TBT fell from about 1.7 to 2.0 s to about 1.3 to 1.4 s on `/`, and from about 2.5 to 2.6 s to about 1.5 to 1.8 s on `/play`. It is still high: hydration and first render on a 4x slower CPU. Treat these as rough; the machine was shared.
- CLS on `/` is 0.42 in both builds. The one shift is at hydration: the "on now" band's placeholder is 420 px tall at 390 (`HomeScreen.tsx`, the `holding` view), and the hero, the on-court strip and the open entries that replace it are taller, so the pillars below drop out of view. A placeholder as tall as the real band would remove most of it. Not changed here: `/` is being redesigned by another agent, and the band's height depends on the data.

## What changed

| Change | Effect on `/`, mock, gzip | Files |
|---|---|---|
| Fonts: WOFF2 subsets in place of the package TTFs on the web (previous pass) | Fonts 404 KiB to 83 KiB | `assets/fonts/`, `src/theme/fontFiles*.ts`, `src/theme/fonts.ts` |
| Granular chunks: `experiments.chunking.mode: granular` (previous pass) | The 5 scripts of `/` (3.6 MiB raw) become 16 smaller shared chunks | `app.json` |
| zod's error-message locales: English only (previous pass) | About 290 KB of minified JS out of every bundle (the previous pass's figure) | `metro.config.js`, `scripts/metro/zod-locales-en.js` |
| Memoised live cards and rally rows (previous pass) | Render work only, no bytes | `src/features/play/shared/cards.tsx`, `src/ui/RallyFeedRow.tsx` |
| **Gesture handler not on the web** (this pass). Nothing in the web app uses a gesture-handler gesture; its root view was the only import. The web gets a plain view, iOS and Android keep the real root | 773 to 706 KiB (-67) | `src/ui/GestureRoot.tsx`, `src/ui/GestureRoot.web.tsx`, `app/_layout.tsx` |
| **Slim Reanimated entry on the web** (this pass). The package index is marked as having side effects, so the bundler kept every export (layout-animation presets, sensors, screen transitions). On the web, imports from `src/` and `app/` resolve to a file that re-exports only the six names the code uses, after the same start-up as the index. Native builds and other packages still use the package index | 706 to 681 KiB (-25) | `scripts/metro/reanimated-web.js`, `metro.config.js` |

The slim entry imports the package's internal files by path (`lib/module/...`). Check it after any Reanimated upgrade. A name used in `src` but missing from the entry fails at import time in the web build. All of it is covered by `npm run verify` and the e2e suite.

## What is left (first load of `/`, now, mock; each part gzipped on its own)

| Part | gzip | What could be done |
|---|---|---|
| The web app's own code (`src/`) | 166 KiB | 79 KiB of it is the mock backend and seed (`src/api`), in the mock build only. Loading the mock adapter with a dynamic `import()` would take it off the first load. That is a `src/api` change for the contract keeper |
| Reanimated (core, CSS animations, web layout animations) | 103 KiB | The web app uses Reanimated only for CSS keyframes and transitions plus one `withTiming`. A web-only animated view built on React Native Web's own `animationKeyframes` style could replace it on the web. That touches about 20 components and their motion, so it needs a design check |
| expo-router | 112 KiB | Mostly its barrel export (tabs, native tabs, link previews, the sitemap). Nothing to trim without deep imports into the router |
| react-native-web | 83 KiB | Platform |
| react-dom | 63 KiB | Platform |
| zod | 55 KiB | The schemas parse every API answer. `zod/mini` would be smaller, but it rewrites every schema |
| react-native-svg, TanStack Query | 15 KiB each | Needed |

Also: TBT (about 1.3 to 1.8 s at 4x CPU) and LCP on `/play` (about 8.3 s on Fast 3G) both come from running the JavaScript before the live view can draw. Less JavaScript on the first load (the mock and Reanimated rows above) is the lever for both.

## The new FLEXON home (D-33, 28 Nov)

The home became the night match broadcast: four businesses, the Serve intro, picture loops and the ticker. Measured the same way as above (first-load JavaScript: the `<script src>` of the exported `index.html`, gzip level 9 and brotli 11; LCP and CLS: 390x844, DPR 2, 4x CPU, Fast 3G, cold, service worker blocked, gzip level 6 proxy, median of 3 cold loads, one round each). "Before" is the working tree just before this change (`dist-home2base*`), "after" is this change (`dist-home2*`, the builds of `DIST_DIR=dist-home2 npm run verify`).

### First-load JavaScript of `/`

| Build | Files | gzip | brotli |
|---|---|---|---|
| Before, Supabase | 19 | 608.9 KiB | 499.8 KiB |
| **After, Supabase (production)** | 18 | **618.6 KiB** | 508.6 KiB |
| Before, mock | 16 | 683.7 KiB | 558.9 KiB |
| After, mock | 15 | 700.2 KiB | 566.9 KiB |

The home's own route chunk grew from 3.5 to 13.9 KiB gzip (the stylesheet, the intro, the tiles, the ticker); the shared chunks moved by under 1 KiB. No animation library was added: the intro and the crawl use the Web Animations API, the flicker is CSS. One intermediate Supabase build of nearly the same code measured 624.6 KiB because its entry chunk came out 5 KiB larger (298.0 against 292.9 KiB); the final build's entry is the same as before, so treat about 5 KiB as build-to-build noise. The production build is inside the budget of about 620 KiB.

Not in the first load: the four stills (539 KiB, loaded as the businesses arrive; PLAY's is also in the static page, below) and the four loops (1.8 MiB, `assets/video/home`), which load only after the intro, only on screen (20% visible), never under reduced motion or Save-Data, never for a Coming soon tile. The service worker no longer precaches `.mp4` files and leaves range requests to the network (a cache cannot store a 206), so the loops cost nothing until they play (`scripts/postexport-pwa.mjs`, `scripts/lib/sw-template.js`).

### LCP and CLS at 390 (mock builds)

| Route | Build | Load event | FCP | LCP | LCP element | CLS |
|---|---|---|---|---|---|---|
| `/` | before | 6,497 ms | 1,596 ms | 1,596 ms | the "FLEXON, the sports ecosystem" heading in the static page | 0.420 |
| `/` | after | 7,244 ms | 1,612 ms | 3,428 ms | PLAY's still in the static page | **0.000** |

- **CLS 0.420 to 0.000.** The first pass (the static export and hydration) is the final layout: the bar, four tile slots and the ticker have their sizes before any data is in, so nothing moves when the businesses and the ticker's facts arrive.
- **LCP.** The new first screen is pictures, which come from `site.getHome` after hydration and the first read: with nothing in the static page, LCP was PLAY's picture at about 11.6 s (median of 3, measured during this change). The static page now draws the shipped PLAY still in the big tile under the unlit arena (96% dark, as the intro's first frame), which brings LCP to about 3.4 s; the tile shows the organiser's picture once the businesses are read. The cost is that still's 103 KiB downloading beside the scripts, which moves the load event by about 0.7 s.
- The intro waits for the businesses, the fonts and the tile pictures (at most 900 ms after the data), then runs about 2.1 s.
