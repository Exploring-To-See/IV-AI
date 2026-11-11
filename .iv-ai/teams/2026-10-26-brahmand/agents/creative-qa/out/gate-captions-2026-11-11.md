# Creative QA gate: Part 1 captions line (Wed 11 Nov 2026 IST)

**Change gated:** the motion designer's uncommitted diff (`git status`): new `templates/brahmand-kit/tools/captions.py` and `rechunk.py`; how `richText` in `kit/core.js` reads `*` stars; `voices.py` / `voices_sarvam.py` now call `build_chunks`; `parts/ep01-part1/work/voices.json` rebuilt (59 -> 58 chunks); bigger chips and pills, and a new hook layout in `part1.js`; two README rows.

**Line:** Bhaag, "captions readable at 390 px and in sync". It scored 1/2 on 8 Nov. That score listed four faults: split `*key*` spans highlighted the wrong words in 4 chunks, "Kyun?" showed for 0.22 s, chips were about 9 px at 390 px, and the hook pills sat inside Instagram's top band.

## Verdict: PASS WITH NOTES. Line re-scored 2/2, Part 1 total 10/16 (was 9/16)

All four faults are fixed, and I checked each one myself. The caption words match HEAD and the script word for word. Sync holds at every chunk boundary I checked in the preview. The one open issue predates this change and should be the next fix: the caption width lets 12 of 58 chunks run past x 480 U, into the right-rail zone. The merge added 1 of those 12 (Note 1).

## Evidence (all my own runs, in `/tmp/claude-0/-home-claude/6e66b43f-8b0c-5336-9076-4a8363d5bf4d/scratchpad/qa/`)

### 1. rechunk.py --check
- Repo copy: PASS, exit 0. 17 lines, 58 chunks, at most 2 chunk starts in any 1 s window, shortest chunk 0.50 s. The voices.json md5 was `6e1964cf…` before and after the run, so `--check` is read-only.
- HEAD's voices.json: FAIL, exit 1, 9 problems. That matches the designer's BEFORE file exactly.
- Broken inputs I made, each FAIL with exit 1:
  - an unbalanced span (`rakhi. Aur *ek bhi mehmaan`)
  - a 0.20 s chunk
  - a changed word (`gaya` for `aaya`)
  - 4 chunk starts inside 1 s
  - a double opening star (`**Kal*,`)
- `--dry` on a copy of the current file changes 0 lines, so rebuilding is idempotent.
- **Gap:** `--check` passes a chunk whose `at` is shifted 0.6 s off its first word (`bad-desync.json`, exit 0). It does not check sync (Note 2).

### 2. Word for word
- For all 17 lines, the plain caption text is identical across HEAD voices.json, the new voices.json and `scripts/ep01-parts/voice/part1.short.json`.
- Every field other than `chunks` is identical to HEAD: each line's `words`, start and end times, plus `fps`, `total`, `engine`, `cast` and `stage`.
- Every chunk's `at` equals one of its line's word times, and every `until` equals the next chunk's `at`. There are no gaps or overlaps.
- I ran the new `richText` parser over every new chunk and compared it with the script's highlights (old parser on the full caption). 16 of 17 lines match. Line 16 differs only in the comma after "Kal": it was marigold and is now white, which is better.

