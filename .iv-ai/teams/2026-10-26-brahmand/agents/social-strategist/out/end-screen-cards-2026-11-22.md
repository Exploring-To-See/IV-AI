# Ep 01 long video: end screen and cards (social strategist, 22 Nov 2026 IST)

Scorecard line (IMPROVE.md section 3, Saturday long video): "end screen and cards to the next episode and 'Shuru yahan se'".
Before **1/2**, after **2/2** (reasons at the end). Nothing was posted, uploaded or paid for.

## 1. Before and after

| Where | Before | After |
|---|---|---|
| `launch/week-01/pack.json` `long.end_screen` | "Subscribe + one video element (Ep 02 Part 1 once it is public; until then the Part 1 Short) (check in app)" | An object: window 801.22 to 821.22 s (13:21.2 to 13:41.2, 20 s), 3 elements with start times, cues, places and one planned switch, a layout zone, a note from the Help page |
| `pack.json` `long.cards` | none ("no card moments named") | 5 cards (the cap): K1 and K2 at upload, K3 to K5 planned with `activate_when` |
| `pack.json` `long.link_targets`, `long.end_screen_upkeep` | none | the 5 known targets (2 playlists, Best for viewer, Ep 02, bonus Short B1; Parts 1 to 7 come from `parts`) and 4 upkeep steps |
| `pack.json` `limits`, `sources` | none | the Help-page limits (5 to 20 s, 4 elements, 5 cards, `ypp: false`), two house caps (teaser 30 characters, element 5 s), `sources.setup` |
| `check-pack.mjs` | the end screen was a free-text row | 22 new failure conditions (section 4); PACK.md gets an "End screen and cards" section |
| `scripts/ep01-parts/src/parts.src` O.01, V line only | "The YouTube end screen (subscribe + 1 video slot) builds over the last 5 s hold and the closing line" | Two-shot, comment bubble, next-episode card and captions in the left half (x 60 to 960); the right half (x 1000 to 1860, y 90 to 990) kept clear; end screen over the last 20 s in three steps (13:21.2 playlist, 13:28.2 video, 13:34.2 Subscribe), then the 5 s hold |
| `src/kit.json` `end-screen` | "Next-episode card + YouTube end-screen layout (subscribe + 1 video), drifting party balloons." | names the 3 elements, the last 20 s and the right-half zone |
| `src/gen_parts.py` (PARTS.md outro row) | "5 s end-screen hold" | "5 s closing hold; YouTube end screen over the last 20 s" |
| `launch/SETUP.md` 1.5 End screen | "(last 20 s): next episode ... + Shuru yahan se + subscribe. Cards where another episode's topic comes up" | kept, plus: Best for viewer until the next episode is public, no link before YPP, right half kept clear, at most 5 cards, none in the last 20 s, only public targets, planned cards wait in the pack |

No voiced line changed. `git diff` on `parts.src` touches the O.01 V line only; `gen_parts.py` (scratch copy first) left `timings.json`, `voice/long.json` and every `voice/part*.short.json` byte-identical (`cmp`, `diff -rq`), long total 821.22 s, outro 20.59 s. Nothing needs revoicing.

## 2. Help-page evidence (read 22 Nov 2026, both pages undated)

