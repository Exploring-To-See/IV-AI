# FLEXON design research

Read on 26 Nov 2026 for the L-16 redesign. Input for the design direction; nothing here is approved.

## How to read this

- A number in square brackets, like [22], points to the source list in section 7. Every outside claim carries one.
- **Opened** means the page was fetched and read. Where only a search result summary was seen, the claim is marked **not verified**.
- Pages were read as text. I could not see the pictures on other companies' sites, so statements about their colours and typefaces are only made where the page text or a cited review says so.
- Browser support numbers come from MDN's browser-compat-data files [45], the data behind MDN's support tables (the tables did not render in the fetched MDN pages). On the day of reading, current versions in that data were Safari on iOS 27.2 and Firefox 160.
- Contrast ratios for FLEXON's own colours are my own calculation with the WCAG formula, not from a source.
- Scope, roles, rules and data stay as locked in `docs/decisions.md`. Where a recommendation would touch a locked row it says so and needs a new decision row.
- Copy rule: FLEXON is a "web app" with "views". Other companies' products keep their own word.

---

## 1. What best-in-class looks like, per view

### 1.1 Home and ecosystem (`/`, `/builds`, `/events`, `/venues`)

1. **Proof before promises.** Laykold's home leads with the US Open partnership, named events and named people vouching for the surface, then explains its claims in measurable terms ("measures speed consistency in decimal points") and lists ISO certificates [57]. Pacecourt puts four badges straight under the headline: ITF certified, years, courts built, dealers [58]. *Fit:* yes for FLEXON BUILDS, but only with real numbers. The audit says there is no body copy, past work or photos yet (audit 9.4), so this needs content from Flexon first.
2. **A short, named process.** Ace Surfaces shows a goal-first sequence: share vision, space, timeline and budget; get a surface plan, schedule and fixed quote; court delivered [56]. *Fit:* yes for Builds and Events. Three or four steps with what the client gets at each one.
3. **A living project gallery with scope, not just photos.** The strongest contractor sites show recent, real projects on similar sites and keep the gallery growing with every job [60]. Ace's gallery button leads to a "coming soon" page, which the page itself undermines [56]. *Fit:* yes, and the warning matters: an empty gallery is worse than none. Ship the gallery only when there are at least a few real projects.
4. **One enquiry path, always in reach.** Pacecourt keeps "Call now", WhatsApp and "Send enquiry" in a floating bar, and its form starts with qualifying questions (court type, "Do you have a base ready?") [58]. Ace funnels every button to one "Speak with an expert" page [56]. *Fit:* yes. FLEXON's form fields are locked (name, mobile, email, message, pillar); add WhatsApp and call links beside it, and prefill the pillar from the view.
5. **Remove friction from the next step.** The best contractor sites let a visitor book a consultation immediately, outside office hours too [60]. *Fit:* yes. The enquiry form must survive a dropped connection and confirm on screen at once.
6. **Software-company proof pattern.** CourtReserve states clubs, players and bookings as three numbers, shows awards and review scores, then a three-step "how you start" [13]. Hudle uses "Trusted by 1500+ sports clubs", client logos and operator testimonials [19]. *Fit:* partly. Useful for FLEXON VENUES partnerships later; FLEXON has no such numbers yet, so do not copy the shape with empty figures.
7. **Tour-site home: next event first.** PPA Tour's home opens on the next event with a countdown and four actions (tickets, register to play, explore, how to watch), then "Next on tour", latest champions and top-10 rankings; a sticky bar repeats the next event [22]. *Fit:* yes for the top of `/`: when a FLEXON tournament is live or open for entry, the home should say so before the four pillars.
8. **Location first for venues.** The Picklr opens with "Find your local club" and a state and club picker [59]; Playo's home starts from a location selector and lists venues by city [18]. *Fit:* later. FLEXON VENUES is information and enquiry only in v1 (L-01), so show the Kolkata venue clearly and keep the listing pattern for phase 2.

### 1.2 FLEXON PLAY, public (`/play`, tournaments, alerts)

1. **Scores, fast, and little else.** Apple's stated goal for Apple Sports is "to keep things simple and just display scores, fast"; it deliberately leaves out news and TV tabs [24]. *Fit:* yes. The Play home should open on live and next matches, not on a hero.
2. **Favourites drive everything.** Apple Sports starts with "Set up your favorite teams and leagues" and syncs them [24][25]. *Fit:* yes. Follows (players, tournaments, matches) should reorder the home and feed alerts; the demo's alerts are static (audit 2.1).
3. **Label the icons.** The Sofascore critique faults unlabeled sport icons and a first screen with "scores, dates, times, logos, and ads" in no clear order; it recommends grouping by date, time and sport and adding text labels [26]. *Fit:* yes. Keep text labels on every tab and group lists by day and court.
4. **Clear tab feedback and visible scroll.** FotMob's bottom navigation highlights the active tab and its "Today" label; the critique's faults are two competing overflow menus and cards that hide the fact that the page scrolls [27]. *Fit:* yes. One overflow place only; let a card peek at the fold.
5. **Tournament page states the commercial facts up top.** A pickleballtournaments.com event page shows status, players registered and dates in the header, then tabs for details, results, players and venue [9]. Its weakness is that fees, deadlines and the partner rule are buried in long text, and its refund section contradicts its waitlist text [9]. *Fit:* take the header, fix the weakness: price, places left, closing date and refund rule as structured facts.
6. **Greyed-out events explain themselves.** On pickleball.com, events a player cannot enter are greyed because they do not match rating or age, and full events show "Go on waitlist" [6]. *Fit:* yes. FLEXON's "When a category is full" setting already exists (audit 2.2); show the reason on the row.
7. **Indian platforms bundle discovery, entry and results.** Picklebay launched as court discovery plus digital tournament management with leaderboards and match tracking, live in six cities including Kolkata [20]. Hudle sells organisers "event registrations" and a community to market to [19]. Playo is venue booking, games and trainers across "5,000+ venues" [18]. *Fit:* this is the local baseline FLEXON will be compared with. None of the pages I opened shows a rally-level live match centre, which is where FLEXON can lead (not verified beyond those pages).

### 1.3 Match centre (`/play/matches`, `/play/match/[id]`)

