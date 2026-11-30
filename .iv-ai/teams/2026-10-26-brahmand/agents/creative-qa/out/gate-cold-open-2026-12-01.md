# Gate: Ep 01 long video cold open (C.01 to C.03), 1 Dec 2026

Creative QA. Upgrade by the hook-writer desk (notes: `../../hook-writer/out/cold-open-2026-12-01.md`). Script-only gate: nothing is voiced or rendered, so render-twice, loudness, lip sync and 390 px stills do not apply tonight.

## Verdict: PASS WITH NOTES

The rewrite is accurate, English-only on screen, honest about the past and byte-deterministic. One spoken line is slightly over-true: "Saare source description mein" while F2 (balloons, champagne, food, spoken in 1.01) has none of its four sources in the description. Fix before voicing (note N1). One bookkeeping fix made (F4 `used`).

## 1. Claims against facts.json

| Spoken / shown | Row | Holds? |
|---|---|---|
| C.01 "Future mein time travel saabit ho chuka hai." | F32 "Going to the future by moving fast or staying near mass is established physics" (sources F12 to F22, all read) | Yes. "Future mein" names the kind, so it says what 1.05's "ek tarah ka" says; "saabit" = established and measured (F12, F13, F20, F21). Same word as 1.05 (passed earlier) and the long title "Already Proven". Not sensational: Part 3 and Part 6 give the size (nanoseconds; 1 year vs 10 only at 99.5% c). First 2 s alone ("Future mein time travel") could be heard as "in the future, time travel..."; "ho chuka hai" (perfect) resolves it by 3.3 s and the 1971 chip backs it. |
| C.01 chip "1971 · ATOMIC CLOCKS FLOWN ROUND THE WORLD" | F12 (Oct 1971, four cesium clocks flown round the world twice on commercial jets) | Yes, word for word with the row ("round the world"). |
| C.02 "Filmi nahi, naapi hui." | F12, F13 (measured) | Yes. "naapi hui" agrees with "baat" (feminine). |
| C.02 "Hawai jahaz mein ghoomi ghadiyon ka time badal gaya." | F12, F13 (east −59 ns, west +273 ns) | Yes: "badal gaya" holds for both directions; "slower" would be false for the westward clocks. |
| C.02 "Aur tumhara phone, Einstein ke bina roz bhatak jaata." + "+10 km / day" | F29 (behind it F28 net +38 µs/day, F31 corrected in advance) | Yes, same claim as the old C.01; the conditional "bhatak jaata" keeps it counterfactual. |
| C.02 "Saare source description mein." | pack.json long.description SOURCES: 23 lines | **Mostly.** Every used fact row with a URL has at least one URL in the description except **F2** (used 1.01; Euronews, Atlas Obscura, Varsity, Wikipedia: none listed). Rows F35, F41, F42 are also missing but are cut. See N1. |
| C.03 "Aur peeche jaana?" / "Uska imaandaar jawaab, aakhir mein." | none needed (no claim); answer is F45, F46 at 7.04 | Yes (section 3). |
| C.03 "ek party jismein koi nahi aaya" | F1 (party), F4 ("no one came") | Yes. F4's `used` did not list C.03 (pre-existing gap, also true of the old C.03): fixed tonight. |
| Muons | F18 | Not used: the cosmic-ray flash is dropped, `cosmic-sky` left the C shots (KIT-NEEDS row 23: 3 to 2 shots), F18 `used` has no C shot. Correct, since F18 is "not yet a quantitative proof". |

## 2. TTS against caption; on-screen text

voice/long.json, cold lines 1 to 5: TTS chunks 1, 2, 4, 1, 2 and caption chunks 1, 2, 4, 1, 2, every chunk matched by punctuation, same words in the same order (checked chunk by chunk). Roman drops three pause commas the Devanagari has (after "travel", after "source", after "party"): punctuation only, word for word holds.

On-screen text in the V lines, all English: "1971 · ATOMIC CLOCKS FLOWN ROUND THE WORLD", "+10 km / day", "SOURCES: IN THE DESCRIPTION", "→ FUTURE", "← PAST", "?" stamp, "TIME TRAVEL: IS IT REAL?", BRAHMAND wordmark. Devanagari in V lines ("साबित", "सोर्स", "पार्टी") are cue words for the editor, not drawn text.

Key spans: *Future*, *saabit*, *filmi*, *naapi hui*, *Hawai jahaz*, *phone*, *source*, *peeche*, *imaandaar jawaab*, *party*, *koi nahi aaya*. No "?" inside a span; no span crosses a chunk boundary.

## 3. The past loop

- Words promise only an honest answer, never a way back.
- The PAST door now stays shut (the old "opens a crack" hinted yes). KIT-NEEDS row 38 still describes the asset as "opening onto darkness": the animator must follow C.03's V line (N3).
- "Aakhir mein": the answer is 7.04, long cut 12:01 to 12:17 (STORYBOARD), in the last chapter (Part 7 starts 11:32), 64 s before the outro at 13:21 of 13:41. Fair. Part 7.05 long ("Jaane ka, pata nahi") repeats it.

## 4. "Saare source description mein"

pack.json `long.description`: SOURCES block has **23** links, header "(we opened every link)". Cross-check of each fact row's URLs against the description: all used rows covered except F2. 48 distinct URLs sit in facts.json; the description need not list every one, but each spoken fact should have at least one.

## 5. Determinism