### 3. Stills at 540x960, reviewed at 390 px wide
I rendered t = 1, 4, 13.4, 19, 30, 51, 62, 97 and 98 in a "before" tree (HEAD) and an "after" tree (working copy). The sheets have the safe zones drawn on: red lines at 125 U and 785 U (Instagram's 250 px and 350 px bands at 1080x1920) and a green line at 480 U (right rail).
- Marigold now falls on the right words:
  - t4 "**nahi** aaya." (HEAD highlighted "aaya.")
  - t19 "**baad** bheja gaya." (HEAD highlighted "bheja gaya.")
  - t98 "**Part 2**:" (HEAD highlighted only the colon)
  - t97 "**Kal**,"
  - t13.4 "**Kyun?** Itne bade vaigyanik" stays up 1.44 s
- Hook (t1):
  - The TIME TRAVEL and PART 1 / 7 pills now centre at 150 U, with their top edge at about 136 U, below the 125 U band. HEAD had them at 120 U, inside the band.
  - The headline (35 U) fits inside x 66 to 474 U.
  - The HINDI pill (18 U) clears the photo card by about 15 U.
  - The hook still lands by 2 s and fades by 2.8 s.
- Chips:
  - Every small chip moved from 10 to 15 U up to 18 U, which is about 13 px at 390 px. The motion designer's sheets c/d confirm this at t = 8, 22.5, 40, 51, 62, 77, 91.5, 93 and 100.
  - ILLUSTRATION moved from 900 U on the right, inside the bottom band and the rail, to 762 U on the left, clear of both.
  - The NEWTON pill's top edge is at 126 U, which clears the band by only 1 U (Note 3).
- On-screen text is English only. Captions are Roman Hinglish, as before.
- The cast is unchanged and not mirrored. At t30 the kada is on Ishu's right wrist (viewer's left) and the watch is on his left.
- I found no collisions. The tease, light-rule and Einstein pills all sit above the speaker pill's top edge (498 U).

### 4. Determinism
- With the same order, t19 and t97 hash the same across 4 renders: `e8d39ba5…` and `55cff90f…`.
- t4 depends on which time was rendered just before it, in both trees.
  - After tree: alone or after t97 gives `c87a82a2…`; after t19 gives `1940f28b…`; after t1 gives `402ae489…`. PSNR is 58.6 dB.
  - HEAD tree: alone gives `d4af6762…`, after t1 gives `a93bdead…`. PSNR is 59.8 dB.
- This is the known issue and predates this change. It is wider than "first frame after load": the party scene keeps state from the previous render. A full video renders frames in order and is not affected.

### 5. Regressions
- `richText` gives the same output as before on balanced text:
  - With the new core.js on HEAD's part1.js and voices.json, stills at t30, t51 and t62 are byte-identical to HEAD's (`496ef136…`, `e65f95c6…`, `6403b38f…`).
  - In a mock canvas, 55 of HEAD's 59 chunks and all 3 part1.js literals render the same calls. The 4 that differ are the 4 previously broken chunks, now fixed.
- **Latent regression:** a star right after punctuation or inside a word now inverts the highlight (Note 4).
  - `"*Kal*"` used to highlight `Kal`; it now highlights the opening `"` and leaves Kal white.
  - `(*Kal*)` and `un*break*able` invert the same way.
  - No current text has this. For captions, `--check` flags it as unbalanced. For literals in part JS files, nothing checks it.
- Python:
  - `py_compile` passes on all 4 tools.
  - With stub `soundfile`, `voices` and `voices_sarvam` import cleanly. `voices.chunk_words is captions.chunk_words` is True. I did not run Sarvam.
  - Synthetic tests of `build_chunks` pass: a span across 2 chunks is closed and reopened, and a short "Kyun?" is merged. A one-chunk line shorter than 0.33 s cannot be merged; `check_line_chunks` flags it, as it should.
- Other users:
  - `richText` is used only by `ep01-part1/part1.js`.
  - `templates/shorts/aaj-ka-zila/tools/voices.py` has its own `chunk_words` and is not affected.

### 6. Sync (preview mp4, 0 to 20 s, 24 fps)
- Frames on either side of four chunk boundaries (3.82, 13.298, 14.738, 18.568) show the right chunk on the right side of each boundary. At 13.25 s there is no caption, as expected.
- Audio onsets of lines 0 to 3 fall within 10 ms of their first word times: 0.01, 4.77, 13.30 and 16.40 s.
- I did not check word times inside lines: no local Whisper (`whisper`, `faster_whisper`) is installed, so I skipped ASR as instructed.

