# FLEXON frontend: route graph

Every route of the new web app as a node, grouped by view. Solid arrows are navigation and carry the trigger as a label. Dashed boxes are sheets; a dashed arrow opens one. Dotted arrows marked "data" are not navigation: they show where an action in one view surfaces in another (all through `src/api`).

Reading notes:

- Inside a view every tab is reachable from every route of that view through the tab bar (the side rail on wide screens). The graph draws tab arrows from the view's first route only.
- Every pushed route has a back link to where it came from; back arrows are left out unless they are the only way to leave.
- `/admin` redirects to `/organiser` (C-03). The scorer lives at `/ref/court/[n]` for referees and organisers alike (C-09).
- Sources for each route are in `docs/00-audit.md` section 2; the 160 features that live on these routes are in `docs/feature-inventory.json`.

```mermaid
flowchart LR
  classDef sheet stroke-dasharray: 6 4;

  subgraph HOME["Home and ecosystem"]
    H["/"]
    HB["/builds"]
    HE["/events"]
    HV["/venues"]
  end

  subgraph PLAY["Play: Sports Hub, public and player"]
    P["/play"]
    PS["/play/sports"]
    PK["/play/pickleball"]
    PF["/play/formats"]
    PTS["/play/tournaments"]
    PT["/play/t/[id]"]
    PM["/play/matches"]
    PMD["/play/match/[id]"]
    PPL["/play/players"]
    PP["/play/p/[id]"]
    PA["/play/alerts"]
    PE["/play/enter/[tournamentId]"]
    PL["/play/login"]
    PME["/play/me"]
    SFollow(["Sheet: Follow tournament"])
    SRzp(["Sheet: Razorpay checkout"])
  end

  subgraph ORG["Organiser"]
    OG["/organiser"]
    OT["/organiser/today"]
    OM["/organiser/match/[id]"]
    OTS["/organiser/tournaments"]
    OTD["/organiser/t/[id]"]
    ON["/organiser/new"]
    OE["/organiser/entries"]
    OS["/organiser/setup"]
    OSC["/organiser/setup/courts"]
    OSS["/organiser/setup/streams"]
    OSL["/organiser/setup/logins"]
    OSP["/organiser/setup/payments"]
    SMove(["Sheet: Move match"])
    SWalk(["Sheet: Award walkover"])
    SCorrect(["Sheet: Correct the result"])
    SAddCat(["Sheet: Add a category"])
    SOwnQ(["Sheet: Your own question"])
    SPreview(["Sheet: Entry form preview"])
    SAddEntry(["Sheet: Add an entry"])
    SEditEntry(["Sheet: Edit entry"])
    SAddTeam(["Sheet: Add a team"])
    SAssign(["Sheet: Assign owner"])
  end

  subgraph REF["Referee"]
    RL["/ref"]
    RC["/ref/court/[n]"]
  end

  subgraph OWN["Team owner"]
    OWL["/owner"]
    OWT["/owner/tie"]
    OWLU["/owner/lineup"]
    OWS["/owner/squad"]
    OWF["/owner/fixtures"]
    OWP["/owner/payments"]
    SEditPlayer(["Sheet: Edit player"])
    SAddPlayer(["Sheet: Add player"])
    SRzpOwn(["Sheet: Razorpay checkout"])
  end

  class SFollow,SRzp,SMove,SWalk,SCorrect,SAddCat,SOwnQ,SPreview,SAddEntry,SEditEntry,SAddTeam,SAssign,SEditPlayer,SAddPlayer,SRzpOwn sheet;

  %% ---------- home and ecosystem ----------
  H -->|"FLEXON PLAY pillar"| P
  H -->|"FLEXON BUILDS pillar"| HB
  H -->|"FLEXON EVENTS pillar"| HE
  H -->|"FLEXON VENUES pillar"| HV
  H -->|"Log in"| PL
  HB -->|"FLEXON logo"| H
  HE -->|"FLEXON logo"| H
  HV -->|"FLEXON logo"| H
  P -->|"FLEXON logo"| H

  %% ---------- play ----------
  P -->|"Live matches, All matches, Matches tab"| PM
  P -->|"Tournament page, tournament tile"| PT
  P -->|"live or next match card"| PMD
  P -->|"See all, Past events"| PTS
  P -->|"All players, Players tab"| PPL
  P -->|"player card"| PP
  P -->|"bell"| PA
  P -->|"Events tab"| PS
  P -->|"Log in tab, footer link"| PL
  P -->|"Me tab when logged in"| PME
  PS -->|"Pickleball"| PK
  PK -->|"Tournaments"| PF
  PF -->|"Singles, Doubles, League, See all tournaments"| PTS
  PTS -->|"tournament tile"| PT
  PT -->|"Enter"| PE
  PT -.->|"Follow tournament"| SFollow
  PT -->|"match row, bracket box"| PMD
  PT -->|"See today's matches"| PM
  PT -->|"champion row"| PP
  PM -->|"match row"| PMD
  PM -->|"live event line"| PT
  PMD -->|"tournament button"| PT
  PPL -->|"player row"| PP
  PP -->|"On court now banner"| PMD
  PP -->|"tournament row"| PT
  PA -->|"alert about a match"| PMD
  PA -->|"alert about a tournament"| PT
  PE -.->|"Pay"| SRzp
  SRzp -.->|"payment result"| PE
  PE -->|"Go to my entries"| PME
  PE -->|"cancel, back"| PT
  PL -->|"Player card, code verified"| PME
  PME -->|"My player profile"| PP
  PME -->|"entry row, Find a tournament"| PT
  PME -->|"followed match"| PMD
  PME -->|"Log out"| PL

  %% ---------- log in routes each role ----------
  PL -->|"Team owner card"| OWL
  PL -->|"Organiser or referee card"| OG
  OG -->|"Referee switch"| RL
  RL -->|"Organiser switch"| OG
  OG -->|"Open the team owner view"| OWL
  OG -->|"Flexon Sports Hub"| P
  OWL -->|"Open the organiser view"| OG
  OWL -->|"Flexon Sports Hub"| P

  %% ---------- organiser ----------
  OG -->|"work email, code verified"| OT
  OT -->|"Manage, Later today row"| OM
  OT -->|"Tournaments tab"| OTS
  OT -->|"Entries tab"| OE
  OT -->|"Setup tab"| OS
  OM -.->|"Move match"| SMove
  OM -.->|"Award walkover"| SWalk
  OM -.->|"Correct the result"| SCorrect
  OTS -->|"New"| ON
  OTS -->|"tournament tile"| OTD
  ON -.->|"Add a category"| SAddCat
  ON -.->|"Add your own question"| SOwnQ
  ON -.->|"Preview the form"| SPreview
  ON -->|"Publish"| OTD
  OTD -.->|"Preview form"| SPreview
  OTD -.->|"Add your own question"| SOwnQ
  OTD -.->|"Add entry"| SAddEntry
  OTD -.->|"Edit on an entry"| SEditEntry
  OTD -.->|"Add team"| SAddTeam
  OTD -.->|"Assign owner"| SAssign
  OTD -.->|"Move on a published schedule row"| SMove
  OS -->|"Courts and referees"| OSC
  OS -->|"Live streams"| OSS
  OS -->|"Login codes"| OSL
  OS -->|"Payments"| OSP
  OS -->|"Log out"| OG

  %% ---------- organiser to referee scorer ----------
  OT -->|"Score, Start on a court card"| RC
  OM -->|"Score this match, Start match and score"| RC
  RC -->|"close, as organiser"| OM

  %% ---------- referee ----------
  RL -->|"court and PIN, match is live"| RC
  RC -->|"close, as referee"| RL

  %% ---------- team owner ----------
  OWL -->|"registered mobile, WhatsApp code verified"| OWT
  OWT -->|"Pick lineup, change lineup"| OWLU
  OWLU -->|"Submit lineup"| OWT
  OWT -->|"Squad tab"| OWS
  OWT -->|"Fixtures tab"| OWF
  OWT -->|"Payments tab"| OWP
  OWS -.->|"tap a player card"| SEditPlayer
  OWS -.->|"add a player"| SAddPlayer
  OWP -.->|"Pay team fee"| SRzpOwn
  OWF -->|"Log out"| OWL

  %% ---------- data links between views, not navigation ----------
  ON -. "data: published tournament is listed" .-> PTS
  OTD -. "data: entry link" .-> PE
  OTD -. "data: draw, schedule, results" .-> PT
  PE -. "data: entry to review" .-> OE
  PE -. "data: league team entry makes an owner" .-> OWL
  SAssign -. "data: WhatsApp invite" .-> OWL
  OSC -. "data: court PIN" .-> RL
  OSS -. "data: stream link" .-> PMD
  OSL -. "data: enabled code channels" .-> PL
  RC -. "data: rallies and confirmed result" .-> PMD
  SMove -. "data: schedule change alert" .-> PA
  SMove -. "data: tie moved, window moves" .-> OWT
  OWLU -. "data: lineup listed for review" .-> OE
  OWP -. "data: team fee payment" .-> OE
```

