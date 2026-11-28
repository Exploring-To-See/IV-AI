# FLEXON home v4: review demo, round 2 (D-31, for approval under L-16)

Round 2 of the FLEXON home first screen. Ishan picked option A "Serve" from round 1 (`../home-v3/`) and asked for it to be made much better in theme and motion, in the theme **Night match broadcast**: a dark stadium, floodlights switching on over each tile, a light sweep across the type, TV broadcast graphics, still the approved Original+ blue (D-17). This is a review demo, not production code.

## Files
| File | What it is |
|---|---|
| `home-v4.html` | The demo. Inline CSS and JS, no libraries (Web Animations API). Network: the Google Fonts stylesheet (Big Shoulders Display 700/900, Instrument Sans 400/600/700), `photos/*-night.webp` and `loops/*-night-loop.mp4` by relative path. |
| `home-v4-inline.html` | The same page with the stills and loops inlined as base64 (1.7 MB), for the claude.ai artifact host. Built by `build-inline.cjs`; do not edit by hand. |
| `photos/` | The four night stills (copies of `../home-v3/photos/*-night.webp`, so this folder stands alone). |
| `loops/` | `*-night-web.mp4`: the four 5 s loops as delivered (see `loops/SOURCES.md`). `*-night-loop.mp4`: the versions the page plays, made here so they loop without a jump (below). |
| `build-inline.cjs` | Writes `home-v4-inline.html` (re-encodes the loops to 540 px for it with ffmpeg). |
| `shoot.cjs`, `quantise.py` | Screenshots and checks (Playwright, preinstalled), then PNG quantisation. |
| `shots/` | Settled screens, intro frames, every review toggle, states, the enquiry. |

Run from `flexon-frontend`: `node docs/design/directions/home-v4/build-inline.cjs`, `node docs/design/directions/home-v4/shoot.cjs` (add `home-v4-inline.html` to check the inline file without writing shots), then `python3 docs/design/directions/home-v4/quantise.py`.

## What changed from round 1, and why
| Round 1 (A "Serve") | Round 2 | Why |
|---|---|---|
| Mark fades in inside the top bar | A **match-open graphic**: the mark, big, in the middle of a dark arena with a blue backlight; the scorebug strip "THE SPORTS ECOSYSTEM" wipes out under it; a light sweep runs across FLEXON; then the graphic docks into the top bar | The brand moment reads like a broadcaster's match intro, and it lands exactly where the mark lives |
| Tiles fade and scale up where the ball bounces | Every tile starts **unlit**. Each bounce strikes that tile's floodlights (bulbs flash on with a stutter, cones of light, haze, a pool of light on the court), the darkness lifts off the picture, and the panel wipes in like a lower third | The serve still tells "FLEXON serves, each business lands where the ball bounces"; the lights make it a night match |
| One ball | The ball keeps a short **tracking trail** (three fading ghosts) and leaves a ball mark and ring on each court | Broadcast ball-tracking vocabulary, and it makes the path readable at speed |
| Name rises as a block | **Kinetic type**: the letters of each name rise out of a mask one by one, and PLAY catches a **light sweep** (a moving window over a hot copy of the type, plus a streak across its panel) | Toggle (b) compares it with round 1's size |
| Day photos, solid panel with a soft fade | Night stills and **moving loops**; each panel is a **broadcast plate**: solid business colour, lit from above, cut on one edge with a ball-yellow stripe; FLEXON is a channel tag (black on ball yellow) | The text still sits only on a solid panel (contrast holds over any picture); the cut plates and tags are the TV graphics language, shared with the scorebug strip and the ticker |
| Top bar: mark and grey tagline | Mark plus a **scorebug strip** (ball-yellow plate, cut corners) | Same content, broadcast form |
| Nothing below the tiles on the first screen | A **ticker** (crawl) of real seed facts from FLEXON PLAY, with a Pause button | Living detail that carries information |
| Coming soon: greyscale photo | Coming soon: greyscale, **lights off** (grey bulbs, no cones, the tile stays dim, no loop). In the intro its bulbs sputter and fail | The lights now mean status: lit = open or taking enquiries, dark = not open yet |