1. **Protect the score.** Fox's creative director on scorebugs: decide what viewers need first and "Protect that at all costs"; score and clock stay primary and everything else is layered around them [30]. *Fit:* yes. Points, games and server are the first read; the score call and the feed are secondary.
2. **Type and colour only.** Fox's 2025 scorebug expresses everything it can "by type and color alone": team initialisms on team colour, large score, no 3D chrome. The same review calls its thin possession indicator "inarguably a bad design" because it is too subtle [31]. *Fit:* strongly yes. It matches FLEXON's flat slab, and the warning applies to the serve dot: the server mark must be large and unmistakable.
3. **Strip decoration; let motion carry state.** Broadcast teams removed gradients and dimensional effects; motion "is going to inform the design", with the bug briefly reconfiguring to show extra information and then returning [30]. *Fit:* yes. A game point, side out or game won can expand the scoreboard for a moment and settle back.
4. **The bar test.** CBS: "If I'm in a bar and I'm watching the scoreboard, will I be able to read it?"; "A smaller bug can be more legible than a larger one if the typography and layout are precise" [30]. *Fit:* yes, and it is the same test as sunlight at a court.
5. **Distinct numerals.** Monotype on the Premier League typeface: "it was essential that numbers be different and distinct", it had to work "at a much smaller scale when used in tables" and needed "condensed cuts to allow for especially long player names" [32]. `font-variant-numeric: tabular-nums` keeps digits one width so scores do not jitter; it is Baseline widely available [53]. *Fit:* yes. Test 1, 7, 6, 8 and 0 in the score face at 12 px and at 96 px; use tabular numerals everywhere a number updates.
6. **Momentum as a strip.** Sofascore's Attack Momentum is a live graph of which side is on top over time. *Not verified:* the Sofascore article returned 403; this comes from a search summary only. *Fit:* the demo's 24-rally strip is already the pickleball equivalent; extend it to the whole game with game breaks marked.
7. **Point-by-point plus short summaries.** ATP's Infosys AI Commentary gives a point-by-point account and "summaries for each game, each set, and each match as they are completed", under an "AI Commentary" tab in the match Stats view (16 Nov 2026) [29]. Apple Sports has box scores and play-by-play [25]. *Fit:* yes, without any AI call: FLEXON's rally log can produce the same summaries with rules ("5-point run", "3 side outs in a row").
8. **Stream beside score.** PPA's home sends people to "Where to watch" and an app with "live scores, brackets, and match alerts" [22]; MLP's home is led by full-match replays on YouTube [23]. *Fit:* yes within C-38: the YouTube embed with the score beside or under it, never drawn over it.

### 1.4 Entry and payment (`/play/enter/[tournamentId]`)

1. **No surprises on price.** 40% of shoppers who abandon do so over unexpected extra charges; the review step must only confirm known information: "Introducing new fees or shipping costs here destroys user trust" [35]. *Fit:* yes. Show fee, GST treatment and any gateway fee from step 1.
2. **Do not force an account first.** 18% abandon over forced account creation; 62% of sites fail to make the guest path the most prominent option [35]. *Fit:* FLEXON already verifies the mobile at step 3 rather than up front (audit 2.1). Keep that order.
3. **Fewer fields, right keyboards, never clear data.** Average checkouts have 19.9 form elements against a possible 12; trigger the numeric keyboard for numbers; "Clearing a form is a critical checkout UX failure"; 98% of sites lack plain-language error messages [35]. *Fit:* yes. Only the organiser's switched-on fields (C-34), and a failed payment must return to a filled form.
4. **One-tap code.** A single input with `inputmode="numeric"` and `autocomplete="one-time-code"`, an SMS ending `@domain #code`, and the WebOTP API on Android [38][39]. *Fit:* yes for SMS codes. The demo's six separate boxes work against autofill; use one field styled as six cells. WhatsApp codes are not covered by these mechanisms (not verified either way), so keep a paste button.
5. **UPI intent on phones, QR on desktop.** Razorpay's UPI intent on mobile web "works for UPI PSP apps and is available on Android and iOS"; list only the apps `getSupportedUpiIntentApps()` returns; start the intent only on the customer's tap; show a loading state with a cancel until success or failure [36]. Razorpay's migration notice says UPI Collect (typing a UPI ID) "will no longer be supported after 28 February 2026", with iOS exempted until further notice; "UPI Intent is not supported on desktop web", where QR is the route [37]. *Fit:* yes. The mocked sheet (L-14) should show app buttons on a phone and a QR on desktop, plus pending, failed and cancelled states, which the demo lacks (audit 2.1).
6. **Partner handling as a tracked state.** pickleball.com: enter the partner's name and email, the partner gets an email, "Each player registers and pays individually" [6]. Event pages set a deadline (3 to 7 days) after which the team moves to the waitlist [9]. *Fit:* FLEXON's rule is a link to confirm and a 48-hour hold (audit 2.1). Show the hold as a countdown on "My entries" and let the player resend the link by WhatsApp.
7. **Refund rule published before payment.** "Always publish your refund policy clearly during registration"; a tiered structure and passing a withdrawn place to the waitlist are recommended [7]. *Fit:* yes. The demo's refund line ignores the tournament's own policy (audit 2.1); render the organiser's choice.
8. **A ticket, not a toast.** pickleball.com sends a confirmation email with the registration details [6]. *Fit:* the demo's ticket screen is right. Add "Add to calendar" and "Share on WhatsApp", and keep the entry on "My entries" offline.

### 1.5 Player profile (`/play/players`, `/play/p/[id]`)

1. **Rating with a stated basis and a reliability signal.** DUPR shows a 2.000 to 8.000 scale in four named tiers, says "Every match counts toward your rating!" and links a reliability score: the more reliable match data, the more confident the rating [11]. *Fit:* yes for the Flexon rating (L-08): show the number, how many results it rests on, and a "provisional" state for a few results.
2. **Verified results only.** *Not verified (search summary only):* UTR separates a verified rating from one that includes self-posted scores and marks a fully reliable rating with a tick. *Fit:* FLEXON's results all come from referees, so say so on the profile: "From referee-scored matches".
3. **Tabs by what the player did.** A pickleball.com profile has Overview, Tournaments, Leagues, Team leagues, Clubs, Videos, Gear, Achievements and Rating history, with a "Head to head" link and a results table (date, team 1, score, team 2) [10]. *Fit:* partly. Nine tabs is too many for v1; keep Overview, Matches, Tournaments, and add head to head inside a match row.
4. **Rating history as a line, split by format.** The same profile has doubles and singles toggles over the rating history [10]. *Fit:* yes, once there are enough results; until then show last-5 form, which the demo fakes from the player id (audit 2.1).
5. **Do not gate casual play behind a rating.** A Playtomic reviewer: "Why must you have a Plattomic [sic] score to make a casual match public?" [21]. *Fit:* keep the Flexon rating informative, never a barrier to entering an open category.
6. **Follow from the profile.** Apple Sports makes choosing favourites the first step of setup [25]. *Fit:* yes. "Follow" on a player should alert when they go on court; the demo's "On court now" banner is the right hook.

### 1.6 Organiser back office (`/organiser/...`)

