# FLEXON style exploration v5: four styles for the founders

A design presentation, not production code. The same FLEXON web app in four visual styles, each with the same six key screens on a phone (390 × 844) plus the home and the live match on desktop (1440 × 900), all on the same real seed data. `index.html` is the review page Ishan shows to FLEXON's founders: a style switcher, a compare mode, each style's case, and a recommended combination. Nothing outside this folder was changed, and no decision is changed by it: Original+ (D-17) and the night-broadcast home (D-33, D-35) stay the law until the founders choose otherwise.

## How to view
- **Locally:** open `index.html` in a browser (works from disk). Each style also opens alone: `style-1-original-plus.html`, `style-2-broadcast.html`, `style-3-club.html`, `style-4-street.html`. Add `?only=<screen>` to see one frame at its real size (`home`, `play`, `tournament`, `match`, `organiser`, `referee`, `home-desktop`, `match-desktop`).
- **On claude.ai:** publish `index-inline.html` (1.2 MB). It holds every style page and every photo inside the one file (photos as base64 data URIs, put into each frame's `srcdoc` at run time), so it makes no request for a local file; the only network request is the Google Fonts stylesheet.
- `index.html?style=broadcast` opens on a style; `?compare=organiser` opens compare mode on a screen. The page remembers the last style per browser.

## The four styles
| # | Style | One line | Fonts | Photos |
|---|---|---|---|---|
| 1 | **Original+** (approved, current) | The approved style as built: big blue hero, condensed capitals, ball-yellow scores, pills and square tiles, and the night-broadcast FLEXON home with D-35 applied. | Big Shoulders Display 700/900, Instrument Sans 400/600/700 | night set |
| 2 | **Broadcast** | FLEXON as a sports channel: dark graphite, data-dense, live first; TV scorebugs, lower thirds, a monitor-wall home, tabular figures. | Archivo, one family in two widths (62% and 100%) | night set |
| 3 | **Club** | A calm, premium club: white space, soft cards, day photography, one accent (the court blue); price, places and dates read first. | Manrope 400 to 800 | day set |
| 4 | **Street** | Loud and young: oversized wide type, colour blocks in the four business colours, sticker chips with a hard black edge, duotone photos. | Unbounded 600 to 900, Figtree 500 to 800 | day set, duotone |

The brief's four were kept (no swap): the research supports each one, and the real tension (Broadcast's density against Club's calm) is resolved in the recommendation rather than by replacing a style. See `research.md`.

## The six screens (same in every style)
1. **FLEXON home**: the four businesses on one screen that never scrolls, PLAY biggest with "Open now" and "Enter PLAY", BUILDS, EVENTS and VENUES with an Enquire button and no "Taking enquiries" chip (D-35), and the sliding ticker with Pause. Desktop at 1440 × 900 too.
2. **FLEXON PLAY home**: live now (three courts), tournaments, entries open (Diwali Doubles Bash 2026, ₹1,400 per pair).
3. **Tournament page**: Kolkata Open 2026, Schedule tab, day chips (Fri 27 to Mon 30), category chips, today's match rows.
4. **Live match**: Court 1, Sen / Mehta v Rao / Nair: scoreboard, serving side and server, score call, momentum, stats, rally feed. Desktop at 1440 × 900 too.
5. **Organiser Today**: played, on court, next start, schedule; all four courts; Needs you; quick actions (Check-in, Refunds, Venue board, Activity log).
6. **Referee scorer**: Court 1, the two scoring zones, the call, Undo that names what it removes, Time-out.

## The data (all from the seed; nothing invented)
`src/data.cjs` holds every value, read from `src/api/mock/seed/` built for the matchday 29 Nov 2026 at its 12:06 PM snapshot, and from the scoring engine (`src/lib/scoring`) replaying the seeded rally logs:
- Kolkata Open 2026, Flexon Arena, Salt Lake, 27 to 30 Nov, day 3 of 4, 4 courts; today 19 of 42 played, 3 on court, next start 12:30 PM, on time; matches per day 24, 14, 42, 21.
- Court 1 (m101): Sen / Mehta v Rao / Nair, Men's doubles open, Quarter-final 1; games 11–5, now 6–6 in game 2, Sen / Mehta serving, second server, call 6–6–2; 54 rallies; points won on serve 17 / 11, longest run 6 / 4, side outs 7 / 6; the last 18 rallies with their times; Undo reads "Undo: rally to Rao / Nair at 6–6–1" (the engine's own wording). Started 11:31 AM, 34 minutes at the snapshot against a 30-minute slot, so the organiser sees "Over by 4 min".
- Court 2 (m102): Kapoor / Bose 7, Shah / Iyer 3, call 7–3–1. Court 3 (m103): Das 12, Malhotra 7, Malhotra serving, call 7–12. Court 4 free, next m104 at 12:30 PM (Jain / Pillai v Qureshi / Gupta). Referees S. Ghosh, P. Dutta, A. Paul, R. Sarkar; streams on Courts 1 to 3.
- Needs you at 12:06 PM: two Diwali entries to review (Gupta / Pillai, Banerjee / Roy); one refund requested (Malhotra / Majumdar, ₹1,400, injury).
- Diwali Doubles Bash 2026: 23 to 24 Dec, ₹1,400 per pair, 50 of 80 places taken, 30 left, entries close 17 Dec, in 24 days. Flexon Team League 2026: day 2 of 9, 5 of 8 teams, Salt Lake Smashers v New Town Dinks at 3:00 PM on Court 4 (moved from 4:00 PM).
- The ticker: the seed's automatic facts and the organiser's message (D-35), in the home's wording.

