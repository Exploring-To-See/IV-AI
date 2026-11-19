# Gate: Ep 01 Part 1 full-length 540x960 preview, loudness on the muxed file, render.mjs mux fix (19 Nov 2026)

Creative QA. Inputs: video editor report `agents/video-editor/out/full-preview-2026-11-19.md` and its sheets; preview mp4 in the scratch worktree (`scratchpad/wt`, HEAD plus the render.mjs fix); pre-fix `scratchpad/before.mp4`; uncommitted `templates/brahmand-kit/kit/render.mjs` (repo copy and worktree copy are byte-identical, checked with diff). Every number below I measured myself unless marked "editor".

## Verdict: PASS WITH NOTES

The upgrade does what it says: a full-length 540x960 preview exists, the last frame is back, audio is unchanged, loudness passes on the muxed file, and the mux fix is correct for full and range renders. One blocker for the 1080x1920 final, not for this gate: the "ONE SIMPLE RULE" pill on the 1905 card reads "MPLE RULE" for about 2.5 s (note 1). It is a pre-existing kit bug, not caused tonight.

## Evidence

### A. The render.mjs fix (`-shortest` replaced by `-frames:v n1-n0`)
| Check | Before (before.mp4) | After (fixed mp4) |
|---|---|---|
| Video frames (ffprobe -count_frames) | 2500, 104.167 s | 2501, 104.208 s |
| Audio | aac 2 ch 48 kHz, 104.207 s | same, 104.207 s |
| Audio packet MD5 (stream copy) | f600c6d853a3b50ab90464325e1ae863 | f600c6d853a3b50ab90464325e1ae863 (identical) |
| Decoded video framemd5, frames 0 to 2499 | | 2490 identical; the last 10 (2490 to 2499) differ, x264 end-of-stream lookahead now sees one more frame. Expected, not a defect |
| File sha256 | 0136bf21... (matches editor) | b0732de7... |

Range renders, run by me from the worktree with the full 2501-frame cache present (each about 2 s, nothing rendered, voice-mix.wav and loudness.json sha256 unchanged before and after):
| Command | Video | Audio | Read |
|---|---|---|---|
| `--from 30 --to 32` | 48 frames, 2.000 s | 2.000 s | exact; the cached frames after f00767 are not read |
| `--from 100 --to 104.207` (tail, nonzero from) | 101 frames, 4.208 s, first frame PSNR 47.2 dB against f02400.jpg | 4.207 s | exact, last frame f02500 included |
| `--from 30.03 --to 30.5` (fractional) | 11 frames from f00721 (30.042 s) | starts 30.030 s, 0.448 s | 11.7 ms A/V offset at the range start; this is the pre-existing `Math.round` of n0 against the audio `-ss`, not the fix; max half a frame (20.8 ms), previews only |

Verdict on the diff: correct. `-frames:v` is an output option counting from `-start_number n0`, so nonzero `--from` works. It cannot over-read the cache and it no longer depends on the audio length. Edge cases, none caused by the fix: a gap in the cache inside the range still ends the image2 input early (same as before); `--from >= --to` gives `-frames:v 0` (was already broken).

### B. Loudness on the muxed full-length file
`node templates/brahmand-kit/tools/master.mjs productions/brahmand/parts/ep01-part1 --check <fixed mp4>`: integrated -14.05 LUFS, true peak -2.13 dBTP, LRA 4 LU, PASS, exit 0. Independent ffmpeg ebur128 (peak=true): I -14.0 LUFS, LRA 4.2 LU, true peak -2.1 dBFS. Targets: -14 +/- 0.5, true peak at most -1.5 dBTP.

Picture-size independence, re-tested with the NEW mux flags: a 1080x1920 black-frame mux (`-ss 0 -t 104.207 -i voice-mix.wav -c:a aac -b:a 160k -ac 2 -frames:v 2501 -movflags +faststart`) gives audio packet MD5 f600c6d853a3b50ab90464325e1ae863, the same bytes. So the 1080x1920 final made from this wav carries exactly these measured bytes, unless a cover frame, bed or SFX is added.

### C. Watch muted (contact sheet, caption sheet, 10 frames I decoded from the mp4: 16.5, 30, 43.7, 60, 68, 72, 75.6, 90, 103 s and frame 2500)
- On-screen text English, Roman letters only. Scan of `kit/*.js` and `parts/ep01-part1/*.js` finds 0 Devanagari characters. `voices.json` carries Devanagari only in the `tts` field (Sarvam input); no kit or part code reads `tts`, captions come from `caption`. None seen in any frame.
- Captions sit at about y 545 to 600 U on every shot I checked, including the Earth shot and the robot shots (the editor's "760 to 790 U" is wrong but in the safe direction), well inside the 125 U and 785 U guides.
- 390 px check (16.5 s "Kyunki invitation party ke" on the cream table, 75.6 s chunk 42 "Khade ho ya rocket mein", 72 s "Light ki speed har dekhne"): all three readable. The cream-table caption is the weakest; the dark stroke carries it. Wrap widows ("ke", "mein", "dekhne") confirmed.
- Cast on-model in every sampled frame; the kada is on Ishu's right wrist (viewer's left) at 30 s and 43.7 s, so not mirrored.
- Frame 2500 (104.167 s) is the PART 2 TOMORROW end frame, intact.
- New finding, note 1: "ONE SIMPLE RULE" pill at 66.8 to 69.3 s shows "MPLE RULE".