Kept from round 1: PLAY dominant (left half on desktop, top on phone), the solid colour panel under all text, the statuses, the whole tile as the target, the enquiry band below the fold (unchanged), no role logins on home, the layouts (phone, tablet, desktop by container queries), once per visit, tap or key skips, nothing under reduced motion.

## The intro (D-31's exception to D-19)
About 2 s (the last tile settles at 2.09 s), once per visit (sessionStorage), any tap or key skips to the settled screen (the tap that skips does not also open a tile), none under reduced motion. It waits for the fonts and the four stills (at most 900 ms) before it measures, so every tile has its picture when its lights come on. Web Animations API only, transform and opacity only (the ghost balls carry a static 1 px blur), ease-out `cubic-bezier(.23,1,.32,1)` for everything that enters, ease-in-out `cubic-bezier(.77,0,.175,1)` for on-screen moves (the dock, the sweeps), gravity curves only for the ball. All timings are in one `TM` object in the script.

| Time (ms) | What happens |
|---|---|
| 0 | Dark arena: the tiles are unlit (96% dark), the bar is empty. A court-blue backlight rises behind the centre (0 to 1100). |
| 0 to 260 | The ball of the mark pops in (scale .5 to 1). |
| 80 to 420 | FLEXON rises out of its mask (340). |
| 200 to 460 | The scorebug strip wipes out from the left (260); its words slide in from 290. |
| 400 to 740 | Light sweep across FLEXON (340, ease-in-out). |
| 620 | The serve: a second ball leaves the mark's ball, at its size, with its trail. |
| 640 to 940 | The graphic docks into the top bar (300, ease-in-out); the strip in the middle fades (200); at 940 the real mark takes over and its strip wipes in (260). |
| 880, 1050, 1220, 1390 | The ball bounces once in PLAY, BUILDS, EVENTS, VENUES (in the order the organiser sets). Each bounce: ball squash (60), a ball mark (560) and ring (360) on the court; the tile's bulbs strike one after another 45 ms apart (170 each: on, stutter, on); its cones open from the roof (360, from +40); haze (520) and the pool of light (460) come up; the darkness lifts (600, from +110); the picture settles from 1.08 to 1 (700). |
| bounce +50 to +350 | The ball-yellow stripe draws (300), then the plate wipes in from the left (280, from +90), the chips drop in (220), the FLEXON tag slides (220), the name's letters rise one by one (320 to 380 each, 28 ms apart with bigger type, together without), the line (260) and the pill (240) follow. |
| 1440 to 2000 | PLAY catches the light: a streak across its plate (560, from 1440) and the sweep across the name (480, from 1480). |
| 1440 to 1900 | Day session only: the dark arena gives way to the light canvas (460). In night it is the same dark. |
| 1520 to 1940 | The ticker comes up: its tag slides in (280), the crawl fades in (300), the Pause button (200). |
| 1450 to 1650 | The ball fades out after the last bounce. |

After the intro the loops start, the ticker crawls, the floodlights flicker and the live dot pulses.

## The settled screen
- **Theme.** Night (dark): a near-black arena (`#06080C`) with black bar and ticker. Day (light): the same broadcast feeds and graphics on the light canvas (`#F3F4F0`), with the black bar and ticker kept, like a studio by day. The pictures are night pictures in both, so the two modes stay one look; the intro starts in the dark arena in both.
- **PLAY** is the big tile with its live loop, "Open now", the live count and the white "Enter PLAY" pill (on the phone it sits on the edge between picture and plate, so the picture keeps its height).
- **Living details, each with a meaning:**
  - the loops (the businesses are working, now);
  - a slow, uneven floodlight flicker on lit tiles only (a stutter every 9 to 14 s; the lights are on, it is live);
  - the live count "3 matches live now" with the approved Live pulse (seed: three live matches in the Kolkata Open);
  - the ticker, seed facts only: "Kolkata Open 2026 · Day 3 of 4 · Flexon Arena, Salt Lake", "Live · Court 1 · Men's doubles open · Quarter-final 1", "Live · Court 2 · Women's doubles · Quarter-final 2", "Live · Court 3 · Men's singles · Group B", "Today · 19 of 42 matches played", "Flexon Team League 2026 · Day 2 of 9 · 5 teams", "Next up · Diwali Doubles Bash 2026 · in 24 days". In the build these come from the PLAY API (they are a snapshot of the seed here).
  - **Pause** (right end of the ticker, 44 px) stops the loops, the ticker, the flicker and the pulse (WCAG 2.2.2 for motion longer than 5 s).