Dates follow the rolling matchday (D-04): opened on another day, the build shows the same day offsets with other dates.

## Files
| File | What it is |
|---|---|
| `index.html` | The founder presentation (frames load the style pages by relative path). |
| `index-inline.html` | The same, all inline, for the claude.ai artifact host. Generated; do not edit by hand. |
| `style-<n>-<slug>.html` | One self-contained page per style (inline CSS, Google Fonts link), the six phone screens and two desktop screens in frames. Generated. |
| `research.md` | The category research: sources (URL), the pattern taken from each, where it went, and what could not be read. |
| `photos/` | The eight tile pictures (day and night sets) from `../home-v3/photos`, resized to 800 px wide WebP (612 KB in all). |
| `src/` | The generator: `data.cjs` (the seed facts), `common.cjs` (ball mark, icons, page shell), `s1-original.cjs` to `s4-street.cjs` (each style's CSS and screens), `present.cjs` (the presentation, its rationale, recommendation and sources). |
| `build.cjs`, `shoot.cjs`, `quantise.py` | Build, screenshots and checks, PNG quantisation. |
| `shots/` | Every screen of every style at its frame size (`<style>__<screen>.png`; phones at 2x), the presentation at 1440 and 390 in both modes, and `report.json`. 4.4 MB after quantising. |

Run from `flexon-frontend`: `node docs/design/directions/styles-v5/build.cjs`, then `node docs/design/directions/styles-v5/shoot.cjs` (Playwright, preinstalled; add a style prefix such as `style-2` to check one, `--noshots` to check without writing PNGs), then `python3 docs/design/directions/styles-v5/quantise.py`.

## Checks run (`shoot.cjs`, all four styles and both presentation files)
- **Console:** no errors or warnings, no failed requests, on all 32 frames and on `index.html` and `index-inline.html` at 1440 and 390.
- **Fonts:** every style's web fonts load (Big Shoulders Display and Instrument Sans; Archivo; Manrope; Unbounded and Figtree).
- **No text clipped:** a script walks every text element of every frame and flags text cut by its own box or partly cut by an ancestor; the only cuts allowed are the sideways rails that peek on purpose (`data-peek`) and the bottom of a scrolling view (`data-scroll`). Result: none.
- **Contrast:** the same script compares every text colour with the colour really behind it (WCAG 2; text on a picture or gradient must name its plate colour with `data-bg`, so none is skipped). Body text needs 4.5:1, large text 3:1. Result: no failure. Lowest per style: Original+ 5.10, Broadcast 5.35, Club 4.72 (the green Online pill), Street 5.33.
- **Presentation:** no sideways scroll at 390 or 1440; all 12 frames of a view load (six phones, two desktops, or the four compared); the inline file makes no request for a local file.
- Every screenshot was looked at, and the styles iterated until each is clearly its own (fixes made on the way: overlapping buttons, wrapped score calls, class collisions with the page shell, low-contrast reds and greys, crowded organiser boards).

## Notes and limits
- The home's intro animation (D-31, D-33) and the picture loops are not part of this comparison: every home is shown settled, with stills. The ticker crawls (paused under reduced motion, and in the screenshots).
- Broadcast's home shows the three live scores on the PLAY tile; D-33 left the live count out of the approved home, so adopting that part would need a decision. The other styles keep the approved home content.
- Desktop frames use the 800 px photos; on a 1440 px screen the big PLAY picture is slightly soft. A real build would use the 1024 px originals.
- The photos are the generated tile pictures already in the repository (see `../home-v3/photos/SOURCES.md` for their terms note).
- Not committed: the conductor decides.