- Scratch copy `/tmp/claude-0/-home-claude/48c07809-bdd6-5b39-88ed-5876e6fb6989/scratchpad/qa-repo` (cp -r). Generated files (FACT-CHECK, KIT-NEEDS, PARTS, STORYBOARD, voice/long.json) reset to HEAD there, src changes kept, `gen_parts.py` run with no flags: md5 of every file under productions/brahmand equals the main tree (diff of 750+ md5 lines empty). `git status` there equals the main tree's.
- HEAD alone in scratch (stash): regenerates with no diff (HEAD deterministic too). HEAD line: "lines 135: new 19 ... long-only 23 ... caption chunk mismatches 15". After: "lines 137: new 21 ... long-only 25 ... caption chunk mismatches 15".
- timings.json: no diff; long_total_s 821.22, cold_open_s 26.45.
- `node productions/brahmand/launch/week-01/check-pack.mjs` (main tree, no --write): "PACK.md is current", "PASS: 0 failures, 2 warning(s)" (over 90 s Reels; 5 long hashtags). Run again after my fix: same.
- storyboard-sheet.html carries no cold-open text (grep 0), so no rebuild needed.

## 6. Shorts untouched

Short lengths before (HEAD) and after are identical: P1 109.0, P2 116.1, P3 113.9, P4 107.0, P5 112.6, P6 116.7, P7 108.8 s. `git diff` on voice/ shows only long.json; every part*.short.json unchanged. All five new lines are `[L,N]`.

## 7. The 2.5082 s hold

Acceptable. The extra 0.0082 s is a quarter of a frame at 30 fps, invisible, and it keeps every chapter time, card, end-screen window and the hard-coded 13:41 byte-identical. It is false precision on a word-rate model (2.45 words/s): when the cold open is voiced, replace it with measured times (N4). voice/long.json shows it as 2.51, STORYBOARD as 2.5 s: both fine.

## 8. Scores

Scorecard line "Cold open earns the click in 30 s": **1/2 before, 1/2 after** (capped until voiced; a 2 needs measured voicing under 30 s with the result inside about 3 s, since the comma pause after "travel" is not in the estimate).

Desk sub-rubric, my scores:

| # | Test | Before | After | Note |
|---|---|---|---|---|
| R1 | Title's result spoken in the first ~8 s | 0 | 1 | ends at 3.27 s (model) |
| R2 | One checkable proof early, with a picture | 1 | 1 | planes at frame 0 with the 1971 chip; spoken at about 7.7 s |
| R3 | "Filmi" objection answered in one line | 0 | 1 | |
| R4 | One true credibility line | 0 | **0.5** | "Saare" is not yet true for F2 (N1); 1 once fixed |
| R5 | Honest loop about the past | 0.5 | 1 | door shut, "imaandaar jawaab" |
| R6 | Under 30 s, no greeting, logo or subscribe | 1 | 1 | 26.45 s |
| | Total | **2.5/6** | **5.5/6** (6/6 after N1) | desk claimed 6/6 |

## Fix made

`src/facts.json` F4 `used`: `1.01 ("not a single guest came"), 7.09 (long cut only)` to `1.01 ("not a single guest came"), 7.09 (long cut only), C.03 ("koi nahi aaya")`. Proved in scratch first (only FACT-CHECK.md changes), then `gen_parts.py` in the main tree (main md5s equal scratch), check-pack PASS, 2 warnings.

## Notes

- **N1 (before voicing):** add one F2 source to the description SOURCES list (for example "Hawking's party: balloons, champagne and nibbles (Euronews, 2023): https://euronews.com/culture/2023/06/28/culture-re-view-the-day-stephen-hawking-threw-a-time-traveller-party"), via `src/posting.tmpl.md`, then `gen_parts.py` and `check-pack.mjs --write`. That makes "Saare source description mein" true and the list 24. Alternative: drop "Saare" (moves every downstream time; not recommended).
- **N2:** C.02's "their clocks no longer match the ground clock": draw one plane clock behind and one ahead (or a plain "≠"), never both behind (F13).
- **N3:** KIT-NEEDS row 38 describes the door "opening onto darkness"; C.03 needs it shut. The V line says so; tell the animator.
- **N4:** replace the 2.5082 s hold with measured times at voicing; re-measure that the result lands by about 3.3 s.
- **N5:** the chapter label "0:00 Cold open: one party, one big question" and gen_parts.py's PARTS.md note "flash-forwards, the big question, title card" still fit loosely; optional rename to match the new order is Ishan's call (it moves POSTING copy).
- Desk questions for Ishan: agree with all four recommended options (keep title card, keep 26.45 s, keep the spoken sources line once N1 lands, voice in the Sarvam long batch).

skills_used: gated-production (QA list, claims rule), verification-before-completion (fresh runs for every claim above), creative-qa memory (scratch-only gen_parts, hash every output, grep tmpl tables, first-2-s reading, chunk span check).

## Orchestrator follow-up (1 Dec 2026)
- N1 done: the long description's SOURCES list now carries the F2 source (Euronews, 27 Jun 2023), added in `src/posting.tmpl.md` and `launch/week-01/pack.json`; gen_parts.py and `check-pack.mjs --write` rerun: PASS, 0 failures, 2 known warnings; Shorts and long timings unchanged. "Saare source description mein" is now true for every used row (24 links). Sub-rubric R4 0.5 to 1, total 6/6.
- N2 to N5 stay open for the animator and the voicing pass.
