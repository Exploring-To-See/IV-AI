# FLEXON frontend: Phase 1 audit

Audit of every source before the rebuild: `reference/docs/kendu-proposal.pdf` (4 pages), `reference/docs/walkthrough.pdf` (25 pages, 79 phone screens), `reference/docs/ecosystem.jpg`, and the clickable prototype in `reference/prototype/` (every line of `hub/app.js` and `organiser/app.js`, both `styles.css` files, three `index.html` files). Locked decisions `L-xx` and resolved contradictions `C-xx` are in `docs/decisions.md`; this audit adds rows C-04 onwards there.

How to read the citations: `proposal §4` is a numbered section of the Kendu proposal, `walkthrough p.9` is a page of the walkthrough PDF, `hub#/enter` and `organiser#/at` are hash routes of the prototype, `L-13` is a locked decision, `Q-4` is row 4 of `docs/questions-log.md`.

Copy rule (L-15): this document says "web app" and "view". The word "app" appears only inside file names (`app.js`) and inside verbatim quotes of prototype or source copy that the rebuild must replace.

Companion files: `docs/feature-inventory.json` (160 features; `route: "*"` means the feature applies to every route), `docs/route-graph.md` (38 routes, 15 sheets, rendered and checked with Mermaid) and rows C-04 to C-39 in `docs/decisions.md`.

Raw data that backs sections 4 and 5:

| File | What it holds | How it was made |
|---|---|---|
| `reference/prototype-data/hub.json` | Players, tournaments, matches with their seeded rally logs, computed match states, alerts, sports, icons, and the literals that sit inside hub templates | Dumped from the running prototype in Chromium with Playwright `page.evaluate`. The data lives in an IIFE closure, so one export line was appended to `app.js` in transit with `page.route`; files on disk were not edited and the prototype's JS was never run with node. The `hardcoded` block was transcribed by reading. |
| `reference/prototype-data/organiser.json` | Everything organiser-only: reviews, confirmed, refunds, per-tournament config, progress, owners, pairs, wizard defaults, default forms and categories, plus the output of the prototype's own draw and schedule functions | Same method. The `hardcoded` block was transcribed by reading. |
| `reference/prototype-data/scoring-golden.json` | 22 scoring vectors, 377 states | Produced by the prototype's own `replay()` and `callOf()` in the browser, then cross-checked against an independent re-implementation (0 mismatches). See section 5. |

---

## 1. Summary

### What the prototype is

Two single-file vanilla JS web apps and a landing page, with no build step, no network calls and no storage:

- `index.html`: a demo landing page, title "Flexon Sports", with three cards: "Player (general)", "Admin / Organiser", "Referee". Its meta description says "Owner, Referee, Admin and Player views, interlinked", but there is no owner card and no owner view.
- `hub/`: the public and player view, branded "FLEXON Sports Hub". `app.js` is 309 lines, one IIFE, hash router.
- `organiser/`: the organiser and referee view, branded "FLEXON Organiser". `app.js` is 437 lines, same shell.

Lines 1 to 158 of the two `app.js` files are byte-identical (helpers, 26 icons, the data objects `P`, `T`, `M`, `GROUP`, the scoring engine, shared renderers, the router shell, court art). `organiser/styles.css` is `hub/styles.css` plus 32 lines for the scorer. Both stylesheets embed four fonts as base64 (Big Shoulders 400 and 700, Instrument Sans 400 and 700) and already contain styles for the missing team owner view (`.crest`, `.vs`, `.ring`, `.sq`, `.sqc`, `.fxr`, `.fx`).

All state is in memory. A reload resets everything. The two views do not share state: a result confirmed in the organiser view never reaches the hub.

### Counts

| Thing | Hub | Organiser | Notes |
|---|---|---|---|
| Hash routes (`App.views`) | 13 | 12, plus a login gate that covers every route | `home sports pickleball formats tournaments t matches match players p alerts enter me`; `today cm score tournaments at new entries setup courts streams logins payments` |
| Click actions (`Acts`, `data-act`) | 18 | 58 | 3 are shared (`close`, `toast`, `fill-otp`). `toast` is defined but unused in the hub. The shared `streamBox` helper carries a `play` act that only the hub defines; the organiser never calls that helper. |
| Change handlers (`data-chg`) | 0 | 24 | Organiser form and wizard inputs |
| Sheets | 2 | 9, plus the full-screen scorer overlay | Hub: Razorpay checkout, Follow tournament. Organiser: Move match, Award walkover, Add a category, Your own question, Entry form preview, Add an entry, Edit entry, Assign owner, Add a team |
| Sub-states inside one route | enter: 5 steps + confirmation; me: role picker, player login (2 states), profile; t: 5 tabs; match: 3 tabs | at: 5 tabs; new: 6 steps; entries: 3 segments; gate: organiser (2 states), referee | |
| Other behaviour | splash, toast, live ticker, OTP auto-advance, player search, alert read | toast, live ticker, OTP auto-advance | |

Walkthrough: 25 pages and 79 phone screens (3 on the cover, 76 on pages 4 to 25). 68 of the 76 show the hub, organiser and referee views of a slightly later build of this prototype (it has a Team owner login card, cross-links to the owner view and no DUPR fields: see C-05, C-07, C-08); the 8 on pages 24 and 25 show a team owner view that the prototype does not contain.

New route map: 38 routes (4 ecosystem, 14 play, 12 organiser, 2 referee, 6 owner), plus the `/admin` redirect from C-03.

### Real, fake, missing

- **Real, in memory only**: navigation, tabs and filters; the scoring engine (replay of a rally log, serve, score call, game and match end); undo; start, move and walkover of a match; confirm result; follow a match or a tournament; the 5-step entry flow up to a fake payment; the 6-step tournament wizard and publish; the form builder; close entries; draw generation with tap-to-swap; schedule generation and publish; approve, reject and refund in Entries; add entry, add team, assign owner, owner access switch; a simulated live ticker on two matches.
- **Fake** (a toast, a static number or a decoration): every login (any 6 digits, any 4-digit PIN, no identity), payment, refund, WhatsApp, SMS and email message, GST invoice, alert generation, browser notification, YouTube stream, timeout, result correction, New PIN, stream links save, login options save, entry link copy, edit entry, pre-publish schedule move, offline queue (a counter), standings, bracket, rules, player form and history, organiser day summary and money totals.
- **Missing**: the whole team owner view; the ecosystem home and the Builds, Events and Venues views with their enquiry forms; persistence and any shared state between views; real role and permission checks; standings calculation; knockout generation and advancement; league ties and lineups; waitlist behaviour; partner confirmation; audit log; installable web app and offline shell; theme toggle; Flexon rating.

Section 10 is the full checklist.

---

## 2. Routes, roles, actions and sheets

Legend for the action status: **R** real (changes in-memory state or navigates), **F** fake (toast only, static, or decoration), **M** missing from the prototype. Labels in quotes are verbatim.

### 2.1 Public and player view (prototype `hub/`, new `/play/...`)

Shell on every hub route: top bar (ball logo, "FLEXON", "Sports Hub", bell with an unread count that links to `#/alerts`), a five-tab bar ("Home", "Matches" with a live count badge, "Events", "Players", "Log in" which becomes "Me" after login), a splash on first load, a toast region and a sheet region. Sources: proposal §4, walkthrough pp.4-11.

| Prototype route | New route | Role | What it shows | Actions | Sheets | Sources |
|---|---|---|---|---|---|---|
| splash overlay (`#splash`) | `/` (C-10) | Anyone | Blue full screen, bouncing ball, "FLEXON", "VENTURES", "Sports Hub", loading bar | Auto-hide after 1.7 s then 0.45 s fade: **R**. Tap to skip: **R** | none | proposal §4; walkthrough p.4 ("shows for 1.5 seconds. A tap skips it.") |
| `#/home` | `/play` | Anyone | Hero: "Live" pill, "Day 3 of 4, quarter-finals on 4 courts", "Kolkata Open", "Follow every rally from Flexon Arena, Salt Lake. Scores update the moment the referee taps.", perspective court, ball that flies in. Band "On court now" (3 live cards then the next 2 upcoming). Rails "Tournaments", "Champions", "Top players". Footer "Organiser, referee or team owner? Log in here" | "Live matches": **R** nav. "Tournament page": **R** nav. "All matches", "See all", "Past events", "All players": **R** nav. Card, tile and player taps: **R** nav. Footer link to `#/me`: **R**. Live card updates with a flash: **F** (random ticker, not real scoring). Hero content: **F** (hard-coded to `T[0]`) | none | proposal §4 Home; walkthrough p.5; L-09 |
| `#/sports` | `/play/sports` | Anyone | "Sports", "Pick a sport to see its tournaments.", six cards: Pickleball "Live now", then Padel, Badminton, Tennis, Table tennis, Squash, each "Coming soon" | Pickleball card: **R** nav. Other five: disabled | none | proposal §4 opening flow, §21; walkthrough p.4; L-09 |
| `#/pickleball` | `/play/pickleball` | Anyone | Back "Sports". "Pickleball", "Play in a tournament or practise.". Card "Tournaments" with "3 coming up or live, 2 past". Card "Practice mode", "Coming soon" | "Tournaments": **R** nav. "Practice mode": disabled | none | proposal §3, §4; walkthrough p.4; L-09 |
| `#/formats` | `/play/formats` | Anyone | Back "Pickleball". "Tournaments", "Choose a format.". Rows "Singles" ("One player a side. 2 tournaments"), "Doubles" ("Two players a side. 4 tournaments"), "League" ("Teams play ties across several days. 1 tournament"). Link "See all tournaments" | Each row: **R** nav to the filtered list. "See all tournaments": **R** nav. Counts: **R** (from the `FM` map) | none | proposal §4; walkthrough p.4 |
| `#/tournaments?s=&f=` | `/play/tournaments` | Anyone | Back "Pickleball tournaments". Title is the format or "All tournaments". Chips "All", "Singles", "Doubles", "League". Segment "Upcoming", "Live", "Past". Tiles with court art, label ("Live now", "Entries open", "Completed", "Upcoming"), date, name, dates and venue, places bar. Empty text, for example "No live league tournaments right now." | Chips and segment: **R**. Tile: **R** nav | none | proposal §4 Tournaments; walkthrough p.6 |
| `#/t/:id?tab=` | `/play/t/[id]` | Anyone | Banner art, back "Tournaments", "{name} {year}", dates and venue. When entries are open: button "Enter, ₹1,400 per pair" and "22 places left. Entries close 18 Oct.". Button "Follow tournament" or "Following". Tabs: "Overview", "Schedule", "Rules" for an upcoming tournament; "Overview", "Schedule", "Standings", "Bracket", "Rules" otherwise (C-23) | "Enter, ...": **R** nav to the entry flow. "Follow tournament": **R** opens the sheet; the choice is stored in memory but creates no alert (**F**). Tabs: **R** | Follow tournament | proposal §4, §11; walkthrough pp.6-7 |
| same, tab Overview | same | Anyone | Facts "Dates", "Entries" ("58 of 80"), "Courts", "Format". Completed: "Champions" list. Otherwise "Categories" with "In play" or the fee. Live: link "See today's matches" | Champion row: **R** nav to the first player. Category rows: not tappable | none | walkthrough p.6 |
| same, tab Schedule | same | Anyone | Upcoming: "The schedule is published after entries close on 18 Oct. Follow the tournament to get it the moment it's out.". Kolkata Open: "Today, 30 Sep" with every match in time order, then "Tomorrow, 1 Oct" with three static rows. Completed: "All 84 entries played over 12 to 14 Jun. Results are under Standings and Bracket." | Match row: **R** nav. Tomorrow rows: **F** static. Any other tournament's schedule: **M** | none | proposal §11; walkthrough p.7 |
| same, tab Standings (`tab=table`) | same | Anyone | One table, "Mixed doubles 3.5, Group A", columns "P W L Games Points Pts", green edge on rows 1 and 2, note "Top 2 go through. Ties split by head to head, then game difference, then point difference." | **F**: the same static `GROUP` table is shown for every tournament, including completed ones. Category and group picker: **M** | none | proposal §11; walkthrough p.7; L-10 |
| same, tab Bracket | same | Anyone | Columns "Quarter-finals", "Semi-finals", "Final". Boxes show "Live", "Result" or a time, with game scores. Note "Men's doubles open. Swipe for later rounds." | Match box: **R** nav. Bracket content: **F** (hard-coded match ids and "Winner QF1" text, shown for every tournament). Winners advancing: **M** | none | proposal §11; walkthrough p.7 |
| same, tab Rules | same | Anyone | "Doubles: Best of 3 games to 11, win by 2, side-out scoring", "Singles groups: 1 game to 15, rally scoring, win by 2", "Standings: 2 points a win. Ties: head to head, game difference, point difference", "Late arrival: Walkover 10 minutes after the call", "Paddles: Approved paddles only, checked before play" | **F** static, same for every tournament | none | proposal §21; walkthrough p.7; L-10 |
| `#/matches?s=` | `/play/matches` | Anyone | "Matches". Line "Live  Kolkata Open 2026, Day 3 of 4" linking to the tournament. Segment "Live (3)", "Upcoming", "Results". Match rows: status, court, category and stage, pair names, serve dot, game scores, current points on a ball-yellow chip, or the start time | Segment: **R**. Row: **R** nav. Only one tournament's matches exist; a tournament picker is **M** | none | proposal §4 Match centre; walkthrough p.8 |
| `#/match/:id?tab=` | `/play/match/[id]` | Anyone | Black slab: back "Matches", status, court, category and stage, scoreboard (full names, team colour bar, serve dot, finished game chips, big points), line "Game 2. Sen / Mehta serving, second server" with the call "6–6–2". Buttons "Follow" or "Following", and the tournament name. Tabs "Live", "Scorecard", "Watch". Upcoming match: no tabs, text "Starts at 12:30 PM on Court 4. Follow it to get an alert when it begins." | "Follow": **R** toggle in memory with toast "Following. You'll get an alert for each game and the result." or "Stopped following"; no alert is ever produced (**F**). Tournament button: **R** nav. Tabs: **R** | none | proposal §4, §10; walkthrough p.8 |
| same, tab Live | same | Anyone | Momentum strip of the last 24 rallies, legend, feed of the last 30 rallies, newest first: call, "Rally to Rao / Nair. Second server", clock time; game rows "Game 1 to Sen / Mehta". Completed match: "Final result entered by the referee. See the scorecard for game scores." | **R** for seeded live matches (derived from the log). Feed for completed matches: **M** (logs are not kept) | none | proposal §4, §10; walkthrough p.8 |
| same, tab Scorecard (`tab=card`) | same | Anyone | Table "Team, Game 1, Game 2 ...", then "Match stats": "Points won on serve", "Rallies won", "Longest run"; then "Format" and "Referee" | **R** derived from the log (the serve stat skips game-winning points, see section 5) | none | proposal §4; walkthrough p.8 |
| same, tab Watch | same | Anyone | A 16:9 box with court art, pill "Court 1 on YouTube", play button, score bug "Sen / Mehta 6–6 Rao / Nair", and "Streams live from the court on the Flexon YouTube channel. The score comes from the referee's phone." | Play: **F** (toggles a bouncing dot). YouTube embed: **M** | none | proposal §2, §4; walkthrough p.8; C-38 |
| `#/players` | `/play/players` | Anyone | "Players", search "Search by name or area", rows sorted by win rate: avatar, name, "Salt Lake, 2 titles", "76% won". Empty: `No player matches "x".` | Search: **R** (name and area). Row: **R** nav | none | proposal §4 Players; walkthrough p.11 |
| `#/p/:id` | `/play/p/[id]` | Anyone | Back "Players", avatar, name, "Salt Lake, DUPR 4.21" (C-07), banner "On court now, Court 1. Tap to follow the score.", facts "Matches", "Won", "Win rate", "Titles", "Last 5 matches" as W and L squares, "Tournaments played" with a tag ("Champion", "Playing", "Semi-final", "Quarter-final", "Group stage") | Banner: **R** nav. Tournament row: **R** nav. Last 5 and tournament results: **F** (derived from character codes of the player id). Stats: **F** static | none | proposal §4; walkthrough p.11; L-08 |
| `#/alerts` | `/play/alerts` | Anyone | Back "Home". "Alerts", "Schedule changes and updates for what you follow.". Rows with a bell (yellow when unread), title, "Schedule change, 12:05 PM. Kolkata Open 2026, Men's doubles open" | Row: **R** nav and marks read; bell badge updates. Alert list: **F** (three static alerts that do not depend on what you follow). Browser notifications: **M** | none | proposal §4 Alerts, §11; walkthrough p.11 |
| `#/enter/:id` step 1 | `/play/enter/[tournamentId]` | Player (login happens at step 3) | Back "{tournament}". "Category", five-part step bar, "Step 1 of 5, entering Diwali Doubles Bash". Radio rows: category, "18 of 20 places taken", "₹1,400". Button "Continue" | Select and "Continue": **R**. Places: **F** (hard-coded 18, 14, 11, 7). Full category and waitlist: **M** | none | proposal §4 Entering; walkthrough p.9 |
| step 2 | same | Player | "Your details": "Full name", "Mobile number" with "+91", "Email for your receipt", "Date of birth", "T-shirt (optional)", "Gender" ("Male", "Female"), "DUPR ID (optional)". Button "Send code" | "Send code": **R** advances, **F** sends nothing. Fields come from the organiser's form: **F** (hard-coded; the Diwali custom question "Preferred playing time" never appears). Validation: **M** | none | proposal §4, §6; walkthrough p.9; C-34 |
| step 3 | same | Player | "Verify mobile", "Enter the 6-digit code sent to +91 ...", six boxes, "Verify", link "Paste code from message" | "Verify": **R** advances when six boxes are filled and sets logged in; any digits pass (**F**). "Paste code from message": demo helper that fills 482913. Resend and expiry: **M** | none | proposal §4; walkthrough p.9; L-11 |
| step 4 (doubles) | same | Player | "Partner", "They get a link to confirm. Your place is held for 48 hours.", "Partner's name", "Partner's mobile", checkbox "Find me a partner instead" with "We pair players of a similar level", "Continue" | "Continue": **R** advances; the partner fields and the checkbox are not stored (**F**). Partner link and 48-hour hold: **M** | none | proposal §4; walkthrough p.9 |
| step 4 (league) | same | Player who becomes a team owner | "Team", "You become the team owner. Add players now or later in the team owner app.", "Team name" (placeholder "e.g. Salt Lake Smashers"), "Players in your team" with one option "6 to 10 players", "Continue" | Same as above: **F**, nothing stored. Owner hand-off to the owner view: **M** | none | walkthrough p.9; proposal §6, §7; C-06, C-37 |
| step 5 | same | Player | "Pay": line "{category} ₹1,400", "Total ₹1,400", checkbox "I accept the rules and refund policy" with "Full refund until entries close on 18 Oct", note "Paid through Razorpay by UPI, card or net banking. Your GST invoice comes by email and WhatsApp.", button "Pay ₹1,400" | Tick is required, toast "Tick the box to accept the rules": **R**. "Pay": **R** opens the sheet. Refund text ignores the tournament's refund policy: **F** | Razorpay checkout | proposal §4, §2; walkthrough p.10; L-14 |
| confirmation (step 6) | same | Player | "Entry confirmed", green tick, "You're in", "Receipt, invoice and rules are on their way by email and WhatsApp.", ticket: tournament, "#FX-2471", "Category", "Dates", "Player", "Paid ₹1,400 by UPI". Button "Go to my entries" | Entry is pushed to `myEntries`: **R**. Entry number, "by UPI", receipt, invoice, messages: **F**. "Go to my entries": **R** nav | none | proposal §4; walkthrough p.10 |
| `#/me` logged out | `/play/login` | Anyone | "Log in", "Choose who you are. Each role has its own login.". Cards "Player" ("Your entries, profile and followed matches") and "Organiser or referee" ("Courts, scoring, entries and setup. Opens the organiser app") | "Player": **R**. "Organiser or referee": **R** link to `../organiser/`. "Team owner" card: **M** (walkthrough p.11 shows it, C-05) | none | proposal §4 ("One Log in screen routes every role"); walkthrough p.11; L-11 |
| `#/me` player login | `/play/login` | Player | Back "All logins". "Player log in", "We send a 6-digit code. No password needed.". Segment "Mobile", "Email". Mobile: "+91" field, "Send code by" "WhatsApp" or "SMS". Email: "Email" field. "Send code". Then six boxes, "Log in", "Paste code from message" | Mode switch, "Send code", "Log in": **R** state changes; nothing is sent or checked (**F**); the typed number is not kept. Toast "Enter all 6 digits", "Logged in" | none | proposal §1, §4; walkthrough p.11; L-11 |
| `#/me` logged in | `/play/me` | Player | Name, "Logged in with +91 ...", row "My player profile" ("Stats and tournament history"), "My entries" (rows with "{category}, entry #FX-2471" and tag "Confirmed", or "No entries yet. Find a tournament"), "Following" (followed match rows or "Tap Follow on any match to get alerts."), "Log out" | Profile row: **R** nav, always to player `as`. Entry row: **R** nav. "Log out": **R**. Followed tournaments are not listed: **M**. Receipt and invoice: **M** | none | proposal §4; walkthrough p.10 |