- **States.** Hover (mouse only): the pill turns ball yellow and its arrow moves 3 px, the picture scales to 1.035 (260 ms), the tile's lights brighten, and the name catches one light sweep (520 ms). Press: the tile scales to .985 (130 ms), as round 1. Focus: a 3 px ring in the focus token round the whole tile. Targets: each tile is the target; Pause and every form control are at least 44 px.

## Review controls (floating panel, not part of the design)
Bottom right, striped header "Review controls · not part of the design", open on wide windows and folded to one row below 1100 px (Show/Hide).
- **Replay intro.**
- **Theme:** Day (light) / Night (dark). Default follows the system.
- **Frame:** Fit window / Phone (390 × 844) / Phone + desktop (1440 × 900), scaled to fit.
- **(a) Pictures:** Moving (loops) / Stills. Stills also stops the flicker, for a clean all-still comparison.
- **(b) Kinetic type:** Bigger (PLAY up to 260 px on desktop, 124 px on phone; letters rise one by one) / Round 1 size (letters rise together).
- **(c) Live pulse:** On / Off (shows or hides "3 matches live now").
- **(d) Status words:** A "Open now · Taking enquiries · Coming soon" (round 1, current copy) / B "On court now · Enquiries open · Coming soon" (proposed). B says the same thing in sports language and keeps each chip short; "Coming soon" is the same in both because D-32 and rule 5 fix that wording.
- **(d) Coming soon:** Venues (as round 1) / Events / Builds / None. Note the seed (D-32) has all three on enquiry, so "None" is the seed state; Venues is the default only to show the state.
- URL options: `?theme=light|dark`, `?frame=phone|both`, `?loops=0`, `?big=0`, `?pulse=0`, `?words=b`, `?soon=events|builds|none`, `?nointro`, `?intro` (play it again this visit), `?clean` (hide the panel), `?panel=min`, `?hold` (intro paused for captures: `window.__intro.seek(ms)`).

