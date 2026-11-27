# FLEXON redesign, round 2: the earlier design, made better

Round 1 offered three new directions (`docs/design/directions/{scorebug,pulse,courtlines}`). Ishan approved the **new structure** but not the looks. His words (questions-log 13 to 17):

> "Somehow our earlier design was better I feel, the link which I gave."
> What the earlier design does better: the big blue hero; softer, friendlier shapes; the bold headline type; the overall personality. "Also matches and tournaments were slide right to see more, and some intricate details which I added myself. When I said improve frontend design I meant offer me different and better visual (design, font, color, motion graphics, new style format, etc.)."

So round 1 misread the brief: it made the product plainer and more like a tool. He wants the earlier design's personality **kept**, and the visuals made **richer and more impressive**: type, colour, motion graphics, new style formats. Read `docs/design/demo-brief.md` too: its content for the six screens, its demo chrome and its technical contract still apply, except where this file says otherwise.

## The earlier design is the base. Study it before drawing anything.
- Screenshots (read at least these, light and dark): `reference/screens/hub/home__390-light.png`, `home__390-dark.png`, `home__1440-light.png`, `matches--live__390-light.png`, `match-m101--live__390-light.png`, `match-m101--watch__390-light.png`, `t-diwali--overview__390-light.png`, `t-kol26--bracket__390-light.png`, `tournaments--upcoming-all__390-light.png`, `p-as__390-light.png`, `splash__390-light.png`; `reference/screens/organiser/today__390-light.png`, `cm-m101__390-light.png`; `reference/screens/referee/score-m101--after-taps__390-light.png`; walkthrough `reference/walkthrough/page-05.jpg`, `page-08.jpg`, `page-12.jpg`, `page-22.jpg`, `page-24.jpg`, `page-25.jpg`.
- Source: `reference/prototype/hub/styles.css` and `organiser/styles.css` (they contain huge base64 font blobs: never `cat` them; use `grep -o` or strip `url(data:[^)]*)` first), `reference/prototype/hub/app.js`, `organiser/app.js` (read as text; never run with node). `docs/00-audit.md` section 7 lists the tokens.
- **Inventory the details.** Before designing, list in your README at least 30 small details of the earlier design that give it its character (examples: the pickleball with its holes, the perspective court drawing in the hero, the yellow box around the current game's points, the yellow serving dot beside a name, the Live pill with its dot, the date stamp on tournament tiles, the places-left bar, the W W W L W form squares, the score call "6-6-2", the momentum strip, the bell and tab badges, pill buttons, the dark "On court now" band, sideways rails with a peek of the next card, champions cards, the countdown ring, crests). Every one is kept or improved. None is dropped silently: if you change one, say why in the README.

## What must come back from the earlier design
1. **The big blue hero** on Play home and FLEXON home: huge condensed headline (KOLKATA OPEN), Live pill, the ball, the court drawing, two pill buttons. It is the product's face.
2. **Softer, friendlier shapes:** pill buttons, chips and segments; tiles with court art and a date stamp; round avatars and crests; generous spacing. Not boxed-in outlines.
3. **Bold condensed headline type** used with confidence at large sizes.
4. **Sideways rails** on Play home for live matches ("On court now") and tournaments, plus champions and top players, each with scroll-snap, a visible peek of the next card, and a small position indicator. (The organiser's court board is different: it still shows every court at once.)
5. **Personality:** it should look like a sports brand at a tournament, not a dashboard.

## What stays from round 1 (approved)
- Structure: four Play tabs (Home, Matches, Tournaments, Players); bell and Log in in the top bar; no blocking splash; no sport and format funnel; three-band FLEXON home (on now, four pillars, enquiry); one-scroll match centre on phones and two panes on desktop; organiser Today as a court board with Up next and Needs you; referee Undo that names what it removes, slide to confirm, offline strip; team owner with three window states and four tabs.
- The top bar says **FLEXON PLAY**.
- From Pulse: its clarity on organiser and owner screens (states, what needs attention). From Scorebug: a large, proud scoreboard on match surfaces.
- Court blue `#1F4FD1` and ball yellow `#DDF33B` are the brand anchors in every style.

## Make it visibly better: this is the point of the round
- **Motion graphics** (all reproducible with Reanimated and react-native-svg; all off or reduced under `prefers-reduced-motion`): a hero that is alive (the ball travels a rally arc across the court drawing and bounces; court lines draw in once; the Live dot pulses); score digits that roll when a point lands; the serving ball that slides to the other side on a side out; a scoreboard moment for game point and game won; cards that respond to press; rails that snap; tab changes with a short directional transition; the countdown ring; a brief, non-blocking brand moment when the page first opens (the old splash's bouncing ball, living inside the hero instead of blocking the screen). Motion must explain or delight, never delay: nothing longer than 600 ms blocks reading.
- **Richer graphics:** court art used as illustration (perspective and top-down), the ball's hole pattern as a texture, big outlined numerals, diagonal "speed" bands, duotone treatments. Drawn in SVG or CSS. No stock photos, no invented imagery, no emoji as icons.
- **Colour:** blue and yellow are fixed; each style may add one or two supporting colours and richer neutrals. Text contrast 4.5:1, control outlines 3:1, in light and dark.
- **Type:** each style has its own display face; all use tabular numerals for scores.
- **Craft:** exact spacing rhythm, aligned baselines, both themes designed, real desktop layouts.
- It must still be buildable in React Native: flexbox, absolute positioning, SVG, transforms, opacity; no backdrop blur or blend modes; simple linear gradients are allowed where they earn their place (via SVG); at most two font families per style and three discrete weights each.

## Styles (one demo file, one switch)
The demo is ONE file with a **Style** switch in the demo strip. Structure and content are identical in every style; a style changes fonts, colours, shapes, graphic motifs and the flavour of the motion (scoped by `data-style` on `<html>`). Build the architecture for several styles from the start (tokens per style; per-style overrides for hero, cards and scoreboard where needed).

| Stage | Style | Idea |
|---|---|---|
| 1 | **Original+** (`data-style="original"`) | The earlier design, evolved. Big Shoulders + Instrument Sans, court blue, ball yellow, near-black, live red, pills and tiles. Everything Ishan liked, with better craft, the motion graphics above and the new structure. This is the default and must be finished first. |
| 2 | **Night Session** (`night`) | The tournament under lights. Dark-first: deep midnight navy grounds, electric blue, ball yellow, one hot accent; an italic or slanted condensed display face with broadcast energy; speed bands, big outlined numerals, kinetic headline. |
| 2 | **Fresh Court** (`fresh`) | Daylight and play. Light-first: the colours of a real court (blue court, green surround, white lines, yellow ball) on warm white; a rounder, friendlier heavy display face; chunkier pills, sticker-like badges, bouncier motion. |

Stage 1 delivers Original+ complete with the switch wired (the other two entries may be absent). Stage 2 adds the two styles.

## Screens
The same six hash views as round 1 (`#home`, `#play`, `#match`, `#ref`, `#org`, `#owner`) with the same content (`demo-brief.md`), plus the rails on Play home: On court now (the three live matches and the 12:30 PM one), Tournaments (Diwali Doubles Bash 2026; Flexon Team League 2026; and the live Kolkata Open 2026 tile), Champions (Summer Slam, Jun 2026; Flexon Invitational, Dec 2025: use only names that appear in `demo-brief.md` or the walkthrough), Top players. All four interactions from round 1 must work (referee to a final and slide to confirm, offline strip; Start match on Court 4; lineup pick and submit; live ticker in the match centre).

## Demo chrome and contract
As in `demo-brief.md`, with one more control in the strip: **Style** (shown when more than one style exists). The strip stays one line under 44 px on a phone (use short labels). File: `docs/design/directions/v2/v2.html`, `<title>FLEXON Matchday</title>`, link "All directions" → `index.html`. Under 260 KB. Persist style and theme in `localStorage` inside try/catch; also accept `#play` style hashes only (no query strings).

## How to work
Skills: `/home/user/IV-AI/plugins/design-kit/skills/frontend-design/SKILL.md`, `/home/user/IV-AI/plugins/design-kit/skills/impeccable/SKILL.md` with `reference/craft-floor.md`, `reference/critique.md`, `reference/polish.md`, `reference/animate.md`, `reference/delight.md`, `reference/bolder.md`; `/home/user/IV-AI/plugins/video-kit/skills/emil-design-eng/SKILL.md` (motion); `/home/user/IV-AI/plugins/design-kit/skills/ui-ux-pro-max/SKILL.md` (skim).
Verify with Playwright as in round 1 (overflow at 360, 390, 430, 768, 1024, 1440; zero console errors; the four interactions; reduced motion). Screenshots to `docs/design/directions/v2/shots/<style>/<screen>__<390|1440>-<light|dark>.png` plus a full-page `<screen>__390-light-full.png` per screen. Put the old and the new side by side (old: `reference/screens/hub/home__390-light.png` and friends) and ask honestly: is the new one better, and would the owner recognise his design in it? At least two critique rounds. README under 80 lines with the detail inventory, tokens per style, motion list and cost to build in React Native.
Do not commit. Touch nothing outside `docs/design/directions/v2/`.
