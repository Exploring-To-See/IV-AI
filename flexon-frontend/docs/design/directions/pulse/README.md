# B. Pulse

Open `pulse.html` (one self-contained file, 96 KB; the only request is the Google Fonts stylesheet). Screens: `#home`, `#play`, `#match`, `#ref`, `#org`, `#owner`. Screenshots are in `shots/`.

## The idea
A live-score product crossed with a precise utility. Dense rows, calm surfaces, numbers first. Three rules carry it:

1. **The live score is a small court.** A match in play shows its current game in a court-blue cell split by a white net line, one side's points in each half. Finished games are plain numerals beside it. The same cell runs from a 46 px tile on the organiser board to the two full-screen tap areas of the referee.
2. **The ball only ever sits on court blue.** The yellow ball marks the serving side and carries the server number (1 or 2) inside it. Yellow on blue is 5.47:1 in both themes, which solves yellow failing on white. Yellow appears nowhere else except the "Live" tag.
3. **Names in the grotesk, facts about them in the condensed face.** Sofia Sans for names, headings and prose; Sofia Sans Condensed for every numeral, time, label and status line. That is what lets a court row hold category, round, score and serve state on a 360 px phone.

## Tokens
All colours are tokens on `:root`, with dark values under the media query and `[data-theme="dark"]`.

| Role | Light | Dark |
|---|---|---|
| Page / surface / sunken | `#F1F3F8` / `#FFFFFF` / `#E8ECF3` | `#080C14` / `#10151F` / `#0B1018` |
| Hairline / control outline | `#DCE1EB` / `#76819A` (3.9:1) | `#212A3A` / `#74809A` (4.6:1) |
| Text / secondary / tertiary | `#0C1322` / `#3F4961` (9.0) / `#5A657E` (5.8) | `#EDF1F8` / `#B7C0D0` (10.0) / `#909BB0` (6.5) |
| Action blue: fill / text and lines | `#1F4FD1` / `#1F4FD1` (6.8) | `#1F4FD1` with `#5F82F2` edge / `#8FA8FF` (8.0) |
| Court cell and ball | `#1F4FD1`, `#DDF33B`, ink `#0C1322` on yellow (15:1) | same |
| OK / problem | `#0A7647` / `#B3261A` | `#4CCB8C` / `#FF8B7B` |
| Pillars: Play, Builds, Events, Venues | `#1F4FD1` `#0A7647` `#A05600` `#6638CC` | `#8FA8FF` `#4CCB8C` `#F0B050` `#B69CFF` |

- **Type:** Sofia Sans 400, 600, 700; Sofia Sans Condensed 500, 700, 800. Tabular lining figures everywhere; the condensed 1 has a flag and a foot, so 1/7 and 6/8 hold at 12 px. Sizes: 26/30 title, 18/24 section, 16 body and names, 15 condensed meta, 20 row score, 44 match score, 116 referee points.
- **Spacing:** 4, 8, 12, 16, 24, 32, 40. Gutters 16 px on phones, 24 from 768, 32 from 1024. **Radius:** 4 (cells, tags), 6 (panels, buttons), 8 (referee areas). The ball and the countdown ring are the only round things.
- **Motion:** a changed number ticks up (220 ms, `cubic-bezier(.23,1,.32,1)`), the newest rally row flashes once, the Live dot pulses, buttons press to 0.97. All off under reduced motion.

## What changes from the old demo
- **Home:** no splash and no hero. It opens on what is on now: the live tournament with its three courts and the entries-open event as structured facts (dates, fee, places, closing date). Play is the one pillar with a primary action; the three services carry a labelled photo placeholder and "Enquire", which preselects the form.
- **Play:** the sideways rail of live cards is a list with all four courts in the first phone viewport; a 2 by 2 grid on desktop with Following and Top players in a side column. Four tabs; bell and Log in in the top bar.
- **Match centre:** one scroll instead of three tabs. A compact scoreboard docks under the top bar once the main one scrolls away. Momentum has two lanes and tells a point (filled) from a rally won on the other side's serve (outline). The feed marks runs ("4 in a row") and game ends. Two panes on desktop.
- **Referee:** two court-blue tap areas with 116 px points, a yellow serving tag with the server number, Undo that names what it removes and sits apart from the tap areas, a full-width offline strip with the saved count, slide to confirm, then "Result locked".
- **Organiser:** every court on one screen (2 by 2 on a phone, four columns from 1280): score, elapsed time, referee connection, stream, Score and Manage. A problem court gets a red outline and words. Start match turns Court 4 live and updates the summary and the log. Needs you, Up next and the activity log sit beside the board on desktop.
- **Team owner:** the three window states are a labelled track under the ring. Mixed doubles is two columns, "One man" and "One woman", so the rule is the layout. A docked bar always shows how many picks are left and the Submit button.

## Known weaknesses
- It is the quietest of the three directions. Away from live scores (Home's lower half, forms) it relies on type and spacing alone and can read as plain.
- The court cell is small in list rows; on a cheap phone in sunlight the 16 px ball with an 11.5 px digit is at the limit. The status line under each row repeats it in words.
- Two blue tap areas look alike; the serving side is told by the yellow tag only.
- Organiser tiles are tight at 360 px, and tiles with less data leave empty space above their buttons.
- Not built here: alerts, entry and payment, Manage sub-flows, the other tabs, a command palette. They show a grey demo note.
- Dark primary buttons and the dark court cell rely on a lighter edge or white numerals, since `#1F4FD1` on the dark surface is 2.7:1.

## Cost to build in React Native
Low. Everything is flexbox, borders, solid fills and `react-native-svg` (icons, ball, court art, ring). No blur, blend modes, CSS grid or variable-font axes; six static font files. Work that is more than styling: the docking scoreboard (scroll listener plus Reanimated translate), slide to confirm (pan gesture), the number tick (Reanimated layout animation keyed on the value) and the ring (`strokeDashoffset`). The Play list uses CSS `order` to place Following second on phones; in React Native that is a conditional render order.
