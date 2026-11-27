# Approved design: Original+

Approved by Ishan on 27 Nov 2026 (questions-log 18, decision D-17). This file and the reference below are the design law for every screen. Where they disagree with older docs (`docs/00-audit.md` section 7, round 1 directions, L-04's wording), they win.

## The reference
- **Demo:** `docs/design/directions/v2/v2.html`, style `original`. Open it at 390 px and 1440 px, light and dark. Screens `#home`, `#play`, `#match`, `#ref`, `#org`, `#owner`.
- **Spec:** `docs/design/directions/v2/README.md`: the 58-detail inventory (keep every K and I item; C items are decided changes), tokens, motion list, cost notes.
- **Screenshots:** `docs/design/directions/v2/shots/original/`.
- **Earlier design (the base Ishan loves):** `reference/screens/hub/`, `reference/screens/organiser/`, `reference/walkthrough/`.
- Not approved: `v2/v2-styles-wip.html` (unfinished Night Session and Fresh Court styles, kept for later) and round 1 (`scorebug`, `pulse`, `courtlines`).

## Rules the build must keep
1. **Personality first.** It is a sports brand at a tournament, not a dashboard. The big blue hero (huge condensed headline, Live pill, the holed ball, the perspective court with a live rally), pill controls, square tiles with court art and date stamps, bold condensed headings, sideways rails with snap and a peek of the next card.
2. **Structure** (D-12, approved): Play tabs Home, Matches, Tournaments, Players; bell and Log in in the top bar; top bar says FLEXON PLAY; no blocking splash (the brand moment plays inside the hero); one-scroll match centre, two panes from `lg`; organiser Today is a court board with every court visible, Up next and Needs you; referee Undo names what it removes, slide to confirm, offline strip; owner window in three states and four tabs (Next tie, Squad, Fixtures, Payments).
3. **Tokens** come from the README's token table and the `original` blocks in section 2 of `v2.html`, moved into `src/theme/tokens.ts`. No hex in screens. Pillars: Play, Builds, Events, Venues as listed.
4. **Type:** Big Shoulders Display 700 and 900 for display and scores, Instrument Sans 400, 600, 700 for text, tabular lining figures for every number.
5. **Shape:** pills for every control; tiles, score boxes, inputs and sheets square.
6. **Motion only when it means something** (D-19, Ishan: "don't add meaningless motion graphics; this is a sports web app"). Motion is allowed when it carries information or answers a touch: rolling digits when a score or count changes, the serving ball moving on a side out, the Live dot pulse, a short highlight on a changed score, the game-point flag, the countdown ring, sliding tab and segment indicators, press feedback (scale 0.97), rail snap, sheets and toasts entering and leaving, the slide to confirm drag, a new rally feed row appearing. Not allowed: the first-open brand moment, the animated hero rally, court lines drawing in, ball hops and spins, band sweeps, the game-won wipe panel (use a static "Game to …" state instead), bars filling on load, any looping decoration. UI motion under 300 ms; everything instant under reduced motion. The hero keeps a static court and ball.
7. **Styles stay switchable.** Keep every visual value in tokens grouped by style (`original` now), so a second style can be added later by adding tokens and a few overrides, without touching screens.
8. Contrast 4.5:1 for text and 3:1 for control outlines in both themes; touch targets at least 44 px.

## Known weak spots to fix during the build (from the designer's notes)
- Two balls in the hero: resolved by D-19; the hero rally is not animated, so only the brand ball remains, with a static "Court 1, live" link.
- The 2 by 2 court board is tight at 360 px: allow category lines to wrap to two and keep scores aligned.
- The game-won panel is replaced by a static state (D-19).
- Following, forms and organiser lists are plain beside the hero: give them the same craft (tiles, stamps, pills), not the same loudness.
