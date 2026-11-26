# Prototype screens: index

**236 states, 1416 screenshot files** (landing 1, hub 100, organiser 119, referee 16). Each state has 6 files: 3 widths x light and dark.

Source: `reference/prototype/` (hub = public and player view, organiser = organiser and referee view, landing = role picker at the prototype root).

## How the pictures were taken

- Script: `scripts/reference/capture-prototype.mjs` (Playwright + Chromium, deviceScaleFactor 1). Re-run it to regenerate every file and this index.
- Each state is captured at 390x844, 768x1024 and 1440x900, in light and dark: `<view>/<slug>__<width>-<light|dark>.png`.
- Dark mode in the prototype is `@media (prefers-color-scheme: dark)` (a `data-theme="light|dark"` attribute on `<html>` can force either, but nothing in the prototype sets it). The script switches the emulated colour scheme.
- The prototype is loaded with its own `?still=1` flag (no splash, no random live-score ticker) so pictures are repeatable. The splash is captured separately with `?splash=1`.
- Mode **page**: full page. The viewport is grown to the document height, so the fixed bottom tab bar (390 and 768) appears once at the bottom of the picture. In a real 844 px tall phone it stays pinned to the bottom of the screen while the page scrolls under it.
- Mode **sheet**, **scorer**, **splash**: fixed overlays, so the picture is the viewport. A bottom sheet taller than 88% of the viewport scrolls inside itself in the prototype; for those the viewport was grown just enough to show the whole sheet.
- Toasts dismiss themselves after 2.6 s. Slugs ending in `-toast` hold the toast on screen; every other state is captured after the toast has gone.
- State lives in memory only. A reload resets logins, entries, follows, draws and wizard progress, so every state is reached from a fresh load by the click path in the table. Where the table gives a hash route, the script jumps there by changing the hash inside the loaded document (same result as the click path).

## Not reachable, or reachable only by URL

- **Team owner view**: the walkthrough (pp. 24-25) and the copy mention a "team owner app", but the prototype contains no owner view or route. Nothing to capture.
- **Practice mode** and the five other sports: "Coming soon" cards with no destination.
- **Card and Net banking** in the Razorpay sheet: all three rows do the same thing as UPI (instant success). There is no failure, pending or cancelled payment state.
- **Completed match control** (`organiser/#/cm/m091`): no link leads to a completed match from Today; captured by URL. It becomes reachable by click only after a walkover or a confirmed result.
- **Match-centre tabs on an upcoming match**: `?tab=card` or `?tab=watch` on an upcoming match shows the same "Starts at" message and no tab bar, so there is one state per upcoming match.
- **Standings and Bracket on the two completed tournaments** render the Kolkata Open's hard-coded group table and bracket (including its live matches); captured as they appear.
- **Referee after closing the scorer**: the close button sends a referee back to the login gate (captured as `referee/score-m103--confirmed-back-to-login-toast`). A referee has no other screen.
- **Entry for a tournament without open entries** (`hub/#/enter/kol26`): reachable only by typing the URL; fee renders as "₹NaN". Not captured.
- **Unknown routes** fall back to Home (hub) or Today (organiser); unknown ids fall back to the first tournament, match or player. Not captured.

## What a full-page picture cannot show

- Horizontal rails (On court now, Tournaments, Champions, Top players on Home; Courts on Today; the bracket; the tab strip on narrow screens) scroll sideways. The pictures show the first screenful; the 1440 picture shows the most.
- Motion: the hero ball flight, the pulsing Live dot, the sheet slide-up, the score flash when the live ticker adds a rally, the ball on the Watch tab. Pictures show the resting state.

## Prototype rendering defects (captured as they render; do not copy)

- `hub/#/pickleball`: the chevron on the Tournaments card has no size and draws as a huge diagonal bar.
- Secondary buttons (`.btn.sec`: Back, Log out, Add your own question, Preview the form, Go to my entries, Unfollow) share a class name with page sections and pick up their top padding, so the label sits low in the pill.
- `hub/#/t/<id>?tab=bracket`: the fourth quarter-final card is clipped at the bottom.
- Tournament admin Registration tab: the tag reads "Entries closed" for Diwali Doubles Bash and Flexon Team League while their entries are open (it only reads "Entries open" for a tournament published in the same session).

## Behaviour that is simulated (a toast or a hard-coded value, nothing behind it)

Hub
- Follow (match) and Follow tournament: remembered in memory and confirmed by a toast; no alert is ever created. The Alerts list is three fixed rows with a read flag.
- Watch tab: no video. Pressing play shows a ball moving over a court drawing.
- Entry flow: no field validation on details or partner; any six digits verify; every Razorpay row succeeds at once; the ticket is always #FX-2471 "by UPI"; "places taken" numbers are fixed; date of birth, T-shirt, gender, DUPR and "Find me a partner" are not stored. The step counter is global, so leaving mid-way and entering another tournament resumes at the same step.
- Player log in: the number or email is not used; WhatsApp / SMS is cosmetic; Me always shows Aarav Sen unless the entry form was filled; "My player profile" always opens Aarav Sen.
- Player profile: last 5 matches and the round reached are derived from the player id, not from results.
- Standings, Bracket and tomorrow's schedule are fixed content, the same for every tournament. The Home hero and the Matches badge "3" are fixed.
- Live scores: with the ticker on, a random rally is added to courts 2 and 3 every 5.2 s.

Organiser and referee
- Organiser login accepts any email and any six digits; the name "S. Mukherjee" is fixed. Referee login accepts any four digits; the court needs a live match.
- Today: "of 42", "Next start 12:30 PM", "On time" and "stream on" are fixed.
- Match control: Correct the result is a toast only. Move changes the time and court in memory and always shows the team-lineup warning, league or not. Walkover records 11-0, 11-0.
- Scorer: Timeout is a toast with no timer; Online / Offline is a manual switch, not real connectivity; the queue and "Synced" note are counters.
- Entries: Collected, Razorpay fees and the places-taken bars are fixed; Approve, Reject and Refund edit in-memory lists.
- Setup: New PIN, Save links and Save (login codes) are toasts only; Payments is static text.
- Tournament admin: Save changes and Copy entry link are toasts only; Edit entry Save is a toast and the sheet stays open; every category lists the same 18 pairs; Add entry adds to that one shared list; the Access switch is a toast; the draft-schedule Move is a toast; the schedule builder shows the first 12 slots of one category; live and past tournaments all show the Kolkata Open's draw; past tournaments have an empty schedule; a league draw lists doubles pairs instead of teams.
- New tournament: "Pick from a list" has no way to enter options; Publish adds the tournament to the organiser lists for this page load only (the hub never sees it).

