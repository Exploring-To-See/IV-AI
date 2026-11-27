# Pickleball rules guide: diagrams

Eight diagrams for the "Pickleball rules" guide view (`docs/rules/pickleball-guide.md`, markers `[Diagram Dn]`). Geometry is from the 2026 USA Pickleball Official Rulebook (rule numbers in brackets). Draw each as an `react-native-svg` component that reads `useTheme().colors` (CLAUDE.md rule 8); reuse the court art of SYS-008 where it fits.

## Common system

**Units.** Every coordinate below is in **feet ×10** (1 ft = 10 units), so a value of 70 is 7 ft. Inches are converted (2 in = 1.667 units). Each diagram gives its `viewBox`; scale it to the column width.

**The court in these units** (3.A, Figure 3-1):
- Court: 200 wide (20 ft) × 440 long (44 ft). Origin at the top-left outer corner of the court; x runs across, y runs from the far baseline (y = 0) to the near baseline (y = 440). Portrait, because the view is phone first.
- Net: on y = 220.
- Kitchen (non-volley zone): y 150 to 220 (far side) and y 220 to 290 (near side); 70 deep (7 ft), 200 wide (3.A.4.c).
- Service courts: far side y 0 to 150, near side y 290 to 440; each split at x = 100 (3.A.4.d, 3.A.4.f). Each is 100 × 150 (10 × 15 ft).
- Lines: 2 in wide (3.A.4.e) = 1.667 units. Measurements are to the **outside edge** of perimeter and kitchen lines (3.A.2), so draw every perimeter line **inside** the court edge (stroke centred 0.833 inside), and each kitchen line on the side **away from the net** inside the 70 (far kitchen line occupies y 148.333 to 150; near one y 290 to 291.667). The centreline is centred on x = 100. Clamp any line to at least 1.5 rendered px so it stays visible on a phone; never round the court's outer size.
- Net posts: 22 ft apart inside to inside (3.B.2): posts at x = -10 and x = 210, diameter at most 3 in (2.5 units).

**Labels and right / left.** "Right" and "left" are always the player's own right and left when facing the net. On the near half (y 290 to 440, players facing up), the right service court is x 100 to 200. On the far half (players facing down), the right service court is x 0 to 100. Label each half "Right" and "Left" from its own players' view; this is the commonest confusion in the sport.

**Colour roles** (token names from `src/theme/tokens.ts`):

| Role | Token |
|---|---|
| Court surface | `court` |
| Surround (playing surface outside the court) | `court-deep` |
| Kitchen fill | `court-kit` |
| Court lines | `court-line` |
| Net | `court-net` |
| Ball | `ball` with `ball-hole` dots; shadow `court-shadow` |
| A fault or an "out" area | `live` (stroke or hatching, never the only cue) |
| A legal or "in" area | `ball` fill at reduced opacity, plus a text label |
| Labels on the court | `on-court`, quieter ones `on-court-muted` |
| Labels off the court | `text`, `text-muted` (or the nearest existing text tokens) |

**Accessibility.** Each diagram has a `role="img"` and an accessible name and description, given below as **Alt**. Information is never by colour alone: "in" and "out" areas also carry text or hatching. Labels are at least 12 px rendered. Motion: none (D-19); a sequence is shown as numbered panels, not animation.

---

## D1. The court and its dimensions

Section: "The court" (3.A, 3.B).

- `viewBox="-70 -110 340 680"`: the court plus a surround of the **recommended** tournament playing surface, 34 × 64 ft (3.A.3), which is 70 each side and 100 each end. Draw the surround in `court-deep`, x -70 to 270, y -100 to 540. Mark its outline with a thin dashed `court-line` and the label "Recommended space 10.36 × 19.5 m (34 × 64 ft)". A second dashed rectangle x -50 to 250, y -80 to 520 is the **minimum** 30 × 60 ft (9.14 × 18.29 m), labelled "Minimum".
- Court rectangle 0,0 to 200,440 in `court`; kitchens y 150 to 290 in `court-kit` (net splits them); lines as in the common system.
- Net: a line from (-10, 220) to (210, 220), 3 units thick, in `court-net`; posts as circles r = 1.25 at (-10, 220) and (210, 220).
- Dimension arrows (thin `text` lines with arrowheads, outside the court):
  - Width: above the far baseline, y = -20, x 0 to 200: "6.10 m (20 ft)".
  - Length: left of the court, x = -30, y 0 to 440: "13.41 m (44 ft)".
  - Kitchen depth: right of the court, x = 225, y 290 to 220: "2.13 m (7 ft)".
  - Service court depth: right, x = 225, y 290 to 440: "4.57 m (15 ft)".
  - Service court width: below the near baseline, y = 460, x 100 to 200: "3.05 m (10 ft)".
