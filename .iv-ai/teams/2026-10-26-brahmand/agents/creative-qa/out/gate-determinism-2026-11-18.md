# Creative QA gate: render-order determinism fix (2026-11-18)

**Verdict: PASS WITH NOTES**

Under review (uncommitted on main): `templates/brahmand-kit/kit/props.js` (partyRoom balloon bob now a closed-form function of t), new `templates/brahmand-kit/tools/determinism.mjs`, `templates/brahmand-kit/README.md` row 3b. Evidence from the motion designer: `agents/motion-designer/out/determinism-hashes-2026-11-18.md`, `t4-contact-before-after-540x960-2026-11-18.jpg`, `t4-diff-before-x16-2026-11-18.png`.

All renders: 540x960, swiftshader Chromium through global Playwright. Old-code and sequential runs used scratch copies (`/tmp/claude-0/qa-scratch/old` with `git show HEAD:templates/brahmand-kit/kit/props.js`, and `/tmp/claude-0/qa-scratch/new`). render.mjs was never run in the repo.

## 1. The tool (read, then run)
- determinism.mjs imports only fs, path, http, crypto, child_process (`npm root -g` only) and Playwright. It never calls master.mjs or render.mjs. It writes only to `--save` and `--json` when you pass them. Its static server is read-only.
- Orders: forward and reverse each in their own fresh page, every still alone in a new page, and every still twice in a row with the second render hashed. Each `session()` is a new page, so module state is fresh. The browser process is shared, which is fine for this bug.
- The part folder is unchanged after both repo runs: I hashed all 20 files before and after (`diff` empty). `git status` shows only the designer's files.
- Repo run with the default stills: **exit 0**, 5/5 identical. t 1 `188bd80cec`, 2.733 `8624763785`, 4 `f938043526`, 19 `e8d39ba553`, 91.5 `551190a574`. These match the claim.
- Extra stills (party 0 to 12.62 s, envelope 15.74 to 25.0 s) with `--still 0.5,2.75,6,9.5,12.5,16,17.5`: **exit 0**, 7/7 identical. Hashes: 0.5 `55f608a6c0`, 2.75 `829e743250`, 6 `e9765ae463`, 9.5 `c00de712f2`, 12.5 `77e6661b76`, 16 `0643c665ce`, 17.5 `b1281606e2`.

## 2. It catches the bug
Scratch copy with the HEAD props.js (the old `+=` line): **exit 1**, 2/5. t 1 `e90ad67984 / 0b52009fc3 / e90ad67984 / ff19957ba2`, t 2.733 has four different hashes, t 4 `68137eeac5 / f08036d545 / 4596019699 / dfed8dfba6`, and t 19 and 91.5 are stable. This matches the designer's "before" table hash for hash.

## 3. Sequential equivalence
I wrote a harness that renders frames in one session the way render.mjs's loop does, at 24 fps, frames 0..480 (t 0 to 20 s: the whole party shot, "two", and the envelope shot up to 17.5 s plus).
- Old code compared with new code: **481/481 frames byte-identical** (0 differ). Spot hashes: f0 `04aacccf30`, f24 `188bd80cec`, f66 `829e743250`, f96 `f938043526`, f290 `33ea33bf1c`, f302 `2610d4de9a` (last party frame), f380 `1ad8cc3583`, f420 `b1281606e2`.
- A still equals the matching preview frame. I checked this at seven times: t 0.5 = f12, 1 = f24, 2.75 = f66, 4 = f96, 6 = f144, 9.5 = f228, 12.5 = f300, 17.5 = f420. All md5s are equal.
- Caveat on the code comment ("the preview's frames keep their old balloon heights"): this holds exactly only for the unbroken party run from frame 0. The old code skipped `update` during the "two" shot (frames 303 to 377). So in the envelope shot the old running sum and the closed form differ by a constant per balloon. Frames still match because the envelope camera does not see the balloons; f420 shows table, glasses, cupcakes and cards only. The new behaviour is the correct one (a pure function of t). Only the comment's claim is narrower than written.
- At 30 fps (the final) the bob now has its 24 fps size, as the designer disclosed. No final has been rendered yet, so no shipped asset changes.

## 4. Visual check (contact sheet and frames)
`t4-contact-before-after-540x960-2026-11-18.jpg`:
- Cast, photo card and credit, all chips ("TIME TRAVEL", "PART 1 / 7", "HINDI", "ILLUSTRATION", "IV-AI"), the headline "Nobody came to the party", the Roman-letter caption and the framing are the same in before and after. On-screen text is English and Roman letters only.
- The diff image is concentrated in the balloon strip at the left edge, with only JPEG-block noise elsewhere.
- The balloons still bob: the bob term is unchanged in size for the 24 fps preview, and the sequential frames are identical to the old ones, which bobbed. Nothing in the frame was moved or restyled.

## 5. Scorecard: Pipeline line, Ep 01 Part 1
| Sub-line | Before | After |
|---|---|---|
| One command rebuilds | yes (`render.mjs <part>`) | yes |
| Same frame twice is identical | **no**: party stills differed by order and by render twice (old "twice" column) | **yes**: 12 stills in 4 orders, and the still equals the sequential frame |
| 540x960 preview exists | partial: `motion-designer/out/preview-ep01-part1-540x960-0-20s-2026-11-11.mp4` (0 to 20 s); `renders/` is gitignored and empty here | same; that 0 to 20 s preview is still valid because frames 0..480 are byte-identical |
| **Score** | **1/2** | **2/2** |

## Notes left open
1. Narrow the props.js comment: the closed form equals the old sum only while `update` ran on every frame since t 0. It held for party; envelope matches only because the balloons are off camera.
2. Windows: determinism.mjs (like render.mjs, pre-existing) builds ROOT from `new URL(import.meta.url).pathname`. On Windows that gives `/C:/...` and keeps `%20` for spaces. `fileURLToPath(import.meta.url)` is the safe form. I did not test this on Windows.
3. The tool checks only the still list it is given, and runs everything in one browser process. Add a party or update-active still for each new part with props, and use README row 3b's "no `+=` in update" rule as a review check. My grep found no other accumulators in kit/props.js, core.js or parts/*/*.js.
4. There is no full-length Part 1 540x960 preview on disk, only 0 to 20 s. Render one in a scratch copy before any final, since render.mjs without `--still` can rewrite loudness.json.

## Evidence files (scratch, not committed)
`/tmp/claude-0/qa-scratch/seq-old.json`, `seq-new.json` (481 md5s each), `det-old.log`, `det-extra.log`, `det-extra.json`, `frames-new/f420.jpg`.
