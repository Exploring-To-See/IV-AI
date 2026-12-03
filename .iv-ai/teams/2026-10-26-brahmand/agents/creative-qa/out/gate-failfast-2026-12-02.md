# Gate: kit fails fast on a stage setup error + KIT-NEEDS row 38 (2 Dec 2026, creative QA)

**Verdict: PASS WITH NOTES.**

Scope: the uncommitted motion-designer change (`templates/brahmand-kit/kit/stage-ready.mjs` new; `kit/render.mjs`, `tools/determinism.mjs`, README row) and the `time-door` row in `src/kit.json` / `KIT-NEEDS.md` row 38.

Every render ran in a scratch tar copy without `.git` (`/tmp/claude-0/-home-claude/6cf5447a-76ca-57ab-b3eb-38ecc6520e68/scratchpad/qa/new`). The HEAD versions of the two tools were placed beside the new ones as `render-old.mjs` and `determinism-old.mjs`, so both resolve the same ROOT. No render ran in the repo. `loudness.json` in scratch was unchanged after all runs (a7ddb940...).

## Score

| Pipeline sub-line | Before | Desk claims | QA |
|---|---|---|---|
| Kit fails fast with the cause on a setup error | 0/1 | 1/1 | **1/1** |
| Healthy render unchanged | 1/1 | 1/1 | **1/1** |

## (a) Breaks of my own (both tools, old and new; 30 s cap with `timeout`; still list 4,101)

| Break | render new | render old | determinism new | determinism old | Notes |
|---|---|---|---|---|---|
| `setup()` parses an HTML file as JSON (page error, every request 200) | **1 in 0.91 s** | 124 (30 s) | **1 in 0.84 s** | 124 (30 s) | prints `Uncaught SyntaxError: Unexpected token '<' ... is not valid JSON` and the part path |
| Unhandled rejection, then 2 s more setup | **1 in 0.85 s** | not run | not run | not run | prints the rejection |
| Unhandled rejection, setup ready right after | 0 (5.0 s) | 0 | 0 (20.9 s) | 0 | ready came inside the 150 ms window; logged, not fatal |
| Part throws asynchronously 3 s after ready | 0 (5.1 s) | 0 | 0 (20.5 s), 2/2 identical | 0 | listeners are off after ready, as designed; `[page] error` is logged and the stills are the healthy md5s |
| Optional JSON 404 handled by the part, setup ready right after | 0 (5.0 s) | 0 | 0 (20.9 s) | 0 | not fatal |
| **Optional JSON 404 handled by the part, then 3 s more setup** | **1 in 1.76 s** | 0 (7.9 s) | **1 in 1.65 s** | 124 (30 s cap: 5 sessions x 7 s) | **false positive** (N1) |
| **Optional image 404 with `onerror` handled, then 2.5 s more setup** | **1 in 1.71 s** | 0 (7.5 s) | **1 in 1.73 s** | 124 (30 s cap) | **false positive** (N1) |
| Setup awaits forever, no error | 124 (30 s) | 124 | 124 (30 s) | 124 | the backstop does not trip early |
| Bad query param `--w abc` (w=NaN) / `--w 0` | 1 in 2.9 s | 1 in 2.8 s | 1 in 2.8 s | not run | not a setup failure: stage gets ready, first frame throws a canvas drawImage error; same as before (N3) |

Spot checks of two desk breaks, new code: `launch/week-01/pack.json` moved aside, render 1 in 1.82 s, determinism 1 in 1.85 s, cause with `part1.js:27:65` and the 404; `hawking-card.jpg` moved aside, render 1 in 1.90 s, determinism 1 in 1.77 s, `failed request: 404 .../hawking-card.jpg (image)`. Both restored.

## (b) Healthy path, Part 1, 540x960

