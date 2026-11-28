# FLEXON home v3: review demo (D-31, for approval under L-16)

A demo of the new FLEXON home first screen. It is not production code. It follows `docs/design/APPROVED.md` (Original+): tokens from `src/theme/tokens.ts`, Big Shoulders Display 700/900 and Instrument Sans, pills for controls, square tiles.

## Files
| File | What it is |
|---|---|
| `home-v3.html` | The demo. Inline CSS and JS. Its only requests are the Google Fonts stylesheet and the four photos in `photos/`. |
| `home-v3-inline.html` | The same page with the four photos inlined as base64 (663 KB), for hosts that cannot load relative files. Built by `build-inline.cjs`. Do not edit it by hand. |
| `photos/` | The tile photos (`.webp` used, `.png` originals), see `photos/SOURCES.md`. |
| `shoot.cjs` | Takes the screenshots and runs the checks below (Playwright, preinstalled). |
| `shots/` | Screenshots: settled screens, the intro frames, the review view, states, the enquiry. |

Run from `flexon-frontend`: `node docs/design/directions/home-v3/build-inline.cjs`, then `node docs/design/directions/home-v3/shoot.cjs` (add `home-v3-inline.html` to shoot the inline file).

## Review controls (grey strip, not part of the design)
- **A Serve / B Scoreboard / C Court build**: picks the intro and plays it. **Replay** plays it again.
- **Frame** (from 760 px wide): Fit window, a phone frame (390 × 844), or phone and desktop (1440 × 900) side by side.
- **Soon**: which business shows as Coming soon (Venues by default), to show the organiser's status setting.
- **Theme**: System, Light, Dark.
- URL options: `?intro=a|b|c` plays that option on load, `?nointro` skips it, `?theme=light|dark`, `?frame=phone|both`, `?clean` hides the strip. `?hold` starts the intro paused (for frame captures; `window.__intro.seek(ms)`).

## The first screen
- **Top bar** (black slab): the ball, FLEXON, and "The sports ecosystem". No Log in and no role links (referees, captains and organisers have their own links).
- **Four tiles, the whole first screen.** Each tile is the business's photo with a solid panel in its colour under the text, and a short fade from the panel into the photo. The text sits only on the solid panel, never on the photo, so contrast holds whatever photo is dropped in.
  - **PLAY** is the active business: the big tile (left half, full height on desktop; top on phone). Chip "Open now" (ball yellow), FLEXON over a huge PLAY, the line "Tournaments, player profiles, registrations, live scores and rankings.", and the white "Enter PLAY" pill. The whole tile is the link to `/play`.
  - **BUILDS, EVENTS**: chip "Taking enquiries", the line, and an "Enquire" pill on the photo. The whole tile is a button: it scrolls to the enquiry form with that business chosen and the cursor in Name.
  - **VENUES**: chip "Coming soon", no action, photo in greyscale. It is not focusable and does nothing.
- **Below the fold**: the enquiry band only (About, Name, +91 Mobile, Email, Message, Send enquiry). Validation and the success panel use the copy in `src/copy/eco.ts`; nothing is sent.
- **Layouts**: phone (below 700 px) stacks PLAY and three row tiles (panel left, photo right); tablet (700 to 999) puts PLAY across the top and the three in a row; desktop (1000 and up) puts PLAY on the left and the three stacked on the right. The demo uses container queries so each frame lays itself out.

## States
- Hover (mouse only): the pill turns ball yellow, the arrow moves 3 px, the photo scales to 1.035 (260 ms ease-out).
- Press: the tile scales to 0.985 (130 ms). That is less than the 0.97 press token, because 0.97 on a tile this large reads as a jolt; buttons in the form keep 0.97.
- Focus: a 3 px ring in the focus token round the whole tile (yellow on the enquiry slab).
- Targets: each tile is the target (at least 128 px tall). The pills inside are drawn labels (`aria-hidden`), so the 40 px pill on the phone service tiles is not a separate target. Form controls are 44 to 48 px.
- Names for assistive tech: "Enter FLEXON PLAY", "Enquire about FLEXON BUILDS"; each tile name is an `h2`; the page `h1` is "FLEXON, the sports ecosystem".

## Contrast (WCAG 2)
| Pair | Ratio |
|---|---|
| White on panel: Play `#1F4FD1`, Builds `#15724A`, Events `#A05600`, Venues `#6638CC` | 6.78, 5.94, 5.49, 6.99 |
| FLEXON label, ball `#DDF33B` on Play, Builds, Venues | 5.47, 4.79, 5.65 |
| FLEXON label on Events: ball is 4.43, so it uses the ball highlight `#F6FF9C` | 5.18 |
| Play line `#DDE6FF` on Play | 5.44 |
| Chips: `#111` on ball; `#111` on white | 15.25; 18.88 |
| Enquiry: secondary text `#ADB0A9` on slab; error `#FF6A60` on slab; placeholder `#6B6E68` on white | 8.67; 6.79; 5.18 |
| Pill outline `#6C7074` on slab (control outline, 3:1 needed) | 3.82 |

