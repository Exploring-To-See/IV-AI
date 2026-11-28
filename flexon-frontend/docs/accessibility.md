# Accessibility (hardening, phase 10)

What was checked, how, what it found, what was fixed and what is left. Target: WCAG 2.1 AA, and the house rules (CLAUDE.md rule 10: 44 px targets, a role and a name on every control, visible focus, announced errors, 4.5:1 text, reduced motion).

## Method

- **axe-core 4.14.1** (through `@axe-core/playwright` 4.14.0, a pinned devDependency), rules tagged `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`. Best-practice rules (`region`, `heading-order`, landmarks) are not part of the gate.
- **Where:** the static export with the mock adapter (`DIST_DIR=dist-hard`), seeded matchday at 12:10 PM, ticker off.
- **Widths and schemes:** 390x844 and 1440x900, each route scanned in light and in dark (`emulateMedia`), so every route is four scans.
- **Routes (22):** visitor `/`, `/builds`, `/events`, `/venues`, `/play`, `/play/matches`, `/play/tournaments`, `/play/players`, `/play/t/kol26`, `/play/match/m101` (live), `/play/rules`, `/play/login`, `/organiser` (login), `/ref` (login), `/owner` (login); organiser logged in (`ops@flexonventures.in`, demo code helper) `/organiser/today`, `/organiser/board`, `/organiser/t/kol26`, `/organiser/new`; referee court 1 with PIN 2580 `/ref/court/1`; team owner 98300 12345 `/owner/tie`, `/owner/lineup`.
- **The spec:** `e2e/features/SYS-a11y.spec.ts`. It fails on any serious or critical violation. It runs in about 1.8 minutes with two workers, so it stays in the feature suite. `A11Y_OUT=<dir>` also writes every finding to JSON.
  ```
  PORT=4980 DIST_DIR=dist-hard npx playwright test e2e/features/SYS-a11y.spec.ts --workers=2 --trace off
  ```
- **Keyboard:** a scratch sweep (not committed: it takes about a minute per width and is a measurement, not a regression test) pressed Tab through each of the 22 routes at 390 and 1440. For every route it recorded each stop, whether a focus ring was drawn (outline of 2 px or more), whether the stop had a name, and which visible controls were never reached. It then opened two sheets from the keyboard and checked the focus trap and where focus went on close. A second scratch run pressed Enter on up to four links on each of 10 routes.

### label-content-name-mismatch: how the spec judges it

axe's rule for WCAG 2.5.3 (Label in Name) glues together the text of sibling elements with no space between them. React Native Web draws every `Text` as its own block, so a tab that shows "Matches" and a badge "3" reads to axe as `matches3`. That is not in the name "Matches, 3 live", so axe flags it, though a voice user who says "Matches" reaches the tab. A player row that shows rank, initials, name and rating fails for the same reason.

So the spec does not gate on axe's own verdict for this rule. For every node axe flags, it checks again with the text as the browser lays it out (`innerText`, one line per block). The node passes when at least one visible line of two or more letters appears, word for word, in the accessible name. A real mismatch fails this check. Two did: the privacy link (shows "Privacy", named "Read how FLEXON uses your details") and the stream poster ("Court 1 live on YouTube", named "…Court 1 live stream"). Both were fixed. The axe heuristic's count is still reported in the table (marked *).

## Results