## What the organiser edits (Set-up, logged like every edit, D-32)
| Field | Where it shows |
|---|---|
| Name | The big word on the plate (the FLEXON tag stays). |
| Line | The sentence under the name. |
| Status | Open (the first open business gets the big tile, "Enter" and its loop and live count), Enquire (chip, the tile opens the enquiry with this business chosen, it is in the form's About list, lights on), Coming soon (chip, no action, lights off, greyscale still, no loop, not in the About list). |
| Picture | The still and its focal point (`picture.pos`, a CSS `object-position`). It is also the loop's poster and fallback. |
| Order | The order of the tiles after the big one, and the order the ball visits them in the intro. |
| Loop (future field) | An optional short muted video over the picture (`loop` in the demo's `BUSINESSES`). Not in the contract yet: it would need a `site_video` media purpose, an upload limit and the same Set-up logging. |

In the demo these are the `BUSINESSES` array at the top of the script; the lights, plate cut, stripe and tags follow from the status and need no editing.

## Assets and performance
| Asset | Size | Notes |
|---|---|---|
| `photos/*-night.webp` | 105 to 168 KB each, 539 KB in all | 1024 × 768, the poster and fallback of each loop; PLAY's loads with `fetchpriority="high"`. |
| `loops/*-night-loop.mp4` | play 388 KB, builds 535 KB, events 506 KB, venues 401 KB | Made here from `*-night-web.mp4`: the last 0.75 s dissolves into the first 0.75 s, so each loop is 4.5 s and repeats with no visible jump (the delivered clips end on a different frame from their first, so a plain `loop` jumped every 5 s). 720 × 540, H.264 CRF 27, no audio, fast start. |
| `home-v4-inline.html` | 1.7 MB | Stills (539 KB) and loops re-encoded to 540 px, CRF 31 (665 KB) as base64. The loops play through blob URLs made from the data URIs (falling back to the data URI). |

When the loops load: never during the intro, never under reduced motion, Save-Data or the Stills toggle, and never for a Coming soon tile. After the intro each `<video muted playsinline loop preload="none">` gets its source only when it is on screen (IntersectionObserver, 20% visible), plays while on screen and pauses when it leaves; it fades in over the still on its first `playing` event, so a slow or failed load just leaves the still. On the first screen that is 1.4 MB of video for three loops, after 539 KB of stills.

Motion cost: everything animates transform or opacity on the compositor. All the cones of a tile are one layer (three or two conic gradients in one element, with one mask), which cut the long frames on desktop in testing. Measured in headless Chromium with software rendering (no GPU, so a floor, not a device figure): 390 × 844 runs the intro at 60 fps (16.5 ms average, no frame over 34 ms); 1440 × 900 averages about 26 ms (around 38 fps, 6 to 10 frames over 34 ms); with the GPU of a real laptop it should be smoother, but that is not measured here. The settled screen idles at 60 fps with stills and the ticker.

## Contrast (WCAG 2, computed)
`shoot.cjs` walks every text node on the first screen at 390 and 1440, light and dark, and compares it with its real background (for plate text, both ends of the plate's gradient). Lowest: 5.44 (PLAY's line). Nothing under 4.5.
| Pair | Ratio |
|---|---|
| White on plate, top / bottom: Play, Builds, Events, Venues | 6.78 / 7.53, 5.94 / 6.61, 5.49 / 6.05, 6.99 / 7.80 |
| PLAY line `#DDE6FF` on Play | 5.44 |
| `#111` on ball yellow (FLEXON tags, strip, ticker tag, Open now) | 15.25 |
| Ball yellow on black (ticker event names); `#E6E7E2` on black (ticker text) | 16.96; 16.89 |
| `#111` on live red (ticker Live tags) | 6.73 |
| Chips: `#111` on white; white on black (live count) | 18.88; 21 |

## Checks run (`shoot.cjs`, both files)
- No console errors or warnings in `home-v4.html` or `home-v4-inline.html`.
- Fonts load. At 390 × 844 and 1440 × 900, light and dark: all four tiles and the ticker are on the first screen (ticker ends at 844 of 844 and 900 of 900), no sideways scroll at 390 (also with every toggle), all three loops playing.
- Intro: 2.09 s; a key skips it and leaves no intro animations or actors; at real speed it finishes, cleans up and starts the loops; a tap skips it without opening PLAY.
- Reduced motion: no intro, no running animations, no video source set.
- Stills toggle: no loop is loaded. Live toggles (words, coming soon, pulse, pictures, theme) work without a reload; Replay plays.
- The Events tile opens the enquiry with Events chosen and the cursor in Name; Pause pauses the loops and relabels itself "Play moving pictures and ticker"; no first-screen target under 44 px.

## Open points for Ishan
1. **Settled motion and D-19.** D-31 made the intro an exception. The loops, the floodlight flicker and the ticker crawl are moving decoration on the settled screen, which D-19 and APPROVED rule 6 do not allow. Each carries a meaning (live, open) and can be paused, and (a) Stills turns the loops and flicker off. Approving them would need a new decision row.
2. **Status words:** A or B (d).
3. **Coming soon:** which business, if any (the seed has none).
4. **Bigger type** (b) and the **live count** (c): keep or drop.
5. **Day session** keeps the night pictures; a day set of loops would be a further paid run.
6. The loops and stills were made with HeyGen (see `loops/SOURCES.md`); check its terms for commercial use before launch.