Sheets in the hub:

| Sheet | Opened by | Content | Actions |
|---|---|---|---|
| Follow tournament | "Follow tournament" on `#/t/:id` | "Follow {name}", "Get schedule changes and results for what you pick.", checkbox "Whole tournament" ("Every schedule change and final"), one checkbox per category ("Matches, results and bracket"), buttons "Unfollow" (only when already following) and "Save" | "Save": **R** stores the picks, toast "Following. Alerts show under the bell."; with nothing ticked, toast "Pick at least one". "Unfollow": **R**. Alerts that follow from it: **F** |
| Razorpay checkout | "Pay ₹1,400" on step 5 | Dark blue header "Flexon Ventures", "Razorpay secure checkout", amount; rows "UPI" ("Google Pay, PhonePe, Paytm or any UPI app"), "Card" ("Visa, Mastercard, RuPay"), "Net banking" ("All major banks") | Any row: **F** pays at once, toast "Payment successful", goes to the confirmation. Failure, cancel and pending: **M** |

### 2.2 Organiser view (prototype `organiser/`, new `/organiser/...`)

Shell: top bar (ball logo, "FLEXON", "Organiser", the name "S. Mukherjee" after login), a four-tab bar ("Today", "Tournaments", "Entries" with a count of items to review, "Setup"). The tab bar is hidden on the login gate. Sources: proposal §5, §6; walkthrough pp.12-20.

| Prototype route | New route | Role | What it shows | Actions | Sheets | Sources |
|---|---|---|---|---|---|---|
| gate, Organiser mode (any route while logged out) | `/organiser` | Organiser | Black screen with court art. "Organiser and referee", "Log in to run courts, scores and entries.". Segment "Organiser", "Referee". "Work email" pre-filled `ops@flexonventures.in`, "Send login code". Then "Enter the 6-digit code sent to your email.", six boxes, "Log in", "Paste code from message". Footer "Looking for scores? Flexon Sports Hub" | Segment (`gmode`): **R**. "Send login code" (`gsend`): **R** state, nothing sent (**F**). "Log in" (`gin`): **R**, any six digits pass (**F**); shows "S. Mukherjee". Link "Team owner? Open the team owner view": **M** (walkthrough p.12 shows it, C-08) | none | proposal §1, §5; walkthrough p.12; L-11; C-02 |
| `#/today` | `/organiser/today` | Organiser | "Today", "Kolkata Open 2026, Day 3 of 4". Tiles "Played 19 of 42", "On court 3 of 4", "Next start 12:30 PM", "Schedule On time". "Courts" rail with "Swipe": one card per court with "Live" or "Next 12:30 PM", pairs, serve dot, scores, category and stage, "Referee S. Ghosh, stream on", and a footer "Score" or "Start" plus "Manage". "Later today" list | "Score": **R** nav to the scorer. "Start" (`start`): **R** sets the match live with an empty log and opens the scorer. "Manage": **R** nav. Later-today row: **R** nav to match control. Tiles: **F** (played is the count of done matches plus 15, "of 42", "12:30 PM" and "On time" are static). "stream on": **F** (true for courts 1 to 3). Day or tournament picker: **M** | none | proposal §5 Today; walkthrough p.12 |
| `#/cm/:id` | `/organiser/match/[id]` | Organiser | Black slab: back "Today", status, court, category and stage, "Referee S. Ghosh", scoreboard. Three-step status bar "Scheduled", "Live, scoring open", "Completed, locked". Action rows by status | Live: "Score this match" ("Opens the referee's tap scoring"): **R** nav. Upcoming: "Start match and score" ("Marks it live for viewers"): **R**. Live or upcoming: "Move match" ("New time or court. Players and followers are told"): **R** opens sheet; "Award walkover" ("When a team doesn't turn up"): **R** opens sheet. Completed: "Correct the result" ("Changes are logged"): **F**, toast "Correction opened. Every change is logged." | Move match, Award walkover | proposal §5, §10, §11; walkthrough p.13; L-10, L-12 |
| `#/tournaments?s=` | `/organiser/tournaments` | Organiser | "Tournaments" with button "New". Segment "Live", "Upcoming", "Past". Tiles like the hub's, with a progress bar and "Step 3 of 6: Close entries" or "All steps done". Empty: "Nothing here yet." | Segment: **R**. Tile: **R** nav. "New": **R** nav | none | proposal §5 Tournaments; walkthrough p.16 |
| `#/new` step 1 | `/organiser/new` | Organiser | Back "Tournaments". "Type", six-part step bar, "Step 1 of 6, new tournament". Radios "Singles" ("One player per entry"), "Doubles" ("Pairs. Players invite their partner"), "League" ("Teams with owners and lineup windows. Only organisers can create leagues"). "Continue" | Type change: **R**, resets categories, form and stage. "Continue" (`nnext`): **R** | none | proposal §6; walkthrough p.14 |
| step 2 | same | Organiser | "Details": "Tournament name" (placeholder "e.g. Winter Open"), "Starts", "Ends", "Venue", "Courts" (2, 3, 4 or 6). "Back", "Continue" | Inputs: **R**. Validation: name required, "Give the tournament a name." (**R**). End before start: **M** | none | proposal §6; walkthrough p.14 |
| step 3 | same | Organiser | "Categories". Singles and doubles: a box per category with a tick, "Max pairs" (or "Max players") and "Fee (₹)"; "Add a category". League: "Number of teams" (4, 6, 8), "Fee per team", "Players per team, at least", "At most", chips "Matches in each tie" ("Men's doubles", "Women's doubles", "Mixed doubles", "Men's singles", "Women's singles") | Inputs and chips: **R**. "Add a category": **R** opens sheet. Validation "Pick at least one category.": **R**. Remove or rename a category, number checks (min above max): **M** | Add a category | proposal §6; walkthrough p.14 |
| step 4 | same | Organiser | "Format and scoring": "Stage" ("Round robin", "Knockout", "Groups, then KO"; league: "Round robin", "Round robin, then playoffs"), "Groups" (1, 2, 4), "Top N go through" (1, 2), "Scoring" ("Side-out", "Rally"), "Games to" (11, 15, 21), "Best of" (1, 3), "Match length" (20, 30, 40 minutes), "Points for a win" (1, 2, 3 points). Note "Ties in the points table are split by head to head, then game difference, then point difference. Every game is won by 2." | All controls: **R**. One scoring rule for the whole tournament, same defaults for singles (C-17, C-18) | none | proposal §6, §21; walkthrough p.14; L-10 |
| step 5 | same | Organiser | "Registration form", "Choose what players fill in and how entries are handled.", then the form builder (below) and "Preview the form" | See form builder | Your own question, Entry form preview | proposal §6; walkthrough p.15 |
| step 6 | same | Organiser | "Review": rows "Name", "Type", "Dates", "Categories", "Format", "Entry form" ("9 fields, you approve each, entries 20 Oct to 6 Dec"; walkthrough p.16 shows "8 fields" because its build has no DUPR row), each with "Edit"; note "Publishing lists it on Flexon Sports Hub and opens entries on 20 Oct."; "Back", "Publish" | "Edit" (`goto`): **R**. "Publish": **R** adds the tournament and its config in memory, toast "Published. Entries open on 20 Oct", opens its Registration tab. It does not appear in the hub (separate memory): **F** | none | proposal §6; walkthrough p.16 |
| `#/at/:id?tab=overview` | `/organiser/t/[id]` | Organiser | Banner, back "Tournaments", name, dates and venue. Tabs "Overview", "Registration", "Players" or "Teams", "Draw", "Schedule". "Progress": six rows "Published", "Entries open" ("58 of 80 places taken"), "Close entries", "Make the draw", "Publish the schedule", "Results published" ("In play, Day 3 of 4"); done rows show a green tick, the current row a yellow number and the only button. "Set-up": "Type", "Stage", "Scoring", "Standings", "Courts" | "Close entries" (`closeent`): **R**, toast "Entries closed. You can make the draw now.". "Open draw", "Open schedule": **R** nav. Reopen entries, publish results, mark completed: **M**. Edit set-up after publishing: **M** | none | proposal §5; walkthrough p.16 |
| tab Registration (`tab=reg`) | same | Organiser | Tag "Entries open" or "Entries closed", "50 of 80 places", bar, "Opens 1 Oct, closes 18 Oct". Buttons "Preview form", "Copy entry link". The form builder. "Save changes" | "Preview form": **R** opens sheet. "Copy entry link": **F**, toast "Entry link copied". Builder controls: **R**. "Save changes" (`savereg`): **F**, toast "Entry form saved. Changes show on the site straight away." (changes were already applied as you typed) | Entry form preview, Your own question | proposal §6; walkthrough p.17 |
| tab Players (`tab=players`, singles and doubles) | same | Organiser | Category chips, "18 entries", "Add entry". Rows: seed number, pair, "Confirmed, paid" or "Waiting for partner to confirm", "Edit" | Chips (`pcat`): **R**. "Add entry": **R** opens sheet. "Edit": opens sheet. Entry list: **F** (the first n names of one shared `PAIRS` list for every category; status by row index) | Add an entry, Edit entry | proposal §6; walkthrough p.17 |
| tab Teams (`tab=players`, league) | same | Organiser | "Teams 5 of 8", "Add team". Rows: team, "Owner Aarav Sen, +91 98300 12345" or "No owner assigned yet", switch "Access" or button "Assign owner". Note "Owners log in with this mobile number and can only manage their own team." | "Add team": **R** opens sheet. "Assign owner": **R** opens sheet. Access switch: **R** in memory, toast "Owner access paused" or "Owner can manage the team again". Edit a team, its squad or its owner, remove a team: **M** | Add a team, Assign owner | proposal §6; walkthrough p.18 |
| tab Draw (`tab=draw`) | same | Organiser | Before entries close: "The draw opens once entries close. Close entries now". After: "Groups" ("1 group", "2 groups", "4 groups"), "Go through to the knockout" ("Top 1", "Top 2"), "Generate draw" or "Generate again", "Edit matchups" or "Done editing", note "Tap one entry, then another, to swap them.", group cards "Group A" ..., "Confirm draw", note "Green edge: goes through. Knockout seeding: group winners meet runners-up from another group.". Confirmed or live: "Draw confirmed and in use. Results move winners on automatically." plus a static group table and three quarter-finals | "Generate draw" (`gendraw`): **R**, toast "Draw made. Seeds are spread across groups.". "Edit matchups" (`swapmode`) and tapping two entries (`swap`): **R**, toast "Swapped". "Confirm draw" (`confdraw`): **R**, toast "Draw confirmed. Next: the schedule.". Only one category is drawn. Knockout bracket generation and editing: **M**. Live view: **F** static | none | proposal §2, §6, §11; walkthrough p.19; L-10 |
| tab Schedule (`tab=schedule`) | same | Organiser | Before the draw: "Confirm the draw first. Go to the draw". After: "First match" (9:00, 10:00, 11:00 AM), "Match length" (20, 30, 40 minutes), "4 courts. 72 matches fit into 18 rounds.", the first 12 slots with "Move", "Showing the first 12 of 72 matches.", "Publish schedule". Live or completed: "Schedule published. Moving a match tells players, team owners and followers." with every match and "Move", "Live" or "Done" | First match and length: **R** recalculates. Pre-publish "Move": **F**, toast "Drag to another slot in the full schedule". "Publish schedule" (`pubsched`): **R**, toast "Schedule published. Players and followers are told."; no matches are created (**F**). Published "Move": **R** opens the Move match sheet | Move match | proposal §6, §11; walkthrough p.19 |
| `#/entries?s=` | `/organiser/entries` | Organiser | "Entries", "Every payment comes in through Razorpay.". Facts "Collected ₹1.34L", "Razorpay fees ₹3,172", "Refunded ₹0". "Places taken" bars for five categories. Segment "To review (4)", "Confirmed", "Refunds (1)". Review rows with "Reject" and "Approve"; confirmed rows with the amount; refund rows with "Refund" or tag "Refunded". Empty: "All caught up." | "Approve": **R** moves the row to Confirmed, toast "Approved. Confirmation sent on WhatsApp.". "Reject": **R** removes it, toast "Rejected. The player is told and refunded." (no refund row is made, **F**). "Refund": **R** marks done, toast "Refund sent through Razorpay"; "Refunded" total counts ₹1,400 per refund. Collected, fees and bars: **F** static. Lineup review row "Salt Lake Smashers lineup": **R** approve or reject like any row, with no effect on a lineup | none | proposal §5 Entries; walkthrough p.20 |
| `#/setup` | `/organiser/setup` | Organiser | "Setup", "Set once, change any time.". Rows "Courts and referees" ("4 courts, referee PINs"), "Live streams" ("YouTube link for each court"), "Login codes" ("Email, WhatsApp or SMS"), "Payments" ("Razorpay account"). "Log out" | Rows: **R** nav. "Log out": **R** | none | proposal §5 Setup; walkthrough p.20 |
| `#/courts` | `/organiser/setup/courts` | Organiser | Back "Setup". "Courts and referees", "Referees open scoring with their court's PIN. No account needed.". Four rows: court number, referee name, "PIN •••• set this morning", "New PIN" | "New PIN": **F**, toast "New PIN sent to S. Ghosh by WhatsApp". Add or remove a court, change the referee, see or set a PIN: **M** | none | proposal §5, §9; walkthrough p.20 |
| `#/streams` | `/organiser/setup/streams` | Organiser | Back "Setup". "Live streams", "Paste each court's YouTube live link. Viewers watch it inside the match page.". Four fields "Court 1" to "Court 4" (placeholder "Paste the live link"). "Save links" | "Save links": **F**, toast "Stream links saved" (inputs are not read) | none | proposal §2, §5; walkthrough p.20 |
| `#/logins` | `/organiser/setup/logins` | Organiser | Back "Setup". "Login codes", "Choose how players and team owners get their 6-digit login code.". Checkboxes "Email code" ("No per-code cost", "Free"), "WhatsApp code" ("Needs Meta business verification", "About ₹0.12 a code"), "SMS code" ("Needs one-time DLT registration", "₹0.15 to ₹0.25 a code"). "Save" | "Save": **F**, toast "Login options saved" | none | proposal §5, §18; walkthrough p.20; L-11; C-21 |
| `#/payments` | `/organiser/setup/payments` | Organiser | Back "Setup". "Payments", "Entry fees go straight to Flexon's Razorpay account.". Rows "Gateway: Razorpay, connected", "Account: Flexon Ventures", "Fee: 2% + GST a payment, UPI included", "Invoices: GST invoice sent by email and WhatsApp", "Refunds: From the Entries tab" | Read-only: **F** static | none | proposal §5, §18; walkthrough p.20; L-14 |

The form builder (used by wizard step 5 and by the Registration tab):

| Part | Content | Actions |
|---|---|---|
| "Fields players fill in" | One row per field. Locked rows show the tag "Always required": "Full name", "Mobile number, verified by OTP", "Partner name and mobile" (doubles), "Team name" and "Team owner name and mobile" (league), "Accepts rules and refund policy". Other rows have a select "Required", "Optional", "Not asked": "Email", "Date of birth", "Gender", "DUPR ID", "T-shirt size", "Club or academy", "Emergency contact", "Photo", and for leagues "Player list" | Select (`field`): **R** |
| Own questions | Row "{question}  Your question" with "Remove"; button "Add your own question" | "Remove" (`rmq`): **R**. Add: **R** opens the sheet |
| "Entry controls" | "Entries open", "Entries close" (error "Entries must close after they open."), "Who confirms an entry" ("Automatic on payment", "I approve each"), "When a category is full" ("Start a waitlist", "Close it"), checkbox "Collect the fee with Razorpay" ("Players pay by UPI, card or net banking when they enter"), checkbox "Let players ask for a partner" ("You pair them before the draw", doubles only), "Refunds" ("Full refund until entries close", "Organiser decides each case", "No refunds") | All **R** in memory. None of them changes the hub's entry flow (**F**) |

Sheets in the organiser view:

| Sheet | Opened by | Content | Actions |
|---|---|---|---|
| Move match | "Move match" on match control; "Move" on a published schedule row | "Move match", "Jain / Pillai v Qureshi / Gupta. Now 12:30 PM, Court 4.", "New time" (12:30 PM, 1:00 PM, 1:30 PM, 2:00 PM, 3:00 PM; 3:00 PM pre-selected), "Court" (Court 1 to 4), note "Team lineup window moves to 2:30 to 3:00 PM. Players, team owners and followers get an alert.", button "Move and tell everyone" | Time change recalculates the note: **R**. "Move and tell everyone" (`moved`): **R** sets time and court, toast "Moved. Everyone affected has been told."; no alert, no clash check, no log (**F**) |
| Award walkover | "Award walkover" on match control | "Award walkover", "Who gets the match?", one row per side with "Wins by walkover" | Row (`wo`): **R** sets the match done with games 11–0, 11–0 whatever the format, toast "Walkover recorded" |
| Add a category | "Add a category" in wizard step 3 | "Category name" (placeholder "e.g. Men's doubles 4.0"), "Add" | "Add" (`addcat2`): **R** (max 16, fee copied from the first category); empty name, toast "Type a name" |
| Your own question | "Add your own question" in the form builder | "Question" (placeholder "e.g. Which club do you train at?"), "Answer type" ("Short answer", "Pick from a list"), "Add question" | "Add question" (`addq2`): **R** stores the text only. Answer type: **F** (not stored). List options editor: **M** |
| Entry form preview | "Preview the form", "Preview form" | "Entry form preview", "What a player sees when entering {name}.", every field that is not "Not asked" (optional ones marked), custom questions, a disabled "Pay ₹1,400" | Read-only: **R** reflects the builder |
| Add an entry | "Add entry" on the Players tab | "Add an entry", "For players who entered at the desk. They get a WhatsApp confirmation.", "Category", "Player 1 name", "Player 1 mobile", "Player 2 name", "Player 2 mobile" (doubles), checkbox "Paid at the desk" ("Skip online payment for this entry"), "Add entry" | "Add entry" (`addentry2`): **R** inserts "Surname / Surname" into the shared list and adds one to the count, toast "Entry added". The category select, mobiles and paid flag are ignored (**F**) |
| Edit entry | "Edit" on an entry row | "Edit entry", the pair, "Change partner to" ("Keep the same partner" or one of eight players), "Status" ("Confirmed", "Waitlist", "Withdrawn, refund"), "Save" | "Save": **F**, toast "Entry updated. Both players are told." |
| Assign owner | "Assign owner" on a team row | "Assign owner", team name, "Owner's name", "Owner's mobile", "They log in to the team owner app with this number and can only manage this team.", "Assign and send invite" | **R** stores name and mobile with access on (falls back to "Riya Kapoor", "98300 55512" when empty), toast "Owner assigned. Invite sent on WhatsApp." (no invite, **F**) |
| Add a team | "Add team" on the Teams tab | "Add a team", "Team name", "Add team" | **R** adds a team with no owner; empty name, toast "Type a team name" |

### 2.3 Referee view (prototype `organiser/` gate and `#/score`, new `/ref/...`)

Sources: proposal §9, §10, §12; walkthrough pp.21-23; L-11, L-12; C-02, C-09, C-33.

| Prototype route | New route | Role | What it shows | Actions | Sheets | Sources |
|---|---|---|---|---|---|---|
| gate, Referee mode | `/ref` | Referee | Same black login screen with the segment on "Referee". "Your court" chips "Court 1" to "Court 4". "Court PIN from the organiser", four boxes. "Start scoring". "Referees only see the scoring screen for their court." | Court chip (`rcourt`): **R**. "Start scoring" (`rin`): needs four digits ("Enter the 4-digit court PIN"), any digits pass (**F**). Court with a live match: opens its scorer (**R**). Court whose next match is upcoming: toast "Court 4 opens for scoring when the organiser starts the 12:30 PM match" (**R**, walkthrough "LOCKED"). Court with nothing: toast "Nothing to score on this court" | none | proposal §9; walkthrough p.21 |
| `#/score/:id` | `/ref/court/[n]` | Referee for that court; organiser for any court | Full-screen black overlay. Top bar: close cross, "Court 1: Men's doubles open", "Quarter-final 1, earlier games 11–5", a pill "Online" or "Offline". Big call "6–6–2" with "Score call" (or "Final" with "Sen / Mehta won 2–0"). Two tap areas drawn as half courts, top blue for side A and bottom grey for side B, each with "Tap if they won the rally", the players' full names, "Serving, second server" on the serving side with a yellow border, game-won dots, and the points in very large type. A status line. Buttons "Undo", "Timeout", "Confirm" (dim) or "Confirm result" (yellow, when the match is over) | Tap a half (`rally`): **R** appends a rally, recomputes everything, vibrates 12 ms. "Undo": **R** removes the last rally, toast "Last rally removed". Network pill (`net`): **F** a manual toggle that counts rallies while "Offline" ("2 rallies saved on this phone. They send when the signal is back.") and on return shows toast "Sent 2 saved rallies" and "Synced. Viewers see the latest score."; nothing is queued or sent. "Timeout": **F**, toast "Timeout started, 60 seconds". "Confirm" before the end: toast "Only confirm once the match is over". "Confirm result" (`lock`): **R** freezes the games, sets the match done, toast "Result confirmed. Standings updated." (standings do not change, **F**). Close: organiser returns to match control; a referee returns to the login gate | none | proposal §9, §10; walkthrough pp.22-23; L-12 |

Permission behaviour in the prototype: `App.gate` lets a referee session see only the `score` route; any other route ends the referee session and shows the gate. An organiser session can open any route including the scorer. There is no check that the referee's court matches the match being scored beyond the login step.

### 2.4 Team owner view (not in the prototype, new `/owner/...`)

Every row is **M** in the prototype. Content is from walkthrough pp.24-25, proposal §7, §8, §12 and L-13. Section 8 has the full specification.

| Walkthrough screen | New route | Role | What it shows | Actions | Sheets | Sources |
|---|---|---|---|---|---|---|
| "LOGIN, Mobile code" | `/owner` | Team owner | "Team owner", "Log in with the mobile number the organiser registered for your team.", "Mobile number" with "+91", "Send code on WhatsApp", links "Organiser or referee? Open the organiser view" and "Looking for scores? Flexon Sports Hub" | Send code, enter the 6-digit code, log in: **M** | none | walkthrough p.24; proposal §1, §7; L-11 |
| "NEXT TIE, Countdown ring" | `/owner/tie` | Team owner | "Next tie", "Salt Lake Smashers, Flexon Team League", moved notice, tie card with both crests, "Today, 3:00 PM, Court 2", countdown ring "18:42 left to submit", "Lineup window open", "Pick lineup", help text | "Pick lineup": **M** | none | walkthrough p.24; proposal §7, §8; L-10, L-13 |
| "LINEUP, Pick players" | `/owner/lineup` | Team owner | Back "Next tie". "Pick lineup", the eligibility rule, one block per tie match with player chips and "2 of 2", "Submit lineup" | Chip select, "Submit lineup": **M** | none | walkthrough p.24; proposal §7; L-13 |
| "SUBMITTED, Hidden until start" | `/owner/tie` | Team owner | Same tie card, then "Your lineup" with tag "Submitted 2:44 PM" and the pair for each match | Edit until the start: **M** | none | walkthrough p.24; proposal §7; L-13 |
| "SQUAD, Tap to edit" | `/owner/squad` | Team owner | "Squad", "8 players. The league allows 6 to 10.", a card per player with avatar, name, "Men's and mixed" or "Women's and mixed", "Tap to edit", tag "In lineup" | Card tap: **M** | Edit player | walkthrough p.25; proposal §7; L-13 |
| "EDIT PLAYER, Name and photo" | `/owner/squad` | Team owner | Sheet "Edit player": avatar, "Change photo", "Full name", "Mobile number" (read-only, "Only the player can change their number."), "Plays in" ("Men's", "Women's"), "Remove", "Save" | **M** | Edit player | walkthrough p.25 |
| "ADD PLAYER, WhatsApp invite" | `/owner/squad` (the walkthrough shows a full page with back "Squad") | Team owner | "Add player", "They get a WhatsApp message to confirm they're on your team.", "Photo" ("Tap to add a photo"), "Full name" (placeholder "As on their ID"), "Mobile number", "Plays in", "Add to squad" | **M** | Add player | walkthrough p.25; L-13 |
| "FIXTURES, Season and table" | `/owner/fixtures` | Team owner | "Fixtures", "Swipe through your season.", tie cards ("7 NOV, v Howrah Heat, Won 2–1, Won"; "8 NOV, v New Town Dinks, Today, 3:00 PM, Court 2, Next up"), "League table", note "Top 4 go to the playoffs. 2 points for a tie won.", "Log out" | Swipe, "Log out": **M** | none | walkthrough p.25; proposal §7 |
| not in the walkthrough | `/owner/payments` | Team owner | Team fee, pay with Razorpay, receipts and GST invoice | **M** | Razorpay checkout | L-13, L-14 |

### 2.5 Ecosystem layer (not in the prototype, new `/`, `/builds`, `/events`, `/venues`)

| Source | New route | Role | What it shows | Actions | Sources |
|---|---|---|---|---|---|
| Prototype `index.html` is a demo role picker ("FLEXON Sports", "Pick a role. ... All data is demo data."). It is replaced | `/` | Anyone | Splash, then the four pillars: FLEXON PLAY, FLEXON BUILDS, FLEXON EVENTS, FLEXON VENUES | Pillar taps to `/play`, `/builds`, `/events`, `/venues`; a way to log in: **M** | ecosystem.jpg; L-01, L-04; C-10 |
| none | `/builds` | Anyone | Information view for court construction, with an enquiry form | Submit enquiry: **M** | ecosystem.jpg; L-01 |
| none | `/events` | Anyone | Information view for tournament and event planning, with an enquiry form | Submit enquiry: **M** | ecosystem.jpg; L-01 |
| none | `/venues` | Anyone | Information view for venue listings and bookings, with an enquiry form | Submit enquiry: **M** | ecosystem.jpg; L-01 |

Section 9 has the detail and the gaps.

---

## 3. Data model as TypeScript interfaces

Conventions used below:

- Where the prototype has a real word for a field (`status`, `venue`, `courts`, `cap`, `fee`, `stage`, `groups`, `approval`, `refunds` ...) the interface keeps it. Where the prototype uses a one or two letter key (`n`, `c`, `pl`, `w`, `ti`, `r`, `g`, `t`, `k`, `l`, `s`, `m`) the interface spells the word out and the comment gives the prototype key, so the seed loader can map it.
- `// added:` marks a field the prototype does not have, with the source that requires it.
- Sides are numbers as in the prototype: `0` is side A, `1` is side B.
- The prototype stores dates and times as display strings ("28 Sep to 1 Oct", "11:00 AM", "18 Oct"). The rebuild needs real timestamps; the display strings become derived values.

```ts
// ---------- enums and unions ----------
type Side = 0 | 1;                                   // prototype: w, srv, winner, ge
type SportKey = 'pickleball' | 'padel' | 'badminton' | 'tennis' | 'table-tennis' | 'squash'; // prototype SPORTS, L-09
type Pillar = 'play' | 'builds' | 'events' | 'venues';            // added: L-01, ecosystem.jpg
type Role = 'viewer' | 'player' | 'organiser' | 'referee' | 'owner'; // added: proposal §12, L-11
type TournamentStatus = 'upcoming' | 'live' | 'done';             // prototype T[].status
type TournamentType = 'singles' | 'doubles' | 'league';           // prototype CFG[].type, nt.type, FM values
type Stage = 'rr' | 'ko' | 'groups' | 'rr_playoffs';              // prototype STAGE keys rr, ko, groups; rr_playoffs added: C-19
type ScoringType = 'sideout' | 'rally';                           // prototype fmt.type, CFG[].scoring
type MatchStatus = 'upcoming' | 'live' | 'done';                  // UI labels: "Scheduled", "Live, scoring open", "Completed, locked" (proposal §10)
type FieldState = 'req' | 'opt' | 'off';                          // UI labels: "Required", "Optional", "Not asked"
type Approval = 'auto' | 'manual';                                // "Automatic on payment", "I approve each"
type FullPolicy = 'waitlist' | 'close';                           // "Start a waitlist", "Close it"
type RefundPolicy = 'until' | 'org' | 'none';                     // prototype REF keys
type Gender = 'M' | 'F';                                          // prototype P[].g
type PlaysIn = 'mens' | 'womens';                                 // added: walkthrough p.25 "Plays in: Men's | Women's"
type Discipline = 'singles' | 'doubles' | 'mixed';                // added: needed for per-category rules (C-17) and lineup eligibility
type FeeUnit = 'per pair' | 'per team' | 'per player';            // prototype T[].unit
type EntryStatus =                                                // prototype shows these only as text
  | 'pending_partner'    // "Waiting for partner to confirm"
  | 'pending_review'     // row in Entries, "To review"
  | 'confirmed'          // "Confirmed, paid", tag "Confirmed"
  | 'waitlist'           // Edit entry status "Waitlist"
  | 'withdrawn'          // Edit entry status "Withdrawn, refund"
  | 'rejected';          // "Reject" in Entries
type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'desk';      // Razorpay sheet rows; 'desk' from "Paid at the desk"
type PaymentStatus = 'created' | 'paid' | 'failed' | 'refund_pending' | 'refunded'; // added: L-14, proposal §2
type LoginChannel = 'whatsapp' | 'sms' | 'email';                 // prototype #/me and #/logins; L-11
type AlertKind =                                                  // prototype alerts[].k has the first three
  | 'Schedule change' | 'Court change' | 'Entries closing'
  | 'Match starting' | 'Game won' | 'Result' | 'Schedule published' | 'Entry update' | 'Lineup window'; // added: proposal §4, §11; follow toast copy
type RallyNote = 'Point' | 'Second server' | 'Side out' | 'Side out, point'; // prototype ev[].note
type ReviewKind = 'entry' | 'team' | 'lineup';                    // added: prototype reviews mixes the three as plain rows
type LineupStatus = 'none' | 'submitted' | 'locked' | 'rejected'; // added: walkthrough p.24, proposal §5, §7
type WindowState = 'before' | 'open' | 'closed';                  // added: proposal §8, walkthrough p.24
type TieStatus = 'upcoming' | 'live' | 'done';                    // added: walkthrough p.25 ("Won", "Next up")
type AuditAction = 'rally' | 'undo' | 'timeout' | 'start' | 'confirm' | 'correct' | 'move' | 'walkover'
  | 'approve' | 'reject' | 'refund' | 'pin_reset' | 'access_change' | 'publish' | 'draw_confirm' | 'schedule_publish'; // added: proposal §14, L-12

// ---------- sport ----------
interface Sport {
  key: SportKey;            // added
  name: string;             // prototype SPORTS[i][0]
  live: boolean;            // prototype SPORTS[i][1] (1 or 0); false shows "Coming soon"
}

// ---------- player ----------
interface Player {
  id: string;               // prototype: key of P, e.g. "as"
  name: string;             // prototype: n
  area: string;             // prototype: c, e.g. "Salt Lake"
  played: number;           // prototype: pl
  won: number;              // prototype: w
  titles: number;           // prototype: ti
  rating: string;           // prototype: r, shown as "DUPR 4.21". Becomes the Flexon rating (L-08)
  gender: Gender;           // prototype: g
  mobile?: string;          // added: proposal §4 (verified mobile), L-11
  mobileVerifiedAt?: string;// added: proposal §2 "verified profiles"
  email?: string;           // added: entry step 2 "Email for your receipt"
  dob?: string;             // added: entry step 2 "Date of birth"
  tshirt?: 'S' | 'M' | 'L' | 'XL'; // added: entry step 2 options
  duprId?: string;          // added: L-08 (optional text field, no integration)
  club?: string;            // added: form field "Club or academy"
  emergencyContact?: string;// added: form field "Emergency contact"
  photoUrl?: string;        // added: form field "Photo"; walkthrough p.25 squad photo
  form?: ('W' | 'L')[];     // added: proposal §4 "form"; prototype fakes the last 5
}

// ---------- tournament ----------
interface Champion {
  category: string;         // prototype champs[i][0]
  playerIds: string[];      // prototype champs[i].slice(1): one id for singles, two for doubles
}

interface Tournament {
  id: string;               // "kol26", "diwali", "league1", "summer", "inv25"; published ones get "t" + Date.now()
  name: string;
  yr: number;
  status: TournamentStatus;
  reg?: boolean;            // entries are open
  d: string;                // day of month shown on the tile, e.g. "30"
  mo: string;               // month on the tile, e.g. "SEP"
  dates: string;            // display, e.g. "28 Sep to 1 Oct"
  day?: string;             // live only, e.g. "Day 3 of 4"
  venue: string;
  courts: number;
  entries: number;          // count shown on tiles and facts (C-13: must be derived)
  cap?: number;             // places in total
  closes?: string;          // display, e.g. "18 Oct"
  cats: string[];           // category names
  fmt: string;              // display, e.g. "Groups, then knockout"
  fee?: number;             // rupees
  unit?: FeeUnit;
  champs?: [string, ...string[]][]; // raw prototype shape of Champion
  sport: SportKey;          // added: L-09
  startsOn: string;         // added: ISO date; prototype wizard has nt.start
  endsOn: string;           // added: ISO date; prototype wizard has nt.end
  progress: number;         // added to the entity: prototype keeps it in prog[id], 0 to 6
  config: TournamentConfig; // added to the entity: prototype keeps it in CFG[id]
  rulesText?: { label: string; text: string }[]; // added: Rules tab is static in the prototype
}

interface Category {
  name: string;             // prototype: n
  on: 0 | 1;                // offered or not
  max: number;              // entry limit (pairs, players or teams)
  fee: number;              // rupees
  taken?: number;           // places taken
  id: string;               // added
  discipline: Discipline;   // added: C-17
  rules: MatchRules;        // added: C-17, L-10 (rules per category, editable per tournament)
  waitlisted?: number;      // added: proposal §2, §6 waitlists
}

interface FormField {
  k: string;                // key: name, mobile, email, dob, gender, dupr, tshirt, club, emerg, photo, partner, team, owner, roster, rules
  l: string;                // label, e.g. "Mobile number, verified by OTP"
  s: FieldState;
  lock?: 1;                 // "Always required"
}

interface CustomQuestion {
  label: string;            // prototype: a plain string in custom[]
  id: string;               // added
  answerType: 'short' | 'list'; // added: proposal §6 "Short answer or list"; the prototype shows the choice and drops it
  options?: string[];       // added: needed for 'list'
}

interface TournamentConfig {  // prototype CFG[id] and the wizard draft nt
  type: TournamentType;
  form: FormField[];
  custom: string[];         // becomes CustomQuestion[]
  open: string;             // ISO date entries open
  close: string;            // ISO date entries close
  approval: Approval;
  full: FullPolicy;
  pay: 0 | 1;               // "Collect the fee with Razorpay"
  refunds: RefundPolicy;
  findp?: 0 | 1;            // "Let players ask for a partner" (doubles)
  stage: Stage;
  groups: 1 | 2 | 4;
  adv: 1 | 2 | 4;           // how many go through; league1 uses 4
  scoring: ScoringType;
  to: 11 | 15 | 21;
  bo: 1 | 3;
  len: 20 | 30 | 40;        // match length in minutes
  ppw: 1 | 2 | 3;           // points for a win
  drawn: 0 | 1;             // draw confirmed
  sched: 0 | 1;             // schedule published
  first?: '9:00' | '10:00' | '11:00'; // first match of the day
  cats: Category[];
  catSel?: number;          // UI state: selected category chip
  teams?: number;           // league: number of teams (4, 6, 8)
  pmin?: number;            // league: squad at least
  pmax?: number;            // league: squad at most
  tie?: string[];           // league: matches in each tie, e.g. ["Men's doubles","Women's doubles","Mixed doubles"]
  lineupWindowMinutes: number; // added: proposal §8, L-10 (30)
  walkoverAfterMinutes: number; // added: L-10 (10)
}

// ---------- entries, teams, lineups ----------
interface Entry {
  id: string;               // added; the prototype has no entry records, only names in PAIRS
  number: string;           // added: proposal §4 "Entry number"; prototype prints "#FX-2471" for everyone
  tournamentId: string;     // prototype myEntries[].t
  category: string;         // prototype myEntries[].cat
  playerIds: string[];      // added: one (singles) or two (doubles)
  seed?: number;            // prototype: row position in the Players tab
  status: EntryStatus;      // added
  partnerInvite?: { name: string; mobile: string; holdUntil: string; confirmedAt?: string }; // added: entry step 4 "held for 48 hours"
  wantsPartner?: boolean;   // added: "Find me a partner instead"
  answers: Record<string, string>; // added: proposal §6 organiser's form and own questions
  acceptedRulesAt?: string; // added: step 5 tick
  paymentId?: string;       // added: L-14
  atDesk?: boolean;         // added: Add an entry "Paid at the desk"
  createdAt: string;        // added
}

interface Team {
  name: string;             // prototype: key of OWNERS
  ownerName: string;        // prototype: OWNERS[name][0]
  ownerMobile: string;      // prototype: OWNERS[name][1]
  access: 0 | 1;            // prototype: OWNERS[name][2], the "Access" switch
  id: string;               // added
  tournamentId: string;     // added
  crest: { initials: string; color: string }; // added: walkthrough p.24 crests "SL", "NT"
  squad: SquadMember[];     // added: proposal §7, walkthrough p.25
  feePaymentId?: string;    // added: L-13 team fee payment
}

interface SquadMember {     // added: walkthrough p.25, proposal §7, L-13
  playerId: string;
  name: string;
  mobile: string;           // "Only the player can change their number."
  photoUrl?: string;
  playsIn: PlaysIn;         // card text "Men's and mixed" or "Women's and mixed"
  inviteStatus: 'sent' | 'confirmed'; // "They get a WhatsApp message to confirm they're on your team."
}

interface Tie {             // added: proposal §7, §8; walkthrough pp.24-25
  id: string;
  tournamentId: string;
  teamAId: string;
  teamBId: string;
  startsAt: string;         // "Today, 3:00 PM"
  court: number;
  status: TieStatus;
  movedFrom?: { startsAt: string; court: number }; // "The organiser moved this tie from 4:00 PM to 3:00 PM."
  matchIds: string[];       // one Match per entry of config.tie
  result?: { a: number; b: number }; // matches won, e.g. "Won 2–1"
}

interface Lineup {          // added: proposal §7, §8; walkthrough p.24; L-13
  tieId: string;
  teamId: string;
  picks: Record<string, string[]>; // tie match name -> two player ids
  status: LineupStatus;
  submittedAt?: string;     // "Submitted 2:44 PM"
}

interface LineupWindow {    // added: proposal §8, L-10
  opensAt: string;          // start minus 30 minutes
  closesAt: string;         // the start
  state: WindowState;
}

// ---------- matches and scoring ----------
interface MatchRules {      // prototype fmt; constants SO and RS
  type: ScoringType;
  to: number;               // points to win a game
  bo: number;               // best of N games
  dbl: boolean;             // doubles: two servers a side under side-out scoring
  winBy: 2;                 // added: the engine hard-codes 2 (L-10 "Every game is won by 2")
}

interface Rally {           // prototype m.log[i]
  w: Side;                  // side that won the rally
  t: number;                // minutes since the match started (fractional)
  seq: number;              // added: order key for the offline queue (L-12)
  at: string;               // added: real timestamp (proposal §10 "Each rally is stored on its own")
  synced: boolean;          // added: L-12 offline queue
}

interface RallyEvent {      // prototype replay().ev[i], derived, never stored
  w: Side;
  t: number;
  sc: [number, number];     // points after the rally, [A, B]
  srv: Side;                // serving side after the rally
  num: 1 | 2;               // server number after the rally
  note?: RallyNote;         // absent on a game-ending rally
  ge?: Side;                // game ended, won by this side
  gi?: number;              // number of the game that ended (1-based)
}

interface MatchState {      // prototype replay() and st() return value, derived
  games: [number, number][];// finished games
  sc: [number, number];     // points in the current game
  srv: Side;
  num: 1 | 2;
  gw: [number, number];     // games won
  done: boolean;
  winner: Side | null;
  ev: RallyEvent[];
}

interface Match {
  id: string;               // "m101" ...
  tournamentId: string;     // prototype: t
  cat: string;              // category name
  stage: string;            // "Quarter-final 1", "Group B"
  court: number;
  time: string;             // display, "11:00 AM"
  status: MatchStatus;
  A: string[];              // player ids, side A
  B: string[];              // player ids, side B
  fmt: MatchRules;
  ref: string;              // referee name, e.g. "S. Ghosh"
  games?: [number, number][]; // done matches only
  log?: Rally[];            // live matches only in the prototype; kept for every match in the rebuild (proposal §10)
  seed?: number;            // demo generator: LCG seed
  g?: number;               // demo generator: finished games to generate
  x?: number;               // demo generator: extra rallies after those games
  bias?: number;            // demo generator: chance side A wins a rally
  scheduledAt: string;      // added: real timestamp
  startedAt?: string;       // added: proposal §10
  completedAt?: string;     // added: proposal §10
  entryAId?: string;        // added: link to Entry or Team (C-16)
  entryBId?: string;        // added
  groupId?: string;         // added: standings
  bracketSlot?: { round: 'QF' | 'SF' | 'F' | string; index: number; feeds?: string }; // added: proposal §11 winners advance
  tieId?: string;           // added: league tie match
  walkover?: { winner: Side; at: string }; // added: L-10; prototype just writes games 11–0, 11–0
  timeouts?: Timeout[];     // added: proposal §9 "timeouts logged"
  lockedAt?: string;        // added: L-12 "confirm locks the result"
}

interface Timeout { side?: Side; at: string; seconds: number } // added: proposal §9; prototype toast says 60 seconds

// ---------- standings, draw, schedule ----------
type StandingRowRaw = [name: string, P: number, W: number, L: number, games: number, points: number, pts: number]; // prototype GROUP rows
interface StandingRow {
  name: string; played: number; won: number; lost: number;
  gameDiff: number;         // column "Games"
  pointDiff: number;        // column "Points"
  pts: number;              // column "Pts"
  qualifies: boolean;       // prototype: first two rows always
  entryId: string;          // added
}
interface Draw { groups: string[][] }          // prototype draws[tournamentId]; entries are display names
interface ScheduleSlot { a: string; b: string; court: number; cat: string; time: string } // prototype schedSlots() output

// ---------- courts, referees, streams ----------
interface Court {
  number: number;           // prototype: 1 to 4
  referee: string;          // prototype: ["S. Ghosh","P. Dutta","A. Paul","R. Sarkar"][number-1]
  streamUrl: string;        // prototype: "youtube.com/live/flexon-court-1" for courts 1 to 3, "" for court 4
  pinHash: string;          // added: L-11; prototype shows "PIN •••• set this morning" and checks nothing
  pinSetAt: string;         // added
  refereeMobile?: string;   // added: "New PIN sent to S. Ghosh by WhatsApp" implies one
}

// ---------- following and alerts ----------
interface Alert {
  id: number;
  unread: 0 | 1;
  kind: AlertKind;          // prototype: k
  title: string;            // prototype: t
  detail: string;           // prototype: m
  href: string;             // prototype: "#/match/m105"
  at: string;               // display, "12:05 PM", "Yesterday"
}
interface Follows {
  matches: string[];                      // prototype: followed (a Set of match ids)
  tournaments: Record<string, string[]>;  // prototype: followedT, values are "all" or category names
}

// ---------- money ----------
interface ReviewItem { id: number; title: string; detail: string; amt: number; kind: ReviewKind } // prototype reviews: {id, t, m, amt}; kind added
type ConfirmedRaw = [title: string, detail: string, amount: number];                               // prototype confirmed rows
interface Refund { id: number; title: string; detail: string; amt: number; done: boolean }        // prototype refunds: {id, t, m, amt, done}
interface Payment {         // added: L-14, proposal §2, §14 "verified payments"
  id: string;
  entryId?: string;
  teamId?: string;
  amount: number;           // rupees
  method: PaymentMethod;
  status: PaymentStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  invoiceNumber?: string;   // GST invoice
  receiptUrl?: string;
  paidAt?: string;
}

// ---------- settings and sessions ----------
interface LoginCodeSettings { email: boolean; whatsapp: boolean; sms: boolean } // prototype #/logins defaults: true, true, false
interface Session {         // prototype: loggedIn, loginRole, adminIn, refMode, refCourt (loose variables)
  role: Role;
  playerId?: string;
  organiserName?: string;   // prototype: "S. Mukherjee"
  court?: number;           // referee
  teamId?: string;          // owner
}
interface ScorerNetwork { offline: boolean; queue: number; synced: boolean } // prototype scorer variables

// ---------- added for the rebuild ----------
interface Enquiry { name: string; mobile: string; email: string; message: string; pillar: Pillar; createdAt: string } // added: L-01
interface AuditLogEntry { id: string; at: string; actor: Role; actorName: string; action: AuditAction; matchId?: string; tournamentId?: string; before?: unknown; after?: unknown; reason?: string } // added: proposal §14, L-12
```

