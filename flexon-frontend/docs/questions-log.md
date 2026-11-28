# Questions asked to Ishan

Every multiple-choice question asked during the build, with the answer. Target: at least 50. Decisions that follow from an answer are logged in `decisions.md`.

| # | Phase | Question | Answer |
|---|---|---|---|
| 1 | 0 | How to keep work safe in a temporary cloud container (commit-only risks loss) | Push the `flexon-frontend` branch to the private repo after every phase |
| 2 | 0 | Layout at tablet and desktop widths | True responsive: side rail on wide screens, multi-column lists, two-pane match centre and organiser Today |
| 3 | 0 | Which theme people see first | Follow the device, with a remembered toggle in Me and Setup |
| 4 | 0 | Demo clock for the mock backend | Rolling matchday: today is always day 3 of the Kolkata Open; Diwali Doubles Bash always open for entry |
| 5 | design gate | What to keep from today's brand | Keep court blue and ball yellow as anchors; type, layout, shapes, imagery and motion are open |
| 6 | design gate | How far the redesign goes | Looks, navigation and flows; scope, roles and rules stay |
| 7 | design gate | Which products FLEXON should feel closest to | Live-score products, broadcast and pro tours, clean modern utility (not the premium-editorial brand feel) |
| 8 | design gate | How to approve the design | One clickable artifact: 3 directions on the same 6 key screens (home, Play, match centre, referee scorer, organiser day, team owner), phone and desktop, light and dark |
| 9 | 3 | How login codes behave on the mock backend | A clearly labelled demo "paste code" helper fills the right code; wrong codes show the real error, resend timer and attempt limit; the helper disappears with the real backend |
| 10 | 3 | Languages | English on screen now, every string in one place so Hindi or Bengali can be added later |
| 11 | 3 | Flexon rating scale | 2.00 to 6.00, the same shape as category skill levels |
| 12 | 3 | When to ask for browser notification permission | Right after the first Follow, with one line explaining why |
| 13 | design gate | Which of the three directions to build (A Scorebug, B Pulse, C Court Lines, or the recommended mix B + A's scoreboards) | "Recommended. But somehow our earlier design was better I feel, the link which I gave" |
| 14 | design gate | Approve the new structure (four Play tabs, bell and Log in in the top bar, no splash, no sport and format funnel, one-scroll match centre, organiser court board) | Approved as shown |
| 15 | design gate | Name of the public view in the top bar | FLEXON PLAY ("Sports Hub" stays in titles and descriptions) |
| 16 | design gate | What the earlier design does better | All four: the big blue hero, softer and friendlier shapes, the bold headline type, the overall personality. Plus: matches and tournaments slid sideways to show more, and intricate details Ishan added himself. "When I said improve frontend design I meant offer me different and better visual (design, font, color, motion graphics, new style format, etc.)" |
| 17 | design gate | How to proceed | A fourth demo: the earlier look, raised in craft, on the new structure, built to the answer above, shown before building |
| 18 | design gate | Does Original+ (round 2) feel like your design, made better? | "Yes, build this": Original+ approved as the look |
| 19 | 6 | What happens to a paid entry whose partner never confirmed within the 48-hour hold, while it blocks the waitlist | "Didn't understand": asked again in plainer words (question 20) |
| 20 | 6 | Question 19 in plainer words: an incomplete paid entry (partner not confirmed in 48 hours) is first in the waiting line when a place opens | Give the place to the next complete pair; the incomplete entry keeps its spot and gets the next place once its partner confirms; player and organiser are alerted |
| 21 | 3 | Round-robin tie-breaks: official order (USA Pickleball 2026 15.B.4, adopted by IPA) or ours (L-10) | Official only, no setting |
| 22 | 3 | Late arrival: official game forfeit at 10 minutes and match forfeit at 15 after the call, or our match walkover at 10 | Official: game at 10, match at 15, counted from the call |
| 23 | 6 | Which of the ten extras a real tournament director needs (check-in, seeding, duplicate, export, announcements, suspend match, postpone or cancel, eligibility, printable sheets, resend partner link) | All ten |
| 24 | 8 | Flexon's WhatsApp and phone number beside the enquiry form | Ishan will send it later; the buttons appear when `contactMobile` is set in `src/copy/eco.ts`; open item for handover |
| 25 | 11 | How to review the built web app before handover | "As a clickable frontend artifact: every page, feature and function, real feel. We then push it to GitHub and the engineer starts connecting it to the backend" |
| 26 | 11 | Delete the stale ORG-028 screenshots | Yes |
| 27 | 6 | A new player's starting Flexon rating | No rating shown until 5 matches; calculated quietly from the start |
| 28 | 11 | Handover format | HANDOVER.md + PDF. It is prototype 1: the engineer studies the backend demo, answers the engineer questions at the end, then expands the document and its questionnaire for a founder demo, so the founder approves and supplies the missing data |

Unprompted instructions from Ishan (not questions): 27 Nov, "when a tournament is created it will have a photo upload section … a registration page with a link" → D-25; "read the documents carefully" → `docs/coverage-check.md`. 27 Nov, "download official pickleball rules … make a pickleball guide" and "don't add meaningless motion graphics" → D-19, D-20. 26 Nov, "you have the permission to redesign the entire platform ... get it approved by me via photo or artifact demo" → decision L-16.

| 29 | Where does the live Kolkata Open banner go once home opens on the four businesses? | Ishan: home is the first thing that opens; players click PLAY to enter Play; referees, captains and the organiser console get separate links. → D-31 |
| 30 | How should the first-screen animation behave? | Once per visit, skippable (recommended). → D-31 |
| 31 | Who edits the four businesses? | Organiser login, in Set-up (recommended). → D-31 |
| 32 | Code-drawn art only, or also paid image generators? | Also generate images (paid). → D-31 |
| 33 | Round 2 of the home (night match broadcast): build it? | Yes, build it (recommended). → D-33 |
| 34 | Which motion stays on the settled home? | Picture loops, live ticker, floodlight flicker; not the live pulse. → D-33 |
| 35 | Which status words? | Open now / Taking enquiries (recommended), plus Coming soon. → D-33 |