## States

| View | Hash route | State | How it is reached | Mode | Slug |
|---|---|---|---|---|---|
| landing | `/index.html` | Role picker: Player, Admin / Organiser, Referee cards | Open the prototype root | page | `index` |
| hub | `hub/#/home` | Splash (blue, ball, FLEXON VENTURES, progress bar). Shows for 1.7 s on every load, tap dismisses | Open the hub; pinned with ?splash=1 | splash | `splash` |
| hub | `hub/#/home` | Home, logged out: hero, On court now rail, Tournaments, Champions, Top players | Open the hub, wait for the splash | page | `home` |
| hub | `hub/#/home` | Home, logged in: only change is the last tab reads "Me" | Log in as a player, tap Home | page | `home--logged-in` |
| hub | `hub/#/matches?s=live` | Matches, Live (3) segment | Matches tab | page | `matches--live` |
| hub | `hub/#/matches?s=up` | Matches, Upcoming segment | Matches tab → Upcoming | page | `matches--upcoming` |
| hub | `hub/#/matches?s=done` | Matches, Results segment | Matches tab → Results | page | `matches--results` |
| hub | `hub/#/match/m101?tab=live` | Match centre, live doubles, side-out, game 2: Live tab | Matches → Live → the Court 1 match | page | `match-m101--live` |
| hub | `hub/#/match/m101?tab=card` | Match centre, live doubles, side-out, game 2: Scorecard tab | Matches → Live → the Court 1 match → Scorecard | page | `match-m101--scorecard` |
| hub | `hub/#/match/m101?tab=watch` | Match centre, live doubles, side-out, game 2: Watch tab | Matches → Live → the Court 1 match → Watch | page | `match-m101--watch` |
| hub | `hub/#/match/m103?tab=live` | Match centre, live singles, rally scoring: Live tab | Matches → Live → the Court 3 match | page | `match-m103--live` |
| hub | `hub/#/match/m103?tab=card` | Match centre, live singles, rally scoring: Scorecard tab | Matches → Live → the Court 3 match → Scorecard | page | `match-m103--scorecard` |
| hub | `hub/#/match/m103?tab=watch` | Match centre, live singles, rally scoring: Watch tab | Matches → Live → the Court 3 match → Watch | page | `match-m103--watch` |
| hub | `hub/#/match/m102` | Match centre, live doubles in game 1: Live tab | Matches → Live → the Court 2 match | page | `match-m102--live` |
| hub | `hub/#/match/m101?tab=watch` | Watch tab after pressing play: play button hidden, a ball animates over the court art | Match m101 → Watch → tap the stream | page | `match-m101--watch-playing` |
| hub | `hub/#/match/m101` | Live match after Follow: button reads "Following", toast confirms | Match m101 → Follow | page | `match-m101--following-toast` |
| hub | `hub/#/match/m105` | Match centre, upcoming doubles: dashes for the score, no tabs, "Starts at" message | Matches → Upcoming → the 1:15 PM Court 1 match | page | `match-m105` |
| hub | `hub/#/match/m105` | Upcoming match, followed (button state "Following") | Match m105 → Follow | page | `match-m105--following` |
| hub | `hub/#/match/m107` | Match centre, upcoming singles | Matches → Upcoming → the 2:00 PM Court 3 match | page | `match-m107` |
| hub | `hub/#/match/m091?tab=live` | Match centre, completed doubles (3 games): Live tab | Matches → Results → the Court 1 result | page | `match-m091--live` |
| hub | `hub/#/match/m091?tab=card` | Match centre, completed doubles (3 games): Scorecard tab | Matches → Results → the Court 1 result → Scorecard | page | `match-m091--scorecard` |
| hub | `hub/#/match/m091?tab=watch` | Match centre, completed doubles (3 games): Watch tab | Matches → Results → the Court 1 result → Watch | page | `match-m091--watch` |
| hub | `hub/#/match/m093?tab=card` | Match centre, completed singles (1 game to 15): Scorecard tab | Matches → Results → the Court 3 result → Scorecard | page | `match-m093--scorecard` |
| hub | `hub/#/sports` | Sports grid: Pickleball live, five sports "Coming soon" | Events tab | page | `sports` |
| hub | `hub/#/pickleball` | Pickleball: Tournaments card, Practice mode "Coming soon" | Events → Pickleball | page | `pickleball` |
| hub | `hub/#/formats` | Choose a format: Singles, Doubles, League, "See all tournaments" | Events → Pickleball → Tournaments | page | `formats` |
| hub | `hub/#/tournaments?s=up` | Tournaments list: Upcoming segment, All chip | Events → Pickleball → Tournaments → See all tournaments | page | `tournaments--upcoming-all` |
| hub | `hub/#/tournaments?s=up&f=singles` | Tournaments list: Upcoming segment, singles chip (empty state) | Events → Pickleball → Tournaments → Singles | page | `tournaments--upcoming-singles` |
| hub | `hub/#/tournaments?s=up&f=doubles` | Tournaments list: Upcoming segment, doubles chip | Events → Pickleball → Tournaments → Doubles | page | `tournaments--upcoming-doubles` |
| hub | `hub/#/tournaments?s=up&f=league` | Tournaments list: Upcoming segment, league chip | Events → Pickleball → Tournaments → League | page | `tournaments--upcoming-league` |
| hub | `hub/#/tournaments?s=live` | Tournaments list: Live segment, All chip | Events → Pickleball → Tournaments → See all tournaments → Live | page | `tournaments--live-all` |
| hub | `hub/#/tournaments?s=live&f=singles` | Tournaments list: Live segment, singles chip | Events → Pickleball → Tournaments → Singles → Live | page | `tournaments--live-singles` |
| hub | `hub/#/tournaments?s=live&f=doubles` | Tournaments list: Live segment, doubles chip | Events → Pickleball → Tournaments → Doubles → Live | page | `tournaments--live-doubles` |
| hub | `hub/#/tournaments?s=live&f=league` | Tournaments list: Live segment, league chip (empty state) | Events → Pickleball → Tournaments → League → Live | page | `tournaments--live-league` |
| hub | `hub/#/tournaments?s=done` | Tournaments list: Past segment, All chip | Events → Pickleball → Tournaments → See all tournaments → Past | page | `tournaments--past-all` |
| hub | `hub/#/tournaments?s=done&f=singles` | Tournaments list: Past segment, singles chip | Events → Pickleball → Tournaments → Singles → Past | page | `tournaments--past-singles` |
| hub | `hub/#/tournaments?s=done&f=doubles` | Tournaments list: Past segment, doubles chip | Events → Pickleball → Tournaments → Doubles → Past | page | `tournaments--past-doubles` |
| hub | `hub/#/tournaments?s=done&f=league` | Tournaments list: Past segment, league chip (empty state) | Events → Pickleball → Tournaments → League → Past | page | `tournaments--past-league` |
| hub | `hub/#/t/kol26?tab=overview` | Tournament page, Kolkata Open (live): Overview tab | Tournament tile → Overview | page | `t-kol26--overview` |
| hub | `hub/#/t/kol26?tab=schedule` | Tournament page, Kolkata Open (live): Schedule tab | Tournament tile → Schedule | page | `t-kol26--schedule` |
| hub | `hub/#/t/kol26?tab=table` | Tournament page, Kolkata Open (live): Standings tab | Tournament tile → Standings | page | `t-kol26--standings` |
| hub | `hub/#/t/kol26?tab=bracket` | Tournament page, Kolkata Open (live): Bracket tab | Tournament tile → Bracket | page | `t-kol26--bracket` |
| hub | `hub/#/t/kol26?tab=rules` | Tournament page, Kolkata Open (live): Rules tab | Tournament tile → Rules | page | `t-kol26--rules` |
| hub | `hub/#/t/diwali?tab=overview` | Tournament page, Diwali Doubles Bash (upcoming, entries open): Overview tab | Tournament tile → Overview | page | `t-diwali--overview` |
| hub | `hub/#/t/diwali?tab=schedule` | Tournament page, Diwali Doubles Bash (upcoming, entries open): Schedule tab | Tournament tile → Schedule | page | `t-diwali--schedule` |
| hub | `hub/#/t/diwali?tab=rules` | Tournament page, Diwali Doubles Bash (upcoming, entries open): Rules tab | Tournament tile → Rules | page | `t-diwali--rules` |
| hub | `hub/#/t/league1?tab=overview` | Tournament page, Flexon Team League (upcoming league, entries open): Overview tab | Tournament tile → Overview | page | `t-league1--overview` |
| hub | `hub/#/t/league1?tab=schedule` | Tournament page, Flexon Team League (upcoming league, entries open): Schedule tab | Tournament tile → Schedule | page | `t-league1--schedule` |
| hub | `hub/#/t/league1?tab=rules` | Tournament page, Flexon Team League (upcoming league, entries open): Rules tab | Tournament tile → Rules | page | `t-league1--rules` |
| hub | `hub/#/t/summer?tab=overview` | Tournament page, Summer Slam (completed): Overview tab | Tournament tile → Overview | page | `t-summer--overview` |
| hub | `hub/#/t/summer?tab=schedule` | Tournament page, Summer Slam (completed): Schedule tab | Tournament tile → Schedule | page | `t-summer--schedule` |
| hub | `hub/#/t/summer?tab=table` | Tournament page, Summer Slam (completed): Standings tab | Tournament tile → Standings | page | `t-summer--standings` |
| hub | `hub/#/t/summer?tab=bracket` | Tournament page, Summer Slam (completed): Bracket tab | Tournament tile → Bracket | page | `t-summer--bracket` |
| hub | `hub/#/t/summer?tab=rules` | Tournament page, Summer Slam (completed): Rules tab | Tournament tile → Rules | page | `t-summer--rules` |
| hub | `hub/#/t/inv25?tab=overview` | Tournament page, Flexon Invitational (completed): Overview tab | Tournament tile → Overview | page | `t-inv25--overview` |
| hub | `hub/#/t/inv25?tab=schedule` | Tournament page, Flexon Invitational (completed): Schedule tab | Tournament tile → Schedule | page | `t-inv25--schedule` |
| hub | `hub/#/t/inv25?tab=table` | Tournament page, Flexon Invitational (completed): Standings tab | Tournament tile → Standings | page | `t-inv25--standings` |
| hub | `hub/#/t/inv25?tab=bracket` | Tournament page, Flexon Invitational (completed): Bracket tab | Tournament tile → Bracket | page | `t-inv25--bracket` |
| hub | `hub/#/t/inv25?tab=rules` | Tournament page, Flexon Invitational (completed): Rules tab | Tournament tile → Rules | page | `t-inv25--rules` |
| hub | `hub/#/t/diwali` | Follow sheet: Whole tournament + one checkbox per category, Save | Diwali Doubles Bash → Follow tournament | sheet | `t-diwali--follow-sheet` |
| hub | `hub/#/t/diwali` | Follow sheet with nothing ticked: toast "Pick at least one" | Follow tournament → untick Whole tournament → Save | sheet | `t-diwali--follow-sheet-pick-error-toast` |
| hub | `hub/#/t/diwali` | Tournament followed: button reads "Following", toast "Alerts show under the bell" | Follow tournament → Save | page | `t-diwali--following-toast` |
| hub | `hub/#/t/diwali` | Follow sheet reopened when already following: Unfollow + Save | Follow tournament → tick a category → Save → Following | sheet | `t-diwali--follow-sheet-following` |
| hub | `hub/#/t/kol26` | Follow sheet on the live tournament | Kolkata Open → Follow tournament | sheet | `t-kol26--follow-sheet` |
| hub | `hub/#/alerts` | Alerts: 2 unread (ball-yellow icon), 1 read, bell badge 2 | Bell in the app bar | page | `alerts` |
| hub | `hub/#/alerts` | Alerts after opening one: 1 unread, badge 1 | Bell → first alert → bell again | page | `alerts--one-read` |
| hub | `hub/#/alerts` | Alerts all read: bell badge hidden | Bell → open both unread alerts → bell | page | `alerts--all-read` |
| hub | `hub/#/enter/diwali` | Entry step 1 of 5, Category: radio list with places taken and fee | Diwali Doubles Bash → Enter | page | `enter-diwali--step1-category` |
| hub | `hub/#/enter/diwali` | Entry step 2, Your details: empty form | Diwali Doubles Bash → Enter → Continue | page | `enter-diwali--step2-details` |
| hub | `hub/#/enter/diwali` | Entry step 2 filled in, Female selected | Diwali Doubles Bash → Enter → Continue → fill the form | page | `enter-diwali--step2-details-filled` |
| hub | `hub/#/enter/diwali` | Entry step 3, Verify mobile: six empty code boxes | Diwali Doubles Bash → Enter → … → Send code | page | `enter-diwali--step3-verify` |
| hub | `hub/#/enter/diwali` | Entry step 3, Verify pressed with an incomplete code: toast "Enter all 6 digits" | Diwali Doubles Bash → Enter → … → Send code → Verify | page | `enter-diwali--step3-verify-error-toast` |
| hub | `hub/#/enter/diwali` | Entry step 3 with the code filled | Diwali Doubles Bash → Enter → … → Paste code from message | page | `enter-diwali--step3-verify-code-pasted` |
| hub | `hub/#/enter/diwali` | Entry step 4, Partner: name, mobile, "Find me a partner instead" | Diwali Doubles Bash → Enter → … → Verify | page | `enter-diwali--step4-partner` |
| hub | `hub/#/enter/diwali` | Entry step 4 with "Find me a partner instead" ticked | Diwali Doubles Bash → Enter → … → tick Find me a partner | page | `enter-diwali--step4-partner-find-me-one` |
| hub | `hub/#/enter/diwali` | Entry step 5, Pay: summary, rules checkbox, Razorpay note, Pay button | Diwali Doubles Bash → Enter → … → Continue | page | `enter-diwali--step5-pay` |
| hub | `hub/#/enter/diwali` | Entry step 5, Pay pressed without accepting: toast "Tick the box to accept the rules" | Diwali Doubles Bash → Enter → … → Pay | page | `enter-diwali--step5-pay-accept-error-toast` |
| hub | `hub/#/enter/diwali` | Entry step 5 with the rules box ticked | Diwali Doubles Bash → Enter → … → tick the box | page | `enter-diwali--step5-pay-accepted` |
| hub | `hub/#/enter/diwali` | Razorpay sheet: Flexon Ventures, amount, UPI / Card / Net banking rows | Diwali Doubles Bash → Enter → … → tick the box → Pay | sheet | `enter-diwali--step5-razorpay-sheet` |
| hub | `hub/#/enter/diwali` | Entry confirmed: tick, "You're in", ticket #FX-2471, Go to my entries | Diwali Doubles Bash → Enter → … → Pay → UPI | page | `enter-diwali--confirmed` |
| hub | `hub/#/enter/diwali` | Entry confirmed with the "Payment successful" toast | Diwali Doubles Bash → Enter → … → Pay → UPI | page | `enter-diwali--confirmed-toast` |
| hub | `hub/#/enter/league1` | League entry step 1: single category "Teams of 8 players" | Flexon Team League → Enter | page | `enter-league1--step1-category` |
| hub | `hub/#/enter/league1` | League entry step 4, Team: team name and squad size (replaces Partner) | Flexon Team League → Enter → … → Verify | page | `enter-league1--step4-team` |
| hub | `hub/#/enter/league1` | League entry step 5, Pay ₹9,600 | Flexon Team League → Enter → … → Continue | page | `enter-league1--step5-pay` |
| hub | `hub/#/enter/league1` | Razorpay sheet for the team fee | Flexon Team League → Enter → … → tick the box → Pay | sheet | `enter-league1--step5-razorpay-sheet` |
| hub | `hub/#/enter/league1` | League entry confirmed ticket | Flexon Team League → Enter → … → Pay → UPI | page | `enter-league1--confirmed` |
| hub | `hub/#/players` | Players list with search, sorted by win rate | Players tab | page | `players` |
| hub | `hub/#/players` | Players search filtered by area ("salt") | Players → type "salt" | page | `players--search-salt` |
| hub | `hub/#/players` | Players search, empty state | Players → type "zzz" | page | `players--search-no-match` |
| hub | `hub/#/p/as` | Player profile, on court now banner, stats, last 5, tournaments played | Players → Aarav Sen | page | `p-as` |
| hub | `hub/#/p/nb` | Player profile, not playing, with a Champion row | Players → Neel Banerjee | page | `p-nb` |
| hub | `hub/#/me` | Log in, logged out: role picker (Player, Organiser or referee) | Log in tab | page | `me--role-picker` |
| hub | `hub/#/me` | Player log in, Mobile segment: number, send by WhatsApp or SMS | Log in tab → Player | page | `me--player-login-mobile` |
| hub | `hub/#/me` | Player log in, Mobile with SMS selected | Log in tab → Player → SMS | page | `me--player-login-mobile-sms` |
| hub | `hub/#/me` | Player log in, Email segment | Log in tab → Player → Email | page | `me--player-login-email` |
| hub | `hub/#/me` | Player log in, code step: six empty boxes | Log in tab → Player → Send code | page | `me--player-login-code` |
| hub | `hub/#/me` | Player log in, Log in pressed with an incomplete code: toast | Log in tab → Player → Send code → Log in | page | `me--player-login-code-error-toast` |
| hub | `hub/#/me` | Player log in, code filled | Log in tab → Player → Send code → Paste code from message | page | `me--player-login-code-pasted` |
| hub | `hub/#/me` | Me, logged in with nothing yet: profile row, empty My entries and Following, Log out | Log in tab → Player → Send code → Paste code → Log in | page | `me--logged-in-empty` |
| hub | `hub/#/me` | Me straight after logging in, with the "Logged in" toast | Log in tab → Player → Send code → Paste code → Log in | page | `me--logged-in-toast` |
| hub | `hub/#/me` | Me with a confirmed entry and two followed matches (one live, one upcoming) | Complete the Diwali entry, follow m101 and m105, tap Me | page | `me--logged-in-with-entry-and-following` |
| organiser | `organiser/#/today` | Login gate, Organiser segment: work email, Send login code | Open the organiser view (any route while logged out) | page | `login--organiser` |
| organiser | `organiser/#/today` | Login gate, Organiser code step: six empty boxes | Send login code | page | `login--organiser-code` |
| organiser | `organiser/#/today` | Login gate, Log in pressed with an incomplete code: toast | Send login code → Log in | page | `login--organiser-code-error-toast` |
| organiser | `organiser/#/today` | Login gate, code filled | Send login code → Paste code from message | page | `login--organiser-code-pasted` |
| organiser | `organiser/#/today` | Today: KPIs, courts rail (3 live, court 4 next), Later today | Log in as organiser | page | `today` |
| organiser | `organiser/#/today` | Today after starting the court 4 match: 4 of 4 on court | Today → Start on Court 4 → close scoring → Today | page | `today--court4-live` |
| organiser | `organiser/#/cm/m101` | Match control, live match: scoreboard, status strip, Score / Move / Walkover | Today → Manage on Court 1 | page | `cm-m101` |
| organiser | `organiser/#/cm/m105` | Match control, upcoming match: Start match and score / Move / Walkover | Today → Later today → the 1:15 PM match | page | `cm-m105` |
| organiser | `organiser/#/cm/m091` | Match control, completed match: locked, Correct the result | Reached by URL only (no link from Today to a completed match) | page | `cm-m091` |
| organiser | `organiser/#/cm/m091` | Correct the result: only a toast "Correction opened. Every change is logged." | cm/m091 → Correct the result | page | `cm-m091--correct-toast` |
| organiser | `organiser/#/cm/m105` | Move match sheet: new time, court, lineup-window warning, Move and tell everyone | cm/m105 → Move match | sheet | `cm-m105--move-sheet` |
| organiser | `organiser/#/cm/m105` | Move match sheet with 1:00 PM and Court 3 picked: warning text recalculated | Move match → New time 1:00 PM → Court 3 | sheet | `cm-m105--move-sheet-1pm-court3` |
| organiser | `organiser/#/cm/m105` | After moving: header shows the new time, toast "Moved. Everyone affected has been told." | Move match → Move and tell everyone | page | `cm-m105--moved-toast` |
| organiser | `organiser/#/cm/m105` | Award walkover sheet: pick the winning side | cm/m105 → Award walkover | sheet | `cm-m105--walkover-sheet` |
| organiser | `organiser/#/cm/m105` | After a walkover: match completed 2–0 (11–0, 11–0), locked, toast | Award walkover → first team | page | `cm-m105--walkover-recorded-toast` |
| organiser | `organiser/#/cm/m104` | Match control for a match just started from Today (live, 0–0) | Today → Start on Court 4 → close scoring | page | `cm-m104--live-just-started` |
| organiser | `organiser/#/cm/m103` | Back on match control after confirming a result in the scorer: completed, toast "Result confirmed. Standings updated." | cm/m103 → Score this match → play to the end → Confirm result | page | `cm-m103--result-confirmed-toast` |
| organiser | `organiser/#/score/m101` | Scorer opened by the organiser (same screen as the referee; close returns to match control) | cm/m101 → Score this match | scorer | `score-m101` |
| organiser | `organiser/#/score/m104` | Scorer for a match just started: 0–0–2 | Today → Start on Court 4 | scorer | `score-m104--just-started` |
| organiser | `organiser/#/tournaments?s=live` | Tournaments list, Live segment: tiles with step progress, New button | Tournaments tab | page | `tournaments--live` |
| organiser | `organiser/#/tournaments?s=up` | Tournaments list, Upcoming segment: tiles with step progress, New button | Tournaments tab → Upcoming | page | `tournaments--upcoming` |
| organiser | `organiser/#/tournaments?s=done` | Tournaments list, Past segment: tiles with step progress, New button | Tournaments tab → Past | page | `tournaments--past` |
| organiser | `organiser/#/at/kol26?tab=overview` | Tournament admin, Kolkata Open (live): Overview tab | Tournaments → tile → Overview | page | `at-kol26--overview` |
| organiser | `organiser/#/at/kol26?tab=reg` | Tournament admin, Kolkata Open (live): Registration tab | Tournaments → tile → Registration | page | `at-kol26--registration` |
| organiser | `organiser/#/at/kol26?tab=players` | Tournament admin, Kolkata Open (live): Players tab | Tournaments → tile → Players | page | `at-kol26--players` |
| organiser | `organiser/#/at/kol26?tab=draw` | Tournament admin, Kolkata Open (live): Draw tab | Tournaments → tile → Draw | page | `at-kol26--draw` |
| organiser | `organiser/#/at/kol26?tab=schedule` | Tournament admin, Kolkata Open (live): Schedule tab | Tournaments → tile → Schedule | page | `at-kol26--schedule` |
| organiser | `organiser/#/at/diwali?tab=overview` | Tournament admin, Diwali Doubles Bash (upcoming, entries open): Overview tab | Tournaments → tile → Overview | page | `at-diwali--overview` |
| organiser | `organiser/#/at/diwali?tab=reg` | Tournament admin, Diwali Doubles Bash (upcoming, entries open): Registration tab | Tournaments → tile → Registration | page | `at-diwali--registration` |
| organiser | `organiser/#/at/diwali?tab=players` | Tournament admin, Diwali Doubles Bash (upcoming, entries open): Players tab | Tournaments → tile → Players | page | `at-diwali--players` |
| organiser | `organiser/#/at/diwali?tab=draw` | Tournament admin, Diwali Doubles Bash (upcoming, entries open): Draw tab | Tournaments → tile → Draw | page | `at-diwali--draw` |
| organiser | `organiser/#/at/diwali?tab=schedule` | Tournament admin, Diwali Doubles Bash (upcoming, entries open): Schedule tab | Tournaments → tile → Schedule | page | `at-diwali--schedule` |
| organiser | `organiser/#/at/league1?tab=overview` | Tournament admin, Flexon Team League (upcoming league, entries open): Overview tab | Tournaments → tile → Overview | page | `at-league1--overview` |
| organiser | `organiser/#/at/league1?tab=reg` | Tournament admin, Flexon Team League (upcoming league, entries open): Registration tab | Tournaments → tile → Registration | page | `at-league1--registration` |
| organiser | `organiser/#/at/league1?tab=players` | Tournament admin, Flexon Team League (upcoming league, entries open): Teams tab | Tournaments → tile → Teams | page | `at-league1--teams` |
| organiser | `organiser/#/at/league1?tab=draw` | Tournament admin, Flexon Team League (upcoming league, entries open): Draw tab | Tournaments → tile → Draw | page | `at-league1--draw` |
| organiser | `organiser/#/at/league1?tab=schedule` | Tournament admin, Flexon Team League (upcoming league, entries open): Schedule tab | Tournaments → tile → Schedule | page | `at-league1--schedule` |
| organiser | `organiser/#/at/summer?tab=overview` | Tournament admin, Summer Slam (completed): Overview tab | Tournaments → tile → Overview | page | `at-summer--overview` |
| organiser | `organiser/#/at/summer?tab=reg` | Tournament admin, Summer Slam (completed): Registration tab | Tournaments → tile → Registration | page | `at-summer--registration` |
| organiser | `organiser/#/at/summer?tab=players` | Tournament admin, Summer Slam (completed): Players tab | Tournaments → tile → Players | page | `at-summer--players` |
| organiser | `organiser/#/at/summer?tab=draw` | Tournament admin, Summer Slam (completed): Draw tab | Tournaments → tile → Draw | page | `at-summer--draw` |
| organiser | `organiser/#/at/summer?tab=schedule` | Tournament admin, Summer Slam (completed): Schedule tab | Tournaments → tile → Schedule | page | `at-summer--schedule` |
| organiser | `organiser/#/at/inv25?tab=overview` | Tournament admin, Flexon Invitational (completed): Overview tab | Tournaments → tile → Overview | page | `at-inv25--overview` |
| organiser | `organiser/#/at/inv25?tab=reg` | Tournament admin, Flexon Invitational (completed): Registration tab | Tournaments → tile → Registration | page | `at-inv25--registration` |
| organiser | `organiser/#/at/inv25?tab=players` | Tournament admin, Flexon Invitational (completed): Players tab | Tournaments → tile → Players | page | `at-inv25--players` |
| organiser | `organiser/#/at/inv25?tab=draw` | Tournament admin, Flexon Invitational (completed): Draw tab | Tournaments → tile → Draw | page | `at-inv25--draw` |
| organiser | `organiser/#/at/inv25?tab=schedule` | Tournament admin, Flexon Invitational (completed): Schedule tab | Tournaments → tile → Schedule | page | `at-inv25--schedule` |
| organiser | `organiser/#/at/diwali?tab=reg` | Entry form preview sheet (what a player sees) | Tournaments → Upcoming → Diwali Doubles Bash → Registration → Preview form | sheet | `at-diwali--registration-preview-sheet` |
| organiser | `organiser/#/at/diwali?tab=reg` | Your own question sheet: question, answer type | Tournaments → Upcoming → Diwali Doubles Bash → Registration → Add your own question | sheet | `at-diwali--registration-own-question-sheet` |
| organiser | `organiser/#/at/diwali?tab=reg` | Registration tab with a second custom question added | Tournaments → Upcoming → Diwali Doubles Bash → Registration → Add your own question → type → Add question | page | `at-diwali--registration-question-added` |
| organiser | `organiser/#/at/diwali?tab=reg` | Registration tab, close date before open date: inline error | Tournaments → Upcoming → Diwali Doubles Bash → Registration → set Entries close to 20 Sep | page | `at-diwali--registration-date-error` |
| organiser | `organiser/#/at/diwali?tab=reg` | Registration tab after Save changes: toast only | Tournaments → Upcoming → Diwali Doubles Bash → Registration → Save changes | page | `at-diwali--registration-saved-toast` |
| organiser | `organiser/#/at/diwali?tab=players` | Players tab, second category chip selected | Tournaments → Upcoming → Diwali Doubles Bash → Players → Women's doubles 3.5 | page | `at-diwali--players-category-2` |
| organiser | `organiser/#/at/diwali?tab=players` | Add an entry sheet: category, two players, Paid at the desk | Tournaments → Upcoming → Diwali Doubles Bash → Players → Add entry | sheet | `at-diwali--players-add-entry-sheet` |
| organiser | `organiser/#/at/diwali?tab=players` | Players tab after adding a desk entry: 19 entries, toast | Tournaments → Upcoming → Diwali Doubles Bash → Players → Add entry → fill → Add entry | page | `at-diwali--players-entry-added-toast` |
| organiser | `organiser/#/at/diwali?tab=players` | Edit entry sheet: change partner, status | Tournaments → Upcoming → Diwali Doubles Bash → Players → Edit on an entry | sheet | `at-diwali--players-edit-entry-sheet` |
| organiser | `organiser/#/at/diwali?tab=overview` | Overview after Close entries: step 4 "Make the draw" is current with Open draw, toast | Tournaments → Upcoming → Diwali Doubles Bash → Close entries | page | `at-diwali--overview-entries-closed-toast` |
| organiser | `organiser/#/at/diwali?tab=draw` | Draw tab once entries are closed: Groups, Go through, Generate draw | Tournaments → Upcoming → Diwali Doubles Bash → Close entries → Draw | page | `at-diwali--draw-setup` |
| organiser | `organiser/#/at/diwali?tab=draw` | Draw generated, 2 groups: group cards, Generate again, Edit matchups, Confirm draw | Tournaments → Upcoming → Diwali Doubles Bash → Close entries → Draw → Generate draw | page | `at-diwali--draw-generated` |
| organiser | `organiser/#/at/diwali?tab=draw` | Draw generated with the toast "Draw made. Seeds are spread across groups." | Tournaments → Upcoming → Diwali Doubles Bash → Close entries → Draw → Generate draw | page | `at-diwali--draw-generated-toast` |
| organiser | `organiser/#/at/diwali?tab=draw` | Draw generated with 4 groups | Tournaments → Upcoming → Diwali Doubles Bash → Close entries → Draw → 4 groups → Generate draw | page | `at-diwali--draw-generated-4-groups` |
| organiser | `organiser/#/at/diwali?tab=draw` | Draw in edit-matchups mode: hint, entries become tappable, button reads "Done editing" | … → Generate draw → Edit matchups | page | `at-diwali--draw-edit-matchups` |
| organiser | `organiser/#/at/diwali?tab=draw` | Edit matchups with one entry selected | … → Edit matchups → tap an entry | page | `at-diwali--draw-edit-matchups-one-selected` |
| organiser | `organiser/#/at/diwali?tab=draw` | Edit matchups after swapping two entries: toast "Swapped" | … → Edit matchups → tap an entry → tap another | page | `at-diwali--draw-edit-matchups-swapped-toast` |
| organiser | `organiser/#/at/diwali?tab=schedule` | Schedule tab after confirming the draw: first match, match length, first 12 slots, Publish schedule | … → Generate draw → Confirm draw | page | `at-diwali--schedule-builder` |
| organiser | `organiser/#/at/diwali?tab=schedule` | Schedule builder with the toast "Draw confirmed. Next: the schedule." | … → Generate draw → Confirm draw | page | `at-diwali--schedule-builder-toast` |
| organiser | `organiser/#/at/diwali?tab=schedule` | Schedule builder recalculated for a 10:00 AM start and 40-minute matches | … → Confirm draw → First match 10:00 AM → Match length 40 minutes | page | `at-diwali--schedule-builder-10am-40min` |
| organiser | `organiser/#/at/diwali?tab=schedule` | Move on a draft slot: only a toast "Drag to another slot in the full schedule" | … → Confirm draw → Move on a slot | page | `at-diwali--schedule-slot-move-toast` |
| organiser | `organiser/#/at/diwali?tab=draw` | Draw tab after confirming: "Draw confirmed" note, groups read-only | … → Confirm draw → Draw | page | `at-diwali--draw-confirmed` |
| organiser | `organiser/#/at/diwali?tab=schedule` | Schedule published: button disabled "Schedule published", toast | … → Confirm draw → Publish schedule | page | `at-diwali--schedule-published-toast` |
| organiser | `organiser/#/at/diwali?tab=overview` | Overview once the schedule is published: five steps ticked, "Results published" current | … → Publish schedule → Overview | page | `at-diwali--overview-schedule-published` |
| organiser | `organiser/#/at/kol26?tab=schedule` | Move match sheet opened from the published schedule | Tournaments → Kolkata Open → Schedule → Move | sheet | `at-kol26--schedule-move-sheet` |
| organiser | `organiser/#/at/league1?tab=players` | Assign owner sheet: name, mobile, Assign and send invite | Tournaments → Upcoming → Flexon Team League → Teams → Assign owner | sheet | `at-league1--teams-assign-owner-sheet` |
| organiser | `organiser/#/at/league1?tab=players` | Teams after assigning an owner: row shows the owner and an Access switch, toast | Tournaments → Upcoming → Flexon Team League → Teams → Assign owner → fill → Assign and send invite | page | `at-league1--teams-owner-assigned-toast` |
| organiser | `organiser/#/at/league1?tab=players` | Teams with one owner's Access switch turned off: toast "Owner access paused" | Tournaments → Upcoming → Flexon Team League → Teams → Access switch on the first team | page | `at-league1--teams-access-paused-toast` |
| organiser | `organiser/#/at/league1?tab=players` | Add a team sheet | Tournaments → Upcoming → Flexon Team League → Teams → Add team | sheet | `at-league1--teams-add-team-sheet` |
| organiser | `organiser/#/at/league1?tab=players` | Teams after adding a team: new row with Assign owner | Tournaments → Upcoming → Flexon Team League → Teams → Add team → type → Add team | page | `at-league1--teams-team-added` |
| organiser | `organiser/#/at/league1?tab=draw` | League draw generated (1 group). The prototype lists doubles pairs here, not team names | Flexon Team League → Draw → Close entries now → Generate draw | page | `at-league1--draw-generated` |
| organiser | `organiser/#/new` | Wizard step 1 of 6, Type: Singles, Doubles (selected), League | Tournaments → New | page | `new--step1-type` |
| organiser | `organiser/#/new` | Wizard step 1 with League selected | Tournaments → New → League | page | `new--step1-type-league` |
| organiser | `organiser/#/new` | Wizard step 2, Details: name, dates, venue, courts | Tournaments → New → Continue | page | `new--step2-details` |
| organiser | `organiser/#/new` | Wizard step 2, Continue with no name: inline error | Tournaments → New → Continue → Continue | page | `new--step2-details-name-error` |
| organiser | `organiser/#/new` | Wizard step 2 with the name typed | Tournaments → New → Continue → type a name | page | `new--step2-details-filled` |
| organiser | `organiser/#/new` | Wizard step 3, Categories (doubles): three rows with max pairs and fee, Add a category | Tournaments → New → … → Continue | page | `new--step3-categories` |
| organiser | `organiser/#/new` | Add a category sheet | Tournaments → New → … → Add a category | sheet | `new--step3-categories-add-sheet` |
| organiser | `organiser/#/new` | Wizard step 3 with a fourth category added | Tournaments → New → … → Add a category → type → Add | page | `new--step3-categories-added` |
| organiser | `organiser/#/new` | Wizard step 3 with every category unticked: inline error | Tournaments → New → … → untick all → Continue | page | `new--step3-categories-none-error` |
| organiser | `organiser/#/new` | Wizard step 3 for a singles tournament (max players) | Tournaments → New → Singles → … → Continue | page | `new--step3-categories-singles` |
| organiser | `organiser/#/new` | Wizard step 3 for a league: teams, fee per team, squad limits, matches in each tie | Tournaments → New → League → … → Continue | page | `new--step3-categories-league` |
| organiser | `organiser/#/new` | Wizard step 4, Format and scoring: Groups then KO (groups and top-N shown), side-out, to 11, best of 3 | Tournaments → New → … → Continue | page | `new--step4-format` |
| organiser | `organiser/#/new` | Wizard step 4 with Round robin: the groups row is hidden | Tournaments → New → … → Round robin | page | `new--step4-format-round-robin` |
| organiser | `organiser/#/new` | Wizard step 4 with Knockout, Rally, to 15, best of 1 | Tournaments → New → … → Knockout → Rally → 15 → 1 | page | `new--step4-format-rally-15-bo1` |
| organiser | `organiser/#/new` | Wizard step 4 for a league: Round robin / Round robin, then playoffs | Tournaments → New → League → … → Continue | page | `new--step4-format-league` |
| organiser | `organiser/#/new` | Wizard step 5, Registration form: field rules, Add your own question, entry controls, Preview the form | Tournaments → New → … → Continue | page | `new--step5-form` |
| organiser | `organiser/#/new` | Wizard step 5 for a league: team name, owner, player list fields; no partner option | Tournaments → New → League → … → Continue | page | `new--step5-form-league` |
| organiser | `organiser/#/new` | Your own question sheet from the wizard, "Pick from a list" selected | Tournaments → New → … → Add your own question → Pick from a list | sheet | `new--step5-form-own-question-sheet` |
| organiser | `organiser/#/new` | Wizard step 5 with a custom question row (Remove button) | Tournaments → New → … → Add your own question → type → Add question | page | `new--step5-form-question-added` |
| organiser | `organiser/#/new` | Entry form preview sheet from the wizard | Tournaments → New → … → Preview the form | sheet | `new--step5-form-preview-sheet` |
| organiser | `organiser/#/new` | Wizard step 5, close date before open date: inline error and a toast on Continue | Tournaments → New → … → set Entries close before Entries open → Continue | page | `new--step5-form-date-error-toast` |
| organiser | `organiser/#/new` | Wizard step 6, Review: summary with Edit links, Publish | Tournaments → New → … → Continue | page | `new--step6-review` |
| organiser | `organiser/#/new` | Wizard step 6 review for a league | Tournaments → New → League → … → Continue | page | `new--step6-review-league` |
| organiser | `organiser/#/at/t<timestamp>?tab=reg` | After Publish: lands on the new tournament's Registration tab, toast "Published. Entries open on 20 Oct" | Tournaments → New → … → Publish | page | `at-new--registration-after-publish-toast` |
| organiser | `organiser/#/at/t<timestamp>?tab=overview` | Overview of the newly published tournament: step 2 "Entries open" current | Tournaments → New → … → Publish → Overview | page | `at-new--overview-after-publish` |
| organiser | `organiser/#/tournaments?s=up` | Upcoming list with the newly published tournament tile | Tournaments → New → … → Publish → Tournaments → Upcoming | page | `tournaments--upcoming-after-publish` |
| organiser | `organiser/#/entries?s=review` | Entries: money facts, places-taken bars, To review (4) with Reject / Approve | Entries tab | page | `entries--review` |
| organiser | `organiser/#/entries?s=ok` | Entries, Confirmed segment | Entries → Confirmed | page | `entries--confirmed` |
| organiser | `organiser/#/entries?s=refund` | Entries, Refunds (1) segment with a Refund button | Entries → Refunds | page | `entries--refunds` |
| organiser | `organiser/#/entries?s=review` | After Approve: row removed, count and tab badge drop to 3, toast | Entries → Approve on the first row | page | `entries--review-approved-toast` |
| organiser | `organiser/#/entries?s=review` | After Reject: row removed, toast "Rejected. The player is told and refunded." | Entries → Reject on the first row | page | `entries--review-rejected-toast` |
| organiser | `organiser/#/entries?s=review` | To review empty: "All caught up.", tab badge hidden | Entries → approve or reject all four | page | `entries--review-empty` |
| organiser | `organiser/#/entries?s=refund` | After Refund: tag "Refunded", Refunded total ₹1,400, toast | Entries → Refunds → Refund | page | `entries--refunds-refunded-toast` |
| organiser | `organiser/#/setup` | Setup: four rows and Log out | Setup tab | page | `setup` |
| organiser | `organiser/#/courts` | Courts and referees: referee per court, masked PIN, New PIN | Setup → Courts and referees | page | `courts` |
| organiser | `organiser/#/courts` | New PIN: only a toast "New PIN sent to S. Ghosh by WhatsApp" | Setup → Courts and referees → New PIN | page | `courts--new-pin-toast` |
| organiser | `organiser/#/streams` | Live streams: a YouTube link field per court, Save links | Setup → Live streams | page | `streams` |
| organiser | `organiser/#/streams` | Save links: only a toast | Setup → Live streams → Save links | page | `streams--saved-toast` |
| organiser | `organiser/#/logins` | Login codes: Email, WhatsApp, SMS options with cost, Save | Setup → Login codes | page | `logins` |
| organiser | `organiser/#/logins` | Save: only a toast "Login options saved" | Setup → Login codes → Save | page | `logins--saved-toast` |
| organiser | `organiser/#/payments` | Payments: read-only Razorpay facts | Setup → Payments | page | `payments` |
| referee | `organiser/#/today` | Login gate, Referee segment: court chips, 4-digit PIN boxes, Start scoring | Organiser login → Referee | page | `login--referee` |
| referee | `organiser/#/today` | Referee login with Court 3 chosen and the PIN typed | Organiser login → Referee → Court 3 → type 4 digits | page | `login--referee-court3-pin-filled` |
| referee | `organiser/#/today` | Start scoring with no PIN: toast "Enter the 4-digit court PIN" | Organiser login → Referee → Start scoring | page | `login--referee-pin-error-toast` |
| referee | `organiser/#/today` | Court whose match has not been started: toast "Court 4 opens for scoring when the organiser starts the 12:30 PM match" | Organiser login → Referee → Court 4 → PIN → Start scoring | page | `login--referee-court4-not-started-toast` |
| referee | `organiser/#/score/m101` | Scorer as opened, doubles side-out, game 2: score call, two tap halves, serving outline, game dots, Undo / Timeout / Confirm (dimmed) | Organiser login → Referee → Court 1 → PIN → Start scoring | scorer | `score-m101--start` |
| referee | `organiser/#/score/m101` | Scorer after five rallies: score, server number and serving side updated | Organiser login → Referee → Court 1 → PIN → Start scoring → tap top, bottom, bottom, top, top | scorer | `score-m101--after-taps` |
| referee | `organiser/#/score/m101` | Undo: last rally removed, toast | Organiser login → Referee → Court 1 → PIN → Start scoring → tap a half → Undo | scorer | `score-m101--undo-toast` |
| referee | `organiser/#/score/m101` | Timeout: only a toast "Timeout started, 60 seconds" (no countdown) | Organiser login → Referee → Court 1 → PIN → Start scoring → Timeout | scorer | `score-m101--timeout-toast` |
| referee | `organiser/#/score/m101` | Confirm before the match is over: toast "Only confirm once the match is over" | Organiser login → Referee → Court 1 → PIN → Start scoring → Confirm | scorer | `score-m101--confirm-too-early-toast` |
| referee | `organiser/#/score/m101` | Scorer offline: pill reads "Offline", note "0 rallies saved on this phone" | Organiser login → Referee → Court 1 → PIN → Start scoring → tap the Online pill | scorer | `score-m101--offline` |
| referee | `organiser/#/score/m101` | Scorer offline with three rallies queued on the phone | Organiser login → Referee → Court 1 → PIN → Start scoring → Online pill → tap three rallies | scorer | `score-m101--offline-queued` |
| referee | `organiser/#/score/m101` | Back online: toast "Sent 3 saved rallies", note "Synced. Viewers see the latest score." | Organiser login → Referee → Court 1 → PIN → Start scoring → Online pill → three rallies → Offline pill | scorer | `score-m101--back-online-synced-toast` |
| referee | `organiser/#/score/m101` | Scorer at the end of a doubles match: call reads "Final", halves disabled, yellow Confirm result | Organiser login → Referee → Court 1 → PIN → Start scoring → tap the top half until the match ends | scorer | `score-m101--final-confirm` |
| referee | `organiser/#/score/m103` | Scorer for singles, rally scoring (two-number call, one game dot) | Organiser login → Referee → Court 3 → PIN → Start scoring | scorer | `score-m103--start` |
| referee | `organiser/#/score/m103` | Scorer at the end of a singles match: Final, Confirm result | Organiser login → Referee → Court 3 → PIN → Start scoring → tap the bottom half until the match ends | scorer | `score-m103--final-confirm` |
| referee | `organiser/#/today` | After Confirm result as a referee: toast, and the referee is returned to the login gate | Organiser login → Referee → Court 3 → PIN → Start scoring → play to the end → Confirm result | page | `score-m103--confirmed-back-to-login-toast` |
