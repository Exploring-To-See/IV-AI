# Brahmand kit: stage setup fails fast (2 Dec 2026, motion designer)

Pipeline line "One command rebuilds the asset", IMPROVE.md section 6 open question 25 Nov, option (a).

## Change

- New `templates/brahmand-kit/kit/stage-ready.mjs` (Node side, no imports). `openStage(page, url, { part, timeout })` replaces `page.goto` + `waitForFunction(window.ready)`. `exitStageFailure(e, cleanup)` prints the error, closes the browser and server (the close is capped at 5 s), then exits 1.
- What counts as a failure before `window.ready`:
  - **Page error.** It is fatal about 150 ms after it fires.
  - **Failed request** (4xx/5xx or a network failure; `favicon.ico` is ignored). It is fatal after a 1 s grace period, unless the stage becomes ready first.
- What the failure message prints:
  - the cause;
  - the `file:line:col`, taken from the window `error` event. Playwright's `pageerror` drops it for module syntax errors.
  - the failed requests;
  - the part path.
- The 600 s timeout stays as the backstop for a slow but healthy setup. If it is hit, the message says "stage not ready after N s with no page error or failed request".
- All listeners are removed once the stage is ready, so nothing changes after `ready`.
- `kit/render.mjs` and `tools/determinism.mjs` each change 2 lines: they import the helper and call it. The README has one new row about this behaviour.

## Before / after (scratch tar copy without .git; old runs capped at `timeout 60`)

| Break | old render.mjs | old determinism.mjs | new render.mjs | new determinism.mjs | Cause printed by the new tools |
|---|---|---|---|---|---|
| `launch/week-01/pack.json` moved aside | 124 (still waiting at 60.1 s) | 124 (60.1 s) | **1 in 2.70 s** | **1 in 2.24 s** | `Error: part1: /productions/brahmand/launch/week-01/pack.json 404` + `failed request: 404 .../pack.json (fetch)` |
| Syntax error in a copied part js | 124 (60.2 s) | 124 (60.2 s) | **1 in 0.66 s** | **1 in 0.63 s** | `SyntaxError: Unexpected token ';'` `at /productions/brahmand/parts/ep01-break-syntax/part1.js:21:50` (old printed no location) |
| `throw` in `setup()` | 124 (60.2 s) | 124 (60.2 s) | **1 in 0.86 s** | **1 in 0.89 s** | `Error: break-throw: ...` `at .../ep01-break-throw/part1.js:21:59` |
| Part imports a missing module (`props.js` -> `propz.js`) | 124 (60.2 s) | 124 (60.2 s) | **1 in 1.50 s** | **1 in 1.49 s** | `TypeError: Failed to fetch dynamically imported module` + `failed request: 404 /templates/brahmand-kit/kit/propz.js (script)` |
| `work/voices.json` missing | 124 (60.2 s) | 124 (60.2 s) | **1 in 1.47 s** | **1 in 1.46 s** | `SyntaxError: ... Unexpected end of JSON input` + `failed request: 404 .../work/voices.json (fetch)` |
| `assets/photos/hawking-card.jpg` missing (`loadImg` never resolves, no page error) | 124 (60.0 s), printed only a generic 404 line | 124 (60.0 s), printed nothing | **1 in 3.07 s** | **1 in 2.41 s** | `failed request: 404 /templates/brahmand-kit/assets/photos/hawking-card.jpg (image)` |
| Kit module missing (`cast-v3/src/ishu.js`, static import of core.js) | 124 (60.0 s), generic 404 line | 124 (60.0 s), nothing | **1 in 1.83 s** | **1 in 1.40 s** | `failed request: 404 /productions/brahmand/cast-v3/src/ishu.js (script)` |

The old tools would have waited 600 s and then died with a generic `Timeout 600000ms exceeded`. The seconds above are the wall clock time for the whole process, including the Chromium launch.

Two more checks used the helper directly, with `tools/backstop.mjs` in scratch:
- **Setup that awaits forever with no error**, run with a 4 s timeout: it rejected at 4.15 s with "stage not ready after 4.1 s with no page error or failed request, for part ...". The backstop path works.
- **A part that catches its own optional 404** (`fetch('/optional-missing.json').catch`): READY at 0.43 s. It was not treated as fatal.

## Healthy path unchanged (Part 1, 540x960)

`render.mjs --still 4,101,1,19`, old and new code, md5 of the JPEGs:

| t | old | new |
|---|---|---|
| 1 | 884d16673471aefdb86eab8b6dc6d048 | 884d16673471aefdb86eab8b6dc6d048 |
| 4 | 46657496308d0982edbfedeed5d13429 | 46657496308d0982edbfedeed5d13429 |
| 19 | 2c1c76c3bf503e8f476d859349a456a3 | 2c1c76c3bf503e8f476d859349a456a3 |
| 101 | d7b5dcd5b811a0c854a29b8ce5b259a0 | d7b5dcd5b811a0c854a29b8ce5b259a0 |

Speed on `--still 4,101`, two alternating runs each: new 5.07 s and 5.06 s, old 5.11 s and 4.97 s. Both exit 0.

`determinism.mjs productions/brahmand/parts/ep01-part1` (default stills 1, 2.733, 4, 19, 91.5):
- New code: 5/5 identical in 4 orders, 28 s, exit 0.
- Old code: 5/5 identical in 4 orders, 28 s, exit 0.
- The `--json` runs maps from the two versions are equal, every order and every still: 884d166734 / e6c6688156 / 4665749630 / 2c1c76c3bf / 6ad4ac24d4.

The applied files were then run in the real tree with `determinism.mjs ... --still 4,101`: 2/2 identical in 4 orders (4665749630, d7b5dcd5b8). That tool writes nothing to the part folder.

## Real tree after applying

`git status --short`: `M README.md`, `M kit/render.mjs`, `M tools/determinism.mjs`, `?? kit/stage-ready.mjs`. There is also an untracked `researcher/out/lesson-2026-12-02.md`, which belongs to the researcher desk, not this one.

`git diff --stat`: 3 files, 8 insertions, 3 deletions.

No changes to `loudness.json`, voice files, renders or part files. Every render ran only in the scratch copy.

Score: "fails fast with cause" 0/1 -> 1/1 (7 of 7 breaks, both tools). "Healthy render unchanged": 1/1 (byte-identical stills, same determinism table).

Full logs: `failfast-terminal-2026-12-02.txt` (same folder).

## Extra: KIT-NEEDS row 38 (`time-door`) doc drift, QA note N3 from 1 Dec

QA's note N3 on 1 Dec flagged that row 38 described the door as "opening onto darkness". C.03 needs the door shut.

**Source change.** The fix was made in `src/kit.json`, the file that generates KIT-NEEDS.md. The `time-door.what` field now reads: "Door labelled PAST: shut in C.03 (no crack), creaks open onto darkness in 6.07, Ishu's silhouette steps through it in 7.03; ...". Each of the three uses matches its STORYBOARD V line.

**Check before applying.**
- I first regenerated the files in scratch with the old source. The output was byte-identical to the real tree. The run reported 15 caption chunk mismatches, which is the known, normal count.
- I then regenerated with the edit. Only the edited `kit.json` line and KIT-NEEDS.md line 51 changed.

**Real tree.** `git diff --stat` for this fix: kit.json 1 line, KIT-NEEDS.md 1 line. kit.json is read only by `gen_parts.py`.
