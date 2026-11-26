# FLEXON redesign: direction demo brief

Ishan allowed a full redesign (decision L-16) and approves it from a clickable demo. Three designers each build ONE direction as a self-contained, clickable, responsive HTML page showing the same six screens with the same content. Ishan opens them on his phone, so the phone experience is the real one; desktop is shown to him as screenshots.

His answers (questions-log 5 to 8): keep **court blue `#1F4FD1`** and **ball yellow `#DDF33B`** as brand anchors and rethink everything else; redesign looks, navigation and flows; it should feel like **live-score products**, **broadcast and pro tours**, and **clean modern utility** (he did not pick the editorial premium-brand feel); approve from 3 directions on 6 key screens, phone and desktop, light and dark.

Read before designing: `docs/design/research.md` sections 4, 5.1, 5.2, 5.6 and 6 (61 sources; the IA changes in section 4 are adopted below), and look at `reference/walkthrough/page-05.jpg`, `page-08.jpg`, `page-12.jpg`, `page-22.jpg`, `page-24.jpg` to see the demo being replaced.

## The three directions

| Slug | Name | One line |
|---|---|---|
| `scorebug` | **A. Scorebug** | Broadcast. The product behaves like a TV score graphic: flat slabs of type and colour, the score is always the largest thing. Big Shoulders display + Instrument Sans text. Dark is home for match surfaces, light for admin and forms. Square slabs, 2 px rules, no shadows. Score digits roll; the scoreboard expands on game point. Research section 5.3. The risk to beat: it must be visibly better than the old demo, not the same thing tidied. |
| `pulse` | **B. Pulse** | Live-score product meets clean utility. Dense, fast, numbers first: compact rows grouped by tournament and court, tabular numerals, quiet neutral surfaces with a slight blue bias, small radius, hairlines, almost no decoration. Blue is the action colour; yellow means one thing only: live or serving. A modern grotesk family with a condensed companion for scores (choose from Google Fonts, e.g. Sofia Sans + Sofia Sans Condensed, or Barlow + Barlow Condensed; not Big Shoulders, not Archivo). Feels like the best football or tennis score product crossed with a precise productivity tool. Light and dark are equals. Motion is minimal: a number tick, a live pulse. |
| `courtlines` | **C. Court Lines** | The court is the design system. Court lines (baseline, kitchen line, centre line, service boxes) are the grid, dividers, frames and charts. The four pillars are four court surfaces: Play blue, Builds green, Events amber, Venues violet. The ball is the only round thing and the only yellow thing: it marks the server, the live match, the active tab. Archivo (or Anybody) display in a few discrete widths + Instrument Sans text. Square, visible 2 px painted lines. The referee's two tap areas are the two ends of a court; the organiser's board is a plan of the venue. Research section 5.5. The risk to beat: lines must carry meaning and never clutter dense screens. |

Each direction must be clearly different from the other two at a glance, and each must be excellent in its own terms: best in the world for this category is the bar.

## Rules for every direction

- **Brand anchors:** court blue and ball yellow stay. Contrast facts (research 5.1): blue on white 6.78:1; blue on near-black fails as text (use a lighter tint such as `#8FA8FF` for text and lines in dark, keep `#1F4FD1` for fills); yellow on white fails (in light it is only a fill behind dark text); black on yellow 15:1.
- **Both themes fully designed.** Text 4.5:1, large text and control outlines 3:1; aim higher: it is used at a court in sunlight. State is never colour alone (live, serving, won, offline also get a label or shape).
- **Numbers:** tabular figures everywhere; scores must pass the 1/7 and 6/8 test at small sizes.
- **Touch:** every target at least 44 px; the referee's tap zones are huge and far from Undo.
- **Buildable in React Native** (the real build is Expo + NativeWind + react-native-svg + Reanimated). Design in HTML/CSS for speed, but use only what that stack can reproduce: flexbox (no layouts that need CSS grid auto-placement tricks), absolute positioning, borders, SVG, transforms, opacity, simple timed and spring animation. No backdrop blur, blend modes, clip-path text effects, or continuously variable font axes (pick at most 3 discrete styles per family). Two font families at most.
- **No AI-look defaults:** no gradient washes, no glassmorphism, no glow, no emoji as icons, no "rounded card with a left accent bar", no purple-blue hero. No stock photos and no invented imagery: graphics are drawn (SVG court art, charts). Where a real photo would go in the final product, show a labelled placeholder frame ("Project photo from Flexon").
- **No invented facts.** Use only the content below. Builds, Events and Venues get no made-up proof numbers, clients or prices.
- **Copy:** "web app", never "app"; sentence case in running text; Indian formats (`₹1,400`, `+91 98300 12345`, `3:00 PM`, "24 to 25 Oct").
- **Motion** respects `prefers-reduced-motion`; nothing decorative loops for ever except a small live indicator.