1. **A court desk as the control centre.** pickleball.com: "PT's Court Desk is the tournament director's control center for match day": assign matches to courts, track match duration, enter scores; results flow to brackets, standings and a live feed [5]. *Fit:* yes. This is `/organiser/today`; it needs duration and delay per court, which the demo's static tiles lack (audit 2.2).
2. **Fill the empty court.** "Fill Empty Court" assigns the next match to an open court, and Auto-Run sends the next matches on as scores are confirmed [3]. *Fit:* yes as a one-tap suggestion ("Court 3 is free: start Banerjee / Malhotra v Das / Jain?"). The organiser stays in charge, as L-12 has the organiser start matches.
3. **Status by colour and label.** In PT's bracket view a match not yet marked completed is shaded light green and a completed one turns blue; "At a Glance" shows where each bracket stands and where the bottlenecks are [4]. *Fit:* yes, with a label and icon as well as colour (section 5 on sunlight and colour blindness).
4. **Filter courts by state.** Scoreholio's courts screen filters by Playing, Warming up and Unassigned, and "Tap any court to score or pause its game"; it also builds "live tournament displays for TVs, tablets, projectors" [14]. R2 Sports' scoreboard shows one match large or several at once with a results ticker [16]. *Fit:* yes for the board. A TV display is a new surface, so it needs a decision row.
5. **A command palette on desktop.** Superhuman's rules: available everywhere on one shortcut, the one place for every command, forgiving matching, and contextual ranking [33]. *Fit:* yes at `lg` and up: "move m105", "walkover", "court 3", "refund FX-2471". Not a phone pattern.
6. **Batch actions with a clear mode.** Carbon: "Once an item from the table is selected, the batch action bar appears at the top of the table"; row-level actions are disabled while batch mode is on; cancel sits at the far right [34]. *Fit:* yes for Entries (approve, refund, message several) and for Schedule (move several matches).
7. **Corrections are events, not edits.** Sportradar's umpire feed enters "Correction Mode" on undo, sends the undo, then re-issues the last correct keystroke so every consumer can resynchronise [17]. *Fit:* yes. It is the model for L-12's logged corrections: the audit trail shows who, when, before and after, and the public view shows "Result corrected".
8. **Text players their court.** PT sends court assignments, score links and results by text and calls texting "essential"; it warns that players miss texts in spam and that venue signal must be tested [3][5]. *Fit:* partly. C-22 limits FLEXON to in-site and browser notifications for schedule alerts, so web push (section 3) carries this; WhatsApp is for transactional messages only.

### 1.7 Referee tap scorer (`/ref`, `/ref/court/[n]`)

1. **Mirror the court.** The pickleball.com referee app uses horizontal orientation, a main screen "designed to mimic the on-court view, with players positioned correctly and starting servers indicated" [1]. *Fit:* yes. The demo's two half-courts already do this in portrait; offer landscape on tablets.
2. **Two actions only during play.** R2 Sports: "Two large buttons handle scoring: one for points and one for side-outs", serving side in bold, undo listing the last four actions [16]. PT uses a tap on the serving team's kitchen for a point and "SO" for a side out, behind a "point in progress" toggle [1]. *Fit:* FLEXON's rule is better for mis-taps: tap the side that won the rally and let the engine work out point or side out (L-12). Keep it. Borrow the undo list showing what will be removed.
3. **Start with no typing.** R2: start by scanning a QR code or a printed scorecard, or enter a match id; nothing to download [16]. Tournify: referees "log in through a unique link, no password needed" [15]. PT needs a tourney code and a ref code and only shows courts that have a team on them [1]. *Fit:* yes. A QR on each court opens `/ref/court/[n]` with the court chosen; the 4-digit PIN (L-11) is then the only input.
4. **A pre-match check.** PT's sequence: mark players present, warm-up timer, set starting servers, record side choice, review a summary "as a final check before live scoring" [1]; its blog stresses "Correct serve order is critical to avoid disputes" [2]. *Fit:* yes, as one screen: who serves first, which side, confirm. The demo starts scoring with no check.
5. **Prompts for the things referees forget.** PT prompts the change of ends at the midpoint and requires a confirmation before play continues [1]. *Fit:* yes where the category's rules call for it, and the same for timeouts, which are fake in the demo (audit 2.3).
6. **Finalise deliberately.** PT: only finalised matches publish results [1]. *Fit:* matches L-12. Make "Confirm result" a slide or hold, not a tap next to Undo and Timeout.
7. **Offline is the gap in the market.** PT: "The app requires an internet connection to publish live scores" [1]; R2 works "with any phone, tablet, or computer with an internet connection" [16]; neither page describes offline scoring. *Fit:* FLEXON's offline rally queue (L-12) is a real advantage. Make the state obvious: a queued count, last synced time, and no blocking spinner.
8. **Practice mode.** PT's "Training mode allows referees to simulate matches without affecting real tournament data" [2]. *Fit:* yes and cheap against the mock engine; a new feature, so it needs a decision row.

### 1.8 League team owner (`/owner/...`)

1. **Lineups from the phone, section by section.** PT captains open "My matches", go to the matchup and enter players per section, "clicking Save Lineup in every section" [8]. *Fit:* FLEXON's single "Submit lineup" for the whole tie is simpler. Keep it and autosave the draft.
2. **Hidden until both are in or the tie starts.** PT's director can restrict visibility so "matchup details stay hidden until both teams submit" [8]. *Not verified (search summary only):* UTR Sports reveals lineups once both teams finalise or the start time passes. *Fit:* FLEXON's rule (hidden until the start, L-13) is already the stricter version. Show the reveal time on the card.
3. **Say what happens if the window is missed.** PT: "missing the deadline may result in a default lineup being assigned" [8]. *Fit:* FLEXON's answer is a reschedule by the organiser (audit 8.2). State it before the window opens, not only inside it.
4. **Only eligible players can be picked.** PT: players missing from the roster cannot be entered [8]. *Fit:* yes. Disable ineligible chips with the reason ("already in men's doubles"), rather than failing on submit.
5. **Players confirm their place.** *Not verified (search summary only):* USTA's team tool has players confirm yes or no to the lineup by text, email or in the tool. *Fit:* later. FLEXON invites squad players by WhatsApp (L-13); availability replies would be a new feature.
6. **A countdown that survives the phone being locked.** Apple Sports puts live state on the lock screen with Live Activities [25]. *Fit:* the web cannot do Live Activities. The nearest tools are a web push when the window opens and again 10 minutes before it closes, and an icon badge on iOS (section 3).
7. **Team identity.** MLP's home has a 24-team logo grid, each with a team page [23]. *Fit:* yes. Crests and team colours on tie cards, fixtures and the public league table give the league its feel.

---

## 2. What users complain about in existing platforms