- Labels in each area: "Kitchen (non-volley zone)" in both kitchens; "Right service court" and "Left service court" per the right / left rule above; "Baseline", "Sideline", "Centreline", "Net".
- **Net height inset** (bottom right, its own small `viewBox` of 240 × 60, scale 1 unit = 1.2 in): an elevation of the net from post to post, 220 wide, posts at x = 0 and x = 220, ground at y = 60. Top of the net 36 in (30 units) above the ground at each sideline position (x = 10 and x = 210), dipping in a smooth curve to 34 in (28.33 units) at the centre (x = 110). Labels "91.4 cm (36 in) at the sides" and "86.4 cm (34 in) in the middle" (3.B.6, 3.B.7).
- **Alt:** "Pickleball court, 6.10 by 13.41 metres. A 2.13 metre kitchen on each side of the net. Behind each kitchen, a right and a left service court, each 3.05 by 4.57 metres. The net is 91.4 centimetres high at the sides and 86.4 in the middle."

## D2. The kitchen

Section: "The kitchen (non-volley zone)" (3.A.4.c, 11.A).

Two panels side by side on wide screens, stacked on a phone.

**Panel A, top view** (`viewBox="-20 140 240 170"`, showing y 150 to 300 of the court: the near kitchen and a strip behind it):
- Near kitchen y 220 to 290 in `court-kit`, its line at y 290 to 291.667 emphasised (2× stroke) with the label "The line is part of the kitchen".
- Three player figures (simple top-view circles r = 8 with a paddle stub), each with a ball just in front of the paddle at the net side and a tag:
  1. At (50, 305), both feet behind the line, volleying: tag "Volley: OK", `ball` tick.
  2. At (100, 289), toe touching the line, volleying: tag "Toe on the line while volleying: fault", `live` cross.
  3. At (160, 250), inside the kitchen, ball shown with a bounce mark at (160, 238): tag "Ball has bounced: OK to hit from the kitchen", `ball` tick.

**Panel B, side view** (`viewBox="0 0 300 140"`, 1 unit = 1 in vertically, 10 units = 1 ft horizontally): ground line at y = 120; net at x = 0 rising to 34 in (y = 86); kitchen shaded on the ground from x = 0 to 70 with a flat band 4 units high only. A player at x = 85 volleys a ball at x = 60, y = 60 (in the air over the kitchen): tag "The kitchen is flat: volleying over it is fine if you are not touching it". A dashed arc from the player's feet at x = 85 forward to x = 62 on the ground: tag "Momentum carries you in after the volley: fault, even after the rally" (11.A.2).

- **Alt:** "The kitchen is the 2.13 metre zone next to the net, including its line. Volleying while touching it, or stepping into it from a volley, is a fault. You may stand in it to hit a ball that has bounced. It is flat, so volleying over it is allowed."

## D3. The serve diagonal

Section: "The serve" (7.A, 7.E, 8.C).

- `viewBox="-20 -20 240 500"`, full court.
- Server on the near side, **right** serving area: a figure at (150, 455), behind the baseline, between x 100 and 200. Shade the right serving area: x 100 to 200, y 440 to 470 (an "imaginary extension" of the centreline and sideline, 3.A.4.g) with a dashed outline and the label "Serve from here: behind the baseline, between the lines extended".
- Target: the far side's right service court from the receiver's view, which is **x 0 to 100, y 0 to 150**. Fill it in `ball` at reduced opacity, label "Serve must land here". Emphasise its three lines that count as **in** (baseline y 0, sideline x 0, centreline x 100) with a small "In" tag, and the kitchen line y 148.333 to 150 with an "Out on the serve" tag in `live`.
- Flight: a dashed arc from (150, 440) to (50, 75), with the ball drawn at (50, 75).
- Mirror ghost (40 % opacity): the left-court serve from (50, 455) to the far left service court x 100 to 200, y 0 to 150, to show the X pattern.
- Foot inset (bottom left, enlarged): two footprints at the baseline. Good: both behind the line, one on the ground. Fault: a heel on the baseline, tagged "Foot on the line: fault".
- **Alt:** "The server stands behind the baseline on one side of the centreline and serves diagonally across the net. The ball must clear the kitchen and land in the opposite service court. Landing on the baseline, sideline or centreline is in; on the kitchen line it is out."

## D4. The two-bounce rule

Section: "The two-bounce rule" (10.A).

Four numbered panels, each a small full court (`viewBox="-10 -10 220 460"` each), in a row on wide screens and a 2 × 2 grid on a phone. Serving side at the bottom (near side), receiving side at the top.

1. **Serve.** Ball path from (150, 440) to a bounce at (50, 90) (bounce shown as a ring). Caption: "1. Serve. It must bounce."
2. **Return.** Ball path from the receiver at (50, 20) to a bounce at (140, 380). Caption: "2. Return. It must bounce too."
3. **Third shot.** Path from (140, 400) to (60, 120), no bounce ring; the receiver at (60, 160) volleys. Caption: "3. Now anyone may volley."
4. **Fault example.** The serving side's player at (120, 300) volleys the return before it bounces, with a `live` cross. Caption: "Volleying the return of serve: fault."