Serious and critical nodes, the sum of the four scans of each route. Before: the sweep the previous hardening pass ran on the build before its fixes (same axe-core version, same routes and rules; its JSON is in that pass's scratch folder, not in the repository). Start: this pass's first run of the spec, on commit cd92774. After: this pass's last run.

| Route | Before | Start of this pass | After |
|---|---|---|---|
| `/` | label-in-name* 10, required-children 2 | label-in-name* 10 | label-in-name* 10 |
| `/builds` | 0 | 0 | 0 |
| `/events` | 0 | 0 | 0 |
| `/venues` | 0 | 0 | 0 |
| `/play` | label-in-name* 16, required-children 8 | label-in-name* 16 | label-in-name* 16 |
| `/play/matches` | label-in-name* 16 | label-in-name* 16 | label-in-name* 16 |
| `/play/tournaments` | label-in-name* 30 | label-in-name* 30 | label-in-name* 30 |
| `/play/players` | label-in-name* 58 | label-in-name* 58 | label-in-name* 58 |
| `/play/t/kol26` | label-in-name* 16 | label-in-name* 16 | label-in-name* 16 |
| `/play/match/m101` | label-in-name* 8, prohibited-attr 52 | label-in-name* 8 | label-in-name* 4 |
| `/play/rules` | label-in-name* 40, scroll-focus 8 | label-in-name* 40, scroll-focus 2 | label-in-name* 40 |
| `/play/login` | label-in-name* 20 | label-in-name* 20 | label-in-name* 16 |
| `/organiser` | 0 | 0 | 0 |
| `/organiser/today` | label-in-name* 20, prohibited-attr 32, required-children 4 | label-in-name* 20 | label-in-name* 20 |
| `/organiser/board` | scroll-focus 2 | 0 | 0 |
| `/organiser/t/kol26` | label-in-name* 12 | label-in-name* 12 | label-in-name* 12 |
| `/organiser/new` | label-in-name* 14 | label-in-name* 14 | label-in-name* 14 |
| `/ref` | 0 | 0 | 0 |
| `/ref/court/1` | label-in-name* 8, prohibited-attr 4 | label-in-name* 8 | label-in-name* 8 |
| `/owner` | label-in-name* 4 | label-in-name* 4 | label-in-name* 4 |
| `/owner/tie` | label-in-name* 8, scroll-focus 2 | label-in-name* 8, scroll-focus 2 | label-in-name* 8 |
| `/owner/lineup` | contrast 18, label-in-name* 8 | label-in-name* 8 | label-in-name* 8 |
| **Total** | **420** (132 gating + 288*) | **292** (4 gating + 288*) | **280** (0 gating + 280*) |

Rule names: required-children `aria-required-children` (critical), prohibited-attr `aria-prohibited-attr`, contrast `color-contrast`, scroll-focus `scrollable-region-focusable`, label-in-name `label-content-name-mismatch` (all serious). \* = axe's heuristic. Every one of the 280 left passes the spec's label-in-name check (see above). No route has a serious or critical violation the spec gates on. Final run: 8 passed (4 roles x 2 widths), 4 skipped (the 768 project).

### Keyboard (scratch sweep, 390 and 1440)

| Check | Result |
|---|---|
| Every visible control reached by Tab | Yes on all 22 routes at both widths (0 unreached) |
| Focus ring at every stop | Yes (0 stops without a 2 px outline) |
| Every stop has a name | Yes after the fix below. Before it, `/ref` had one unnamed stop |
| Sheet traps focus | Follow sheet (`/play/t/kol26`) and Time-out sheet (`/ref/court/1`): focus moves into the dialog on open, 25 Tabs and 5 Shift+Tabs stay inside, Escape closes it, focus goes back to the opener |
| Enter opens a link | Before the fix: 0 of 28 card and row links opened. After: 27 of 31. The four that did not are on `/play/rules`: two external links that open a new tab, and two contents links that scroll the page. Neither changes the URL, which is what the check measured |

## What this pass fixed

| Problem | Fix | File |
|---|---|---|
| Enter did nothing on any `Pressable` with `role="link"` (match cards, rows, tiles, player rows, alerts, rule contents, the organiser's lists). React Native Web leaves Enter on a link to the browser, and the browser only acts on a real `<a href>` | Web only: a capture-phase key listener in the root layout turns Enter on a `role="link"` element (not an `<a>`, not `aria-disabled`) into a click, which reaches the Pressable's `onPress` the way a mouse click does | `src/ui/useLinkKeys.web.ts` (native: `useLinkKeys.ts`, no-op), `app/_layout.tsx` |
| The code box wrapper around the PIN and login code inputs was a tab stop of its own, with no name | `focusable={false}` on the wrapper; the input inside keeps focus | `src/ui/Field.tsx` |
| Privacy link: visible "Privacy", name "Read how FLEXON uses your details" (WCAG 2.5.3) | Name "Privacy: how FLEXON uses your details" | `src/copy/privacy.ts` |
| Stream poster: visible "Court 1 live on YouTube", name "Play the stream: Court 1 live stream" | Name "Play the stream: Court 1 live on YouTube" (PLAY-020's expectation updated with it) | `src/features/play/match/parts.tsx`, `e2e/features/PLAY-020.spec.ts` |
| `/play/rules`: the worked-example strip (D6) scrolls sideways and held nothing focusable | The strip takes focus (`tabIndex={0}`), so arrow keys scroll it | `src/features/play/rules/diagrams.tsx` |
| `/owner/tie`: the page scrolls and, in read-only states, holds no control | `Screen` gains `keyboardScroll`; the tie screen sets it | `src/ui/Screen.tsx`, `src/features/owner/OwnerTieScreen.tsx` |

The previous pass (commits 7c8dbeb, cd92774) fixed the rest of the "Before" column: list items around links (`Bracket`, `Rail`, organiser lists), the rolling number's role (`img`), focusable scrollers on the board and the rules tables, the date field's `<label>`, and the lineup's dimmed counts (contrast).

## What remains, and why

- **axe's label-in-name heuristic (280 nodes on 16 routes).** These are names that hold the visible label but not every other word on the card, read through axe's glued text. Rewriting each card's name to repeat all its visible text (scores, initials, status tags) would make screen reader output worse. The spec checks the real requirement instead (see above). An axe upgrade that puts spaces between block elements would clear most of them.
- **Not in this sweep:** WCAG 2.2 target size (`target-size`, a 2.2 rule), 200% zoom and 320 px reflow (SYS-031 step 6), reduced-motion behaviour and the live score region (SYS-031 steps 3 and 4), and screen reader passes with VoiceOver or TalkBack. Those need a run of their own. The previous pass's scratch spec (`e2e/tmp/a11y-manual.spec.ts`) has a start on targets, reduced motion and the live region.
- **Best-practice findings** (not WCAG failures): `region` (content outside a landmark) on most routes and `heading-order` on a few. Left as they are.
- **Routes not scanned:** the entry flow (`/play/enter/*`), `/play/me`, `/play/alerts`, the organiser setup views, `/owner/squad`, `/owner/fixtures`, `/owner/payments`, `/_catalogue`. The spec's route lists are the place to add them.