**Add end screens to videos**, https://support.google.com/youtube/answer/6388789?hl=en
- "Your video has to be at least 25 seconds long to have an end screen." "End screens can be added to the last 5–20 seconds of a video."
- "You can add up to four elements to your end screen for videos with standard 16:9 aspect ratio." "Other aspect ratios may have a lower limit."
- Video: "Feature your most recent upload, best for viewer, or a specific video." Playlist: "Display a public YouTube playlist." Also: "Pick any video or playlist (public or unlisted) from your or any other channel." Subscribe, Channel. Link: "If you're in the YouTube Partner Program, you can link to an external website."
- "End screen elements will show at the same time by default." (Each element's own start time is set in Studio: check in app.)
- "End screens aren't available for videos set as made for kids." Not seen on mobile web (except iPad), YouTube Music, YouTube Kids, Flash or 360 videos; "Viewers also have the option to hide end screens."; "Your end screen may not always show, or may show differently than designed."
- "Other interactive elements, like card teasers and video watermarks, are suppressed during the end screen."
- Not stated: a minimum element duration, element sizes, whether a Short can be the video element.

**Add info cards to videos**, https://support.google.com/youtube/answer/6140493?hl=en&co=GENIE.Platform%3DDesktop
- "You can add up to 5 cards to one video."
- Types: Video ("link to a public YouTube video"), Playlist ("link to a public YouTube playlist"), Channel, Link ("If you're in the YouTube Partner Program ... link to an external website").
- "Message and teaser text are required for channel cards"; for other cards they are optional.
- "Cards aren't available on videos set as made for kids." Cards will not show if a Content ID claimant runs a campaign on the video.
- **Unverified (the page is silent):** a teaser character limit (our 30 is a house cap), whether a card can point to a Short (K2 has a fallback), whether a playlist element or card starts at the playlist's first video.

## 3. The design

End screen, 13:21.2 to 13:41.2 (20.0 s). The outro runs 13:20.6 to 13:41.2 (20.6 s), so the end screen covers only the outro, never a chapter. Times come from `timings.json`, which is computed (2.45 words per second), not measured: re-time from the voiced long cut before upload.

| # | Element | Shows | From | On screen | Cue | Place |
|---|---|---|---|---|---|---|
| E1 | playlist | Shuru yahan se: Brahmand ki pehli 5 kahaniyan | 13:21.2 | 20.0 s | IV-AI's comment ask (13:20.6 to 13:28.0) | right zone, top |
| E2 | video | Best for viewer at upload; Ep 02 (specific video) the day Ep 02 is public | 13:28.2 | 13.0 s | Ishu's "agli baar ka sawaal" (13:28.3), next-episode card on the left | right zone, bottom |
| E3 | subscribe | Subscribe button | 13:34.2 | 7.0 s | "Milte hain, Brahmand mein" (13:34.3), then the 5 s hold | right zone, middle |

Layout: right half x 1000 to 1860, y 90 to 990 of 1920x1080 is the end-screen zone for the whole outro; the two-shot, comment bubble, next-episode card, balloons and captions stay in x 60 to 960. Element sizes are Studio's (snap to grid). No link element (no YPP); no channel element (no partner channel).

| Card | At | Shot | Type | Points to | Teaser | Status |
|---|---|---|---|---|---|---|
| K1 | 2:09.9 | 2.02 | playlist | Brahmand Shorts: 1 Minute Mein | This story in 7 Shorts | at upload |
| K3 | 6:21.0 | 4.03 | video | Bonus Short B1 (Interstellar, F42) | Interstellar's 23 years | planned: when B1 is public |
| K2 | 9:35.1 | 5.07 | video | Part 5 Short (GPS, 113.56 s) | Share it: the GPS part | at upload (fallback: pl-shorts if Studio will not take a Short) |
| K4 | 12:21.3 | 7.05 | video | Ep 02: What if the Sun vanished for 1 second? | Next: if the Sun vanished | planned: when Ep 02 is public |
| K5 | 13:07.5 | 7.09 | playlist | Shuru yahan se | Start here: more stories | planned: when the playlist holds Ep 02 |

Why these moments: K1 lands as Part 2 starts (the viewer has just seen one chapter end, so "each chapter is a Short" is news); K2 closes the most shareable fact (the map drifting 10 km a day); K3 sits on the 2 s black-hole flash, the only place the cut Interstellar section touches the long cut; K4 sits on the Sun's light taking time to reach us, the bridge to Ep 02's question; K5 sits on the party loop just before the outro, 13.7 s clear of the end screen. Cards K3 to K5 point at things that do not exist yet, so they are not added at upload; the checker fails any of them marked live.

The three playlists and Parts must be public first: the launch checklist item "six playlists" (SETUP.md, unticked) is a prerequisite for E1, K1 and K5.

## 4. Checker rules and mutation results

`check-pack.mjs` now fails on: window under 5 s, over 20 s, not ending at `length_s`, or starting before the outro; more than 4 elements; no element at the window start; a link element or link card while `limits.ypp` is false; an element on screen under 5 s (house cap); more than 5 cards (live plus planned); a card time outside 0 to `length_s`, inside the end screen, or outside its named shot's long-cut window in `timings.json`; an unknown target; a card or element type that cannot show its target; a live card or element whose target does not exist at launch; a playlist name not word for word in SETUP.md 1.4; a teaser over 30 characters; Devanagari anywhere in a card or element.

Mutation script (scratch, `scratchpad/mutate.mjs`, 22 broken copies via `--pack`): original exit 0; **22/22 caught**, each exit 1 with the expected FAIL line: more than 5 cards; card at -1 s; card at 900 s; card inside the end screen; card outside its shot; window 3.22 s; window 20.52 s; window ending at 820 s; window before the outro; 5 elements; link element; link card; unknown card target; unknown element target; playlist card at a Short; live card to Ep 02; live element to Ep 02; Devanagari teaser; 36-character teaser; element on screen 3.22 s; no element at the window start; playlist name drifted from SETUP.

## 5. For Ishan

1. **The "Shuru yahan se" element (E1) holds only Ep 01 until Ep 02 is up, so in week 1 it sends a viewer back into the video they just finished. What should E1 show in week 1?**
   - (a) Keep "Shuru yahan se" from day 1 (recommended: SETUP 1.5's rule, no edit later, it fills itself as episodes join)
   - (b) "Brahmand Shorts: 1 Minute Mein" in week 1, swap to "Shuru yahan se" when Ep 02 is up (one more manual edit)
   - (c) Drop E1 in week 1 (2 elements only)
2. **Card K2 points at a Short (Part 5). The cards page does not say a Short can be a card target.**
   - (a) Try Part 5 in Studio at upload; if refused, point K2 at the Shorts playlist (recommended)
   - (b) Point K2 at the Shorts playlist from the start

## 6. Score

- Before: **1/2**. The end screen was one free-text line (Subscribe plus one video slot over a 5 s hold), with no "Shuru yahan se" element and no card moments named.
- After: **2/2**. The end screen is data with the next-episode switch and the "Shuru yahan se" playlist, 5 cards are named at shot-anchored times with English teasers, only real targets go live at upload, and the checker fails 22 kinds of drift; it can only be seen on screen once the long cut is voiced, rendered and uploaded.