### D. Determinism (stills against cached preview frames)
| Frame | Still alone (own process) | Still after a neighbour (order 91.67 then 43.71) | Cached preview jpg |
|---|---|---|---|
| f01049, t = 1049/24 | 3ebc73ec8052c92e9392de9a219c9140 | 3ebc73ec... | 3ebc73ec... (f01049.jpg) |
| f02200, t = 2200/24 | c2bdf1c7d5affd61aa03ac218a710e1b | c2bdf1c7... | c2bdf1c7... (f02200.jpg) |
All equal. Stills about 5 to 14 s each.

### E. Lip sync, line 8 (Ishu, "Par" at 43.72 s, audio onset 43.70 s per editor)
Frames 1045 to 1056 cropped on the mouth (wide shot, face about 140 px wide at 540): the mouth holds a closed rest line through 43.71 to 43.79 s and opens slightly at 43.833 s (frame 1052), matching the editor's +113 ms. The opening is a few pixels. Because the rest shape reads as closed lips, the delay plays as a held "P" closure and is not visible as a sync slip at 24 fps on a phone. Not a fail; the editor's bilabial idea (open one or two 30 fps frames earlier) is a nice-to-have.

## Scores (IMPROVE.md section 3)
| Line | Before | After | Why |
|---|---|---|---|
| Pipeline: "a preview at 540x960 exists before any final" | partial (0 to 20 s only) | yes | full 2501-frame, 104.208 s preview, one kit command, sheets cover 0 to 104 s |
| Pipeline total, Ep 01 Part 1 | 5/6 | **6/6** | |
| Bhaag Loudness, Part 1 | 1/2 | **2/2** | the 8 Nov hold was that the pass came from a test encode, not a muxed render; tonight `--check` passes on a muxed full-length render made by render.mjs, and a 1080x1920 mux with the same flags carries byte-identical audio. Condition kept as a release step: run `--check` on the 1080x1920 final (and again if a cover frame, bed or SFX is added) |
| Bhaag Cast, Part 1 | 1 | 1 (unchanged) | line 8 is not a visible slip, so no drop; no rise either: 2 needs a real-time watch with sound of the full render (frame sampling is not a motion review) and the 5-line offset table extended to every on-screen Ishu line |
| **Part 1 Bhaag total** | **12/16** | **13/16** | |

## Notes
1. **Blocker for the 1080x1920 final (pre-existing):** `einsteinCard()` in `parts/ep01-part1/part1.js` sets `g.textAlign = "center"` and then calls `pill()`; `pill()` in `templates/brahmand-kit/kit/core.js` (line 216) draws its text at the pill's left padding but inherits the caller's textAlign, so the text is centred on the left edge and "ONE SI" falls outside the pill, dark text on the dark card. Seen at 67.5, 68, 68.5, 69 s ("MPLE RULE"). One-line kit fix: set `g.textAlign = "left"` inside `pill()` after `g.save()`. It changes every frame that shows the pill, so re-render 66.5 to 69.5 s and re-check; grep other callers that set textAlign before `pill()`.
2. `render.mjs` reuses any cached frame that exists, without checking it was made by the current code (pre-existing). Tonight is fine (ranges A and B and the assemble all ran at the same HEAD in one worktree), but after any part.js or kit change the cache must be cleared, or the final can mix old and new frames. Worth a stamp (hash of part.js, kit, voices.json) in the frames folder.
3. Range renders start up to half a frame off the audio when `--from` is not a multiple of 1/24 s (11.7 ms at 30.03). Previews only; snapping `from` to n0/FPS for the audio `-ss` fixes it.
4. Editor's notes stand and are for the motion designer: caption backing on the cream table plates (16 to 25 s), balanced two-line wraps, captions over the small clocks (52 to 58 s), chip echoing the caption at 42.2 s.
5. Minor report corrections: audio stream reads 4885 packets with -count_frames (4886 in nb_frames); caption y positions are about 545 to 600 U, not 760 to 790 U on the Earth and robot shots.

## Questions for Ishan
1. Ishu's lines measure 2.9 LU louder than IV-AI's (editor's per-speaker numbers). (a) Listen first on the next full preview with earphones, then decide (recommended) (b) apply about -2.5 dB on Ishu lines in master.mjs now (c) keep: the excited, louder Ishu is the casting.
2. The loudness line was raised to 2/2 on a muxed 540x960 render with identical audio bytes. (a) Accept, with `--check` on the 1080x1920 final as a release step (recommended) (b) hold at 1/2 until the 1080x1920 final exists.

## Scratch evidence (not committed)
`/tmp/claude-0/-home-claude/01341bba-bd76-5b8e-96ec-4371b0a0145c/scratchpad/qa19/`: `old.fmd5`, `new.fmd5`, `dummy1080.mp4`, `row1.png`, `row2.png`, `s390.png`, `rule.png`, `lip.png`, `fr/`. Range mp4s written into the worktree `renders/` (30-32, 100-104.207, 30.03-30.5); the worktree stills `t43.71` and `t91.67` were overwritten.

## Orchestrator follow-up (19 Nov, after the gate)
Note 1 applied: `pill()` in `templates/brahmand-kit/kit/core.js` sets `g.textAlign = "left"`. Stills every 0.5 s over the whole Part (209) compared with the cached frames: only 66.0 to 69.0 s differed. Frames 65.5 to 69.5 s re-rendered; their stills match the new frames; the full preview reassembled (2501 frames, `--check` PASS). Before and after: `agents/video-editor/out/pill-before-after-540x960-2026-11-19.jpg`.