Things the model has to fix that the prototype gets away with:

1. **No entry records.** Matches hold loose lists of player ids, and the same player appears in several pairs of one category (C-16). The rebuild needs `Entry` rows and matches that point at them.
2. **One scoring rule per tournament.** `CFG.kol26` says side-out to 11, best of 3, yet its "Men's singles" matches use rally scoring to 15. Rules belong to the category (C-17).
3. **Counts are stored twice.** `T[].entries` and the sum of `cats[].taken` disagree (C-13). Every count must be derived from entries.
4. **Two memories.** Hub and organiser each hold a private copy of `P`, `T`, `M`. The rebuild has one store behind `src/api` (L-05).

---

## 4. Seed data: the Kolkata dataset

Everything below is in `reference/prototype-data/hub.json` and `organiser.json`. The demo "now" is 30 September 2026, day 3 of the Kolkata Open, shortly after 12:05 PM (the newest alert). Q-4 makes this a rolling matchday in the mock adapter.

### Tournaments (5)

| id | Name | Status | Tile date | Dates | Courts | Entries | Places | Closes | Fee | Categories | Format |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `kol26` | Kolkata Open 2026 | live, "Day 3 of 4" | 30 SEP | 28 Sep to 1 Oct | 4 | 96 | none | none | none | Men's doubles open; Women's doubles; Mixed doubles 3.5; Men's singles | Groups, then knockout |
| `diwali` | Diwali Doubles Bash 2026 | upcoming, entries open | 24 OCT | 24 to 25 Oct | 4 | 58 | 80 | 18 Oct | ₹1,400 per pair | Men's doubles 3.5; Women's doubles 3.5; Mixed doubles open; Mixed doubles 3.0 | Groups, then knockout |
| `league1` | Flexon Team League 2026 | upcoming, entries open | 7 NOV | 7 to 15 Nov | 4 | 5 | 8 | 25 Oct | ₹9,600 per team | Teams of 8 players | Round robin, then playoffs |
| `summer` | Summer Slam 2026 | done | 12 JUN | 12 to 14 Jun | 4 | 84 | none | none | none | Men's doubles open; Women's doubles; Mixed doubles open; Men's singles | Groups, then knockout |
| `inv25` | Flexon Invitational 2025 | done | 5 DEC | 5 to 7 Dec 2025 | 3 | 64 | none | none | none | Men's doubles open; Women's doubles; Mixed doubles open | Groups, then knockout |

Venue for all five: "Flexon Arena, Salt Lake". Format filter map (`FM`): `kol26` singles and doubles, `diwali` doubles, `league1` league, `summer` singles and doubles, `inv25` doubles.

Champions: Summer Slam: Men's doubles open, Rao / Nair; Women's doubles, Kapoor / Bose; Mixed doubles open, Das / Roy; Men's singles, Banerjee. Flexon Invitational: Men's doubles open, Sen / Mehta; Women's doubles, Kapoor / Bose; Mixed doubles open, Rao / Roy.

Organiser config (`CFG`) and progress (`prog`, steps done out of 6):

| id | type | progress | open to close | approval | full | refunds | stage | groups, through | scoring | match length | categories (max, fee, taken) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `diwali` | doubles | 2 | 1 Oct to 18 Oct | manual | waitlist | until | groups | 2, top 2 | side-out, to 11, best of 3 | 30 min | four categories, each 20, ₹1,400, taken 18, 14, 11, 7. Own question: "Preferred playing time" |
| `league1` | league | 2 | 1 Oct to 25 Oct | manual | close | org | rr | 1, top 4 | side-out, to 11, best of 1 | 40 min | "Team league" 8, ₹9,600, taken 5. Teams 8, squad 6 to 10, tie: Men's doubles, Women's doubles, Mixed doubles |
| `kol26` | doubles | 5 | 20 Aug to 20 Sep | auto | waitlist | until | groups | 4, top 2 | side-out, to 11, best of 3 | 30 min | four categories, each 24, ₹1,400, taken 24. Draw confirmed, schedule published |
| `summer`, `inv25` | copy of `kol26` | 6 | as `kol26` | as `kol26` | | | | | | | their own categories, each 24, ₹1,400, taken 20 |

All use 2 points for a win.

### Players (16)

| id | Name | Area | Played | Won | Win rate | Titles | Rating | Gender |
|---|---|---|---|---|---|---|---|---|
| `as` | Aarav Sen | Salt Lake | 41 | 31 | 76% | 2 | 4.21 | M |
| `km` | Kabir Mehta | New Town | 37 | 26 | 70% | 1 | 4.08 | M |
| `vr` | Vikram Rao | Ballygunge | 44 | 33 | 75% | 3 | 4.35 | M |
| `an` | Arjun Nair | Behala | 39 | 27 | 69% | 2 | 4.16 | M |
| `rk` | Riya Kapoor | Alipore | 36 | 28 | 78% | 2 | 4.02 | F |
| `ab` | Ananya Bose | Salt Lake | 33 | 23 | 70% | 2 | 3.96 | F |
| `ts` | Tanvi Shah | Park Street | 30 | 19 | 63% | 0 | 3.88 | F |
| `mi` | Meera Iyer | Rajarhat | 28 | 17 | 61% | 0 | 3.81 | F |
| `rd` | Rohan Das | Dum Dum | 35 | 24 | 69% | 1 | 3.94 | M |
| `dm` | Dev Malhotra | Howrah | 31 | 20 | 65% | 0 | 3.90 | M |
| `sq` | Sana Qureshi | Park Circus | 26 | 15 | 58% | 0 | 3.62 | F |
| `ir` | Ishita Roy | Tollygunge | 32 | 22 | 69% | 1 | 3.74 | F |
| `nb` | Neel Banerjee | Lake Town | 40 | 30 | 75% | 2 | 4.11 | M |
| `pg` | Pooja Gupta | Bhowanipore | 24 | 13 | 54% | 0 | 3.55 | F |
| `aj` | Aditya Jain | Salt Lake | 29 | 18 | 62% | 0 | 3.70 | M |
| `kp` | Kavya Pillai | New Town | 27 | 16 | 59% | 0 | 3.66 | F |

Win rate is `Math.round(w / pl * 100)`. Top players on the home rail are the first 8 by win rate: Kapoor 78, Sen 76, Rao 75, Banerjee 75, Mehta 70, Bose 70, Nair 69, Roy 69 (sorted on the unrounded ratio; equal ratios keep object order). The logged-in demo player is always Aarav Sen (`as`), mobile "98300 12345".

### Matches (11, all in the Kolkata Open)

Formats: `SO = {type:"sideout", to:11, bo:3, dbl:true}` for doubles, `RS = {type:"rally", to:15, bo:1, dbl:false}` for singles.

| id | Category | Stage | Court | Time | Status | Side A | Side B | Format | Referee | Score at load |
|---|---|---|---|---|---|---|---|---|---|---|
| `m101` | Men's doubles open | Quarter-final 1 | 1 | 11:00 AM | live | Sen / Mehta | Rao / Nair | SO | S. Ghosh | Game 1 11–5; game 2 at 6–6, side A serving, second server, call "6–6–2". 54 rallies |
| `m102` | Women's doubles | Quarter-final 2 | 2 | 11:00 AM | live | Kapoor / Bose | Shah / Iyer | SO | P. Dutta | Game 1 at 7–3, side A serving, first server, call "7–3–1". 17 rallies |
| `m103` | Men's singles | Group B | 3 | 11:20 AM | live | Das | Malhotra | RS | A. Paul | 12–7, Malhotra serving, call "7–12". 19 rallies |
| `m104` | Mixed doubles 3.5 | Group A | 4 | 12:30 PM | upcoming | Jain / Pillai | Qureshi / Gupta | SO | R. Sarkar | none |
| `m105` | Men's doubles open | Quarter-final 3 | 1 | 1:15 PM | upcoming | Banerjee / Malhotra | Das / Jain | SO | S. Ghosh | none |
| `m106` | Women's doubles | Quarter-final 4 | 2 | 1:15 PM | upcoming | Roy / Qureshi | Pillai / Gupta | SO | P. Dutta | none |
| `m107` | Men's singles | Group B | 3 | 2:00 PM | upcoming | Banerjee | Jain | RS | A. Paul | none |
| `m090` | Mixed doubles 3.5 | Group A | 4 | 10:00 AM | done | Das / Roy | Jain / Pillai | SO | R. Sarkar | 11–7, 11–9 |
| `m091` | Men's doubles open | Quarter-final 2 | 1 | 9:30 AM | done | Rao / Banerjee | Malhotra / Jain | SO | S. Ghosh | 11–4, 9–11, 11–8 |
| `m092` | Women's doubles | Quarter-final 1 | 2 | 9:30 AM | done | Roy / Bose | Qureshi / Gupta | SO | P. Dutta | 11–6, 11–3 |
| `m093` | Men's singles | Group B | 3 | 10:15 AM | done | Banerjee | Das | RS | A. Paul | 15–12 |

The three live logs are generated at load by a seeded linear congruential generator, so they are the same on every load:

```js
function rng(s){return()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
M.forEach(m=>{if(m.status!=="live")return;const r=rng(m.seed);m.log=[];let t=0,x=m.x;
  for(let i=0;i<600;i++){const s=replay(m);if(s.done){m.log.pop();break}if(s.games.length>=m.g){if(x--<=0)break}m.log.push({w:r()<m.bias?0:1,t:t+=.4+r()*.5})}});
```

Generator inputs: `m101` seed 11, 1 finished game, 22 more rallies, bias 0.47; `m102` seed 5, 0 games, 17 rallies, bias 0.56; `m103` seed 21, 0 games, 19 rallies, bias 0.52. The resulting winner sequences (0 is side A) are:

- `m101`: `001001010101010110010110100100000010000101011101111001` (game 1 ends on rally 32)
- `m102`: `00100000011111000`
- `m103`: `0000000111000101101`

The full logs with their `t` values are in `hub.json`, and their state after every rally is in `scoring-golden.json` (vectors `S-m101`, `S-m102`, `S-m103`).

Live ticker (both views, off when the URL has `?still=1`): every 5.2 seconds, for `m102` and `m103` each with a 55% chance, one rally is appended (side A wins with probability `bias`), and removed again if it would end the match, so the two matches never finish. `m101` never moves by itself. Changed cards flash yellow for 1.1 s.