## New information architecture (same in all three)

- Play navigation is four destinations: **Home, Matches, Tournaments, Players**. Bell (2 unread) and **Log in** (avatar when logged in) live in the top bar. Bottom tab bar on phones; a side rail from 1024 px.
- The old funnel (sports → pickleball → format) is gone: Tournaments is one list with filter chips (format, status) and a quiet sport switcher where the other five sports say "Coming soon".
- No blocking splash.
- Home page has three bands: what is on now, the four pillars (Play is visibly the product, the other three are services), enquiry.
- Match centre is one scroll on a phone (sticky compact scoreboard, stream, momentum, feed, stats) and two panes on desktop.
- Organiser Today is a court board with every court visible at once, an "Up next" queue and a "Needs you" list.
- Referee: Undo says what it removes; Confirm is a slide; a full-width strip when offline with the saved-rally count.
- Team owner: three explicit window states (opens at, open with countdown, closed with what stands); four tabs Next tie, Squad, Fixtures, Payments.

## The six screens and their content (identical data in every direction)

Hash names are exactly: `#home`, `#play`, `#match`, `#ref`, `#org`, `#owner` (plain `#name` only).

### 1. `#home` FLEXON home (`/`)
- Top bar: FLEXON wordmark, "Log in".
- Band 1, on now: "Kolkata Open 2026 · Live · Day 3 of 4 · Flexon Arena, Salt Lake" with the three live courts (below) and a link "Live matches"; and "Entries open: Diwali Doubles Bash 2026 · 24 to 25 Oct · ₹1,400 per pair · 30 of 80 places left · closes 18 Oct" with "Enter".
- Band 2, the ecosystem, "FLEXON, the sports ecosystem": **FLEXON PLAY**: "Tournaments, player profiles, registrations, scores and rankings." (action: "Open Play"). **FLEXON BUILDS**: "Sports court construction, design, flooring, lighting and infrastructure." **FLEXON EVENTS**: "Tournament planning, leagues, competitions and sports events." **FLEXON VENUES**: "Venue listings, court discovery, bookings and venue partnerships." The last three each have "Enquire". Pillar accents: Play blue, Builds green, Events amber, Venues violet (choose exact values that pass contrast in both themes).
- Band 3, enquiry form: Name, Mobile (+91), Email, Message, "About" select (Builds, Events, Venues), "Send enquiry" (shows an inline confirmation; nothing is sent).

### 2. `#play` Play home (`/play`)
- Header: "Kolkata Open 2026", Live, "Day 3 of 4, quarter-finals on 4 courts", Flexon Arena, Salt Lake.
- **On court now** (all visible without sideways swiping):
  - Court 1 · Men's doubles open · Quarter-final 1 · Live: **Sen / Mehta** 11, 6 v **Rao / Nair** 5, 6. Game 2, Sen / Mehta serving, second server.
  - Court 2 · Women's doubles · Quarter-final 2 · Live: **Kapoor / Bose** 7 v **Shah / Iyer** 3. Game 1, Kapoor / Bose serving.
  - Court 3 · Men's singles · Group B · Live: **Das** 12 v **Malhotra** 7 (one game to 15, rally scoring). Malhotra serving.
  - Court 4 · next: 12:30 PM · Mixed doubles 3.5 · Group A: Jain / Pillai v Qureshi / Gupta.
- **Following**: empty state, "Follow a match or a tournament and it stays pinned here."
- **Tournaments**: Diwali Doubles Bash 2026 (Entries open, 24 to 25 Oct, Flexon Arena, Salt Lake, 50 of 80 places taken, closes 18 Oct, "Enter, ₹1,400 per pair"); Flexon Team League 2026 (League, 7 to 15 Nov, 5 of 8 teams).
- **Champions**: Summer Slam, Jun 2026, 84 entries: Men's doubles open Rao / Nair; Women's doubles Kapoor / Bose; Mixed doubles open Das / Roy.
- **Top players**: Aarav Sen (Salt Lake), Flexon rating 4.21, 41 matches, 31 won, 76% win rate, form W W W L W; then Kabir Mehta 4.18, Vikram Rao 4.10, Ananya Bose 3.94.
- Navigation: Home, Matches (3 live), Tournaments, Players; bell with 2; Log in.

