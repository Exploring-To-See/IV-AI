# Category research for the four styles

Read on 29 Nov 2026 with a web fetcher and web search: public pages only, no logins, no cookies. Patterns were taken, not brands: no logo, name, colour set or layout is copied, and every style is built from FLEXON's own mark, its four businesses and its seed data. Where a page could not be read, it says so below. Nothing here is a claim about those products beyond what their public pages said on the day.

## Sources read, the pattern seen, and where it went

| # | Source (URL) | Pattern seen | Where it went |
|---|---|---|---|
| 1 | FotMob, https://www.fotmob.com/ | The matches view switches between Live, On TV and By time; followed teams and followed leagues come first, then top leagues, then all leagues. (The text capture showed no row layout, so nothing was taken about rows.) | Broadcast: a Live (3) / Today / Results switch on PLAY home, and matches grouped by competition (Kolkata Open 2026, Up next, Flexon Team League 2026). |
| 2 | NBA.com games, https://www.nba.com/games | A week strip with the number of games on each day and a Today marker; game cards with LIVE and FINAL badges; Watch, Box score and Game details as card actions; dash placeholders so the layout does not shift before data arrives. | Broadcast: the tournament's date strip shows the matches each day (24, 14, 42, 21, counted from the seed); every style puts Follow and Watch on the match. |
| 3 | SVG, "Designing the modern scorebug" (9 Jun 2026), https://www.sportsvideo.org/2026/06/09/designing-the-modern-scorebug-how-broadcast-graphics-teams-are-rethinking-the-most-important-element-on-screen/ | Protect the score and the clock first; a clean base state with extra information only when it helps; a temporary change of hierarchy for a moment, then back; legibility tested on small and compressed screens; with less decoration, type carries the brand; each sport needs its own information order. | Broadcast's scorebug and its one type family (Archivo in two widths). In all four styles the points are the largest thing on the match and scorer screens. |
| 4 | Keepthescore, "Score bugs in live sports broadcasts", https://keepthescore.com/blog/posts/score-bugs-in-live-sports-broadcasts/ | The parts every bug holds: score, clock or period, team mark, time-outs, possession or serve marker, sport-specific state (sets and games in tennis); team-colour panels or wings. | Broadcast: a colour chip per side, the serve marker, game boxes, the yellow current-points box. All scorers show time-outs left ("2 left each", from the engine). |
| 5 | Web search on pickleball scoring apps (App Store listing text for apps such as PicklePoints and Pickleball ScoreKeeper; listing claims, not verified) | The server number shown prominently next to the serving side; a dot beside the server; the three-number call. | Every style shows "Serving, second server" next to Sen / Mehta and the call 6–6–2, as the build already does (the official score call). |
| 6 | CourtReserve, https://courtreserve.com/ | Booking shows spots remaining and member and non-member prices at the point of booking; event cards carry level, time, price tiers and spots left; a checkout summary with a clear total. | Club: the Diwali Doubles Bash card leads with ₹1,400 per pair, 50 of 80 places taken, 30 left and "Closes 17 Dec". |
| 7 | Hudle, https://www.hudle.in/ | Filter first: sport and city sit under the headline; sport tiles carry court photos; a live games counter; a separate call to action for venue owners. | Club: a search field first on PLAY home and photo-led tiles; VENUES treated as a business with its own audience. |
| 8 | Playo, https://playo.co/ | Location first; Games, Venues and Trainers as top tabs; sport pills under each city; short, community tone. | Category chips on every tournament schedule; Street's direct, community voice. |
| 9 | Pickleball Brackets, https://pickleballbrackets.com/ (redirects to https://pickleballtournaments.com/search) | Keyword and date filters; region filters; event-type tabs including Now playing; a count of active tournaments with a map toggle. | Category chips plus day chips on the schedule; live matches first in every style. |
| 10 | Playtomic, App Store listing, https://apps.apple.com/us/app/-/id1242321076 (and review text from web search) | Split or full payment of court fees; public and private matches; level calibration; leagues and tournaments with fees paid in the app. Reviewers write that there is too much going on when they only want to book a court. | Club: one primary action per card. |
| 11 | DUPR, https://www.dupr.com/ | Rating tiers with three-decimal ratings; new players marked as not rated until they have results; full-width athlete photography. | Confirms D-28 ("Not rated yet" until 5 matches). Not on these six screens. |
| 12 | It's Nice That, "Forward-thinking sports graphic design", https://www.itsnicethat.com/features/forward-thinking-sports-graphic-design-080124 | A sticker and doodle pattern used in bracket graphics to reach younger fans; expressive type, motion and popping colour (tennis); a very strong colour palette (cricket); busy, maximal graphics with personality. | Street: sticker chips with a hard edge, oversized wide type, colour blocks. |
| 13 | Web search on Indian Gen Z sports and streetwear identities (designer case studies, for example an activewear identity built on bold colour blocking and a streetwear identity in electric blue and white) | Bold colour blocking and electric blue for young Indian audiences. Portfolio concepts, not launched brands: used as a mood reference only. | Street's blocks in the four FLEXON business colours (blue, green, orange, violet) plus the ball yellow. |
| 14 | Web search on scorebug design (results from industry press on network score bugs) | The move to cleaner, smaller bugs; complaints when transparency lets the picture show through the score. | Every scoreboard sits on a solid colour; nothing is laid over video (as detail 39 of the v2 inventory decided). |

## Could not be read
- playtomic.com: HTTP 403 to automated readers. Only the App Store listing was read (row 10).
- sofascore.com: HTTP 403. No pattern taken from it.
- espn.in cricket scores: the page returned no content to the reader. No pattern taken from it.
- flashscore.in: text only, no scores or layout in the capture. No pattern taken.
- hudle.in/venues/kolkata (404) and the Apple Sports App Store page (404).

## The four styles, and why these four
The brief's four held up against the research, so none was swapped:
1. **Original+** is the approved baseline (D-17, D-33, D-35), recreated so founders can compare.
2. **Broadcast** is where live-score products are going (rows 1 to 5): dense, dark, the score protected.
3. **Club** is where booking platforms are (rows 6 to 10): calm, price and places first, one action.
4. **Street** answers the young Indian audience (rows 12, 13): loud, colour-blocked, shareable.

The real tension the research shows is between 2 and 3: live products want density, booking products want calm. The recommendation in `index.html` resolves it inside Original+ (Broadcast's parts for live and operations, Club's for money and enquiries) instead of picking one whole.
