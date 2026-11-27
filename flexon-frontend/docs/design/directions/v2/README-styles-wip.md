# FLEXON Matchday: round 2 (Original+, Night Session, Fresh Court)

Open `v2.html` (one file, 159 KB; the only request is the Google Fonts stylesheet). Screens: `#home`, `#play`, `#match`, `#ref`, `#org`, `#owner`. Three styles share one structure, content and logic; the Style control in the demo strip switches them (short labels on phones), and style and theme persist. Shots: `shots/original/`, `shots/night/`, `shots/fresh/`. The earlier design is the base; round 1's structure sits inside it.

## Detail inventory: 58 details of the earlier design, each kept (K), improved (I) or changed (C, with the reason)
1. Pickleball: 34 holes on a spiral, shaded sphere (K). 2. Ball in the logo (I: spins once on first open).
3. Big blue hero `#15389C` (K). 4. KOLKATA OPEN, condensed capitals (I: 900 weight, 45% larger on a phone, fills the width).
5. Live pill with pulsing dot (K). 6. Day line beside it (K). 7. White pill plus outlined pill (K).
8. Perspective court with net line at the hero foot (I: redrawn as SVG polygons, lines draw in, a small ball plays Court 1's rallies on it with a dotted trace and a landing mark).
9. Ball with soft shadow beside the headline (I: locked to OPEN; hops when Court 1 scores; tap it).
10. Splash with bouncing ball and yellow bar (C: no blocking splash, round 1 decision; the ball drop and the yellow bar now play inside the hero's first second).
11. Black top bar (K; says FLEXON PLAY, PLAY in yellow, in place of "Sports Hub": round 1 decision). 12. Bell with red badge (K).
13. Dark "On court now" band (K). 14. Sideways rails with a peek of the next card (I: scroll-snap plus position dots).
15. Rail card head: Live, court, category (K). 16. Yellow box round the current game's points (I: digits roll).
17. Earlier games as grey numerals (I: the winner's is brighter). 18. Yellow serving dot with shade (C: moved from after the name to a fixed lane before it, so one dot can slide to the other side on a side out).
19. Status line "Game 2. Sen / Mehta serving, second server" (K). 20. Underlined section links (K).
21. Tournament tile with top-down court art (I: three crops: full court, close-up, perspective for the live event).
22. Date stamp, 24 OCT (I: larger; the live tile reads DAY 3). 23. Yellow "Entries open" pill on the art (K; League white, Live now red).
24. Places bar and its line (I: fills on load). 25. Champions card: date pill, title, entries, winner rows (I: yellow cup mark).
26. Top players with round initials in blue, green, black (I: first player is a feature card; outlined rank numerals).
27. W W W L W form squares (K, on the feature card). 28. Tab bar with a 3 px bar over the active tab and red badge (I: the bar slides; four tabs, Log in moved to the top bar: round 1).
29. "Organiser, referee or team owner? Log in here" (K). 30. Scoreboard slab in a hairline box (K). 31. Team colour bars, blue and white (K).
32. Game chips, white for won, grey for lost (I: a new chip pops in). 33. Huge yellow points (I: 60 to 104 px, rolling).
34. Score call 6-6-2 (I: rolling). 35. Follow and tournament pills (K; Follow pins the match on Play home).
36. Live, Scorecard, Watch tabs with yellow underline (C: one scroll, round 1 decision; the underline could not be kept).
37. Momentum strip, blue against black, legend (I: two lanes around a net line; tall bar is a point).
38. Rally feed: call in display type, text, time, tinted game row (I: newest row drops in with a yellow flash).
39. Stream placeholder: court art, white play disc, YouTube pill, rallying ball (C: the score bug moved under the frame; the brief forbids score over video).
40. Match rows and the pill segment "Live (3)" (I: thumb slides). 41. Filter chips and sports with "Coming soon" (K, Tournaments tab).
42. Organiser stat grid with hairlines, "On time" in green (C: one row of four on phones so the whole court board fits the first screen).
43. Black court card: Court 1, Live, score lines, Score and Manage (C: all four at once, round 1; Court 4 free is light, a problem court gets an amber outline and words).
44. "Later today" rows with the time in display type (K, as Up next). 45. Icon-tile rows with chevron (K, for Needs you).
46. Referee halves: blue with yellow outline when serving, grey otherwise, court lines inside (K). 47. Server dots (K). 48. "Tap if they won the rally" (K).
49. Green Online pill (I: amber Offline plus a full-width strip). 50. Undo, Timeout, Confirm row (C: pills to match the rest; Undo names what it removes; Confirm is a slide).
51. Notice with a yellow left bar (C: a yellow icon tile; same read, no bare accent stripe). 52. Tie card with yellow SL and white NT crests (K).
53. Countdown ring, 18:42 left to submit (I: ticks smoothly). 54. Three-step status bar, green, yellow, grey (K, reused for the three window states).
55. Lineup chips, black when picked, "2 of 2" (I: tick pops, count turns green). 56. Black "Submit lineup" pill, green Submitted tag (K).
57. Login gate: dark panel, yellow pill, court at the foot (K, reused for the enquiry band). 58. +91 block on the mobile field (K).
Not shown because they are outside the six screens: bracket, player profile, alerts, squad and fixtures.

## Tokens: style `original`
| Role | Light | Dark |
|---|---|---|
| Page, surface, sunken | `#FFFFFF` `#F3F4F0` `#E7E9E3` | `#0C0E0F` `#17191A` `#212425` |
| Text, secondary, hairline, control outline | `#111111` `#5A5C57` (6.8) `#D6D8D1` `#80837B` (3.9) | `#F1F2ED` `#A4A7A0` (7.9) `#2C3031` `#777B74` (4.5) |
| Slab, slab 2, slab line, text on slab 2 | `#0F1011` `#1C1E20` `#34373A` `#ADB0A9` | `#000000` `#151718` `#2D3032` same |
| Court: fill, deep (hero), kitchen, as text, as chart mark | `#1F4FD1` `#15389C` `#2C60E6` `#1F4FD1` `#1F4FD1` | same fills; text `#8FA8FF`; mark `#4B78F0` |
| Ball, highlight, shade, hole; text on ball | `#DDF33B` `#F6FF9C` `#9FB312` `#7E8F0B`; `#111` (15:1) | same |
| Live, ok, warning | `#D30005` `#15724A` `#8A4B00` | `#FF5F57` `#4CC088` `#F0B35A` |
| Pillars: Play, Builds, Events, Venues | `#1F4FD1` `#15724A` `#A05600` `#6638CC` | `#8FA8FF` `#4CCB8C` `#F0B050` `#B69CFF` |

Type: Big Shoulders Display 700 and 900; Instrument Sans 400, 600, 700; tabular lining figures. Hero `clamp(86px, 27.6vw, 212px)`/0.83; title 46; section 31; card 27; score 104; referee points up to 148. Spacing on 4: 8, 12, 16, 24, 40; gutters 16, 24, 32. Shape: pills for every control; tiles and score boxes square, as in the earlier design (`--r-tile`, `--r-box` are tokens). Motion tokens: press 130 ms to 0.97, fast 170, medium 260, slow 420, roll 380; `cubic-bezier(.23,1,.32,1)` out, `(.34,1.45,.5,1)` spring.

## Motion graphics (all off or instant under `prefers-reduced-motion`)
Brand moment on first open (non-blocking, text readable in under 0.5 s): ball drops and bounces, headline lines rise, court lines draw, yellow bar sweeps, logo ball spins. Live hero: Court 1's rallies play on the court (arc, shadow, dotted trace, landing mark), paused off screen and in a hidden tab. Rolling digits everywhere a score changes (they roll back on Undo). Serving ball slides and turns on a side out. Game point: yellow flag, yellow outline and one sweep of diagonal bands. Game or match won: a ball-yellow panel wipes across the scoreboard for 1.7 s. Momentum bar grows and the strip shifts; feed row drops in. Referee: ball mark where the finger lands, the blue fill crosses to the other half. Tabs: sliding indicator, views enter from the side they are on; segment thumb slides. Rails snap with dots. Start match flashes the court card and rolls "3 of 4" to 4. Ring ticks; chips and the Submitted panel pop; every card and button presses.

## Style: `night` (Night Session). The tournament under lights; dark-first
Fonts: Barlow Condensed Italic 700, 900 (only italic faces are loaded, so every display line slants) + Barlow 400, 600, 700. Hero 26.6vw, headings and buttons in capitals, tabular figures.
| Role | Light | Dark |
|---|---|---|
| Page, surface, sunken | `#F3F5FB` `#E6EAF5` `#D8DEEE` | `#060A1C` `#0E1531` `#161F46` |
| Text, secondary, control outline | `#0A0F2C` `#4A5375` (6.9) `#69739A` (4.3) | `#F1F4FF` `#A6B1D9` (9.3) `#6C78AA` (4.6) |
| Slab, slab 2, slab 3, text on slab | `#0A0F2C` `#151C45` `#212B5E` `#AEB8DE` (9.6) | `#02040F` `#0F1738` `#1B2452` `#AEB8DE` |
| Hero, ground, outlined numeral | `#0B1A5C` `#081447` `#3054CC` | same |
| Hot accent (Live, badges); text | fill `#FF2E6E`, navy text on it (5.3); text `#C8104A` (5.3) | text `#FF6B98` (7.3) |
| Electric blue (bands); blue as text | `#3D7BFF`; `#1F4FD1` | `#3D7BFF`; `#8EAAFF` (8.7) |
Shape: pills stay; tiles 4 px, score boxes 3 px and slanted 10°, tags are parallelograms. Signature: the tri-band (electric 62%, hot 22%, ball 16%) under the top bar, at the foot of tile art, on top of the scoreboard and under the referee header; a /// mark before each section heading; tone-on-tone speed bands on dark bands. Hero: floodlight beams (flat 7% white polygons), lamp heads from 768 px, three speed bands (navy, hot, ball), an outlined "26", the court on a darker ground, OPEN indented .26em.
Motion: press 110, fast 140, medium 220, slow 340, roll 300 ms; out `(.16,1,.3,1)`, spring `(.3,1.32,.5,1)`. Brand moment: the tri-band sweeps, bands wipe in, floodlights flicker on once, headline lines slide in on a skew, the ball drives in from the right and squashes. Hero rally: flat, fast drives (peak 2.4, 470 ms a shot). Game and match panel crosses on a 14° diagonal with a hot leading edge.

## Style: `fresh` (Fresh Court). Daylight and play; light-first
Fonts: Baloo 2 700, 800 (round and heavy; Ek Type's Bengali sibling, Baloo Da 2, fits a Kolkata web app) + Figtree 400, 600, 700. Hero headline in title case, 27vw.
| Role | Light | Dark |
|---|---|---|
| Page, surface, sunken | `#FFFAF0` `#F4EEDE` `#E9E1CB` | `#0B1510` `#14231B` `#1C2F24` |
| Text, secondary, control outline | `#102A1E` (14.7) `#4E5D52` (6.7) `#768373` (3.8) | `#F4F1E6` `#AFBCB0` (9.4) `#7A8C7E` (5.2) |
| Slab (green surround), slab 2, text on slab | `#0E5A38` `#0A4A2D` `#CDE6D7` (6.3) | `#0A2E1E` `#072416` `#C2DCCB` |
| Live court cards: fill, text, warning | `#1F4FD1`, `#DCE6FF` (5.4), `#FFD27A` (4.8) | same |
| Hero, grass, white lines | `#1A45C0` (white 7.9), `#2F8F5B`, 20% white | hero same, grass `#22714A` |
| Live; blue as text | fill `#C42A1F` (white 5.7) | text `#FF7A6E` (7.3); `#9DB4FF` (9.2) |
Shape: tiles and cards 22 px, fields 14, score boxes 8; pills 52 px tall (46 small) with 2 to 2.5 px outlines. The live surfaces are courts: rail cards, court board, scoreboard and tie card are court blue on green, the rail cards and scoreboard framed by an inset white line; the referee's halves are two court halves. Stickers: date stamps, the Live tag, the cup, crests and the game point flag get a white ring, a soft shadow and a slight turn. Hero: the court on a green ground, its white lines drawn large from above.
Motion: press 140 to .94, fast 180, medium 300, slow 480, roll 460 ms; out `(.22,1,.36,1)`, spring `(.34,1.9,.45,1)` on digits, tab highlight and segment. Brand moment: lines rise with overshoot, the ball drops and bounces three times, the Live sticker pops. Hero rally: high lobs that bounce (peak 6.4, 900 ms, hop .58). Game and match panel pops in and settles; the tab highlight is a pill that springs.

## How a style is built
Fonts in the one `<link>`; three token blocks in CSS section 2 (light on `:root[data-style]`, dark twice); overrides in section 7, each starting `:root[data-style="…"]`; one `STYLES` entry with `short` and `motion`. Hidden hooks Original+ never shows: `.hero-fx` (`fx-bands`, `fx-beam`, `fx-lamp`, `fx-num`, `fx-lines`), `.hc-sur` (ground), `.oc-no` (outlined court number). Switching style replays the brand moment once.

## Known weaknesses
- Night: dark and light phones look alike, because hero, bands and slabs are midnight in both; light mostly shows on lists and forms. The outlined "26" is mostly hidden behind KOLKATA on a phone.
- Night: capitals on buttons and section heads cost a little reading speed; the referee keeps sentence case so Undo stays readable.
- Fresh: Baloo is wide, so "On time" and "12:30 PM" wrap in the organiser summary on phones, and the hero headline is smaller than in the other styles.
- Fresh: blue court cards on a green band are loud next to cream surfaces; Live stickers on court cards compete with the court name.
- The hero is the richest thing; Following, the form and the organiser lists are plain by comparison.
- Two balls share the hero (brand ball, rally ball). A label says "Court 1, live", but it is a risk.
- The 2 by 2 court board is tight at 360 px; category lines wrap to two.
- The yellow game panel hides the scoreboard for about a second; it shows the game score itself.
- Service pillar art is court art in three colours with a small line motif; it reads as decoration.
- In-Play tabs (Matches, Tournaments, Players) are light; other tabs, entry, alerts and Manage flows show a grey demo note.

## Cost to build in React Native
Medium; each new style adds about a day (tokens, a handful of overrides, its hero pieces). Night's slants are `skewX` transforms; Fresh's stickers are rotation plus a shadow. Layout is flexbox, absolute positioning and solid fills; graphics are `react-native-svg` (ball with one radial gradient, both courts, ring, outlined numerals as stroked SVG text). Reanimated work: digit roll (translate in a clipped box), serving ball (translate plus rotate), hero rally (one shared value driving ball, shadow and trace path), panel wipe, sliding tab and segment indicators, slide to confirm (pan gesture). Diagonal bands are an SVG pattern (CSS uses a repeating gradient). Rails are `FlatList` with `snapToInterval`. No blur, blend modes or variable axes.