### 3. `#match` Match centre (`/play/match/m101`)
- Court 1 · Men's doubles open · Quarter-final 1 · Live. **Aarav Sen / Kabir Mehta** v **Vikram Rao / Arjun Nair**. Game 1: 11-5. Game 2: 6-6. Score call **6-6-2**. "Game 2 · Sen / Mehta serving, second server."
- Follow button; link to the tournament.
- Stream block: "Court 1 live on YouTube" as a drawn placeholder (no embed, no iframe); the score sits beside or under it, never over the video.
- Momentum: last 24 rallies as a strip, two sides.
- Rally feed, newest first, with times: `6-6-2 Rally to Rao / Nair. Second server · 11:34 AM`, `6-6-1 Rally to Sen / Mehta. Point · 11:33 AM`, `5-6-1 Rally to Sen / Mehta. Side out · 11:32 AM`, `6-5-2 Rally to Rao / Nair. Point · 11:32 AM`, and so on.
- Stats: points won on serve, longest run, side outs.
- **It is live:** every 4 to 5 seconds a rally is added with correct doubles side-out logic (only the serving side scores; first server loses the rally → second server; second server loses → side out; to 11, win by 2; best of 3). Score, call, momentum and feed all update. Pause the ticker when the tab is hidden.

### 4. `#ref` Referee scorer (`/ref/court/1`)
- Court 1 · Men's doubles open · Quarter-final 1 · earlier games 11-5. One screen, no page scroll.
- Big score call (starts 6-6-2). Two very large tap zones, one per side (Aarav Sen / Kabir Mehta; Vikram Rao / Arjun Nair), each showing its points, whether it is serving and which server (1 or 2). Hint: "Tap the side that won the rally".
- Tapping works with the same side-out logic. **Undo** names what it removes ("Undo: point to Sen / Mehta"). **Timeout**. When the match is won the header says "Final · Sen / Mehta won 2-0" and a **slide to confirm result** control appears; confirming shows "Result locked".
- Connection: tapping the Online status simulates going offline: a full-width strip "Offline · 2 rallies saved on this phone. They send when the signal is back." with the count rising on each tap; tapping again shows "Sent 2 saved rallies" and returns to Online.

### 5. `#org` Organiser, Today (`/organiser/today`)
- Organiser S. Mukherjee. Kolkata Open 2026, Day 3 of 4. Tabs: Today, Tournaments, Entries (4), Setup (side rail on desktop).
- Summary: Played 19 of 42 · On court 3 of 4 · Next start 12:30 PM · Schedule: On time.
- **Court board**, all four courts visible at once. Court 1: Live, Sen / Mehta 11, 6 v Rao / Nair 5, 6, referee S. Ghosh (online), stream on, elapsed 24 min of 30. Court 2: Live, Kapoor / Bose 7 v Shah / Iyer 3, referee P. Dutta (online). Court 3: Live, Das 12 v Malhotra 7, referee A. Khan (offline for 2 min, 3 rallies waiting). Court 4: free, next 12:30 PM Jain / Pillai v Qureshi / Gupta, referee R. Sarkar, with **Start match**, which works: the court turns Live at 0-0-2 and the summary becomes 4 of 4.
- Per-court actions: Score, Manage (move, walkover, correct).
- **Up next**: 1:15 PM Court 1 Men's doubles open Quarter-final 3, Banerjee / Malhotra v Das / Jain; 1:15 PM Court 2 Women's doubles Quarter-final 4, Roy / Qureshi v Pillai / Gupta; 2:00 PM Court 3 Men's singles Group B, Banerjee v Jain.
- **Needs you**: "4 entries to review" · "Referee on Court 3 offline for 2 minutes" · "Salt Lake Smashers lineup submitted, 2:44 PM".
- Desktop adds an activity log: "12:05 PM · Quarter-final 3 moved to 3:00 PM, Court 2 · S. Mukherjee".