| Complaint | Evidence | What FLEXON should do |
|---|---|---|
| Support is a bot; nobody answers | Playtomic on Trustpilot: 1.3 out of 5 from 141 reviews, 89% one-star; "No accountability or ability to get further than an AI bot" [21] | A human contact on every receipt, entry and enquiry: WhatsApp and phone, with hours |
| Unexpected charges and no-show fines | "I was charged £54.99 for a Global Annual membership which I did not request"; "if you are ill on the day you will be fined £42" [21] | No stored-card charges. Every amount shown before the pay button. Refund rule on the pay step |
| Refunds that never arrive or contradict themselves | Playtomic reviews report refunds not issued after cancellations [21]. One tournament page promises waitlist refunds in one section and "all sales are final" in another [9] | One refund rule per tournament, rendered from the organiser's setting, with a refund status the player can see |
| Rules buried in long text | Fees, late fees, partner deadline and waitlist rule sit in paragraphs on the event page [9] | Structured facts: fee, places left, closes on, partner hold, refund |
| Access codes and login steps that fail on the day | Playtomic: access codes that did not work [21]. PT referees need two codes and the court only appears after the desk places a team on it [1] | QR to the court, one PIN, and a clear "This court opens when the organiser starts the match" state |
| Ratings that feel like a gate or a black box | "Why must you have a Plattomic [sic] score to make a casual match public?" [21] | Explain the Flexon rating in one line; never block entry on it |
| Text alerts missed | PT tells organisers to check spam folders, verify country codes, and that a player who replied STOP gets nothing [3] | In-product alert list as the record; push as the nudge; never rely on one channel |
| Scores stuck because nobody entered them | PT: "If a match sits on a court too long without a score, contact the players directly"; disputes send both teams to the desk [3] | Referee scoring avoids this; the day board should still flag a court with no rally for several minutes |
| No offline scoring | PT's referee app needs a connection to publish; R2 needs a connection [1][16] | Offline queue with visible state (L-12) |
| Home screens with no order, icons without labels | Sofascore critique [26] | Grouped lists, labelled tabs |
| Two overflow menus; settings hidden under "More" | FotMob critique [27] | One profile and settings place |
| Redesigns that waste space | *Not verified (search summary of App Store reviews):* a Flashscore reviewer said a redesign added padding and cut how much fits on screen; a FotMob reviewer said rows became less distinct | Keep score rows dense; test the number of matches visible on a 390 px screen before and after |
| Stale or empty "proof" | A gallery button that leads to "coming soon" [56]; logo and counter placeholders and conflicting opening hours on one site [58] | Nothing on the ecosystem views that is not real and current |
| Slow, crashing booking flows in India | *Not verified:* the Kimola report on Playo reviews returned 410; the search summary cited crashes, slow loading and unreliable booking updates | Performance budget in section 5.5 |
| Rating jumps after a couple of games | *Not verified (search summary of one Google Play review of DUPR)* | Show a provisional state until there are enough results |

Not found: any user complaints about Tournament Software, Rankedin, Swish, KheloMore or Global Sports Pickleball. Their own pages did not load or returned nothing (see section 7, "Could not open").

---

## 3. Platform capabilities we should use

The web app is built with Expo and React Native for web (L-02), so each of these is a browser API called behind a platform check, with the fallback as the default path. Support is from [45] unless another source is given. "iOS" means Safari and every other iOS browser, which share WebKit.