## Route list

| View | Routes | Count |
|---|---|---|
| Home and ecosystem | `/`, `/builds`, `/events`, `/venues` | 4 |
| Play | `/play`, `/play/sports`, `/play/pickleball`, `/play/formats`, `/play/tournaments`, `/play/t/[id]`, `/play/matches`, `/play/match/[id]`, `/play/players`, `/play/p/[id]`, `/play/alerts`, `/play/enter/[tournamentId]`, `/play/login`, `/play/me` | 14 |
| Organiser | `/organiser`, `/organiser/today`, `/organiser/match/[id]`, `/organiser/tournaments`, `/organiser/t/[id]`, `/organiser/new`, `/organiser/entries`, `/organiser/setup`, `/organiser/setup/courts`, `/organiser/setup/streams`, `/organiser/setup/logins`, `/organiser/setup/payments` | 12 |
| Referee | `/ref`, `/ref/court/[n]` | 2 |
| Team owner | `/owner`, `/owner/tie`, `/owner/lineup`, `/owner/squad`, `/owner/fixtures`, `/owner/payments` | 6 |
| Total | | 38 |

## Sub-states that are not routes

| Route | States |
|---|---|
| `/` | Splash, then the four pillars |
| `/play/t/[id]` | Tabs Overview, Schedule, Standings, Bracket, Rules (`?tab=`); an upcoming tournament shows Overview, Schedule, Rules |
| `/play/tournaments` | Format filter (`?f=`), status segment (`?s=`) |
| `/play/matches` | Segment Live, Upcoming, Results (`?s=`) |
| `/play/match/[id]` | Tabs Live, Scorecard, Watch (`?tab=`) |
| `/play/enter/[tournamentId]` | Steps Category, Your details, Verify mobile, Partner or Team, Pay; then Entry confirmed. Also the partner-confirmation and waitlist states |
| `/play/login` | Role picker; player login: enter mobile or email, then the code |
| `/organiser` | Organiser: email, then code. The Referee switch leaves for `/ref` |
| `/organiser/new` | Steps Type, Details, Categories, Format and scoring, Registration form, Review |
| `/organiser/t/[id]` | Tabs Overview, Registration, Players or Teams, Draw, Schedule (`?tab=`) |
| `/organiser/entries` | Segment To review, Confirmed, Refunds (`?s=`) |
| `/ref` | Court and PIN; locked message when the court's match has not been started |
| `/ref/court/[n]` | Scoring; Offline; match over (Confirm result); confirmed, waiting for the next match |
| `/owner` | Mobile, then the WhatsApp code; access paused |
| `/owner/tie` | Window not open; window open; lineup submitted; tie started; no tie scheduled |

## Sheets

| Sheet | Opens from | In the prototype |
|---|---|---|
| Follow tournament | `/play/t/[id]` | yes |
| Razorpay checkout | `/play/enter/[tournamentId]` step 5; `/owner/payments` | yes (hub) |
| Move match | `/organiser/match/[id]`; Schedule tab of `/organiser/t/[id]` | yes |
| Award walkover | `/organiser/match/[id]` | yes |
| Correct the result | `/organiser/match/[id]` | no, toast only |
| Add a category | `/organiser/new` step 3 | yes |
| Your own question | `/organiser/new` step 5; Registration tab | yes |
| Entry form preview | `/organiser/new` step 5; Registration tab | yes |
| Add an entry | Players tab | yes |
| Edit entry | Players tab | yes, save is a toast |
| Add a team | Teams tab | yes |
| Assign owner | Teams tab | yes |
| Edit player | `/owner/squad` | no (walkthrough p.25) |
| Add player | `/owner/squad` | no (walkthrough p.25 shows it as a full screen with a back link) |