### 6. `#owner` Team owner, Next tie (`/owner/tie`)
- Owner Aarav Sen. Salt Lake Smashers, Flexon Team League 2026. Tabs: Next tie, Squad, Fixtures, Payments.
- Notice: "The organiser moved this tie from 4:00 PM to 3:00 PM. Your lineup window moved with it."
- Tie: **Salt Lake Smashers** (crest SL) v **New Town Dinks** (crest NT) · Today, 3:00 PM, Court 2.
- **Countdown ring**, ticking down from 18:42: "Lineup window open. Opened 2:30 PM, closes when the tie starts at 3:00 PM."
- **Lineup**, two players per match: Men's doubles from Aarav Sen, Kabir Mehta, Aditya Jain, Neel Banerjee; Women's doubles from Ananya Bose, Ishita Roy, Kavya Pillai, Pooja Gupta; Mixed doubles from all eight (one man and one woman). Rule shown: "A player can play one doubles match plus the mixed doubles." Picking works; **Submit lineup** enables at 2 of 2 in each, then shows "Submitted 2:44 PM · hidden from New Town Dinks until 3:00 PM · you can change it until then".
- "Tie times and courts are set by the organiser."

## Demo chrome (the same small strip in all three, clearly not part of the product)
A slim neutral strip pinned at the very top: "FLEXON redesign demo · A Scorebug" (or B Pulse, C Court Lines), a screen picker for the six screens, a theme switch (System, Light, Dark) and a link "All directions" to `index.html`. Keep it under 44 px tall plus safe area, in plain system font and greys so nobody mistakes it for the design. It must not cover the product's own top bar or tab bar.

## Technical contract (so the page can be published as an artifact file)
- One self-contained file: `docs/design/directions/<slug>/<slug>.html`, a complete HTML document (`<!doctype html>`, `<meta charset>`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, `<title>` two to four words, e.g. "FLEXON Scorebug").
- All CSS and JS inline. The only external request allowed is a Google Fonts stylesheet `<link>` (with real fallback stacks). No other scripts, images, iframes, fetches, or `alert/confirm/prompt`. Images are inline SVG.
- Theme: every colour is a token on bare `:root` (light values); dark values under `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … color-scheme: dark } }` and again under `:root[data-theme="dark"] { … color-scheme: dark }`. The theme switch sets or removes `data-theme` on `<html>`. `body` has an explicit token background. (A direction whose match surfaces are always dark still defines them with tokens.)
- Safe areas: side gutters `max(16px, env(safe-area-inset-left, 0px))` and right likewise; anything fixed to an edge adds that edge's `env(safe-area-inset-*, 0px)`. No horizontal page scroll at 360 to 430 px. Do not size with `100vh`; use `height: 100%` on `html, body` for the one-screen referee view.
- Routing on `location.hash` with the six names, on load and on `hashchange`. `localStorage` only inside try/catch, and the page must work without it.
- Real `<button>`, `<a>`, `<input>` with `<label>`; visible focus; `aria-label` on icon-only buttons; `aria-live` on the score.
- Responsive for real: phone layout below 768, tablet from 768, desktop from 1024 with side rail and multi-pane layouts (never a stretched phone).
- Keep the file under 220 KB.

## How to work
1. Read the skills and follow them: `/home/user/IV-AI/plugins/design-kit/skills/frontend-design/SKILL.md`, `/home/user/IV-AI/plugins/design-kit/skills/impeccable/SKILL.md` plus its `reference/craft-floor.md`, `reference/critique.md` and `reference/polish.md`, `/home/user/IV-AI/plugins/design-kit/skills/ui-ux-pro-max/SKILL.md` (skim), `/home/user/IV-AI/plugins/video-kit/skills/emil-design-eng/SKILL.md` (motion).
2. Write your token system first (as the `:root` block), then the six screens.
3. Verify like a designer: serve the folder (`python3 -m http.server <port>`), and with Playwright (preinstalled: `require('playwright')`, never `playwright install`) screenshot every screen at 390x844 (deviceScaleFactor 2) and 1440x900 (deviceScaleFactor 1), light and dark, to `docs/design/directions/<slug>/shots/<screen>__<390|1440>-<light|dark>.png` (24 files; viewport shots, plus one full-page shot per screen at 390 light named `<screen>__390-light-full.png`). LOOK at them. Check: no horizontal overflow at 360, 390 and 430; zero console errors; tap the referee to a finished match and confirm; start Court 4; submit a lineup; let the match ticker run for 30 seconds.
4. Critique your own screenshots with the impeccable critique method, fix, and re-shoot. Do at least two rounds. Compare against the old demo pages: yours must be clearly better.
5. Write `docs/design/directions/<slug>/README.md` (under 60 lines): the idea, tokens (colours light and dark, type, spacing, radius, motion), what each screen does differently from the old demo, known weaknesses, and what it would cost to build in React Native.

Do not commit. Touch nothing outside `docs/design/directions/<slug>/`.