## Notes (issues, with file:line)
1. **Captions run into the right rail.** `productions/brahmand/parts/ep01-part1/part1.js:70` sets `maxW: W * 0.86`, so a line can be up to 464 U wide and reach x 502 U. Measured in the browser with Mukta 800 at 38 U: 12 of 58 chunks end past 480 U (HEAD had 11 of 59). Examples are "Aur yahin se *time khinchne*" at 502 U and "poore brahmand mein jaise" at 501 U. The merged chunk "*Kyun?* Itne bade vaigyanik" (493 U) is the new one. 9 chunks wrap to two lines, and at t51 the wrap sits over the small clocks (this predates the change). The comment in `templates/brahmand-kit/tools/captions.py:117` assumes about 26 characters per line, but at 38 U that is about 460 U. Fix before posting: use maxW ≤ 0.76 W (410 U, so text ends by 475 U), or shift the caption centre left. This belongs to the Platform package safe-zone line, not to a re-score of this line.
2. **`--check` does not test sync.** `templates/brahmand-kit/tools/rechunk.py:39` (`check`) should also assert that each chunk's `at` equals its first word's `at`, and that each `until` equals the next chunk's `at`.
3. **NEWTON pill margin.** At `part1.js:153` its top edge sits at 126 U, 1 U below the top band. Use 145 U for margin.
4. **Star rule regression.** At `templates/brahmand-kit/kit/core.js:196` (and `captions.py:62`), a star preceded by any non-space character counts as closing, so `"*Kal*"` and `(*Kal*)` invert. Treat a star as opening when the previous character is a space or opening punctuation (`"'(`), and as closing only when it follows a word character or closing punctuation. `core.js:200` (forcing `parts[0]` to marigold) has the same blind spot.
5. **Determinism (predates this change).** The t4 still depends on the previous render time (PSNR 58 to 60 dB). For gate hashes, render each still in a fresh page or rewind the scene.
6. **Housekeeping.** My `py_compile` run left `.pyc` files in `templates/brahmand-kit/tools/__pycache__/`. They are gitignored and nothing to commit.

## REPORT
- **verdict:** PASS WITH NOTES
- **score:** "captions readable at 390 px and in sync" goes from 1/2 to 2/2. Part 1 goes from 9/16 to 10/16.
- **evidence:**
  - rechunk `--check`: PASS on the repo; FAIL on 5 broken inputs; read-only (md5 unchanged); idempotent.
  - Plain text matches HEAD and part1.short.json on 17/17 lines; non-chunk fields are identical.
  - Before/after stills t1, 4, 13.4, 19, 30, 51, 62, 97 and 98 at 390 px with safe zones drawn (`qa/sheet1-4.jpg`).
  - With the new core.js on HEAD inputs, stills t30, 51 and 62 are byte-identical to HEAD.
  - Preview frames at 4 chunk boundaries are correct; line audio onsets are within 10 ms.
  - Determinism hashes are in `qa/det/`.
- **issues:**
  - `part1.js:70` (12 of 58 caption chunks past 480 U, into the right rail)
  - `rechunk.py:39` (no sync check)
  - `part1.js:153` (1 U margin)
  - `core.js:196` and `core.js:200` with `captions.py:62` (stars after punctuation or inside words invert)
  - t4 still depends on the previous render (predates this change)
- **lessons:**
  - Run a highlight parser on edge inputs (`"*x*"`, `(*x*)`, `un*x*y`) as well as the part's own text. A rule that is right for the data can still be wrong in general.
  - Measure caption line widths in the browser for every chunk against the rail line. A character limit in a comment is not a width.
  - A still's hash can depend on the previous render time, not only on being first after load. Hash stills alone and after a neighbour.
  - Feed a checker a desynced input as well as unbalanced ones; "in sync" needs its own assertion.
- **skills_used:**
  - `gated-production`: render-twice, 390 px review, before/after pairs.
  - `instagram-reels-publishing` (safe zones): applied from memory and the brief, not loaded.
  - `.iv-ai/memory/creative-qa.md` items: hash in both orders; test checkers on broken inputs; check spans across chunks; check mirroring; verify the premise against the file.