## The intro (D-31's exception to D-19)
Plays once per visit (sessionStorage), about 1.2 to 1.6 s, then never again in that visit. A tap or any key skips straight to the settled screen, and the tap that skips does not also open a tile. Under reduced motion it does not play at all (and hover and press motion are off). The content is in the page from the start; the intro only moves it in, so screen readers and the layout never wait for it. It waits up to 700 ms for the fonts before measuring the layout, with the tiles hidden meanwhile. Web Animations API only, transform and opacity only, ease-out (`cubic-bezier(.23,1,.32,1)`) for everything that enters, no overshoot except the ball's squash. Every UI move is 300 ms or less; each tile's photo settles from scale 1.06 to 1 as the tile arrives.

### A. Serve (1.57 s)
The meaning: FLEXON serves, and each business lands where the ball bounces.
| Time (ms) | What happens |
|---|---|
| 0 to 400 | The mark: the ball scales in (0.6 to 1, 260), FLEXON rises out of its mask (280, from 60), the tagline slides in (240, from 180). |
| 260 to 560 | A second ball leaves the logo ball, grows from logo size, and arcs to the middle of PLAY's photo (300, linear across, ease-out up and gravity down). |
| 540, 750, 960, 1170 | Each bounce lands one tile: PLAY, BUILDS, EVENTS, VENUES (210 per hop). The ball squashes on contact (60), a ball-yellow ring spreads from the bounce point (300), and the tile fades and scales up from that point (0.965 to 1, 12 px rise, 280). Its photo settles (1.06 to 1, 300) and its text follows (240, from +80). A shadow tracks the ball on the ground and shrinks at the top of each hop. |
| 1250 to 1450 | The ball fades out after the last bounce. |

### B. Scoreboard (1.18 s)
The meaning: a broadcast graphic, the businesses come up like a scorebug.
| Time (ms) | What happens |
|---|---|
| 0 to 470 | A ball-yellow bar wipes across the top bar (200), the mark appears under it, then the bar exits to the right (240, ease-in-out). |
| from 240, every 150 | A yellow edge sweeps along each tile's top (200), then the tile flips down from that edge like a scoreboard flap (rotateX -82 to 0 with perspective, 300). |
| +110 to +420 per tile | The name plate slides in (240), the line follows (240), the chip pops (0.9 to 1, 180), the pill slides in (200); the photo settles (300). The edge fades as the tile lands. |

### C. Court build (1.51 s)
The meaning: the four businesses are one court. The gaps between tiles are the court's lines.
| Time (ms) | What happens |
|---|---|
| 0 to 400 | The mark, as in A. |
| 140 to 580 | The outside court lines draw from the top-left corner round to the bottom-right (four lines, 280 each, in court blue). |
| 420 to 700 | The lines between businesses (the net and the service lines) draw out from their middles (280). |
| 600, 690, 780, 870 | Each court cell fills in its business colour from the top (260). |
| +300 per cell | The fill fades (280) to show the tile underneath: the photo settles (1.06 to 1) and the text comes up. The drawn lines fade (220), leaving the tile gaps as the lines. |

## Photos and the picture slot
Each tile has `<img data-slot="play|builds|events|venues">` inside `.t-photo`, `object-fit: cover`, `alt=""` (the tile's text already says what it is). Its source and focal point come from the business record (`picture.src`, `picture.pos` as a CSS `object-position`, for example `78% 58%`), so a new photo is a data change, not a code change. If a business has no photo, or its photo fails to load, the slot draws a flat court in the business colours. Photos should be at least 1024 × 768, landscape, subject a little right of centre (the panel covers the left of the service tiles and the bottom of PLAY). For the web app: WebP around quality 78, with `srcset` widths 640, 1024, 1600.

## What the organiser edits (Set-up, logged like every edit)
| Field | Where it shows |
|---|---|
| Name | The big word on the tile (FLEXON stays as the label above it). |
| Line | The sentence under the name. |
| Status | Open (the business's own view; the first open business gets the big tile and its "Enter" link), Enquire (chip "Taking enquiries", the tile opens the enquiry form with this business chosen, and it appears in the form's About list), Coming soon (chip, no action, greyscale photo, not in the About list). |
| Picture | The photo and its focal point. |
| Order | The order of the tiles after the big one, and the order the intro brings them in. |
In the demo these are the `BUSINESSES` array at the top of the script; the Soon control changes the status live.

## Checks run (`shoot.cjs`)
- No console errors or page errors, in both `home-v3.html` and `home-v3-inline.html`.
- Both fonts load. At 390 × 844 and 1440 × 900, in light and dark, all four tiles end inside the first screen (lowest tile edge 828 of 844, and 876 of 900), and there is no sideways scroll.
- Each option, skipped with a key, leaves no running animations and no intro elements. Played at real speed, A finishes and cleans up. A tap skips C and does not open PLAY.
- With reduced motion on, no animation runs.
- The Events tile opens the enquiry with Events chosen and the cursor in Name. The form shows field errors and the success panel.

## Open points for the reviewer
1. Which intro: A, B or C.
2. Venues is shown as Coming soon only to show the state; set the real status for each business.
3. The press scale on tiles is 0.985, not the 0.97 token (see States).
4. The intro's total lengths (1.18 to 1.57 s) are the brief's "about 1.5 s"; B is the shortest.