| Capability | What it gives FLEXON | iOS Safari | Android Chrome | Fallback | Source |
|---|---|---|---|---|---|
| View Transitions, same document | A live card grows into the match centre; tab changes slide; score changes cross-fade | 18 and later | 111 and later | Instant change. Wrap in a feature check, skip under reduced motion | [45][46] |
| View Transitions, cross document | Smooth moves between statically exported pages on a hard navigation | 18.2 and later | 126 and later | Normal navigation. Firefox: listed for version 162, which was still a nightly build on the day of reading | [45][46] |
| Scroll-driven animations (`animation-timeline`) | Court lines that draw as the home scrolls; a shrinking sticky scoreboard with no scroll listener | 26 and later | 115 and later | Static layout. Firefox from 159 | [45] |
| Web Push | "Your match is called", game and result alerts for follows, schedule moves, lineup window open and closing | 16.4 and later, only for a web app added to the Home Screen, and the permission prompt must follow a tap | 42 and later, no install needed | The in-product alert list (already in scope) is the record; push is the nudge | [40][45] |
| Badging API | Unread alerts on the icon | 16.4 and later for a Home Screen web app | Not supported | Bell count inside the web app | [40][44][45] |
| Screen Wake Lock | The referee's screen stays on for the whole match | 16.4 and later in a Safari tab; in an installed Home Screen web app only from 18.4 (earlier versions had a bug) | 84 and later | Re-request on `visibilitychange`; show "Keep your screen on" advice if the request is rejected (battery saver can reject it) | [41][45] |
| Vibration | A short buzz on each scored rally and a longer one on game won | Not supported | 32 and later, needs a user gesture | Visual flash and optional click sound. Never rely on it | [42][45] |
| Web Share | Share a result, a tournament or an entry link to WhatsApp from the system sheet | 12.1 and later | 61 and later | Copy link button; desktop Chrome has it from 128 | [45] |
| Background Sync | Queued rallies send even if the referee's tab has closed | Not supported | 49 and later | Store rallies in IndexedDB and replay on `online`, on focus and on start. Workbox's own fallback retries "every time the service worker is started up", which needs the page open | [43][45][48] |
| WebOTP | Reads the SMS code and fills it after one tap | Not supported | 84 and later | The plain input still works | [38][39][45] |
| `autocomplete="one-time-code"` | The keyboard offers the code from the SMS | Works on Safari 12 and later | Not through this attribute (Chrome uses WebOTP) | Paste button. Needs the SMS to end `@domain #123456` | [38] |
| Passkeys | Organisers and owners log back in with a fingerprint or face instead of waiting for a code | Synced passkeys iOS 16 and later; autofill prompt 16.1 and later | Android 9 and later; autofill prompt Chrome 108 and later | Email or WhatsApp code stays the main route (L-11). Offering a passkey needs a decision row | [45][49] |
| UPI intent through Razorpay | Tap GPay, PhonePe or Paytm and pay in that app | Supported (8 apps listed) | Supported (12 apps, plus installed-app detection) | Desktop: UPI QR, since "UPI Intent is not supported on desktop web". Card and net banking stay. Not available on the customer-fee-bearer model | [36][37] |
| Container queries | A match card that lays itself out by the width it is given: rail, list, board, two-pane | 16 and later | 105 and later | None needed at these versions. Whether NativeWind exposes them on the native build later is a build question | [45] |
| `prefers-reduced-motion` | Turn off the ball flight, court draw and transitions for people who ask | Supported (the article lists Safari 10.1) | Chrome 74 and later | Reduced is the safe default for anything decorative; keep state changes as fades | [50] |
| Variable fonts | One file for every weight and width of the display face; width can respond to the space | Supported in current browsers (the article's statement dates from 2020) | Same | Static cuts. Animating an axis "may cause performance issues" | [52][61] |
| `tabular-nums` | Scores, clocks and tables that do not jitter | Baseline widely available since 2020 | Same | None needed | [53] |
| Dark mode (`color-scheme`, `prefers-color-scheme`) | Follows the device, with the remembered switch from D-03 | Safari 13 and later on iOS | Chrome 76 and later | Light | [51] |

Dark mode practice worth keeping from [51]: declare `color-scheme: light dark`; avoid pure white on dark; name tokens by role, not by colour; tone photos down slightly in dark; offer the user a switch because some people want a dark system and light pages.

What the web cannot do: lock-screen live scores like Apple's Live Activities [25]. Push, the badge and a pinned "my matches" strip are the substitutes.

---

## 4. Information-architecture recommendations

Scope and roles do not change. Each item says what is weak in the demo and what to change.

### 4.1 Navigation

- **Weak:** the Play tab bar is Home, Matches, Events, Players, Log in. "Events" collides with the pillar FLEXON EVENTS (C-32), and "Log in" spends a permanent tab on something most visitors use once.
- **Weak:** the route to a tournament is four screens deep behind Events (sports, pickleball, tournaments or practice, format), and five of the six sports and practice mode are "Coming soon" (audit 2.1). Most taps in that funnel hit a dead end.
- **Change:** four tabs: Home, Matches, Tournaments, Players. The profile sits in the top bar (avatar when logged in, "Log in" when not) next to the bell. Renaming the tab touches C-32, so it needs a decision row.
- **Change:** collapse the funnel into the Tournaments list with filter chips (format, status) and a quiet sport switcher that shows the other five as "Coming soon". The old routes can redirect.
- **Change:** from `lg`, a side rail replaces the tab bar (D-02), with the same four items, then the pillars as a second group.
- **Evidence:** labelled, single-level navigation and one overflow place [26][27]; "scores, fast" [24].

### 4.2 Role entry

- **Weak:** staff roles are reached through a public tab and a role picker ("Choose who you are"), and each role login links to the others in small text.
- **Change:** one "Log in" entry that asks for a mobile number or email first and then routes by what that identity is registered as. If one identity holds two roles, show a role switcher after login. Direct URLs `/organiser`, `/owner` and `/ref` keep working and show the right login at once. The three-card picker (C-05) becomes the fallback for "I'm not sure". This touches C-05 and C-08 and needs a decision row.
- **Change:** referees arrive by a QR at the court that opens `/ref/court/[n]`; the PIN is the only input (L-11 unchanged).
- **Evidence:** QR or unique-link starts for referees [15][16]; code confusion as a complaint [1][21].

### 4.3 Home page (`/`)

- **Weak:** a 1.5 second splash on every visit, then four equal pillar cards with one line each. Nothing says what is happening today, and three of the four pillars have no content behind them (audit 9.4).
- **Change:** show the splash once per install at most. The home has three bands: (1) what is on now: a live tournament strip or "Entries open" with the price and places left; (2) the four pillars, with Play visibly the product and the other three as services, each with one proof line and one action; (3) enquiry with WhatsApp and call.
- **Change:** an installed web app should open where the person last was (usually `/play`), not on `/`.
- **Evidence:** next event first [22]; proof and process [56][57][58]; speed [24][54].

### 4.4 Tournament page (`/play/t/[id]`)

- **Weak:** the entry button and the key facts scroll away; Standings and Bracket show one static category with no picker (audit 2.1); the refund text is not the tournament's own.
- **Change:** a sticky action bar: fee, places left, closing date, "Enter". After entry it becomes "Your next match: 1:15 PM, Court 1".
- **Change:** one category picker that applies to Schedule, Standings and Bracket together, remembered per person.
- **Change:** default tab by state: upcoming opens Overview, live opens today's schedule, completed opens results.
- **Change:** a "Partners wanted" list when the organiser allows partner requests (the setting exists in the form builder).
- **Evidence:** structured facts and waitlist labels [6][9]; refund clarity [7].

### 4.5 Match centre

- **Weak:** the Matches list covers one tournament; Live, Scorecard and Watch are three tabs, so a viewer cannot watch and read the feed together; followed matches are not pinned.
- **Change:** Matches groups by tournament and court, with "Following" pinned on top and a count of live matches.
- **Change:** on a phone the match page is one scroll: sticky compact scoreboard, stream (if any), momentum strip, feed, scorecard. From `lg` it is two panes: stream and scoreboard on the left, feed and stats on the right (D-02).
- **Change:** "Follow" explains what it sends and asks for notification permission at that moment; on iOS it first explains adding the web app to the Home Screen, because push only works there [40].
- **Evidence:** protect the score [30]; type and colour [31]; summaries [29].

### 4.6 Organiser day board (`/organiser/today`)

- **Weak:** courts are a sideways swipe rail, so the organiser sees one or two courts at a time; the four tiles are static; there is no queue, no delay signal and no place where problems collect.
- **Change:** a court board with every court visible at once (a grid on phones, columns on desktop). Each court shows state (free, called, warming up, live, awaiting confirm), elapsed time against the planned length, the referee's connection state and the next match.
- **Change:** an "Up next" queue beside the board with one-tap "Start on Court 3", and a "Needs you" list: walkover available, referee offline for some minutes, court idle, lineup missing, entry to review.
- **Change:** from `lg`, a command palette and an activity log drawer that lists every start, move, walkover and correction with who and when.
- **Change:** Entries gets batch selection for approve, refund and message.
- **Evidence:** court desk and fill empty court [3][5]; status views [4][14]; palette [33]; batch mode [34]; corrections as events [17].

### 4.7 Team owner and referee

- **Owner, weak:** Log out sits under Fixtures; the window only has an "open" state on screen. **Change:** four tabs as in C-24, account in the top bar, and three explicit window states (opens at, open with countdown, closed with what stands), plus a payment-due banner on Next tie.
- **Referee, weak:** Undo, Timeout and Confirm are three equal buttons in one row; there is no pre-match check; the network state is a small pill. **Change:** Undo stays one tap but shows what it removes; Confirm becomes a slide; a pre-match check screen; a full-width strip when offline with the queued count.

---

## 5. Visual direction input

Three directions. Each works in light and dark, in sunlight on a phone and at desktop width. First, constraints that apply to all three.

### 5.1 Constraints from the current anchors

- Court blue `#1F4FD1` on white is 6.78:1, and white on court blue is the same. It works for text and buttons in light.
- Court blue on near-black `#111111` is 2.79:1. It fails for text and for control outlines in dark, so dark needs a lighter blue for text and lines (for example a tint near `#8FA8FF`, 8.28:1) and keeps `#1F4FD1` for filled surfaces only.
- Ball yellow `#DDF33B` on near-black is 15.25:1 and black on ball yellow is the same. Ball yellow on white is 1.24:1: on a light surface it can only be a fill behind dark text, never text, a line or an icon.
- Ball yellow on court blue is 5.47:1, which is why the demo's yellow button on blue reads.
- For outdoor use, guidance is to exceed the minimums and to "test in bright sunlight or simulate with high device brightness"; control boundaries need at least 3:1 [55]. Sunlight washes out pastels and thin strokes, so the ecosystem image's pastel cards are the wrong model for anything used at a court.
- State is never colour alone: live, serving, won and offline each get a label or shape as well [55].
- Numbers use tabular figures [53] and must pass the 1 / 7 and 6 / 8 test at small sizes [32].

### 5.2 What looks dated

- Gradients, bevels, glows and 3D chrome on score graphics: broadcast teams have been removing them [30][31].
- Thin, subtle state marks (Fox's possession bar) [31].
- Pastel rounded cards with a line icon each, as in the ecosystem image: generic, and weak in sunlight (5.1).
- A blocking splash screen (C-11): it costs time on every visit on a slow phone [54] and works against "scores, fast" [24].
- Fonts embedded as base64 inside the stylesheet, as the prototype does (audit section 1). My assessment, not from a source: the text cannot paint until the whole stylesheet with the fonts has arrived, and the fonts cannot be cached on their own; separate subset `woff2` files are the usual fix. The saving from one variable file is documented in [52].
- Six separate boxes for a code. web.dev's checklist is one input [38]; that split boxes get in the way of autofill is my assessment.
- Sideways swipe rails for things someone must compare, such as courts. The FotMob critique faults content a first-time user cannot tell is there [27]; applying it to rails is my reading.

### 5.3 Direction A: "Scorebug"

**Idea.** The whole product behaves like a broadcast score graphic. Every surface is a flat slab of type and colour, the score is always the largest thing, and extra information slides in when it matters and leaves again. It is the demo's language made stricter, calmer and more legible, so the approved look evolves instead of being replaced.

- **Keeps:** court blue, ball yellow, Big Shoulders and Instrument Sans. All four.
- **Type.** Big Shoulders (variable, weight 100 to 900 with an optical-size axis [61]) for scores, headings and labels in capitals; Instrument Sans (variable, with a width axis 75 to 100 [61]) for everything read as a sentence. Proposed rule, to be tested: no Big Shoulders below about 14 px, because numerals must stay "different and distinct" at small sizes [32]; small numbers use Instrument Sans with tabular figures.
- **Colour.** Dark is the home of match surfaces: near-black, white type, ball yellow for the live point and the serving side. Light is the home of admin and forms: white, ink, court blue actions, yellow only as a fill. Each side of a match gets its own fixed colour and a position (top or left is always side A), because two sides in one shared palette cannot be told apart, the problem the Fox review predicts for teams with the same colours [31].
- **Shape.** Square slabs, 2 px rules, no shadows. Pill controls as now (C-12).
- **Motion.** Score digits roll; the scoreboard expands for game point, side out and game won, then settles [30]; view transitions from card to match centre. All of it off under reduced motion.
- **Imagery and graphics.** Court line art as the only illustration; no stock photos. Momentum strip, game bars and bracket drawn in the same slab language.
- **Borrows from:** Fox's type-and-colour scorebug [31]; the restraint and "bar test" in [30]; Apple Sports' focus on the score [24].
- **Sunlight and desktop.** Highest contrast of the three in dark; the light theme must be the default outdoors in the day, so both need equal care. At desktop width the slabs become a board: scoreboard, feed and stream side by side.
- **Risk.** It is the closest to the demo, so the owner may not see "better". Heavy capitals and black can feel aggressive on the Builds and Venues views, where the audience is a club owner or a developer rather than a player.

### 5.4 Direction B: "Daylight Club"

**Idea.** Designed for the court at noon first. A warm paper-white surface, ink type, one strong blue, and yellow kept for a single meaning: this is live, this side is serving. It reads like a well-made sports page or a members' club noticeboard: calm, generous, with editorial headlines and real photographs carrying the ecosystem views.

- **Keeps:** court blue (as the one action colour) and Instrument Sans. Ball yellow is kept but demoted to a signal only. Big Shoulders is replaced for headings, kept only for the big score numerals if testing favours it.
- **Type.** A wider grotesk with real character for headings (Bricolage Grotesque is a candidate: variable optical size, width and weight on Google Fonts [61]); Instrument Sans for text; tabular figures throughout.
- **Colour.** Light: off-white ground (court blue on a warm off-white such as `#F5F3EC` is 6.11:1), ink text, blue actions, yellow fills behind ink for live and serving. Dark: deep ink ground, off-white text, lightened blue, the same yellow. Pillar accents appear as small labels and photo tints, not as card fills.
- **Shape.** Soft-square (small radius), hairline dividers, a lot of white space, a clear 12-column editorial grid on desktop.
- **Motion.** Quiet: fades, a number tick, content that settles into place on scroll where supported.
- **Imagery and graphics.** Photography leads: courts being built, match days, venues. Charts are thin and annotated, like a newspaper graphic.
- **Borrows from:** Apple Sports' simplicity [24]; the PPA home's editorial order (next event, champions, rankings) [22]; Laykold's and Pacecourt's proof-led pages [57][58]; the "living portfolio" idea [60].
- **Sunlight and desktop.** Strongest of the three in direct sun because the default is light with ink on paper. Desktop gets true editorial layouts. Dark is a full second theme but not the hero.
- **Risk.** It depends on photographs and proof that Flexon does not have yet (audit 9.4); without them it looks empty. It carries less matchday energy, and the referee and match-centre views would still need a high-contrast treatment of their own. It is the largest departure from the approved demo.

### 5.5 Direction C: "Court Lines"

**Idea.** The court is the design system. The lines of a pickleball court (baseline, kitchen line, centre line, the two service boxes) become the grid, the dividers, the frames and the charts. The four pillars are four court surfaces in four colours. The ball is the only round thing and the only yellow thing: it marks the server, the live match, the active tab, the cursor of attention.

- **Keeps:** court blue (as the Play surface) and ball yellow (as the ball only). Instrument Sans stays for text. Big Shoulders is replaced by a variable grotesk with a width axis, so one family can be condensed for long doubles names and wide for scores.
- **Type.** Archivo (variable width 62 to 125 and weight 100 to 900 [61]) or Anybody (width 50 to 150 [61]) for display: width responds to the space through container queries, which solves the "especially long player names" problem [32] without a second font. Instrument Sans for text.
- **Colour.** Each pillar is a full surface colour with white lines: Play blue, Builds green, Events amber, Venues violet (L-04's accents; amber and violet values are still open, audit 9.4, and each must be chosen to pass 4.5:1 with white or ink). Neutral views (organiser, forms) use paper or ink grounds with coloured line work. Yellow never appears except as the ball.
- **Shape.** Square, with visible 2 px "painted" lines; cards are court zones. The referee's two tap areas are literally the two ends of the court.
- **Motion.** Lines draw in; the ball travels between states (to the serving side, to the tab you tapped, along the momentum line). Scroll-driven line drawing on the home where supported [45].
- **Imagery and graphics.** Top-down court diagrams for everything: the draw as courts, the day board as a plan of the venue, a rally strip as a ball path. Photographs sit inside court-shaped frames.
- **Borrows from:** the demo's own perspective court and half-court scorer; the scoreboard-grid and oversized-numeral look of current sports graphics (not verified: search summary only); Scoreholio's and R2's court boards [14][16].
- **Sunlight and desktop.** White lines on saturated colour are legible outdoors if the line weight stays at 2 px or more. Desktop is where it shines: the organiser board as a venue plan.
- **Risk.** A strong motif can turn into decoration and get in the way of dense admin screens; it needs discipline about where lines carry meaning. Four saturated surfaces must each be tuned for contrast in light and dark. Motion is the most expensive of the three on a React Native for web stack, and must degrade to static lines.

### 5.6 Performance and accessibility rules for whichever direction is chosen

- **Budget.** Test on a Samsung Galaxy A24 4G class phone at 9 Mbps down, 3 Mbps up, 100 ms round trip; for a 3 second first load on a JavaScript-heavy site the critical path is about 1.2 MiB in total with about 0.62 MiB of JavaScript [54]. "Budget device CPUs have not meaningfully improved since 2022" and low-end phones are still about 9 times slower than current iPhones on one core [54]. Measure the exported JavaScript against this before choosing motion-heavy options.
- **Fonts.** At most two families, subset to Latin plus the rupee sign, `woff2`, swap on load.
- **Images.** No hero video. Court art is SVG. Photos are sized per breakpoint and lazy below the fold.
- **Outdoor.** Body text 16 px or more, score rows with at least 4.5:1 and preferably well above it, control outlines 3:1 or more [55]. Test on a mid-range Android phone in daylight at half brightness.
- **Touch.** 44 px targets already in the house rules; the referee's two areas should be far larger and separated from Undo.
- **Motion.** Everything decorative is off under reduced motion; state changes become fades [50].

---

## 6. "Latest inventions" shortlist

Ranked by value to users against build cost on a static web app. Cost: low is days, medium is a week or two, high is more.

| # | Touch | Who gains | Value | Cost | Notes and source |
|---|---|---|---|---|---|
| 1 | One-tap login code: one input with `autocomplete="one-time-code"`, WebOTP on Android, SMS ending `@domain #code`, paste button for WhatsApp codes | Every player, owner and organiser, every login and entry | High | Low | The SMS format is a backend line item. [38][39][45] |
| 2 | Referee scorer that cannot go dark or lose a rally: Screen Wake Lock, offline rally queue in IndexedDB with visible count, replay on reconnect (Background Sync where it exists) | Referees; everyone watching | High | Medium | iOS installed web apps need 18.4 or later for Wake Lock; iOS has no Background Sync, so replay on focus. [41][43][45][48] |
| 3 | UPI intent on phones and UPI QR on desktop in the Razorpay flow, with pending, failed and cancelled states and a form that keeps its data | Every paying player and owner | High | Low for the mock, medium with real keys | [35][36][37] |
| 4 | Follow with web push and an icon badge: match called, game and result, schedule move, lineup window open and closing | Players, owners, fans | High | Medium | iOS: only after adding to the Home Screen, so the prompt must teach that. Needs a push sender on the backend. [40][44][45] |
| 5 | A QR at every court: spectators land on that court's live match; referees land on that court's PIN screen | Spectators, referees | High | Low | Printed once per venue. [15][16] |
| 6 | Share cards: a result or "I'm in" card generated on the device and sent through the system share sheet to WhatsApp | Players; free marketing for Flexon | Medium to high | Low to medium | Web Share works on both platforms. [45] |
| 7 | Momentum strip for the whole game plus rule-based text summaries from the rally log ("5-point run", "Game 1 to Sen / Mehta, 11-5") | Fans, players after the match | Medium | Medium | Same idea as ATP's point-by-point commentary, with no AI call. [29] |
| 8 | Motion that explains: view transitions from a live card into the match centre, rolling tabular digits, a scoreboard that expands on game point | Everyone | Medium | Medium | Progressive enhancement; off under reduced motion. [45][46][50][53][30] |
| 9 | Organiser power tools on desktop: command palette, batch actions, activity log drawer, and a TV court board | Organisers; the venue | Medium to high on match day | Medium to high | The TV board is a new surface and needs a decision row. [33][34][14][16][17] |
| 10 | Passkeys as an optional faster way back in for organisers and owners | Staff who log in daily | Medium | Medium to high | Changes L-11's login list, so it needs a decision row; needs backend support. [49][45] |

Also worth using, at near-zero cost: container queries for one match card that fits every slot, `tabular-nums` everywhere, and `color-scheme` with role-named tokens [45][51][53].

---

## 7. Sources

All read on 26 Nov 2026.

**Racket-sport and tournament platforms**

1. How to Use the Referee App, Pickleball.com help: https://pickleball.com/docs/en/72000647302-how-to-use-the-referee-app.html
2. Take Advantage of the Referee App, Pickleball.com blog: https://pickleball.com/blogs/take-advantage-of-the-referee-app-why-you-should-use-this-now-1
3. How to Enable Player Scoring and Auto-Run Your Tournament, Pickleball.com help: https://pickleball.com/docs/en/72000646262-how-to-enable-player-scoring-and-auto-run-your-tournament.html
4. How to Enter Scores and See Bracket Status in Live Console, Pickleball.com help: https://pickleball.com/docs/en/72000634754-how-to-enter-scores-in-your-event-from-live-console.html
5. Pickleball Operations and Technology Guide: Tools for Running Better Events, Pickleball.com help: https://pickleball.com/docs/en/article/pickleball-operations-and-technology-guide-tools-for-running-better-events
6. How to Register for a Tournament on Pickleball.com: https://pickleball.com/docs/en/article/how-to-register-for-a-tournament-on-pickleballcom
7. Pickleball Tournament Refund Policy Best Practices, Pickleball.com help: https://pickleball.com/docs/en/article/pickleball-tournament-refund-policy-best-practices
8. How to Set Lineups for a Team Event in PT (Captains), Pickleball.com help: https://pickleball.com/docs/en/article/captains-how-to-set-your-lineup
9. Warrior Triad, tournament page on PickleballTournaments: https://pickleballtournaments.com/tournaments/warrior-triad
10. Player profile, rating history tab, Pickleball.com: https://pickleball.com/players/drew-appel/rating-history
11. DUPR home page: https://www.dupr.com/
12. Pickleball Den home page: https://pickleballden.com/
13. CourtReserve home page: https://courtreserve.com/
14. Scoreholio documentation (full text file; first 100,000 characters read): https://docs.scoreholio.com/llms-full.txt
15. Scorekeeping, Tournify features: https://tournifyapp.com/en/features/scorekeeping
16. Live Scorecard and Scoreboard, R2 Sports: https://r2sports.com/live-scorecard-scoreboard.asp
17. Undo events, Sportradar tennis live data documentation: https://docs.sportradar.com/tennis/live-data-scenarios-1/undo-events
18. Playo home page: https://playo.co/
19. Digitize Your Sports Club (list your venue), Hudle: https://hudle.in/list-your-sports-venue
20. India's first online pickleball platform "Picklebay" launched, Khel Now, 8 Apr 2025: https://khelnow.com/pickleball/picklebay-online-platform-pickleball-launched-202504
21. Playtomic reviews, Trustpilot: https://ca.trustpilot.com/review/www.playtomic.io

**Live scores, match centres and broadcast graphics**

22. PPA Tour home page: https://www.ppatour.com/
23. Major League Pickleball home page: https://www.majorleaguepickleball.co/
24. Simple complexity: Apple's trio of sports apps, Six Colors, Feb 2024: https://sixcolors.com/post/2024/02/simple-complexity-apples-trio-of-sports-apps/
25. Apple Sports User Guide, Apple Support: https://support.apple.com/guide/apple-sports-app/welcome
26. Design Critique: Sofascore (iOS App), IXD@Pratt, Sep 2026: https://ixd.prattsi.org/2026/09/design-critique-sofascore-ios-app/
27. Design Critique: FotMob (Android app), IXD@Pratt, Sep 2021: https://ixd.prattsi.org/2021/09/design-critique-fotmob-android-app/
28. New look match details on Flashscore, Flashscore News (opened; used only as background, no claim rests on it): https://www.flashscore.com/news/new-look-match-details-on-flashscore-a-full-page-instead-of-a-small-window/QJg8Wtgg
29. Infosys AI Commentary launch, ATP Tour, 16 Nov 2026: https://www.atptour.com/en/news/infosys-ai-commentary-launch-november-2026
30. Designing the Modern Scorebug, Sports Video Group, 9 Jun 2026: https://www.sportsvideo.org/2026/06/09/designing-the-modern-scorebug-how-broadcast-graphics-teams-are-rethinking-the-most-important-element-on-screen/
31. Fox's New Scorebug Graphic Design, and Our Innate Resistance to Change, Daring Fireball, Feb 2025: https://daringfireball.net/2025/02/fox_new_scorebug_graphic_design
32. The challenging game of designing for sports, Monotype: https://enterprise.monotype.com/resources/articles/the-challenging-game-of-designing-for-sports

**Operations tools and checkout research**

33. How to build a remarkable command palette, Superhuman: https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/
34. Data table usage, Carbon Design System: https://carbondesignsystem.com/components/data-table/usage/
35. The Checkout UX Guide, Baymard Institute: https://baymard.com/learn/checkout-flow-ux-optimization
36. UPI Intent on mobile web (Custom Checkout), Razorpay Docs: https://razorpay.com/docs/payments/payment-gateway/web-integration/custom/payment-methods/upi-intent-mweb.md
37. Migrate from UPI Collect to UPI Intent, Standard Checkout, Razorpay Docs: https://razorpay.com/docs/announcements/upi-collect-migration/recurring-payments/standard-checkout.md

**Web platform**

38. SMS OTP form best practices, web.dev: https://web.dev/articles/sms-otp-form
39. WebOTP API, MDN: https://developer.mozilla.org/en-US/docs/Web/API/WebOTP_API
40. Web Push for Web Apps on iOS and iPadOS, WebKit blog, 16 Feb 2023: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
41. Screen Wake Lock API, MDN: https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API
42. Vibration API, MDN: https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API
43. Background Synchronization API, MDN: https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API
44. Badging API, MDN: https://developer.mozilla.org/en-US/docs/Web/API/Badging_API
45. MDN browser-compat-data, main branch at commit `e3186dd` (files `api/Document.json`, `api/Navigator.json`, `api/WakeLock.json`, `api/SyncManager.json`, `api/OTPCredential.json`, `api/PushManager.json`, `api/PublicKeyCredential.json`, `css/properties/animation-timeline.json`, `css/at-rules/view-transition.json`, `css/at-rules/container.json`, `browsers/firefox.json`, `browsers/safari_ios.json`): https://github.com/mdn/browser-compat-data
46. View transitions, Chrome for Developers: https://developer.chrome.com/docs/web-platform/view-transitions
47. View Transition API and CSS scroll-driven animations, MDN (opened; support tables did not render, so numbers come from [45]): https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API and https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
48. workbox-background-sync, Chrome for Developers: https://developer.chrome.com/docs/workbox/modules/workbox-background-sync
49. Device Support, passkeys.dev (page dated 21 Sep 2026): https://passkeys.dev/device-support/
50. prefers-reduced-motion, web.dev: https://web.dev/articles/prefers-reduced-motion
51. prefers-color-scheme: Hello darkness, my old friend, web.dev: https://web.dev/articles/prefers-color-scheme
52. Introduction to variable fonts on the web, web.dev: https://web.dev/articles/variable-fonts
53. font-variant-numeric, MDN: https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
54. The Performance Inequality Gap, 2026, Alex Russell: https://infrequently.org/2025/11/performance-inequality-gap-2026/
55. Contrast of user interface components, New Zealand Government web accessibility guidance: https://govtnz.github.io/web-a11y-guidance/ka/accessible-ux-best-practices/mobile-apps/mobile-app-a11y-by-feature-type/contrast-of-user-interface-components.html

**Sports company and brand sites**

56. Ace Surfaces home page: https://ace-surfaces.com/
57. Laykold home page: https://www.laykold.com/
58. Pacecourt home page: https://pacecourt.com/
59. The Picklr home page: https://thepicklr.com/
60. 4 Things the Best Exterior Contractor Websites Do Differently, Renoworks: https://www.renoworks.com/contractor-resources/4-things-the-best-exterior-contractor-websites-do-differently/

**Fonts**

61. Google Fonts CSS API, checked that these variable axis ranges are served (HTTP 200): Big Shoulders `opsz 10..72, wght 100..900`; Instrument Sans `wdth 75..100, wght 400..700`; Archivo `wdth 62..125, wght 100..900`; Anybody `wdth 50..150, wght 100..900`; Bricolage Grotesque `opsz 12..96, wdth 75..100, wght 200..800`: https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900 (same pattern for the others). Whether the `@expo-google-fonts` packages in L-02 ship the variable files was not checked.

### Could not open, so not verified

| What | Result | Effect on this document |
|---|---|---|
| Sofascore, "How Sofascore's Attack Momentum Changed Sport Analysis" | 403 | Momentum graph described from a search summary only (1.3 item 6) |
| Playtomic home page | 403 | Only its Trustpilot reviews were read [21] |
| Swish Tournaments home page | 403 | No Swish patterns are cited |
| Rankedin home page | Page returned no text | No Rankedin patterns are cited |
| KheloMore home page | Page returned no text | No KheloMore patterns are cited |
| UTR Sports "How UTR works" and its support article on lineups | Truncated; login wall | UTR points marked not verified (1.5 item 2, 1.8 item 2) |
| USTA team tool | Not opened | Marked not verified (1.8 item 5) |
| YourStory article on Picklebay | 403 | Khel Now article used instead [20] |
| Kimola report on Playo reviews | 410 | Playo complaints marked not verified |
| TechRadar interview on Apple Sports | Body truncated | Not used |
| exchange4media on ESPNcricinfo's lite web app | 403 | No Cricbuzz or ESPNcricinfo patterns are cited |
| PodPlay help article on DUPR reliability | Redirected to the docs root | Not used |
| Tournament Software, Global Sports Pickleball, World Pickleball League | Searches returned no first-party page on their products | Not covered |
| App Store and Google Play review pages for Flashscore, FotMob and DUPR | Seen only as search summaries | Marked not verified in section 2 |
| "Sports brutalism" trend page and ScoreVision trends post | Seen only as search summaries | Marked not verified (5.5) |
| Reddit and other forums | Not opened | Complaints rest on Trustpilot, help docs and design critiques |
| Instagram, X, YouTube | Not read, by instruction | None |