- **Alt:** "Step 1: the serve must bounce before it is returned. Step 2: the return must bounce before the serving side hits it. Step 3: after that, players may volley. Volleying the return of serve is a fault."

## D5. Where the server stands in singles

Section: "Singles, side-out scoring" (5.A.1) and rally scoring (14.A).

Two half-court panels (near side only, `viewBox="-10 280 220 200"`), side by side:

- **Even score (0, 2, 4 ...):** server figure at (150, 455) in the right serving area; arrow toward the far right court (drawn as an arrow leaving the top of the panel at x = 50). Score chip above: "Your score 4 (even): serve from the right".
- **Odd score (1, 3, 5 ...):** server at (50, 455) in the left serving area; arrow leaving at x = 150. Chip: "Your score 7 (odd): serve from the left".
- **Alt:** "In singles, serve from the right when your score is even, and from the left when it is odd."

## D6. Where doubles players stand: even and odd scores

Section: "Side-out scoring in doubles, step by step" (5.B.3), and the worked example.

**Part A, the rule.** Two half-court panels (near side, as D5). Two figures per team, the starting server marked with a band icon and the letter "S" (16.H, 18.C):
- **Team score even:** S at (150, 400) on the right, partner at (50, 400) on the left. Chip: "Even: starting server on the right".
- **Team score odd:** S at (50, 400) on the left, partner at (150, 400) on the right. Chip: "Odd: starting server on the left".
- Footnote: "The same is true when receiving."

**Part B, the worked example.** A strip of seven mini full courts (`viewBox="-10 -10 220 460"` each, rendered about 90 px wide on a phone, scrolling sideways inside the diagram only with snap, or wrapping on wide screens). Blue at the bottom (Asha "S", Bina), Gold at the top (Chetan "S", Dev). In each panel: the four players at their positions, the server highlighted with a `ball` ring, an arrow from server to receiver, and the call below in large type. Positions use x = 150 for the right and x = 50 for the left on the near half, and x = 50 for the right and x = 150 for the left on the far half (players' own view). Exact content, matching the table in the guide:

| Panel | Blue near half (right x 150, left x 50) | Gold far half (right x 50, left x 150) | Server → receiver | Call under the panel |
|---|---|---|---|---|
| Start | Asha right, Bina left | Chetan right, Dev left | Asha → Chetan | 0–0–2 |
| After 1 | Asha left, Bina right | Chetan right, Dev left | Asha → Dev | 1–0–2 |
| After 2 | Asha left, Bina right | Chetan right, Dev left | Chetan → Bina | 0–1–1 |
| After 3 | Asha left, Bina right | Chetan left, Dev right | Chetan → Asha | 1–1–1 |
| After 4 | Asha left, Bina right | Chetan left, Dev right | Dev → Bina | 1–1–2 |
| After 5 | Asha left, Bina right | Chetan right, Dev left | Dev → Asha | 2–1–2 |
| After 6 | Asha left, Bina right | Chetan right, Dev left | Bina → Chetan | 1–2–1 |

(Call is serving team's score first, so the numbers flip when the serve changes hands.)

- **Alt (Part A):** "In doubles, the team's starting server stands on the right when the team's score is even and on the left when it is odd. The partner stands on the other side." **Alt (Part B):** the guide's table already gives the sequence as text; the diagram's accessible name is "Worked example of seven doubles rallies" and it points to the table.

## D7. Changing ends

Section: "Switching ends" (21.B, 21.F).

A horizontal score track for each game length, plus a match timeline.

**Part A, the end-change points.** Three tracks, each a row of numbered dots from 0 to the target (11, 15, 21), the dot at the change point enlarged with a double-arrow icon and the label "Change ends":
- Game to 11: change at **6**.
- Game to 15: change at **8**.
- Game to 21: change at **11**.
Caption under the tracks: "Only in a one-game match or the deciding game. The same player keeps serving. Up to 1 minute."

**Part B, a best-of-3 match.** A timeline: "Game 1" block, a swap icon with "Change ends, 2 min break", "Game 2" block, swap icon, "Game 3" block with the swap icon at its 6 mark. Two small court icons beside the timeline show Team A at the bottom end in game 1 and at the top end in game 2.

- **Alt:** "Players change ends after every game. In a one-game match or a deciding game they also change ends when the first side reaches 6 in a game to 11, 8 in a game to 15, or 11 in a game to 21."

## D8. Reading the score call

Section: "Side-out scoring in doubles, step by step" (6.B), and rally scoring (14.A.3). Optional, small.

- The call "4–2–1" in the scorer's large score type, with three labelled brackets under it: "Serving side", "Receiving side", "Server 1 or 2".
- A second line "7–4" with two brackets: "Server's score", "Receiver's score", and the note "Singles, and all rally scoring".
- No `viewBox` geometry: lay out as text with SVG brackets 2 px thick in `text-muted`; uses the scoreboard's number font.
- **Alt:** "A doubles score call has three numbers: serving side's score, receiving side's score, and the server number. Singles and rally scoring use two numbers: server's score, then receiver's."
