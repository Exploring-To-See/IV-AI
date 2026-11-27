# A. Scorebug

Open `scorebug.html` (one file, 100 KB). Screens: `#home #play #match #ref #org #owner`. Screenshots in `shots/`.

## The idea
The product behaves like a TV score graphic. One object, the **score slab**, carries every match everywhere: a dark strip on top (court, state, category), side A always first, numbers on square plates, the serving side's plate in ball yellow with a small "serving" flag. The same slab is a card on Home and Play, a board tile for the organiser, the hero of the match centre, a sticky mini bar, and the referee's two tap zones. The slab grows a band when it matters: game point, match point, side out, final, "Started · 0-0-2". Flat fills, 2 px rules, square corners, no shadows. The score is the largest thing on any screen that has one.

## Tokens
| | Light | Dark |
|---|---|---|
| Page / slab / strip | `#ECEEF1` / `#FFFFFF` / `#0B0C0E` | `#0A0B0D` / `#15171A` / `#25282D` |
| Ink 1, 2, 3 | `#0B0C0E` `#363B43` `#596069` | `#F4F5F6` `#C2C7CE` `#969DA7` |
| Rule / strong rule / control outline | `#D0D4DA` / `#0B0C0E` / `#68707A` | `#2B2F35` / `#F4F5F6` / `#838A94` |
| Action (court blue) / link | `#1F4FD1` / `#1F4FD1` | `#2D5EE8` / `#8FA8FF` |
| Live, serving (ball yellow, always with a label) | `#DDF33B` fill, ink text, ink edge | `#DDF33B` fill, ink text |
| Number plate | white, 2 px ink edge | `#333842`, no edge |
| Side A / side B | `#1F4FD1` / `#0B0C0E` | `#6C90FF` / `#F4F5F6` |
| Ok / warning | `#0A6B3B` / `#B4231A` | `#62D69C` / `#FF8F85` |
| Pillars | Play `#1F4FD1`, Builds `#0E7A4B`, Events `#F2A413` (ink text), Venues `#6B3FD4` | same |

- **Type:** Big Shoulders Display 700 and 900 (headings, labels, every score); Instrument Sans 400, 500, 600 (text). Tabular figures everywhere. Scale 12, 13, 14, 16 text; 14, 20, 28, 44 display; scores 18 to 116 on a phone.
- **Space:** 4, 8, 12, 16, 24, 32, 48. **Radius:** 0. **Lines:** 2 px. **Touch:** 44 px minimum; referee zones fill the screen.
- **Motion:** press 120 ms (scale 0.97); digit roll 280 ms (180 ms for the referee); band and mini bar 260 ms; one easing, `cubic-bezier(.23,1,.32,1)`. Only the live dot loops. All of it stops under reduced motion.

## What each screen does differently from the old demo
- **Home:** no blue banner and no sideways-swiping cards. The three live courts are stacked slabs with real scores; Play is one large blue block, the other three pillars are a quiet list with Enquire; the form validates and confirms inline.
- **Play:** all four courts visible without swiping; Court 4 shows its start time as a plate. Tournaments is a list with a places meter, not a funnel. Desktop is two panes behind a side rail.
- **Match centre:** one scroll instead of four tabs. Hero slab with earlier games as dim plates, the score call, a game-point band, a sticky mini slab, momentum as run-length bars, feed and stats. Two panes on desktop. It plays itself with side-out rules.
- **Referee:** the score call and the serving strip are words, not dots. Undo names what it removes; Confirm is a slide; offline is a full-width strip with a rising count; the winner's zone says "Won".
- **Organiser:** a 2 by 2 court board (4 across on desktop) instead of a swipe; summary strip, Up next, Needs you, activity log. Start match works and the summary updates.
- **Team owner:** a square countdown ring, three explicit window steps, picking on the same screen, a counter per match, and a submit that says who cannot see it and until when.

## Verified
Playwright, light and dark, all six screens at 360, 390, 430, 768, 1024 and 1440, and the interaction states at five of those widths (not 430): no sideways scroll, no clipped or truncated text, no console errors, one external request (the font stylesheet), text 4.5:1, control outlines 3:1, targets 44 px or more. Demo strip controls are 30 px high by brief.

## Known weaknesses
- The referee screen is the closest to the old demo (two stacked zones, big digits). It is better finished, not a new idea.
- Play at 1024 to 1279 px stacks the four courts, so the left pane runs longer than the right.
- On a 360 px phone, or in a phone browser with its toolbars showing, the last row of the court board needs a short scroll. During a game-point band on Court 1 the same happens at 390 by 844.
- The home entry card on a tablet has spare room between the facts and the price.
- In dark, non-tappable slabs are separated by fill only; tappable match slabs carry a 3:1 edge.
- Only Court 1 has a match centre; other courts say so in a demo note. The demo match restarts 15 seconds after its final.
- Big Shoulders "11" is two thin strokes. It reads at 23 px and up; the earlier-game score on the phone court board is 18 px and is the weakest numeral in the file.

## Cost to build in React Native (estimate, relative sizes)
Everything is flex, borders, absolute position, SVG, transform and opacity. No blur, blend, gradient, shadow or variable font axis.
- **Small:** tokens and both themes, the slab in all sizes (Views and borders), tags, meters, momentum bars, forms, tab bar.
- **Medium:** digit roll (a clipped View and Reanimated translateY), the expanding band (animated height), the sticky mini slab (scroll offset), the square ring (react-native-svg path with an animated dash offset), slide to confirm (Gesture Handler pan with a keyboard and screen-reader action).
- **Medium:** side rail and two-pane layouts from 1024 px (`useWindowDimensions`, not CSS).
- **Watch:** load Big Shoulders 700 and 900 as two static files, and test its line heights on both platforms before fixing plate sizes.