- `render.mjs --still 4,101`, new, old, new again (stills folder deleted between runs): t4 `46657496308d0982edbfedeed5d13429`, t101 `d7b5dcd5b811a0c854a29b8ce5b259a0` all three times, equal to the desk. Times 4.81 / 4.83 / 4.82 s.
- Reverse order `--still 101,4` (new): the same two md5s.
- `determinism.mjs` default stills: 5/5 identical in 4 orders, 27 s, exit 0 (884d166734 / e6c6688156 / 4665749630 / 2c1c76c3bf / 6ad4ac24d4). Old tool on the same part: exit 0; the two `--json` run maps are equal.

## (c) Code read of `stage-ready.mjs`

- **Harmless failed requests.** `favicon.ico` is skipped. Any other 4xx/5xx or network failure before ready is fatal unless `window.ready` follows within 1 s (GRACE_MS). A part that handles its own optional 404 and keeps setting up for longer than that is killed (proved above). No live part does this today: the only setup fetch in parts is Part 1's `pack.json`, which is required; fonts, voices, mouth, plate and textures are required too. So no regression on Parts 1 to 4, but the rule is a trap for a future part (N1).
- **Page errors** are fatal 150 ms after the first one, so the verdict on a harmless unhandled rejection depends on how soon setup finishes (N2). A real error, so acceptable.
- **After ready**: `off()` clears the timer and removes all three listeners; the race has settled, the `load` promise has resolved, and the init script only runs on a new document. Nothing can abort a long render mid-way. Timer firing between `load` resolving and `off()` is not possible (the continuation runs in the microtask queue). The tools' own `pageerror` / `console` handlers are pre-existing and only log.
- **Windows paths**: the module touches no file paths; `new URL(url).origin` only, no `.pathname`. The tools keep `fileURLToPath`. OK.
- Teardown: on a fast failure `exitStageFailure` closes browser and server (capped at 5 s) and exits 1; the abandoned 600 s wait has a `.catch`, so no unhandled rejection. Killed by SIGTERM, the tool prints `stage failed: ... Target page ... closed` (teardown noise, exit code is the signal's).

## (d) gen_parts.py and row 38

- Scratch regen with the working-tree sources: `diff -rq` against the repo shows no difference (caption chunk mismatches 15, the known count). Regen with HEAD's `kit.json`: only KIT-NEEDS.md line 51 (row 38) differs, so the row is generated from the edited field.
- Row 38 against STORYBOARD.md: C.03 (line 17) "the PAST door stays shut (no crack...)" = "shut in C.03 (no crack)"; 6.07 (line 131) "creaks open onto darkness" = same; 7.03 (line 144) "Ishu's silhouette steps in through the time door" = "steps through it in 7.03". Agrees with gate-cold-open-2026-12-01.md N3. N3 is closed. The old wording "opening onto darkness" remains only in two gate/evidence notes, not in any source.

## (e) Pack and style

- `node productions/brahmand/launch/week-01/check-pack.mjs`: PASS, 0 failures, 2 warnings (Parts over 90 s; 5 long-video hashtags), exit 0.
- Em dashes and en dashes added by the change: 0 in the diff, 0 in `stage-ready.mjs`, 0 in the two desk evidence files.

## Fix applied (real tree)

- `templates/brahmand-kit/README.md`, `kit/stage-ready.mjs` row: after "a request that fails while the stage still becomes ready within 1 s is not fatal" added ", so a part must not fetch an optional file in `setup()` (a handled 404 followed by more than 1 s of setup exits 1, QA 2 Dec)". No code changed.

## Notes

- **N1 (motion designer, next kit change):** the desk's "a part that catches its own optional 404 was not treated as fatal" holds only because that part was ready within 0.43 s. Options: (a) keep the rule and the README warning (applied); (b) let a part mark a request optional (e.g. a `?optional` query the helper skips); (c) make a failed request fatal only when no further request or progress follows. Recommend (b) when the first optional asset appears.
- **N2:** an unhandled rejection before ready is fatal only if setup lasts more than 150 ms after it. Fine for now.
- **N3:** `--w`/`--h` are not validated; a bad value fails fast (2.9 s) but with a canvas error, not "bad --w". Pre-existing, outside this change.
- The README's "within about 2 s" matches my numbers (0.84 to 1.90 s wall clock including Chromium launch); the desk's slowest was 3.07 s.
