# Week scorecard, Sun 15 Nov 2026 (IST): Ep 01 Bhaag Parts 1 to 7 and the Saturday long video

Creative QA, nightly IV-AI Brahmand run. Same lines and scoring rules as `week-scorecard-2026-11-08.md` (lines that need a render, voice or master that doesn't exist score 0, "nr"; script-only hooks cap at 1). No re-render tonight: evidence is reused from the 8, 11 and 12 Nov gates plus tonight's bridge gate (`gate-bridge-2026-11-15.md`).

## Runs this week
| Night (IST) | Desk | Ran? |
|---|---|---|
| Mon 9 Nov | Researcher | No (no IMPROVEMENTS section) |
| Tue 10 Nov | Scriptwriter + hook writer | No: the Parts 3, 5, 7 hook rewrite is still open |
| Wed 11 Nov | Motion designer | Yes: Part 1 captions 1 to 2 (QA PASS WITH NOTES) |
| Thu 12 Nov | Video editor + sound | Yes: Part 1 hook 1 to 2 (QA PASS WITH NOTES) |
| Fri 13 Nov | Designer + copywriter | **No** (no IMPROVEMENTS section, no IMPROVE section 5 row) |
| Sat 14 Nov | Social strategist | **No** (no IMPROVEMENTS section, no IMPROVE section 5 row) |
| Sun 15 Nov | Creative QA (lead) + copywriter | Yes: bridge, Parts 2 to 6 0 to 1 (PASS WITH NOTES) |

Four of seven nights missed (9, 10, 13, 14 Nov). Worth a look at the scheduled task's run history.

## A. Bhaag (daily Part), 8 lines x 2 = 16
| Part | Hook | Pay | Cliff | Capt | Cast | Facts | Bridge | LUFS | Total 8 Nov | Total now |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **2** | 1 | 2 | **2** | 1 | 1 | 1 | 1 | 9/16 | **11/16** |
| 2 | 1 | 2 | 2 | 0 nr | 0 nr | 1 | **1** | 0 nr | 6/16 | **7/16** |
| 3 | 0 | 2 | 2 | 0 nr | 0 nr | 1 | **1** | 0 nr | 5/16 | **6/16** |
| 4 | 1 | 2 | 2 | 0 nr | 0 nr | 2 | **1** | 0 nr | 7/16 | **8/16** |
| 5 | 0 | 2 | 2 | 0 nr | 0 nr | 2 | **1** | 0 nr | 6/16 | **7/16** |
| 6 | 1 | 2 | 2 | 0 nr | 0 nr | 1 | **1** | 0 nr | 6/16 | **7/16** |
| 7 | 0 | 1 | 1 | 0 nr | 0 nr | 1 | 1 | 0 nr | 4/16 | **4/16** |

Part 1's 8 Nov total is 9/16 after that night's loudness gate (8/16 at the start of the 8 Nov run). Bold = changed since 8 Nov.

**What changed**
- Part 1 captions 1 to 2 (11 Nov): balanced `*key*` spans, short chunks merged, chips 18 U, pills out of the IG top band; sync checked at chunk boundaries, no ASR yet.
- Part 1 hook 1 to 2 (12 Nov): 0.467 s cut, hook text held until "aaya." ends. Caveat stands: the spoken twist starts at 2.30 s, so under 2 s needs revoicing line 0 (IMPROVE section 6, 12 Nov question).
- Bridge (tonight): copy on every surface for Parts 1 to 7, true at each posting hour, checker enforces it. Parts 2 to 6 0 to 1. Copy alone stays at 1: 2 needs the bridge in the Part itself (spoken or end card) or a tappable link (gate report).
- Unchanged: Cast P1 1 (lip-sync agreement 92.1 % measured 12 Nov, still no motion review of a full render); LUFS P1 1 (needs `master.mjs --check` on the final 1080x1920 render); Facts (Wikipedia-only rows still F1 to F3, F7, F10, F16, F18, F38, F39, F46).

## B. Saturday long video, 5 lines x 2 = 10
| Line | 8 Nov | Now | Evidence |
|---|---|---|---|
| Cold open earns the click in 30 s | 1 | 1 | Unvoiced, unrendered (26.4 s est.) |
| Chapters re-timed, not concatenated | 2 | 2 | `gen_parts.py` rerun tonight on scratch: same 13:41 structure, no drift |
| Chapter titles in English | 2 | 2 | Generator Devanagari check passes |
| Sources in the description | 1 | 1 | Long description still lacks F9 (NASA Earth fact sheet; Part 1's description has it) and still has "[check the credit line]" (POSTING.md:327) |
| End screen and cards | 1 | 1 | No "Shuru yahan se" playlist element, no card moments named |
| **Total** | **7/10** | **7/10** | Tonight's Saturday switch block helps the Parts point at the long video, not the long video itself |

## C. Next week's three weakest lines
| # | Asset and line | Score now | Desk | Fix that fits one nightly run |
|---|---|---|---|---|
| 1 | Bhaag, hook in 2 s, Parts 3, 5, 7 | 0, 0, 0 | Scriptwriter + hook writer (Tue; missed 10 Nov) | Cut each first spoken sentence to 7 words or fewer that say the hook text, facts unchanged (P3 F12, P5 F29, P7 F47/F48 open on "Tum har raat ateet dekhte ho."). Mark the lines E in `parts.src`, rerun `gen_parts.py`, `check-pack.mjs --write`, show old and new in IMPROVE section 5. Free now, because Parts 2 to 7 are unvoiced; it costs a revoice later |
| 2 | Bhaag, facts, Parts 1, 2, 3, 6, 7 | 1 each | Researcher (Mon; missed 9 Nov), fact-check | Replace the 10 Wikipedia-only rows with primary pages (NASA, NIST, university relativity pages, news reports of the 2009 Hawking party), update FACT-CHECK and every description's Sources; also add F9 to the long description and resolve "[check the credit line]" (lifts long-video Sources to 2). Text only, no render |
| 3 | Bhaag, Part 7 payoff and cliffhanger (lowest Part, 4/16) | Pay 1, Cliff 1 | Scriptwriter (lead), copywriter | Needs Ishan's 8 Nov answer first: variant B tease "Poori kahani, ek saath, lambe video mein" (recommended), which also puts the bridge inside Part 7 (Bridge 1 to 2 once voiced). Then tighten Part 7 to one payoff ("you see the past every night", with "going back: unknown" as the setup) in `parts.src` and rerun the generator |

Runners-up: captions, cast and loudness on Parts 2 to 7 (0 nr; they need voicing, a paid Sarvam call for Ishan); in-video bridge on Parts 1 to 6 (rides that voicing); long video end screen and cards; rebuild the stale `plan-pdf` (free, one command).
