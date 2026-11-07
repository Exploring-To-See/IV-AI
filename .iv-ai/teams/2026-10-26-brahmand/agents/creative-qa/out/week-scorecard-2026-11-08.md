# Week scorecard, Sun 8 Nov 2026 (IST): Ep 01 Bhaag Parts 1 to 7 and the Saturday long video

Creative QA, nightly IV-AI Brahmand run (Sunday: score the week, choose next week's weakest lines). Scorecard lines from `productions/brahmand/IMPROVE.md` section 3, each 0 to 2. Rules: CHANNEL.md section 9. Nothing committed or pushed by this desk; no paid calls; nothing public.

**How lines were scored**
- A line that needs a render, a voice or a master that doesn't exist scores **0, "not rendered"**. That covers captions, cast and loudness on Parts 2 to 7, which have script and voice-script files only.
- Hook: when only the script exists, the score is capped at 1 (the words are judged, the picture isn't). It is 0 when the script alone already misses 2 s. Spoken times for Parts 2 to 7 are the generator's word-rate estimates (2.45 Devanagari words/s), not measured.
- Facts: 2 = every claim has a FACT-CHECK row whose source is the CHANNEL.md section 9 kind (NASA, ESA, ISRO, peer-reviewed, university, NIST and the like). 1 = every claim has a row, but at least one claim rests only on Wikipedia or a secondary page.

## Evidence run tonight
| Check | Result |
|---|---|
| `gen_parts.py` has no `--help` or check mode (it always writes). I ran it on a scratch copy (parts dir + `ep01-time-travel.md` + Gate A `ep01.src`) and diffed the result against the repo | Exit 0, every check passed: Shorts 107.0 to 117.6 s, long 13:41, no on-screen Devanagari, Gate A word-for-word flags, kit ids, ≥3 key frames. **No drift**: `diff -rq` finds the whole folder byte-identical to the committed one, including all 15 generated files (5 .md, timings.json, storyboard-data.json, 8 voice scripts). It also reports 15 caption chunk mismatches (captions split by word share) and 1 unused kit id (`speed-bar`) |
| Part 1 captions from `parts/ep01-part1/work/voices.json` (Sarvam, 17 lines, 104.674 s measured vs 108.98 s estimated in timings.json) | 59 chunks. Highest flash rate: 2 chunk starts in any 1 s window (rule ≤ 3: pass). Average 0.56 chunks/s. **1 chunk under 0.33 s: "Kyun?" at 13.30 to 13.52 (0.22 s).** Chunk text matches `voice/part1.short.json` captions word for word (0 mismatches). **8 chunks split a `*key*` span** across two chunks (lines 0, 3, 13, 16) |
| Part 1 stills, rendered by me in a scratch copy (`render.mjs --still`, 540×960, downscaled to 390 px): t = 1.0, 4.0, 13.4, 19.0, 82.5, 91.5, 98.0 | Sheets: `week-scorecard-2026-11-08-part1-390px-a.png`, `-b.png` (next to this file). **Wrong highlights confirmed on screen**: "nahi **aaya.**", "baad **bheja gaya.**", "km/s **se chalti dikhegi.**" and "Part 2**:**" turn marigold on the wrong words. The cause: `richText` (`templates/brahmand-kit/kit/core.js:189-190`) restarts the key state on every chunk, so the second half of a split span is inverted. Main captions (38 U, about 27 px at 390 wide) are readable; the small chips ("1 SECOND = 7.5 LAPS OF EARTH", "A train, a torch and a clock that slows down", "STANDING / IN A ROCKET") are about 9 px at 390 and not readable |
| Hook safe zone, Part 1 t = 1.0 | Pills "TIME TRAVEL" and "PART 1 / 7" sit at y 230 to 246 px (at 1080×1920), inside Instagram's top ~250 px UI band (`instagram-reels-publishing`). The headline "Nobody came to the party" spans x 32 to 1048 of 1080 (the cover's safe box is x 60 to 960). Captions sit at y ≈ 1120, inside the safe zone |
| Same frame rendered twice | t = 91.5: identical md5 both runs. **t = 1.0 and t = 4.0: not bit-identical** (PSNR 57.3 and 59.8 dB, invisible to the eye). They differed when the render order changed (1.0 first vs 4.0 first), so some state depends on what was rendered before (first frame after load). Pipeline line "same frame renders twice identically": 1 |
| Cast, Part 1 stills | Ishu is the v3 3D toy; IV-AI's stencil reads "IV-AI" (not पथिक-१). No `scaleX(-1)`, `scale.x = -1` or `mirror` in `part1.js`, `kit/*.js` or `cast-v3/src`. `mouth.json`: 3,141 frames per character (104.7 s); IV-AI's mouth is shut outside his lines, Ishu's has 1 stray open frame. Lip sync not seen in motion (no video render reviewed); no ASR check output (`check_asr.py`) in `work/` |
| Loudness, Part 1 | Committed `work/voice-mix.mp3`: mono, −16.0 LUFS, TP −1.25 dBTP (orchestrator's numbers; also in the video editor's new `work/loudness.json` "before"). Fails. The fix is in progress tonight on the video editor desk and is not scored here |
| Claims vs FACT-CHECK (script of all 7 Parts vs `src/facts.json` "used in") | No claim lacks a row: every numeric or factual line restates F1 to F49. The "used in" column misses 3.06 (muons overhead, F16) and 4.03 ("near heavy things time slows", F19/F20). F23's claim cell still says 1.7 m and 463 ns, while its change cell says 1.75 m and 476 ns. Rows that rest on Wikipedia alone: F1 to F3, F7, F10, F16, F18, F38, F39, F46 |
| Part descriptions vs the sources of their own claims (POSTING.md) | Part 1 lacks the F7 source (special relativity: Part 1's payoff, the light-speed rule). Part 5 lacks F6 and F19 (1905 and 1915 at 5.07). Long description lacks F9 (NASA Earth fact sheet: "7.5 laps") and still has the placeholder "[check the credit line]" (POSTING.md:297) |

## A. Bhaag (daily Part), 8 lines × 2 = 16
Line key: Hook = hook in 2 s, picture and words together · Pay = one payoff · Cliff = cliffhanger into tomorrow · Capt = captions readable at 390 px and in sync · Cast = on-model and lip-synced · Facts = every claim in FACT-CHECK with a source · Bridge = "Poori kahani" bridge to the long video · LUFS = −14 LUFS, TP ≤ −1.5 dBTP.

| Part | Hook | Pay | Cliff | Capt | Cast | Facts | Bridge | LUFS | Total |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | **8/16** |
| 2 | 1 | 2 | 2 | 0 nr | 0 nr | 1 | 0 | 0 nr | **6/16** |
| 3 | 0 | 2 | 2 | 0 nr | 0 nr | 1 | 0 | 0 nr | **5/16** |
| 4 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | 0 | 0 nr | **7/16** |
| 5 | 0 | 2 | 2 | 0 nr | 0 nr | 2 | 0 | 0 nr | **6/16** |
| 6 | 1 | 2 | 2 | 0 nr | 0 nr | 1 | 0 | 0 nr | **6/16** |
| 7 | 0 | 1 | 1 | 0 nr | 0 nr | 1 | 1 | 0 nr | **4/16** |

nr = not rendered (no voice, render or master exists for Parts 2 to 7; only `voice/partN.short.json`).

**Why, line by line**
- **Hook.** Part 1 (measured): the picture (party room and Hawking card) and the hook text are on frame 0. The voice says "Stephen Hawking ne ek party rakhi" by about 2.2 s, but "ek bhi mehmaan nahi aaya", the words the hook text promises, come at 2.97 to 4.57 s, after the hook text has faded (2.4 to 2.8 s, `part1.js` `hook()`). The pills also sit in the IG top UI band. Parts 2 to 7, first spoken sentence (estimate): P2 6 words, about 2.4 s, matches "A moving clock runs slow" (1). P3 18 words, about 7.3 s (0). P4 "Ruko. Mera sir..." under 3 s (1). P5 16 words, about 6.5 s (0). P6 9 words, about 3.7 s, with the numbers inside 2.5 s (1). P7: the hook text is "You see the past every night", but the first sentence (11 words, about 4.5 s) is "no sure way back found yet", so the promise arrives second (0).
- **Pay.** P1 stacks four ideas (the party was an experiment, one kind of time travel is proven, Newton vs Einstein, the light-speed rule; PARTS.md payoff cell) (1). P7 has two payoffs by design ("going back: unknown" and "you see the past") (1). The rest have one.
- **Cliff.** P1 to P6 end on a concrete "Kal, Part N: ..." tease. P7 voices variant A, "Kal, nayi kahani: Suraj 1 second...", which promises Ep 02 tomorrow, but no Ep 02 script exists in `productions/brahmand/scripts/`. PARTS.md says to use variant B in that case (1).
- **Capt (P1 = 1).** Word for word, flash rate within the rule, inside the safe zone and readable at 390 px. Against that: 4 wrong highlights on screen, 1 chunk of 0.22 s, unreadable small chips, and sync never checked by ASR.
- **Cast (P1 = 1).** On-model and unmirrored in the stills; the mouth timeline matches the lines; motion not reviewed.
- **Facts.** See the evidence table. P4 (NIST, JILA, Physics World, our arithmetic) and P5 (Ohio State, GPS.gov, NIST) are fully primary. P1, P2, P3, P6 and P7 each have at least one claim on a Wikipedia-only row. FACT-CHECK still lists "one outside expert read before publish" as open.
- **Bridge.** P1: only its YouTube description says "Full story as one video on Saturday" (not the IG caption, not the video) (1). P2 to P6: no words anywhere in script, description, pinned comment or caption. Only PACK.md's Related-video switch on Saturday evening (0). P7: the pinned comment and IG caption say tonight at 7 pm, but its YouTube description still says "The full story, as one video, is on the channel today", which is wrong between 09:00 and 19:00 (the 7 Nov CTA-vs-hour lesson; the template fix missed this line, `posting.tmpl.md:221`) (1).
- **LUFS.** P1 master fails (−16.0 LUFS, TP −1.25); fix in progress. P2 to P7 not voiced.

## B. Saturday long video, 5 lines × 2 = 10
| Line | Score | Evidence |
|---|---|---|
| Cold open earns the click in 30 s | 1 | `voice/long.json` lines 1 to 3, about 26.4 s (estimate): three flash-forwards (clocks on planes, muons, phone), the big question, into the party. Strong on paper; not voiced or rendered |
| Chapters re-timed, not concatenated | 2 | `src/parts.src` S/L flags: 15 Short-only and 17 long-only lines, a 1.5 s chapter card per Part, long-only bridges at the ends of Parts 1 and 4, a soft CTA at 3:53, the Part 5 re-hook at 7:46. Chapter times are estimates until voiced |
| Chapter titles in English | 2 | PARTS.md section 2 chapter list; the generator fails on any Devanagari in titles, labels and captions (it passed tonight) |
| Sources in the description | 1 | 18 sources listed. Missing: F9's NASA Earth fact sheet ("7.5 laps"). Unresolved placeholder "[check the credit line]" for the Andromeda image (POSTING.md:297) |
| End screen and cards to the next episode and "Shuru yahan se" | 1 | O.01 holds 5 s for the end screen with the next-episode card. PACK.md:609 plans subscribe + one video (Ep 02 Part 1, or the Part 1 Short until then). SETUP.md:121 wants the next episode + the "Shuru yahan se" playlist + subscribe, plus cards at moments the script names. The playlist element is missing and no card moments are named in `parts.src` |
| **Total** | **7/10** | |

## C. Stale content
| File | What is stale | Read by the render? On screen or in a description? |
|---|---|---|
| `parts/ep01-part1/part.json` | Retired cast `tara`/`pathik` on all 17 lines. Credits "Party room, rooftop, Tara and Pathik..." and "Voices: AI (Kokoro, Apache-2.0)". Devanagari title, series and chapter fields. Old Gate A line set (8-line opener, "Bhaag 2: kal", "Rajdhani Express aur ek torch") | **Dead for the current pipeline.** `render.mjs:19` loads the first `*.js` in the part folder (`part1.js`). `stage.html:19` fetches `work/voices.json`, `work/mouth.json` and the module. `part1.js` never reads it. Only `templates/brahmand-kit/tools/voices.py` (Kokoro path) and `tools/check_asr.py` take a `part.json`, and only when it is passed by hand. None of its text is drawn: the on-screen credit comes from `part1.js` ("Photo: NASA/Paul E. Alers", matching `assets/photos/CREDITS.md`). It isn't copied into POSTING.md or PACK.md (no "Tara", "Pathik" or "Kokoro" credit there). Risk: someone runs `voices.py` or `check_asr.py` on it and gets the retired cast or a check against the wrong lines |
| `scripts/ep01-parts/voice/part*.short.json`, `long.json` (from `gen_parts.py` `VOICES`) | The "characters" block still says Kokoro `hm_psi` / `hm_omega` "provisional, Ishan picks". The decision since 27 Oct is Sarvam (CHANNEL.md section 7) | `voices_sarvam.py` uses its own `CAST` and ignores this block, so it doesn't reach the output. It misleads readers, and `voices.py` would use it |
| `scripts/ep01-parts/PARTS.md` (from `parts.tmpl.md`) | Status "Not voiced, not animated" (Part 1 is both). Ishu "design to be rebuilt from Ishan's photo" (approved 27 Oct). "Devanagari exists only as the line Kokoro reads". Section 6 "Voices (provisional, Ishan picks)" says Kokoro. Calendar "a proposal, not decided" (decided 27 Oct). Section 7 "stencil पथिक-१ must become IV-AI" (done, see the stills) | Production doc only |
| `scripts/ep01-parts/POSTING.md` | "replace `@Brahmand` below" (no such token remains). "Titles: a choice for Ishan... A/B the first two parts" with Hinglish titles (superseded by the 27 Oct English-title rule at the top of the same file). Long thumbnail: "Ishu's surprised face... once his design is approved". F9 source and image-credit placeholder (above) | Descriptions to be pasted: the placeholder would go public if pasted as is |
| `scripts/ep01-parts/FACT-CHECK.md` F23 | Claim cell 1.7 m and 463 ns; the change cell says 1.75 m and 476 ns (voice, caption and pinned comment use 1.75 m and 476 ns) | Table only |
| `launch/SETUP.md` | Profile picture "Pathik's head" (line 17). Bios and the channel trailer name Tara and Pathik (lines 51, 63, 115, 176, 194). "Har Wednesday" upload day (lines 53, 194) vs the daily-Parts plus Saturday-long calendar | **Copy to be pasted into YouTube and Instagram**: it would go public. Known, and in IMPROVE section 6 (Instagram handle question, option a) |
| `templates/brahmand-kit/kit/render.mjs` | Muxes `work/voice-mix.wav`, which is not committed (only the `.mp3` is) | Committed `render.mjs` couldn't render from a clean checkout. The video editor's uncommitted change tonight makes `render.mjs` run `tools/master.mjs` from the committed mp3 when the wav is missing. Check this in the loudness gate |

## D. Next week's three weakest lines
| # | Asset and line | Score now | Why it's weakest | Desk | Fix that fits one nightly run |
|---|---|---|---|---|---|
| 1 | Bhaag, "Poori kahani" bridge | P2 to P6: 0, P1: 1, P7: 1 | No Part except 1 and 7 tells a viewer the long video exists, and Part 7's YouTube copy is wrong for 10 hours. Free to fix, and the long video is the money asset (watch time) | Copywriter (lead), social strategist | In `src/posting.tmpl.md`: add one line to every Part's YouTube description and IG caption ("Poori kahani, ek video mein: Saturday 7 pm IST on YouTube") and a pinned-comment reply for Saturday evening. Change Part 7 line 221 to "goes up tonight at 7 pm IST". Run `gen_parts.py`, then `node productions/brahmand/launch/week-01/check-pack.mjs --write`, and add a check-pack rule that fails a Part with no bridge |
| 2 | Bhaag, captions readable and in sync | P1: 1 (P2 to P7 not rendered) | Wrong-word highlights on screen in 4 places, a 0.22 s flash, unreadable chips at 390 px, hook pills in the IG top UI band. Every future Part inherits this from the kit | Video editor (captions), motion designer (chips) | (a) In the chunker (`tools/voices.py` `chunk_words`, used by `voices_sarvam.py`), close a `*span*` at the chunk end and reopen it in the next chunk, or carry the key state in `richText`. (b) Merge any chunk under 0.33 s into its neighbour. (c) Raise chips to ≥ 18 U and move the hook pills below y 140 U. Re-chunk Part 1 from the existing word times (no Sarvam call), re-render the 7 stills, compare at 390 px, and hash each still twice in both orders |
| 3 | Bhaag, hook in 2 s | P3, P5, P7: 0 | The first spoken sentence is 16 to 18 words (6.5 to 7.3 s est.), or doesn't say the hook text (P7). Parts 2 to 7 are not voiced yet, so rewriting costs nothing extra | Hook writer + scriptwriter (Tuesday) | Cut each opener to ≤ 7 words that say the hook text, with facts unchanged (P3 F12 "1971: four clocks flew round the world. Time changed."; P5 F29 "Without Einstein your map drifts 10 km a day."; P7 F47/F48 open on "Tum har raat ateet dekhte ho."). Mark them E in `parts.src`, re-run `gen_parts.py`, and show old and new lines in IMPROVE section 5. Also choose P7's tease variant B |

Runners-up: loudness (0 everywhere, Part 1 fix in progress tonight; Parts 2 to 7 need voicing, a paid call for Ishan); Facts at 1 on five Parts (replace Wikipedia-only rows with primary pages: Hawking party news reports, NASA or university relativity pages); long video end screen and cards.

## Pipeline note (not a Bhaag line)
Same frame rendered twice: not bit-identical when the render order changes (PSNR 57 to 60 dB). A preview at 540×960 exists only as frames in the video editor's `work/frames-540x960/` (appeared tonight). `gen_parts.py` rebuild: one command, deterministic.

## Gate: video editor's loudness fix (Part 1), 8 Nov 2026: **PASS WITH NOTES**
Report: `.iv-ai/teams/2026-10-26-brahmand/agents/video-editor/out/master-2026-11-08.md`. I re-checked everything below myself in a scratch copy of the repo (same committed `voice-mix.mp3`, confirmed byte-identical with `cmp`).

| Check | My result |
|---|---|
| `master.mjs` run twice, sha256 of `voice-mix.wav` | `a77037b0…ecbc847` on both runs and on a third, made by `render.mjs`'s auto-master. Identical to the report and to the wav in the repo's `work/` |
| Mastered wav (ffmpeg ebur128 + loudnorm) | −14.0 / −14.01 LUFS, TP −2.2 / −2.22 dBTP, 2 ch, 48 kHz, 104.674 s (= `voices.json` total). Passes |
| My own AAC encode of that wav with render's args (`-c:a aac -b:a 160k -ac 2`) | −14.0 / −14.06 LUFS, TP −1.8 / −1.77 dBTP. **Passes** (−14 ± 0.5 LU, TP ≤ −1.5). The report says −14.06 / −1.76 |
| `render.mjs` git diff | Video args unchanged (`libx264 -preset medium -crf 20 -pix_fmt yuv420p`, `-framerate`, `-ss/-t`, `-shortest`, `+faststart`). Audio: `-ac 2` added, and the input path moved to `voiceWav` (same file). Also new: a Playwright fallback to the global install |
| Missing-wav auto-master path | I deleted the wav and rendered 0 to 1 s. `master.mjs` ran (PASS) and produced the same sha. The mp4 audio stream is `aac, 48000, 2` |
| gitignore | `work/loudness.json` is not ignored (needs committing; it's untracked now). `voice-mix.wav`, `voice-mix-src.wav` (rule `parts/*/work/*.wav`) and `work/cache/` are ignored |
| `voices_sarvam.py` | Parses (`ast.parse`). The diff is only the dual-mono `pan` and TP −2.0 in both loudnorm passes, plus the docstring. `node --check` passes on `master.mjs` and `render.mjs` |

**Notes (do not block the pass)**
1. The true-peak margin on AAC is 0.27 dB (−1.77 vs −1.5). `master.mjs` already steps down to TP −2.5 or −3.0 if an encode overshoots. Keep `--check` in the release steps.
2. No final 1080×1920 render exists yet, so run `node templates/brahmand-kit/tools/master.mjs productions/brahmand/parts/ep01-part1 --check <final mp4>` on it before posting.
3. The report's open item stands: nothing refreshes the committed `voice-mix.mp3` after a new Sarvam run, so a fresh clone would master stale audio.
4. Commit `work/loudness.json` together with the tool changes.

**Bhaag loudness line, Part 1: 0 → 1.** The master and its encode at the mux settings pass. It becomes 2 when `--check` passes on the final full-length render. Part 1 total: 8/16 → **9/16**. Parts 2 to 7 stay 0 (not voiced).