### Static pieces of the Kolkata Open

- **Standings** (`GROUP`, "Mixed doubles 3.5, Group A"; columns P, W, L, Games, Points, Pts): Das / Roy 2, 2, 0, +4, +11, 4; Jain / Pillai 3, 1, 2, −1, −3, 2; Qureshi / Gupta 2, 1, 1, 0, +2, 2; Malhotra / Bose 3, 1, 2, −3, −10, 2. The table does not follow from the match list (C-15).
- **Bracket** (Men's doubles open): quarter-finals `m101` (live), `m091` (result), `m105` (1:15 PM), and a text box "Mehta / Jain" v "Banerjee / Roy" at "2:45 PM"; semi-finals "Winner QF1" v "Rao / Banerjee" and "Winner QF3" v "Winner QF4", both "Tomorrow, 10:00 AM"; final "Winner SF1" v "Winner SF2", "Tomorrow, 4:00 PM".
- **Tomorrow, 1 Oct** on the schedule tab: 10:00 AM "Men's doubles open, Semi-final 1" Court 1; 10:00 AM Semi-final 2, Court 2; 4:00 PM Final, Court 1; each with "players decided today".
- **Alerts** (3): id 1, unread, "Schedule change", "Quarter-final 3 moved to 3:00 PM, Court 2", "Kolkata Open 2026, Men's doubles open", links to `m105`, "12:05 PM"; id 2, unread, "Court change", "Group B singles moved to Court 3", "Kolkata Open 2026, Men's singles", links to `m107`, "11:40 AM"; id 3, read, "Entries closing", "Diwali Doubles Bash closes on 18 Oct", "22 places left", links to `diwali`, "Yesterday". Alert 1 disagrees with `m105` (C-14).
- **Sports**: Pickleball (live), Padel, Badminton, Tennis, Table tennis, Squash (coming soon).

### Organiser-only seed

- **Courts and referees**: Court 1 S. Ghosh, Court 2 P. Dutta, Court 3 A. Paul, Court 4 R. Sarkar. PINs are never shown ("PIN •••• set this morning") and never checked; the walkthrough types 2580 as an example (p.21).
- **Streams**: `youtube.com/live/flexon-court-1`, `-2`, `-3`; Court 4 empty. Court cards say "stream on" for courts 1 to 3.
- **Login**: work email `ops@flexonventures.in`; the logged-in organiser is shown as "S. Mukherjee". Demo code filled by "Paste code from message": 482913.
- **To review** (4): Pooja Gupta and Kavya Pillai, "Diwali Doubles Bash, Women's doubles 3.5", ₹1,400; Howrah Heat, "Flexon Team League, 8 players", ₹9,600; Salt Lake Smashers lineup, "Team League tie v New Town Dinks, submitted by the owner", no amount; Neel Banerjee and Ishita Roy, "Diwali Doubles Bash, Mixed doubles open", ₹1,400.
- **Confirmed** (4): Aarav Sen and Kabir Mehta, Diwali Men's doubles 3.5, ₹1,400; Salt Lake Smashers, Flexon Team League, ₹9,600; Riya Kapoor and Ananya Bose, Diwali Women's doubles 3.5, ₹1,400; New Town Dinks, Flexon Team League, ₹9,600.
- **Refunds** (1): Dev Malhotra, "Diwali Doubles Bash, injury", ₹1,400, not done.
- **Money tiles**: "Collected ₹1.34L", "Razorpay fees ₹3,172", "Refunded ₹0". **Places taken**: Men's doubles 3.5 18/20; Women's doubles 3.5 14/20; Mixed doubles open 11/20; Mixed doubles 3.0 7/20; Team League 5/8.
- **Teams and owners** (`OWNERS`): Salt Lake Smashers, Aarav Sen, 98300 12345, access on; New Town Dinks, Kabir Mehta, 98300 22211, on; Ballygunge Blasters, Vikram Rao, 98310 44556, on; Howrah Heat, Dev Malhotra, 98311 77788, off; Park Street Picklers, no owner.
- **Pairs** (`PAIRS`, 18, used as the entry list of every category and as seeds 1 to 18): Sen / Mehta, Rao / Nair, Das / Jain, Banerjee / Malhotra, Kapoor / Bose, Shah / Iyer, Roy / Qureshi, Gupta / Pillai, Ghosh / Dutta, Paul / Sarkar, Mitra / Sen, Basu / Kar, Chatterjee / Dey, Sinha / Nag, Bhatt / Lal, Saha / Pal, Ray / Bose, Dasgupta / Roy.
- **Wizard defaults** (`nt`): type doubles, start 13 Dec 2026, end 14 Dec 2026, venue "Flexon Arena, Salt Lake", 4 courts, stage groups, 2 groups, top 2, side-out to 11, best of 3, 30 minutes, 2 points a win, entries 20 Oct to 6 Dec 2026, manual approval, waitlist, Razorpay on, refunds until close, partner requests on, league: 8 teams, squad 6 to 10, tie Men's, Women's and Mixed doubles. Name falls back to "Winter Open".
- **Default categories**: singles: Men's singles (32, ₹800), Women's singles (16, ₹800); doubles: Men's doubles (24, ₹1,400), Women's doubles (16, ₹1,400), Mixed doubles (24, ₹1,400); league: Team league (8, ₹9,600).
- **Default form**: "Full name" (always required), "Mobile number, verified by OTP" (always required), "Email" (required), "Date of birth" (optional), "Gender" (required), "DUPR ID" (optional), "T-shirt size" (optional), "Club or academy", "Emergency contact", "Photo" (not asked); doubles add "Partner name and mobile" (always required); leagues add "Team name" and "Team owner name and mobile" (always required) and "Player list" (optional); then "Accepts rules and refund policy" (always required).

### Team owner seed (from walkthrough pp.24-25 only, not in the prototype)

Owner Aarav Sen, mobile 98300 12345, team Salt Lake Smashers in the Flexon Team League. Next tie v New Town Dinks, "Today, 3:00 PM, Court 2", moved from 4:00 PM; window opened 2:30 PM; 18:42 left; lineup submitted 2:44 PM. Squad of 8 ("The league allows 6 to 10."): Aarav Sen, Kabir Mehta, Aditya Jain, Neel Banerjee (men's and mixed); Ananya Bose, Ishita Roy, Kavya Pillai, Pooja Gupta (women's and mixed). Lineup: Men's doubles Aarav Sen and Kabir Mehta; Women's doubles Ananya Bose and Ishita Roy; Mixed doubles Neel Banerjee and Kavya Pillai. Edit player example mobile: 98300 40097. Fixtures: 7 Nov v Howrah Heat, "Won 2–1"; 8 Nov v New Town Dinks, "Next up". League table (P, W, L, Pts): Salt Lake Smashers 2, 2, 0, 4; Ballygunge Blasters 2, 1, 1, 2; New Town Dinks 1, 1, 0, 2; Howrah Heat 2, 0, 2, 0; Park Street Picklers 1, 0, 1, 0. Crests: "SL" on ball yellow, "NT" on white.

These dates clash with the hub's 30 September matchday (C-29) and the table clashes with the fixtures (C-30).

---

## 5. Scoring engine in plain words

The engine is one pure function, `replay(m)`, identical in both scripts. A match stores only a list of rallies (`m.log`), each saying which side won (`w`, 0 or 1) and when (`t`). Every screen calls `replay` again and derives everything from the list. Nothing else is stored while a match is live. Undo is "remove the last rally and replay".

```js
function replay(m){const f=m.fmt,need=Math.ceil(f.bo/2),start=()=>f.type==="sideout"&&f.dbl?2:1;
  let games=[],sc=[0,0],srv=0,num=start(),gw=[0,0],done=false,winner=null,ev=[];
  for(const e of m.log||[]){if(done)break;const w=e.w;let note;
    if(f.type==="rally"){sc[w]++;if(w!==srv){srv=w;num=1;note="Side out, point"}else note="Point"}
    else{if(w===srv){sc[w]++;note="Point"}else if(f.dbl&&num===1){num=2;note="Second server"}else{srv=1-srv;num=1;note="Side out"}}
    if(Math.max(sc[0],sc[1])>=f.to&&Math.abs(sc[0]-sc[1])>=2){const gwn=sc[0]>sc[1]?0:1;games.push([sc[0],sc[1]]);gw[gwn]++;
      ev.push({w,t:e.t,sc:[...sc],srv,num,ge:gwn,gi:games.length});
      if(gw[gwn]>=need){done=true;winner=gwn}else{sc=[0,0];srv=games.length%2;num=start()}}
    else ev.push({w,t:e.t,sc:[...sc],srv,num,note})}
  return {games,sc,srv,num,gw,done,winner,ev}}
```

### The rules it applies

Inputs: the rules `{type, to, bo, dbl}` and the rally list.

1. **Start of a match.** Points 0–0. Side A (index 0) serves. Games needed to win the match: `ceil(bo / 2)`, so 2 for best of 3 and 1 for one game.
2. **Server number at the start of a game.** Under side-out scoring in doubles the opening server is server 2, so the first call is "0–0–2" and the first lost rally is a side-out. In every other case (rally scoring, or side-out singles) the server number is 1 and is never used. `start=()=>f.type==="sideout"&&f.dbl?2:1`.
3. **A rally under side-out scoring** (`type: "sideout"`):
   - The serving side wins: it scores one point. Server and server number stay. Note "Point".
   - The receiving side wins, doubles, server number is 1: no point, the server number becomes 2, the same side keeps serving. Note "Second server".
   - The receiving side wins otherwise (server number 2, or singles): no point, the serve passes to the other side, server number 1. Note "Side out".
   - Only the serving side can score.
4. **A rally under rally scoring** (`type: "rally"`): the rally winner always scores one point. If the winner was receiving, the serve passes to them (note "Side out, point"), otherwise the note is "Point". The server number is always 1, in doubles too.
5. **End of a game.** Checked after every rally: the higher score is at least `to` and the lead is at least 2. There is no cap, so a game can run 13–11, 18–16 and beyond. The game score is pushed to `games`, the winner's game count goes up.
6. **After a game that does not end the match.** Points reset to 0–0. The side that serves first in the next game is `games.length % 2`: side B opens game 2, side A opens game 3. The server number goes back to the start value, so in doubles side-out every game opens at "0–0–2".
7. **End of the match.** When a side's game count reaches `ceil(bo / 2)`: `done = true`, `winner` is set. The points are not reset, so the state keeps the last game's score (for example 11–8). Any later rallies in the list are ignored (`if(done)break`).
8. **Score call** (`callOf`): the server's points first, then the receiver's, then the server number, joined by en dashes. The server number is shown only for side-out doubles. When the match is over the call is "Final".

```js
function callOf(m,s){if(s.done)return"Final";const a=s.sc[s.srv],b=s.sc[1-s.srv];return m.fmt.type==="sideout"&&m.fmt.dbl?`${a}–${b}–${s.num}`:`${a}–${b}`}
function serveLine(m,s){if(s.done)return `${pair(s.winner?m.B:m.A)} won ${s.gw[s.winner]}–${s.gw[1-s.winner]}`;
  return `Game ${s.games.length+1}. ${pair(s.srv?m.B:m.A)} serving${m.fmt.type==="sideout"&&m.fmt.dbl?(s.num===2?", second server":", first server"):""}`}
function fmtText(m){return m.fmt.type==="rally"?`${m.fmt.bo===1?"1 game":"Best of "+m.fmt.bo} to ${m.fmt.to}, rally scoring`:`Best of ${m.fmt.bo} games to ${m.fmt.to}, side-out scoring`}
```

9. **Serve line** (`serveLine`): "Game 2. Sen / Mehta serving, second server" (side-out doubles), "Game 1. Malhotra serving" (everything else), or "Sen / Mehta won 2–0" when done.
10. **Completed matches** (`st`): once a match is "done" the log is no longer read. The state is rebuilt from the stored `games` only: games won are counted, the winner is whoever has more, and the event list is empty. That is why the Live tab of a finished match has no feed.

```js
function st(m){if(m.status==="done"){const gw=[0,0];m.games.forEach(x=>gw[x[0]>x[1]?0:1]++);return{games:m.games,sc:[0,0],srv:0,num:1,gw,done:true,winner:gw[0]>gw[1]?0:1,ev:[]}}return replay(m)}
```

How the scorer drives it (organiser script):

```js
rally:a=>{const m=mById(parse().arg);m.log.push({w:+a.dataset.w,t:(m.log.at(-1)||{t:0}).t+.6});synced=false;if(offline)queue++;rescore();if(navigator.vibrate)navigator.vibrate(12)},
undo:()=>{const m=mById(parse().arg);if(m.log.length){m.log.pop();if(offline&&queue)queue--;rescore();toast("Last rally removed")}},
lock:a=>{const m=mById(a.dataset.id);m.games=st(m).games;m.status="done";toast("Result confirmed. Standings updated.");location.hash=refMode&&!adminIn?"#/today":`#/cm/${m.id}`},
start:a=>{const m=mById(a.dataset.id);m.status="live";m.log=[];location.hash=`#/score/${m.id}`},
```

Each tap adds a rally stamped 0.6 "minutes" after the previous one. The tap areas are disabled once `done` is true. "Confirm result" copies the finished games onto the match and sets it "done".

What the event feed shows for one rally: the call after that rally (computed from `e.sc`, `e.srv`, `e.num`), then "Rally to {pair}. {note}", then a clock time (`clock`: the match's start time plus `round(t)` minutes). A game-ending rally shows the game score and "Game 1 to {pair}" instead.

Match stats on the Scorecard tab are derived from the same events:

```js
const ev=s.ev,sv=[0,0],run=[0,0];let c=-1,l=0;ev.forEach(e=>{if(e.note&&e.note.startsWith("Point"))sv[e.w]++;if(e.w===c)l++;else{c=e.w;l=1}run[e.w]=Math.max(run[e.w],l)});
```

"Points won on serve" counts events whose note starts with "Point"; "Rallies won" counts events per side; "Longest run" is the longest streak of consecutive rallies won, across game boundaries.

### Edge cases

Handled:

| Case | Behaviour |
|---|---|
| First serve of a doubles side-out game | Opens on server 2 ("0–0–2"); the first rally lost by the serving side is a side-out, not a second server. Applies to every game, not only game 1 |
| Second server | Only when `dbl` is true and the server number is 1; the same side keeps serving and the score does not change |
| Server number after a side-out | Always 1 |
| Singles under side-out scoring | No second server: every rally lost on serve is a side-out; two-part call |
| Doubles under rally scoring | Server number stays 1; two-part call; opening server number 1 |
| Win by 2 | Enforced for every format; no cap |
| Targets | Any `to` works (the wizard offers 11, 15, 21) |
| Best of 1 or 3 | `ceil(bo/2)` games needed; the code would also handle 5 |
| Who serves first in later games | Alternates by game number: A, B, A |
| Rallies after the match is over | Ignored |
| Undo | Removes the last rally; because state is a replay, undo across a game boundary restores the previous game's score, server and server number; undo of the match-winning rally reopens the match (the tap areas enable again) |
| Empty log | 0–0, side A serving, call "0–0–2" or "0–0" |

Missed or wrong:

| Gap | Detail |
|---|---|
| Who serves first | Always side A in game 1. No coin toss or choice, and no way to change it |
| Which player is serving | Only the server number (1 or 2) is tracked. The engine does not know which of the two players is serving or which court side (right or left) they stand on, so it cannot show the correct server by name or check positions |
| Ends | No change of ends between games or at the midpoint of a deciding game |
| Caps and other formats | No point cap (for example "to 15, cap at 17"), no "win by 1", no rule that the final point under rally scoring must be won on serve |
| Timeouts | Not part of the log: the button only shows a toast, so nothing is counted, timed or stored (proposal §9 needs "timeouts logged") |
| "Points won on serve" | Game-winning rallies carry no note, so they are never counted. Under rally scoring only points won while serving are counted (the note "Side out, point" does not start with "Point"), which matches the label |
| Walkover | `wo` writes games `[[11,0],[11,0]]` for every format, so a one-game singles match to 15 gets two games to 11 |
| Finished matches | The log is discarded from view at "done"; no rally history, stats or audit trail for completed matches (proposal §10 needs them) |
| Corrections | No way to reopen or edit a result |
| Final state | After the match ends `sc` keeps the last game's points and `srv`, `num` keep their last values; code that reads them after `done` must not treat them as a live score |
| Retired or abandoned match | No state for it |
| Rally timestamps | `t` is a made-up minute counter (plus 0.6 per tap), not a real time |
| Concurrency | One writer assumed. Two devices scoring the same match, or an offline queue merging late, is not considered |

### Golden vectors

`reference/prototype-data/scoring-golden.json` holds 22 vectors and 377 states in the shape `{rules, rallies:[...], initial, states:[{a,b,gamesA,gamesB,server,serverNo,call,done, ...}]}`, where `states[i]` is the state after `rallies[0..i]`, `a` and `b` are the points of sides A and B in the current game, `server` is 0 or 1, and the extra fields `winner`, `games`, `note` and `counted` are there for convenience.

**They are browser-verified.** The prototype's own `replay()` and `callOf()` produced every state inside Chromium (Playwright `page.evaluate`). The same 377 states were then recomputed by an independent re-implementation written from the rules above: 0 mismatches. The hand-traces below were done from the code first and match the file. The port in `src/` should load the JSON as its test fixture.

| Id | Rules | Rallies (0 = side A wins) | What it proves | Final state: points, games, server, server number, call |
|---|---|---|---|---|
| G01 | side-out, 11, bo3, doubles | `1` | First-serve exception | 0–0, 0–0, B, 1, "0–0–1" |
| G02 | same | `000` | Server holds from 0–0–2 | 3–0, 0–0, A, 2, "3–0–2" |
| G03 | same | `111000` | Side-out, points, second server, side-out back | 1–2, 0–0, A, 1, "1–2–1" |
| G04 | same | `0010011` | Full rotation both ways | 2–0, 0–0, B, 1, "0–2–1" |
| G05 | same | `0` × 11 | Game at 11–0; game 2 opens "0–0–2" with B serving | 0–0, 1–0, B, 2, "0–0–2" |
| G06 | same | `0`×10, `1`, `1`×10, `1`, `00000` | 10–10; 11–10 is not a game; ends 13–11 | 0–0, 1–0, B, 2, "0–0–2", games [[13,11]] |
| G07 | same | `0`×11, `0`, `0`×11, `11` | Match 2–0; first rally of game 2 is an immediate side-out; two late rallies ignored | 11–0, 2–0, A, 1, "Final", winner A |
| G08 | same | `0`×11, `1`×11, `1` | 1–1 in games; game 3 opens with A at "0–0–2" and loses the serve at once | 0–0, 1–1, B, 1, "0–0–1" |
| G09 | same | `0`×11, `1`×11, `1`, `1`×11 | Side B wins 2–1 | 0–11, 1–2, B, 1, "Final", winner B |
| G10 | rally, 15, bo1, singles | `011000` | Every rally scores; serve follows the winner | 4–2, 0–0, A, 1, "4–2" |
| G11 | same | `0` × 15 | 15–0; one game is the match | 15–0, 1–0, A, 1, "Final" |
| G12 | same | `01` × 14, `11` | 14–14, then 16–14 for B | 14–16, 0–1, B, 1, "Final" |
| G13 | same | `01` × 14, `010111` | No cap: 18–16 for B | 16–18, 0–1, B, 1, "Final" |
| G14 | side-out, 11, bo1, singles | `110001` | No second server in singles; two-part call | 2–1, 0–0, B, 1, "1–2" |
| G15 | rally, 21, bo3, doubles | `0110` | Rally scoring doubles opens on server 1; two-part call | 2–2, 0–0, A, 1, "2–2" |
| G16 | side-out, 11, bo1, doubles | `0` × 11 | League tie match: one game ends the match | 11–0, 1–0, A, 2, "Final" |
| G17 | side-out, 15, bo3, doubles | `0` × 15 | 11–0 is not a game when the target is 15 | 0–0, 1–0, B, 2, "0–0–2" |
| G18 | side-out, 11, bo3, doubles | `101100` | The second server scores, then side-out | 1–2, 0–0, A, 1, "1–2–1" |
| G19 | rally, 21, bo3, singles | `0` × 21, `01` | Game 2 opens with B serving at "0–0" | 1–1, 1–0, B, 1, "1–1" |
| S-m101 | side-out, 11, bo3, doubles | 54 seeded rallies | The live quarter-final as shipped | 6–6, 1–0, A, 2, "6–6–2", games [[11,5]] |
| S-m102 | same | 17 seeded rallies | Live match 2 | 7–3, 0–0, A, 1, "7–3–1" |
| S-m103 | rally, 15, bo1, singles | 19 seeded rallies | Live singles | 12–7, 0–0, B, 1, "7–12" |

Three of them traced rally by rally (state after each rally; server shown as A or B):

**G03**, side-out doubles, rallies `1 1 1 0 0 0`, start 0–0, A serving, server 2, call "0–0–2".

| # | Winner | A–B | Server | No. | Call | Note |
|---|---|---|---|---|---|---|
| 1 | B | 0–0 | B | 1 | 0–0–1 | Side out (first-serve exception) |
| 2 | B | 0–1 | B | 1 | 1–0–1 | Point |
| 3 | B | 0–2 | B | 1 | 2–0–1 | Point |
| 4 | A | 0–2 | B | 2 | 2–0–2 | Second server |
| 5 | A | 0–2 | A | 1 | 0–2–1 | Side out |
| 6 | A | 1–2 | A | 1 | 1–2–1 | Point |

**G06** from 10–0, side-out doubles (rallies 11 to 27 of the vector).

| # | Winner | A–B | Server | No. | Call | Note |
|---|---|---|---|---|---|---|
| 10 | A | 10–0 | A | 2 | 10–0–2 | Point |
| 11 | B | 10–0 | B | 1 | 0–10–1 | Side out |
| 12 to 21 | B × 10 | 10–10 | B | 1 | 10–10–1 | Point each |
| 22 | B | 10–11 | B | 1 | 11–10–1 | Point. 11 reached, lead 1: no game |
| 23 | A | 10–11 | B | 2 | 11–10–2 | Second server |
| 24 | A | 10–11 | A | 1 | 10–11–1 | Side out |
| 25 | A | 11–11 | A | 1 | 11–11–1 | Point |
| 26 | A | 12–11 | A | 1 | 12–11–1 | Point |
| 27 | A | 0–0 (game 13–11) | B | 2 | 0–0–2 | Game 1 to side A; game 2 opens with B, server 2 |

**G10**, rally scoring singles, rallies `0 1 1 0 0 0`, start 0–0, A serving, call "0–0".

| # | Winner | A–B | Server | Call | Note |
|---|---|---|---|---|---|
| 1 | A | 1–0 | A | 1–0 | Point |
| 2 | B | 1–1 | B | 1–1 | Side out, point |
| 3 | B | 1–2 | B | 2–1 | Point |
| 4 | A | 2–2 | A | 2–2 | Side out, point |
| 5 | A | 3–2 | A | 3–2 | Point |
| 6 | A | 4–2 | A | 4–2 | Point |

Undo checks, all implied by the replay model: after G05's 11 rallies, one undo gives `states[9]` (10–0, game 1, A serving, server 2, "10–0–2"); after G07's rally 23 (match over), one undo gives `states[21]` (10–0 in game 2, "10–0–1") and the match is live again.

---

## 6. Other logic

### 6.1 Standings and tie-break

Nothing is calculated. `GROUP` is a static array of rows `[name, P, W, L, gameDiff, pointDiff, Pts]` and `standings()` only prints it:

```js
function standings(rows,cap){return `<div class="tbl"><table>...<thead><tr><th>${cap}</th><th>P</th><th>W</th><th>L</th><th>Games</th><th>Points</th><th>Pts</th></tr></thead><tbody>${rows.map((r,i)=>`<tr class="${i<2?"q":""}">...`
```

The green "goes through" edge is put on the first two rows whatever the tournament's `adv` setting is. The rule exists only as copy: "Top 2 go through. Ties split by head to head, then game difference, then point difference." (hub), "2 points a win. Ties: head to head, game difference, point difference" (Rules tab), "{ppw} points a win. Head to head, then game and point difference" (organiser Set-up). "Confirm result" toasts "Standings updated." and changes nothing.

To build (L-10, proposal §11): played, won, lost from confirmed results; points = wins × points per win (default 2); game difference = games won minus games lost; point difference = points scored minus points conceded; order by points, then head to head among the tied entries, then game difference, then point difference. What to do when three or more entries are tied and head to head does not separate them is an open question (section 11).

### 6.2 Draw generation and seeding

```js
function makeDraw(id){const c=CFG[id],n=Math.min(c.cats[c.catSel||0].taken||16,PAIRS.length),ents=PAIRS.slice(0,n);const G=Array.from({length:c.groups},()=>[]);ents.forEach((e,i)=>{const r=Math.floor(i/c.groups),gi=r%2?c.groups-1-i%c.groups:i%c.groups;G[gi].push(e)});draws[id]={groups:G}}
```

- Entries are the first `n` names of `PAIRS`, where `n` is the category's `taken` (16 if missing), capped at the list length. The list order is the seeding: row 1 is seed 1.
- Distribution is a snake: seeds are dealt in rows of `groups`; even rows go left to right, odd rows right to left. With 2 groups: A gets seeds 1, 4, 5, 8, 9 ...; B gets 2, 3, 6, 7, 10 .... With 4 groups and 18 entries the groups have 5, 5, 4, 4. The exact output for 1, 2 and 4 groups is in `organiser.json` under `derived.draw`.
- Options: "1 group", "2 groups", "4 groups"; "Top 1" or "Top 2" go through. Changing the group count deletes the draw (`delete draws[id]`); changing "go through" only moves the green edge (`xi < c.adv`).
- Only the category selected on the Players tab (`catSel`) is drawn, and a tournament holds one draw (`draws[id]`), not one per category.
- Tap-to-swap: in edit mode the first tap stores `[group, index]`, the second swaps the two cells (`swap`), also across groups. No rule stops two top seeds landing in one group.
- "Confirm draw" sets `drawn = 1`, raises progress to at least 4 and opens the Schedule tab. There is no undo.
- The draw is locked behind "Close entries" (progress at least 3).

### 6.3 Knockout generation

None. The knockout exists only as text and static boxes: the hub bracket lists three real match ids and "Winner QF1" style placeholders; the organiser's live Draw tab lists three quarter-finals; the rule is one line of copy, "Knockout seeding: group winners meet runners-up from another group." The message "Results move winners on automatically." has no code behind it.

To build (L-10, proposal §11, §21): after the groups finish, create the knockout from the standings (winner of a group against the runner-up of another group), let the organiser edit matchups by hand, and move each winner into the next round when a result is confirmed. Bracket sizes for 1, 2 and 4 groups with top 1 or top 2 need defining (section 11).

### 6.4 Schedule generation

```js
function schedSlots(id){const c=CFG[id],t=tById(id),d=draws[id]||{groups:[PAIRS.slice(0,8)]};const out=[];let slot=0;const [h0]=(c.first||"9:00").split(":");
 d.groups.forEach((g,gi)=>{for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const mins=+h0*60+Math.floor(slot/t.courts)*c.len,H=Math.floor(mins/60),Mn=mins%60;out.push({a:g[i],b:g[j],court:slot%t.courts+1,cat:`${c.cats[c.catSel||0].n}, Group ${"ABCD"[gi]}`,time:`${((H+11)%12)+1}:${String(Mn).padStart(2,"0")} ${H>=12?"PM":"AM"}`});slot++}});return out}
```

- Matches: a full round robin inside each group, in nested-loop order (1 v 2, 1 v 3 ... then 2 v 3 ...), group A first.
- Slots: matches are numbered in that order; court = `slot % courts + 1`; start = first match hour + `floor(slot / courts) × match length`. Only the hour of "First match" is read (options 9:00, 10:00, 11:00 AM); "Match length" is 20, 30 or 40 minutes; courts come from the tournament.
- Summary line: "{courts} courts. {n} matches fit into {ceil(n / courts)} rounds." With the default Diwali draw (2 groups of 9): 72 matches, 18 rounds, from 9:00 AM. The list shows the first 12.
- "Publish schedule" sets `sched = 1` and raises progress to 5. It does not create match records, so a published schedule for an upcoming tournament shows nothing afterwards except the disabled button "Schedule published".

Defects the rebuild must not copy:

1. No clash check. The first four slots put Sen / Mehta on Courts 1, 2, 3 and 4 at 9:00 AM (walkthrough p.19 shows exactly this).
2. No rest time between a pair's matches.
3. No day boundary. With 1 group of 18 the 153 matches run 39 rounds; the last one is printed as "4:00 PM" although it is 4:00 AM the next day, because the hour is wrapped with `% 12` and the tournament's dates are ignored.
4. Only one category, only the group stage. Knockout rounds and other categories are never scheduled.
5. Moving a slot before publishing is a toast ("Drag to another slot in the full schedule").
6. Without a draw the function silently schedules the first 8 pairs as one group (28 matches).

### 6.5 Lineup window maths

The only window code is inside the Move match sheet:

```js
$("#mv-t").addEventListener("change",e=>{const t=e.target.value,[h,mm]=t.split(":"),ap=t.slice(-2);let H=+h,m2=+mm.slice(0,2)-30;if(m2<0){m2+=60;H=H===1?12:H-1}$("#mv-n span").textContent=`Team lineup window moves to ${H}:${String(m2).padStart(2,"0")} to ${t.replace(" "+ap,"")} ${ap}. Players, team owners and followers get an alert.`})
```

- Window = from 30 minutes before the new start to the new start: "3:00 PM" gives "2:30 to 3:00 PM", "1:00 PM" gives "12:30 to 1:00 PM". This matches proposal §8 (Normal: tie 4:00 PM, window 3:30 to 4:00 PM; Moved: tie 3:00 PM, window 2:30 to 3:00 PM).
- The opening note is hard-coded to "2:30 to 3:00 PM" because 3:00 PM is pre-selected.
- AM or PM is printed once, after the end time, so a window that crosses noon would read wrongly; the offered times never cross it.
- The line is shown for every match, league or not (C-26).
- "Move and tell everyone" only sets `m.time` and `m.court`: no window object, no alert, no clash check, no log.

Rules to build (proposal §8, L-10, walkthrough p.24): opens = start − 30 minutes; closes = start; the window moves whenever the tie's start moves; a missed window is fixed by rescheduling, which opens a new window. The owner's ring shows the time left as mm:ss ("18:42 left to submit") and the arc is the share of the 30 minutes still left (18:42 of 30:00 is 62%, which is what the walkthrough ring shows).

### 6.6 Places and waitlist

- Tournament tile: bar width `round(entries / cap × 100)`%, text "{cap − entries} of {cap} places left, closes {closes}".
- Tournament header: "{cap − entries} places left. Entries close {closes}."
- Entry step 1: "{n} of 20 places taken" where `n` comes from the hard-coded list `[18,14,11,7]` (5 for any further category) and 20 is a literal.
- Organiser Registration tab: `tk` = sum of `taken`, `mx` = sum of `max`, "{tk} of {mx} places", bar `round(tk / mx × 100)`%. Tag "Entries open" while progress is at most 1 and `reg` is true, else "Entries closed" (so Diwali, at progress 2 with entries open, already reads "Entries closed" there).
- Organiser Overview: "{entries} of {cap} places taken".
- Organiser Entries: five hard-coded bars.
- Published tournament: `cap` = number of teams for a league, else the sum of the category limits.
- Waitlist: only a setting (`full: "waitlist" | "close"`) and a status option in the Edit entry sheet. A full category can still be chosen, "Add entry" pushes `taken` past `max`, nobody is ever put on or taken off a waitlist. Walkthrough p.9 states the intended behaviour: "Full categories offer the waitlist."
- "Close entries" sets progress to at least 3 and `reg = false`.

### 6.7 Money

- Entry total: one line, the category fee, and "Total" equal to it. No tax line, no convenience fee, no discount.
- The ticket always says "Paid ₹1,400 by UPI", whichever method was tapped.
- Organiser tiles: "Collected ₹1.34L" and "Razorpay fees ₹3,172" are literals. They are consistent with the Kolkata Open alone: 96 entries × ₹1,400 = ₹1,34,400, and 2% of that plus 18% GST on the fee is ₹2,688 × 1.18 = ₹3,171.84. That reading is an inference, not something the code states; the setting screen says "2% + GST a payment, UPI included" and proposal §18 says "2% + GST per payment".
- "Refunded" = number of refunds marked done × 1,400 (`refunds.filter(r=>r.done).length*1400`), whatever their amounts.
- "Approve" moves a review row to the top of Confirmed; "Reject" deletes it and says the player is refunded without creating a refund; "Refund" flips `done`.
- Amounts are plain rupee numbers formatted with `toLocaleString("en-IN")` and a "₹" prefix.

To build (L-14, proposal §2, §14, §18): collected = sum of paid payments in scope; fees = per-payment gateway fee from the payment record; refunded = sum of refunded amounts; every refund logged.

### 6.8 Smaller rules

| Rule | Code or behaviour |
|---|---|
| Six-step progress | `STEPS=["Published","Entries open","Close entries","Make the draw","Publish the schedule","Results published"]`; `prog[id]` = steps done; step `i` is done when `i < prog`, current when `i === prog`. Tile text: "Step {prog+1} of 6: {STEPS[prog]}" or "All steps done". New tournament 1, close entries 3, confirm draw 4, publish schedule 5. Nothing sets 6 |
| Today tiles | Played = finished matches + 15 "of 42"; On court = live matches "of 4"; "12:30 PM" and "On time" literals |
| Court card | The live match on that court, else its next upcoming one, else "Free" with "Nothing scheduled" |
| Later today | Upcoming matches not already shown on a court card |
| Referee login | Court with a live match opens it; with an upcoming match shows the "opens for scoring when the organiser starts" toast; with nothing "Nothing to score on this court" |
| Route guard | `App.gate`: organiser session sees everything; referee session sees only `score`; anything else drops the referee session |
| Feed clock | Match start + `round(t)` minutes, 12-hour format |
| Avatar colour | `id.charCodeAt(0) % 3` picks court blue, green or `#111`; initials from first and last name |
| Crest | First letters of the first two words of the team name |
| Player search | Case-insensitive substring over "name area", then sorted by win rate |
| Formats count | Number of tournaments whose `FM` entry contains the format |
| Tournament tabs | Upcoming: Overview, Schedule, Rules; otherwise five |
| Schedule tab order | Matches sorted by start time (`tmin`) |
| Code boxes | One digit each, auto-advance, Backspace on an empty box goes back, "Paste code from message" fills 482913 |
| Entry reset | Leaving the confirmation resets the flow to step 1; name, mobile and email are kept in memory for the next entry |
| Publish | New id `"t" + Date.now()`; tile date from the start date; fee = first active category's fee; unit by type; opens the Registration tab |
| Hash routing | `#/name/arg?key=value`; scroll resets except when only `tab` or `s` changed; `?still=1` disables the splash and ticker; `?splash=1` keeps the splash on screen |

---

## 7. Design tokens

Source: `hub/styles.css` (505 lines) and `organiser/styles.css` (537 lines). The first 505 lines are identical; the organiser file adds 32 lines for the scorer (`.scorer`, `.sc-top`, `.xb`, `.net`, `.sc-call`, `.halves`, `.half`, `.sc-ctl`, `.q-note`). The hub file already holds the organiser, gate and owner component styles, so one token set serves every view. `index.html` has its own small inline palette and is not part of the design language.

### 7.1 Colour variables

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#0C0E0F` | Page, inputs, selected segment, sheet |
| `--surface` | `#F3F4F0` | `#17191A` | Tiles, cards, notes, secondary buttons, segment track |
| `--text` | `#111111` | `#F1F2ED` | Text, primary button fill, progress fill, selected chip |
| `--text-2` | `#5E605B` | `#A4A7A0` | Secondary text, loss square |
| `--line` | `#D6D8D1` | `#2C3031` | Borders, input outline, step bar, switch track |
| `--line-2` | `#E8E9E4` | `#1F2324` | Row dividers, table lines, bar track |
| `--slab` | `#111111` | `#000` | Top bar, scoreboard slab, band, court cards, gate, scorer |
| `--slab-2` | `#1D1F20` | `#161819` | Cards and buttons on the slab |
| `--slab-line` | `#303334` | `#2A2D2E` | Lines on the slab |
| `--on-slab-2` | `#A9ACA5` | same | Secondary text on the slab |
| `--court` | `#1F4FD1` | `#3A68E8` | Court blue: bars, momentum, avatar, live sport card, scorer side A |
| `--court-3` | `#3C6CF0` | `#4B78F0` | Team colour bar of side A on the scoreboard |
| `--green` | `#15724A` | `#34A86F` | Confirmed, qualifies, win square, done step, switch on |
| `--ball` | `#DDF33B` | same | Ball yellow: current score chip, serve dot, call, open tags, gate buttons, current step |
| `--live` | `#D30005` | `#FF4B4B` | Live dot and text, badges, errors |
| `--focus` | `#1F4FD1` | `#8FB1FF` | Focus ring (2px, offset 2px) |

Theme switching: light is the default; dark applies with `prefers-color-scheme: dark` unless `:root[data-theme="light"]`; `:root[data-theme="dark"]` forces dark. The hook exists but the prototype has no toggle (Q-3 asks for one in Me and Setup).

### 7.2 Fixed colours (not variables)

| Value | Used for |
|---|---|
| `#15389C` | Court surround; hero and splash background |
| `#1F4FD1`, `#2C60E6`, `#fff`, `#0A0F1E` | Court playing area, kitchen, lines, net |
| `#2A2D2E`, `#3B3F40`, `#484C4D` | Grey court for completed tournaments and "Coming soon" (surround, play, kitchen); `#2A2D2E` is also scorer side B and the phone prefix on the gate |
| `#F6FF9C`, `#DDF33B`, `#9FB312`, `#7E8F0B` | Ball gradient stops (0, 0.55, 1) and hole colour at 0.6 opacity |
| `#FF6A60` | Live text on dark slabs |
| `#DDE6FF`, `#E4EAFF`, `#C9D3F5` | Text on court blue: hero kick line, hero paragraph, splash caption |
| `#0B2A5B` | Razorpay sheet header |
| `#10301F` with `#7DE3A8`; `#3A2A08` with `--ball` | "Online" pill; "Offline" pill |
| `#111` | Third avatar colour; text on ball yellow and on white |
| `rgba(0,0,0,.5)` | Sheet scrim |
| `rgba(0,0,0,.6)`, `rgba(0,0,0,.8)` | Stream label, stream score bug |
| `color-mix(in srgb, var(--ball) 55%, transparent)` | Start of the score flash |

Pillar accents for the FLEXON home (L-04) are not in the prototype: Play blue (`--court`), Builds green, Events amber, Venues violet. Only blue and green have values here; amber and violet need choosing (section 11).

### 7.3 Typography

| Token | Value |
|---|---|
| `--display` | `'Big Shoulders','Arial Narrow',Impact,sans-serif` |
| `--ui` | `'Instrument Sans',system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif` |
| Embedded faces | Big Shoulders Regular 400 and Bold 700 (family name "Big Shoulders", version 2.002); Instrument Sans Regular 400 and Bold 700 (version 1.000). Static WOFF, base64 in the CSS |
| Body | `400 15px/1.5 var(--ui)`, antialiased |
| Weights in the CSS | Display: always 700. UI: 400, 500, 600, 700. Only 400 and 700 are embedded, so the browser draws 600 as Bold and 500 as Regular. The 600 used on about 30 rules (buttons, tabs, labels, row titles) therefore looks Bold in the prototype and in the walkthrough. Loading a real 600 would make them lighter (section 11) |
| Numbers | `.num`: display font, 700, `font-variant-numeric: tabular-nums` |

Display scale (all weight 700):

| Size / line height | Used for |
|---|---|
| `clamp(64px,19vw,136px)` / .84, uppercase, letter-spacing −.5px | Hero title |
| 96 / .85 | Scorer points |
| 64 / .9, letter-spacing 2px | Splash "FLEXON" |
| 60 / .9 | Scoreboard points |
| 52 / .9 | Gate title (inline style) |
| 44 / 1, letter-spacing 2px | Scorer call |
| 40 / .95 | Page title (`h1.title`) |
| 38 / .95 | "You're in" |
| 34 / .9 and 34 / 1 | Tile date; ring value; registration count (inline) |
| 30 / 1 | KPI value; fixture date; large avatar initials |
| 28 / 1 | Band and section headings; sheet title; big card title |
| 26 / 1 | Call on the scoreboard (letter-spacing 1px); code boxes; court card title; date block; Razorpay amount |
| 25 / 1 | Tile title |
| 24 / 1 | Logo (letter-spacing .5px); section heading (`h2.h`); sport name; crest; versus mark |
| 23 / 1 | Champions card title |
| 22 / 1.05 | Fact value; role title; team name in the tie card; big number |
| 21 / 1.05 | Fixture opponent |
| 20 / 1 | Game scores in rows; feed call; stat value; option price; start time; group title |
| 18 / 1 | Avatar initials; bracket heading; current points chip; bars value; seed; splash "VENTURES" (letter-spacing 8px) |
| 17 / 1 | Stream score; schedule time |
| 16 / 1 | Small game scores; bracket scores; step number |
| 14 / 1, 13 / 1 | Game chips on the scoreboard; form squares |

UI scale (Instrument Sans):

| Size | Used for |
|---|---|
| 17 | Scorer player names (700) |
| 16 | Inputs; hero paragraph; scoreboard names (600); total row (700) |
| 15.5 | Row title (600); match row names |
| 15 | Body; buttons (600); option title; search |
| 14.5 | Tabs (600); form builder rows; summary rows; squad name |
| 14 | Segments, chips, back link, subtitle, feed, tables, toast, links in headings |
| 13.5 | Small buttons; field labels (600); notes; tile meta; bracket rows; errors |
| 13 | Row meta; slab meta; call line; option hint; step label; footers |
| 12.5 | Live label (700); match row meta; legend; bar captions; KPI label; status line in the scorer |
| 12 | Tags (700); logo suffix (600); table headers; fact labels; card headers and footers |
| 11.5 | Tab bar labels (600); small captions |
| 11, 10 | Date block caption, squad tag; badges |

### 7.4 Spacing and sizes

| Token | Value |
|---|---|
| Page gutter | 16px |
| Content width | 760px (page, top bar, tab bar, rails); 480px login; 560px entry flow; 600px wizard; 520px sheet |
| Page padding | 16px 16px 32px; `main` bottom 88px (40px from 900px up) |
| Common gaps | 10 (most used), 8, 6, 12, 4, 14 px |
| Row | padding 14px 0; grid `auto 1fr auto`, gap 14px |
| Card padding | 10px 12px (strip card, court card), 12px 14px (tile body, notes), 14px (champions card, options) |
| Section rhythm | section top 30px; heading margin 24px 0 10px; field margin-bottom 14px; rail gap 10px |
| Top bar / tab bar | 54px; 60px (48px from 900px up) |
| Button | 48px high, padding 0 22px; small 36px, padding 0 14px |
| Input | 50px, padding 0 14px, font 16px; small select 40px; code box 56px |
| Segment | track padding 4px, item 38px (small 36px) |
| Chip 36px; tag 24px (squad tag 20px); search 46px; row icon 44px | |
| Avatar | 44px; 56px on player cards; 60px in the squad; 76px on the profile |
| Fixed card widths | strip card 246; tile 272; champions card 250; player card 128; court card 282; fixture card 220; bracket column 210 px |
| Art heights | tile 118px; tournament header 150px (hub) and 120px (organiser); big card 110px; hero min 470px (540px from 900px up); stream 16:9 |
| Bars | step bar 4px; places bar 6px; category bars 12px; momentum 40px |
| Owner pieces | crest 64px; ring 132px |
| Safe areas | `env(safe-area-inset-top)` and `-bottom` on root, top bar, tab bar, sheet, toast, scorer |

### 7.5 Radii

The prototype is square for surfaces and round for controls (C-12):

| Radius | Elements |
|---|---|
| 0 | Tiles, cards, rows, notes, inputs, code boxes, options, tables, sheets, tap halves, scorer buttons, scoreboard |
| 999px (pill) | Buttons, segments and their items, tags, chips, toast, hero "Live" pill, network pill, stream label |
| 50% | Avatars, crests, serve dot, live dot, tick circle, step dots, game-won dots, icon buttons, play button, splash ball, switch knob |
| 24px | Search field |
| 12px | Switch track |
| 8px | Count badges |
| 3px | Sheet grab handle |

### 7.6 Borders and shadows

| Kind | Value |
|---|---|
| Hairline | `1px solid var(--line)` (list top, tabs, chips, bracket boxes, tab bar top); `1px solid var(--line-2)` (row dividers) |
| Control outline | `1.5px solid var(--line)` (inputs, options, role cards, category boxes); selected option `1.5px` plus inset `1px` in `--text`; ticket `1.5px solid var(--text)` |
| Strong | `2px` (search focus, serving half in ball yellow, dashed add card); tab underline `2px`; tab bar marker `3px` |
| Accent edges | inset `3px 0 0` in `--ball` (warning note) or `--green` (qualifying row); `border-left: 3px` green on advancing draw entries; `4px` top on status steps; `4px` team colour bar |
| Shadows | Selected segment `0 1px 2px rgba(0,0,0,.14)`; tile label `0 1px 3px rgba(0,0,0,.25)`; switch knob `0 1px 2px rgba(0,0,0,.25)`; toast `0 8px 24px rgba(0,0,0,.25)`; serve dot `inset -2px -2px 0 rgba(0,0,0,.2)`. Cards have no shadow |

### 7.7 Layers

| z-index | Element |
|---|---|
| −1 | Hero court |
| 1 | Tile label and date, flying ball |
| 39 | Tab bar when it sits under the top bar (from 900px up) |
| 40 | Top bar |
| 45 | Bottom tab bar |
| 60 | Scorer |
| 80 | Sheet scrim |
| 90 | Toast |
| 200 | Splash |

### 7.8 Breakpoints

| Query | Effect |
|---|---|
| `max-width: 380px` | Review rows stack their buttons under the text |
| `min-width: 640px` | Two-column tournament grid; KPI tiles in 4 columns; sports grid in 3; squad grid in 4 |
| `min-width: 900px` | Tab bar becomes a sticky bar under the top bar with inline icons; facts in 4 columns; taller hero and larger ball; toast lower |
| `prefers-color-scheme: dark`, `[data-theme]` | Theme |
| `prefers-reduced-motion: reduce` | Every animation and transition cut to 0.001ms; the hero ball is placed without flying |

Content never grows past 760px, so on a desktop the prototype is a centred phone-width column. Q-2 replaces that with a true responsive layout.

### 7.9 Motion

| Name | Value | Used for |
|---|---|---|
| Press | `transform .12s ease`, scale .98 (.985 on scorer halves) | Buttons, rows, match rows |
| `pulse` | 1.6s ease-in-out infinite; 50% opacity .35 | Live dot |
| `flash` | 1.1s ease-out; ball yellow at 55% to transparent | A score that just changed |
| `up` | .28s `cubic-bezier(.2,.8,.2,1)` (sheet), .25s ease-out (toast); from `translateY(100%)` | Sheet and toast entrance |
| `fade` | .2s ease-out, from opacity 0 | Scrim |
| `flyx`, `flyy`, `spin`, `shadow` | 2.6s, delay .2s, fill both; `flyx` `cubic-bezier(.25,.1,.25,1)` from −72vw; `flyy` bounces at 34%, 56%, 76%, 90% with per-step easings; `spin` 540°; ground shadow fades in and scales | Hero ball flight |
| `spb` | 1.1s `cubic-bezier(.3,0,.3,1)`; drop from −140px, bounce to −36px | Splash ball |
| `spbar` | 1.6s ease-out, width 0 to 100% | Splash bar |
| `rallyb` | 1.8s ease-in-out infinite alternate | Dot in the fake stream |
| Switch | `background .15s`, knob `transform .15s` | Owner access switch |
| Splash exit | `opacity .4s ease`; JS waits 1700ms, then removes after 450ms | Splash |
| Toast life | 2600ms | Toast |
| Ticker | 5200ms | Demo live scores |
| Haptic | `navigator.vibrate(12)` | Each rally tap |

### 7.10 Icons

26 inline SVG icons in the object `I`, all on a 24 × 24 viewBox, `stroke="currentColor"`, no fill unless noted, mostly square joins: `home`, `back`, `chev`, `bell`, `play` (filled), `cup`, `grid`, `user`, `users`, `cal`, `today`, `money`, `gear`, `shield`, `info`, `tick`, `plus`, `undo`, `time`, `court`, `video`, `key`, `whistle`, `move`, `flag`, `wifi`. Stroke width is 2, except `back`, `chev` and `plus` at 2.4 and `tick` at 3. The exact path strings are in `reference/prototype-data/hub.json` under `icons`. The hub script uses 9 of them and the organiser 15; `home`, `grid`, `users`, `cal`, `today`, `gear` appear as copies in the tab bar HTML, and `wifi` is unused. Two more icons are written inline: the search glass on Players and the close cross on the scorer.

Tab bar icons: hub Home `home`, Matches `grid`, Events `cup`, Players `users`, Log in `user`; organiser Today `today`, Tournaments `cal`, Entries `money`, Setup `gear`. The owner tab bar in the walkthrough uses `today` (Next tie), `users` (Squad), `cal` (Fixtures).

### 7.11 Court art and ball

**Court** (`courtArt`): an SVG drawn in feet. The court is 44 × 20; the kitchen is the band from x = 15 to x = 29; white lines 0.28 wide (0.22 on the hero, 0.16 on the gate) outline the court, the two kitchen lines and the two centre lines (y = 10, from each baseline to its kitchen line); the net is a dark line at x = 22 from −1.2 to 21.2, 1.8 × the line width, opacity .85. A margin `m` of surround colour sits around it: 3 on tiles, 4 on the hero, 5 by default, 7 on the stream box, 2 on the gate. Colours: surround `#15389C`, play `#1F4FD1`, kitchen `#2C60E6`; the grey version for completed tournaments and "Coming soon" uses `#2A2D2E`, `#3B3F40`, `#484C4D`. It is used flat (`preserveAspectRatio` slice) on tiles and in perspective on the hero (`perspective(900px) rotateX(58deg)`, 170% wide, anchored to the bottom) and the gate (`perspective(700px) rotateX(58deg)`, opacity .55).

**Scorer half** (`scorer`): each tap area is half a court, viewBox 20 × 22, with the outline, a kitchen line (y = 15 for the top half, y = 7 for the bottom half), a centre line from the baseline to the kitchen line, and a thick net line on the edge facing the other half; drawn in white at opacity .45 with non-scaling strokes.

**Ball** (`ballSVG`): a 100 × 100 SVG, a circle of radius 48 with a radial gradient (centre 36%, 30%; radius 78%; stops `#F6FF9C`, `#DDF33B` at .55, `#9FB312`), and 34 holes laid out on a golden-angle spiral (`r = 44·sqrt((i + .6) / 34)`, angle `i·π(3 − √5)`), each an ellipse 3.4 high whose width shrinks towards the edge (`3.4·max(.28, sqrt(1 − (r/48)²))`), rotated to follow the sphere, filled `#7E8F0B` at opacity .6. It is the logo mark, the hero ball and the Pickleball card mark. The splash ball is the same gradient in CSS without holes. The serve marker is a 10px ball-yellow dot with a small inset shadow.

One rendering bug to avoid: `.bigc > .chev` has no size, so the chevron on the "Tournaments" card of `#/pickleball` fills the card (visible in walkthrough p.4).

---

## 8. Team owner view

The prototype has no owner view. Everything here comes from walkthrough pp.24-25, proposal §1, §7, §8, §12 and L-10, L-11, L-13. The leftover CSS (`.crest`, `.vs`, `.ring`, `.sq`, `.sqc`, `.fxr`, `.fx`) confirms sizes: crest 64px circle, ring 132px, squad grid 2 columns (4 from 640px), fixture cards 220px wide in a snap rail, the current fixture on a black card.

Shell: top bar "FLEXON" with "Team owner" and the owner's name ("Aarav Sen"); bottom tabs "Next tie", "Squad", "Fixtures" in the walkthrough. L-13 adds team fee payment and receipts, so the route map has a fourth destination, `/owner/payments` (C-24).

### 8.1 Login, `/owner` (walkthrough p.24 "LOGIN, Mobile code")

- Black screen with a green perspective court at the bottom.
- Title "Team owner"; text "Log in with the mobile number the organiser registered for your team."
- Field "Mobile number" with prefix "+91" (example 98300 12345).
- Button "Send code on WhatsApp" (ball yellow).
- Links: "Organiser or referee? Open the organiser view" and "Looking for scores? Flexon Sports Hub".
- Walkthrough text: "Mobile number, then a WhatsApp code." Proposal §1: "Registered mobile, code on WhatsApp". L-11: owners log in by registered mobile with a WhatsApp code. The code screen itself is not shown; the rest of the product uses six digits.
- Rule: "Owners log in with the mobile the organiser registered, and see only their team." A number that is not registered, or whose access switch is off, must not get in.

### 8.2 Next tie, `/owner/tie` (p.24 "NEXT TIE, Countdown ring")

- Title "Next tie"; subtitle "Salt Lake Smashers, Flexon Team League".
- Notice with a ball-yellow edge: "The organiser moved this tie from 4:00 PM to 3:00 PM. Your lineup window moved with it."
- Black tie card: "Today, 3:00 PM, Court 2"; crest "SL" (ball yellow) with "Salt Lake Smashers"; "v"; crest "NT" (white) with "New Town Dinks".
- Countdown ring with "18:42" and "left to submit"; beside it "Lineup window open" and "Opened 2:30 PM, 30 minutes before the tie. It closes when the tie starts."
- Button "Pick lineup"; under it "Pick 2 players for each of the 3 matches."
- Help text: "Tie times and courts are set by the organiser. If you miss the window, the organiser can reschedule the tie and a new window opens."

After submitting (p.24 "SUBMITTED, Hidden until start") the button is replaced by "Your lineup" with a green tag "Submitted 2:44 PM" and one row per match: "Men's doubles, Aarav Sen and Kabir Mehta"; "Women's doubles, Ananya Bose and Ishita Roy"; the mixed doubles row is below the fold.

### 8.3 Pick lineup, `/owner/lineup` (p.24 "LINEUP, Pick players")

- Back link "Next tie"; title "Pick lineup".
- Rule line, verbatim: "A player can play one doubles match plus the mixed doubles."
- One block per tie match with a counter on the right:
  - "Men's doubles", "2 of 2": chips Aarav Sen, Kabir Mehta (selected), Aditya Jain, Neel Banerjee.
  - "Women's doubles", "2 of 2": chips Ananya Bose, Ishita Roy (selected), Kavya Pillai, Pooja Gupta.
  - "Mixed doubles", "2 of 2": all eight players as chips; Neel Banerjee and Kavya Pillai selected.
- Button "Submit lineup".
- Walkthrough text: "Pick two eligible players for each match and submit. It can be changed until the start, and the other team can't see it."

Eligibility as far as the sources define it:

1. Each match needs exactly two players (proposal §7 "two eligible players per match").
2. As the screenshot shows, men's doubles lists only the players whose "Plays in" is Men's, women's doubles only Women's, and mixed doubles lists everyone.
3. A player can be in at most one of the two doubles matches and also in the mixed doubles. With "Plays in" being one value, rule 2 already prevents a player being in both doubles matches; the sentence then says a doubles player may also play mixed.

### 8.4 Window maths (proposal §8, L-10, walkthrough p.24)

- Opens 30 minutes before the approved start; closes at the start; moves with the tie.
- Proposal §8 table: Normal, tie 4:00 PM, window 3:30 to 4:00 PM; Moved, tie 3:00 PM, window 2:30 to 3:00 PM.
- Ring: time left = start − now, shown as mm:ss; arc = time left ÷ 30 minutes.
- "A missed window is fixed by rescheduling."
- Editable until the start (proposal §7, L-13); hidden from the other team until the start (L-13, walkthrough "SUBMITTED, Hidden until start"); proposal §7: owners cannot "see other lineups early".
- The organiser's Move match sheet already announces the new window (section 6.5).

### 8.5 Squad, `/owner/squad` (p.25)

- Title "Squad"; line "8 players. The league allows 6 to 10."
- Two-column grid of cards: avatar with initials, name, "Men's and mixed" or "Women's and mixed", link "Tap to edit", and a green tag "In lineup" on the six players in the current lineup.
- **Edit player** sheet: "Edit player"; avatar and button "Change photo"; "Full name"; "Mobile number" (+91 98300 40097) with "Only the player can change their number."; "Plays in" segment "Men's" / "Women's"; buttons "Remove" and "Save". Walkthrough: "Tap a card to change a name, photo or category, or remove a player, within the league's limits."
- **Add player** (full page, back link "Squad"): "Add player"; "They get a WhatsApp message to confirm they're on your team."; "Photo" with a dashed box "Tap to add a photo"; "Full name" (placeholder "As on their ID"); "Mobile number" (+91, placeholder "98300 00000"); "Plays in" "Men's" / "Women's"; button "Add to squad". Walkthrough: "Enter name, mobile, photo and category. The player is invited on WhatsApp."
- The entry point for adding (an add card or button on the squad grid) is not visible in the walkthrough; the CSS has a dashed `.sqc.add` card for it.

### 8.6 Fixtures, `/owner/fixtures` (p.25)

- Title "Fixtures"; "Swipe through your season."
- Cards: "7 NOV", "v Howrah Heat", "Won 2–1", green tag "Won"; current card on black: "8 NOV", "v New Town Dinks", "Today, 3:00 PM, Court 2", ball-yellow tag "Next up".
- "League table" with columns "Team", "P", "W", "L", "Pts"; a green edge on the first four rows; note "Top 4 go to the playoffs. 2 points for a tie won."
- Button "Log out" at the bottom of this screen.

### 8.7 Payments, `/owner/payments` (L-13, L-14; not in the walkthrough)

Team fee payment through the Razorpay flow and a list of receipts with the GST invoice. No screen exists; the hub's step 5 and Razorpay sheet are the nearest pattern (fee ₹9,600 per team in the seed).

### 8.8 Limits (proposal §7, §12; walkthrough p.2 "LIMITS, Own team only")

Owners can manage the squad and submit the lineup in the window. Owners cannot create leagues, change times or courts, or see other lineups early. The organiser can pause access with the switch and "can still edit any team or player" (walkthrough p.18).

### 8.9 Undefined (carried into section 11)

1. Mixed doubles composition: must it be one "Men's" and one "Women's" player? The chips allow any two.
2. Ties whose matches include singles (the wizard offers "Men's singles", "Women's singles"): how many players, and what is the eligibility rule?
3. Does a lineup need organiser approval (Entries shows "Salt Lake Smashers lineup" with Approve and Reject), and what happens after a rejection?
4. What happens at the start with no lineup: forfeit, or the tie waits for rescheduling?
5. What the owner sees before the window opens and after it closes; when and where the two lineups are revealed.
6. Is the 30-minute window per league or fixed?
7. Removing a player who is in a submitted lineup; adding a player during the window; squad below 6.
8. Whether a player can be in two teams, and what the WhatsApp confirmation changes.
9. Whether one mobile can own more than one team, and how the owner then picks a team.
10. Tie result rule: "Won 2–1" implies matches won decide a tie; points for a tie are 2. Tie-break in the league table is not stated.
11. Payments view content: when the fee is due, part payment, what blocks play.
12. Where "Log out" sits once there are four tabs.

---

## 9. Ecosystem layer

### 9.1 What `ecosystem.jpg` shows

A light page headed "FLEXON" (blue) and "THE SPORTS ECOSYSTEM", then four cards in a two-by-two grid, each with a small line icon, a title in capitals and one line of copy:

| Pillar | Tint in the image | Icon | Copy, verbatim |
|---|---|---|---|
| FLEXON PLAY | pale blue | phone | "App, tournaments, player profiles, registrations, scores and rankings." |
| FLEXON BUILDS | pale green | construction barrier | "Sports court construction, design, flooring, lighting and infrastructure." |
| FLEXON EVENTS | pale amber | trophy | "Tournament planning, leagues, competitions and sports events." |
| FLEXON VENUES | pale violet | building | "Venue listings, court discovery, bookings and venue partnerships." |

The image uses rounded pastel cards and a plain sans-serif. It is a content reference, not a design reference.

### 9.2 What the locked decisions add

- L-01: one web app on one domain. `/` is the FLEXON home; `/play/...` is FLEXON PLAY (the Sports Hub); `/builds`, `/events`, `/venues` are one information view each with an enquiry form: name, mobile, email, message, pillar.
- L-04: the home uses the prototype's design language (near-black, court blue `#1F4FD1`, ball `#DDF33B`, live red, light and dark) with pillar accents: Play blue, Builds green, Events amber, Venues violet.
- Route map: `/` is "splash, then four pillars".

### 9.3 Copy that exists

- The four titles and four lines above.
- "FLEXON", "THE SPORTS ECOSYSTEM".
- Splash wording in the prototype: "FLEXON", "VENTURES", "Sports Hub".
- Company name used in the prototype: "Flexon Ventures" (Razorpay header, payments setting, `ops@flexonventures.in`). Venue: "Flexon Arena, Salt Lake". Channel: "the Flexon YouTube channel".

### 9.4 Gaps

1. No body copy for `/builds`, `/events`, `/venues` beyond one line each: no services list, process, past work, photos, prices, locations or contact details.
2. The Play line starts with "App", which L-15 forbids (C-06).
3. Enquiry form: which fields are required, validation, where an enquiry goes (table, email, WhatsApp), the confirmation message, consent text.
4. Amber and violet accent values.
5. Splash on `/`: the caption ("Sports Hub" no longer fits a four-pillar home), and whether it shows on every visit or once a session.
6. How `/` links to the role logins (the prototype's `index.html` was a demo role picker).
7. FLEXON VENUES promises "bookings" and FLEXON EVENTS overlaps with tournaments in Play; in v1 both are information and enquiry only (L-01).
8. The Play tab named "Events" and the pillar FLEXON EVENTS share a word (C-32).
9. "rankings" in the Play line: the prototype has win rate and a rating, no ranking list (L-08 gives a Flexon rating).

---

## 10. Fake or missing in the prototype

The checklist for "replace every fake action". **F** fake, **M** missing.

### Identity and access
1. F: every code login accepts any six digits; "Send code" sends nothing; the typed mobile or email is not kept at player login.
2. F: referee PIN accepts any four digits; PINs are not stored.
3. F: "Paste code from message" fills 482913.
4. F: the logged-in player is always Aarav Sen; the organiser is always "S. Mukherjee".
5. M: Team owner card on the Log in screen (walkthrough p.11); link to the owner view on the organiser login (p.12).
6. M: sessions that survive a reload; log out for referees; code resend, expiry and rate limit (proposal §14).
7. M: role checks on data (referee limited to one court, owner to one team, proposal §12).
8. F: "Login codes" setting saves nothing; "New PIN" changes nothing.

### Data and real time
9. M: persistence of anything.
10. M: one shared store. Hub and organiser never see each other's changes (publish, move, start, confirm, walkover, close entries).
11. F: live updates are a random ticker on two matches.
12. M: rally logs, feed and stats for completed matches; audit history (proposal §10, §14).
13. F: standings table, bracket, rules tab, "Tomorrow" schedule, player form and tournament results, hero banner, Today tiles, money tiles and bars, places taken in the entry flow.
14. M: schedules, standings, brackets and champions for any tournament other than the hard-coded Kolkata Open pieces.
15. M: tournament or day picker on Matches and Today.

### Following and alerts
16. F: following a match or a tournament stores a flag and never produces an alert; alerts are three fixed rows.
17. M: followed tournaments and categories listed under Me; unfollow from Me.
18. M: browser notifications (proposal §4, §13) and the permission prompt.
19. M: alerts caused by a move, a court change, a published schedule, a result, an entry decision, a lineup window.

### Entering and paying
20. F: step 2 fields are fixed and ignore the organiser's form and own questions; no validation.
21. F: partner details and "Find me a partner instead" are dropped; M: partner confirmation link and the 48-hour hold.
22. F: league entry (team name, squad size) is dropped; M: hand-off to the owner view.
23. M: skipping the code step for a logged-in player; pre-filled details from the profile (the prototype only remembers name, mobile, email until reload).
24. F: payment succeeds on any tap; M: failure, cancel, pending, retry; real Razorpay order and verification (L-14).
25. F: entry number "#FX-2471" for everyone; "by UPI" whatever was chosen; receipt, GST invoice, email and WhatsApp messages.
26. M: full category, waitlist join, waitlist promotion; entries closed state in the flow; duplicate entry check; age or gender checks against the category.
27. M: withdrawal and refund request by the player; refund policy shown from the tournament setting.
28. M: fee switched off ("Collect the fee with Razorpay" unticked) path.

### Organiser
29. F: "Correct the result" (toast). M: correction flow and log (L-12).
30. F: "Move and tell everyone" changes time and court only: no alert, no clash check, no window object, no log.
31. F: walkover writes 11–0, 11–0 for any format; no reason, no log, no 10-minute rule.
32. F: "Publish" (new tournament) stays inside the organiser's memory.
33. F: "Save changes" on Registration (toast); "Copy entry link" (toast).
34. F: own question answer type is not stored; M: list options.
35. F: Players tab lists the same 18 pairs for every category with statuses by row number; "Add entry" ignores category, mobiles and paid flag; "Edit entry" is a toast.
36. M: partner pairing for players who asked for a partner; waitlist handling; withdrawals with refunds (proposal §6).
37. F: draw covers one category per tournament; M: per-category draws, seeding input, knockout generation, manual knockout edits, winners advancing.
38. F: schedule is a list preview with clashes; "Publish schedule" creates no matches; pre-publish "Move" is a toast. M: multi-day, multi-category, knockout scheduling, rest gaps.
39. F: Entries totals and bars; "Reject" promises a refund that is not created; lineup approval has no effect.
40. F: "Save links" for streams; payments screen is static.
41. M: edit a tournament's details, categories and format after publishing; cancel or delete; reopen entries; mark results published; set champions.
42. M: edit a team, its squad or its owner; remove a team; league tie generation and tie results.
43. M: courts and referees editing (add court, rename referee, set a PIN).

### Referee
44. F: "Online" / "Offline" is a manual toggle with a counter; nothing is queued, stored or synced.
45. F: "Timeout" (toast).
46. F: "Result confirmed. Standings updated." updates no standings or bracket.
47. M: referee stays on their court after confirming (the prototype returns to the login); next match on the court.
48. M: choice of first server; change of ends; which player serves.
49. M: protection against two devices scoring one match; recovery after a reload mid-match.

### Team owner
50. M: the whole view: login, next tie, countdown, lineup, squad, add and edit player, fixtures, league table, payments, receipts (section 8).

### Ecosystem and system
51. M: FLEXON home, Builds, Events, Venues, enquiry forms (section 9).
52. M: installable web app: manifest, service worker, offline shell (L-03, proposal §13).
53. M: theme toggle (the CSS hook exists; Q-3).
54. M: wide-screen layout beyond a 760px column (Q-2).
55. M: Flexon rating calculation (L-08); the profile prints a fixed "DUPR" number.
56. M: YouTube embed (the Watch tab is a drawing).
57. M: empty, loading, error and not-found states beyond a few empty lists; unknown ids silently fall back to the first tournament, match or player.
58. F: copy that says "app" ("Opens the organiser app", "team owner app") against L-15.

---

## 11. Open questions for Ishan

Things no source answers. Each has a recommended default so the build is never blocked. The first eight matter most.

| # | Question | Recommended default |
|---|---|---|
| 1 | **Demo clock and the league.** The hub is set on 30 September (Kolkata Open day 3) with the Flexon Team League still open for entries until 25 October, while the owner walkthrough is set on 8 November in mid-season. Q-4 fixed a rolling matchday; what state is the league in on that day? | In the mock, the league is in season on the rolling matchday: entries closed, five teams, one tie played, Salt Lake Smashers v New Town Dinks "today" with its window computed from the mock clock. Fixture dates are shown relative to the clock. The hub lists the league under Live |
| 2 | **Lineup approval.** Is a submitted lineup valid at once (proposal §7, L-13), or only after the organiser approves it (proposal §5, Entries "To review")? | Valid at once. It appears in Entries for oversight; the organiser can reject it while the window is open, the owner is alerted and resubmits; at the start the last submitted lineup stands |
| 3 | **No lineup at the start.** Forfeit, or wait for rescheduling ("A missed window is fixed by rescheduling")? | No automatic forfeit. The tie shows "Lineup missing" to the organiser, who reschedules (new window) or awards walkovers by hand |
| 4 | **Lineup eligibility details.** Must mixed doubles be one man and one woman? What is the rule when a tie includes singles? | Mixed needs one "Men's" and one "Women's" player. Singles take one player; a player may play one singles or doubles match plus the mixed doubles |
| 5 | **Correcting a result.** Edit the game scores of a completed match, or reopen it for rally scoring? | Edit game scores with a required reason; the match stays completed; standings and bracket recompute; the old and new scores are logged. No reopening of rally scoring |
| 6 | **Knockout shape.** Bracket for each combination of groups (1, 2, 4) and qualifiers (top 1, top 2); third-place match; what "1 group" means with a knockout | 4 groups top 2: quarter-finals A1 v B2, C1 v D2, B1 v A2, D1 v C2. 2 groups top 2: semi-finals A1 v B2, B1 v A2. 4 groups top 1: semi-finals A1 v B1, C1 v D1. 2 groups top 1: final. 1 group: top 2 play a final, top 1 means the table decides. No third-place match |
| 7 | **Three-way ties.** Head to head cannot split three entries that beat each other | Head to head applies only when exactly two entries are tied; with three or more, go to game difference, then point difference, then points scored, then an organiser decision |
| 8 | **Entries money scope.** Are the tiles on Entries for one tournament or all? | A tournament filter at the top, default "All open tournaments"; totals computed from payments in that scope |
| 9 | Places count for Diwali Doubles Bash: 58 of 80 (tiles, alert "22 places left") or 50 of 80 (sum of categories 18, 14, 11, 7)? | Derive from entries. Seed the category counts as shown (50 taken, 30 left) and let the tile and the alert text follow |
| 10 | Alert 1 says Quarter-final 3 moved to 3:00 PM, Court 2; the match is at 1:15 PM on Court 1 | Seed the move as a real event (from 1:15 PM, Court 1 to 3:00 PM, Court 2 at 12:05 PM) so the alert, schedule and bracket agree |
| 11 | Flexon rating: scale and formula (L-08) | A 2.00 to 6.00 rating, Elo-style on game results with the pair average for doubles, starting from the seeded values (4.21 and so on); shown as "Flexon rating 4.21". Formula kept behind the API so it can change |
| 12 | Timeouts: how long, how many, per side? | 60 seconds (prototype toast), attributed to a side, two per side per game, counted on screen and logged. The scorer shows a countdown and does not block taps |
| 13 | First server and ends: should the referee choose who serves first and see end changes? | Add a "Who serves first?" choice when the match starts (default side A); later games alternate as the prototype does. No end tracking in v1 |
| 14 | Referee after "Confirm result": stay on the court? | Stay on `/ref/court/[n]` showing the result and "Next on this court" until the organiser starts the next match; the PIN session lasts the day |
| 15 | Walkover: what score is recorded and how does it count in the table? When does the 10-minute rule show? | Winner gets the win and the points; games recorded as straight games to the target at nil (11–0, 11–0 or 15–0) flagged as a walkover. The organiser's match control shows "Walkover available" 10 minutes after the scheduled start; the action is never automatic |
| 16 | Can the public create a league team (entry flow: "You become the team owner"), or only the organiser (walkthrough p.18)? | Both. A public team entry creates the team with the entrant as owner, pending approval; the organiser can also add teams and assign or replace owners |
| 17 | Owner payments: when is the team fee due and what does non-payment block? | The fee is due before the first tie. Unpaid shows a banner on Next tie and a flag to the organiser; nothing is blocked automatically |
| 18 | Partner confirmation: what does the partner's link open, and what happens after 48 hours? | A view inside `/play/enter/[tournamentId]` reached by a token link: verify mobile, confirm. After 48 hours the entry moves to the waitlist and the payer is alerted |
| 19 | Waitlist: order and promotion | First come, first served by payment time. When a place frees, the first waitlisted entry is offered it and the organiser confirms |
| 20 | Logged-in player entering again: skip "Verify mobile"? | Yes: step 3 shows "Verified as +91 ..." with Continue, and step 2 is pre-filled (proposal §4 "later entries are pre-filled") |
| 21 | WhatsApp messages other than login codes (receipts, invites, PINs): in scope? Proposal §3 excludes "WhatsApp alerts beyond login codes" but §4 and the walkthrough promise them | Transactional messages stay in the copy and go through one `notify()` API method that the mock records and the backend may send by WhatsApp or email; schedule and score alerts are in-site and browser only |
| 22 | Login code channels: can the organiser switch WhatsApp off when owners can only log in by WhatsApp? | The setting governs player channels only; at least one must stay on; owner codes are always WhatsApp; organiser codes are always email |
| 23 | Tournament tabs for an upcoming tournament and for a league | Upcoming: Overview, Schedule, Rules. Live and completed: all five. League: "Standings" shows the league table and "Bracket" shows the playoffs |
| 24 | "Events" tab inside Play next to the FLEXON EVENTS pillar | Keep the tab name from proposal §4; always write the pillar as "FLEXON EVENTS" |
| 25 | Corner style: L-04 says square corners; the prototype has pill buttons and round avatars | Follow the prototype: square surfaces and inputs, pill controls, round avatars |
| 26 | Semibold: the prototype draws weight 600 as Bold because only 400 and 700 are embedded | Load Instrument Sans 400 and 700 and map "600" to 700 so the build matches the approved look |
| 27 | Amber and violet accent values for Events and Venues, light and dark | Amber `#B26A00` light, `#F2A93B` dark; violet `#6A3FC4` light, `#A98BF0` dark; checked for contrast on `--bg` and `--slab` during the token phase |
| 28 | Copy and content for `/builds`, `/events`, `/venues`, and where enquiries go | Build each view from the one-line description plus three short sections (what we do, how it works, enquiry). Enquiries are saved through the API and listed for the organiser; no email in v1 |
| 29 | Splash on `/`: caption, duration, how often | "FLEXON" with "THE SPORTS ECOSYSTEM", 1.5 seconds, tap skips, once per session, skipped under reduced motion |
| 30 | The four sizes for "every screen checked at 4 sizes" (proposal §14) | 360, 390, 768 and 1280 px wide |
| 31 | Demo helpers in the mock ("Paste code from message", any PIN) | Keep them in the mock adapter only, behind a visible "Demo" label; the Supabase adapter never shows them |
| 32 | Squad edge cases: remove a player who is in a submitted lineup; squad below the minimum; add a player during the window | Removing clears that match from the lineup and marks it incomplete; the squad cannot go below the minimum once the season starts; a new player is eligible only after they confirm |
| 33 | Score display on the Watch tab: the prototype draws a score bug over the video; proposal §3 excludes score overlays on streams | Show the score beside or under the YouTube embed (the scoreboard stays pinned above); nothing is drawn over the video |
| 34 | Organiser accounts: one shared work email or several named organisers? | Several organiser emails on an allow-list; every logged action carries the name (L-07 keeps Flexon as the only organisation) |
| 35 | Where the audit log is read (proposal §14 logs every score change, move and refund) | A "History" list on match control and on the tournament Overview; no separate route in v1 |
| 36 | Per-category format in the wizard: the prototype has one stage and scoring for the whole tournament | Step 4 sets defaults; each category can override scoring (singles default to 1 game to 15, rally) |
| 37 | Name in the top bar of the Play view: "Sports Hub" (prototype, walkthrough, proposal title) or "Play" (ecosystem image, L-01 "FLEXON PLAY")? | Keep "FLEXON" with "Sports Hub" inside `/play`, because the approved screens and every cross-link say "Flexon Sports Hub"; the home pillar card is titled "FLEXON PLAY" with "Sports Hub" as its first line |
