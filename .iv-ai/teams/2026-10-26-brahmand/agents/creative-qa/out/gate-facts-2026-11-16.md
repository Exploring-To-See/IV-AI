# Gate: Bhaag Facts line and long-video Sources (16 Nov 2026 IST)

Creative QA desk, nightly run, unattended. Scope: the uncommitted change in `productions/brahmand/scripts/ep01-parts/src/{facts.json,facts.tmpl.md,posting.tmpl.md}`, the regenerated `FACT-CHECK.md` and `POSTING.md`, and `launch/week-01/pack.json` + `PACK.md`. Nothing in the repo was edited by this desk.

**Verdict: PASS WITH NOTES.** The sources are real and state their claims, every new description URL is in `facts.json`, the build reproduces, the pack checker passes. Two things still need text fixes before Part 3 and Part 7 are built (A and B under Notes), and Part 3 stays at 1 until A is done.

## 1. Spot-verification of new sources (WebFetch, tonight)

| Row | Page opened | What it states | Result |
|---|---|---|---|
| F1 | livescience.com/62562 (14 May 2018) | "On June 28, 2009, Hawking threw a party for time travelers." "The next day, he sent out the invitations." No venue | States date and "after"; venue not on this page |
| F1, F2 | varsity.co.uk/news/15169 (15 Mar 2018) | "Gonville & Caius College", "28 June 2009", "champagne and canapes" | States venue and F2 |
| F2, F3 | euronews.com (Jonny Walfisz, 27 Jun 2023) | "balloons, champagne, and nibbles"; "I have experimental evidence that time travel is not possible" | States both |
| F3 | rnz.co.nz/news/top/357222 (BBC credit, 12 May 2018) | "experimental evidence that time travel is not possible" | States claim |
| F4 | nbcnews.com (Alan Boyle, Cosmic Log) | Quote word for word as in the new F4 claim; pre-talk press Q&A, Paramount Theater, Seattle Science Festival "Luminaries Series" | States claim. Page shows no date (see note C) |
| F16 | pdglive.lbl.gov/view/S004T | Muon mean life 2.1969811 x 10^-6 s, 2026 edition | States claim (2.2 µs) |
| F18 | ADS 1941PhRv...59..223R | Phys. Rev. 59, 223, Feb 1941; decay rate vs momentum "in agreement with ... the relativity change in rate of a moving clock" | States the time-dilation agreement. No altitudes in the abstract |
| F18 | aps.org historic site Mount Evans / Echo Lake | "Echo Lake with an altitude of 3200 m"; time dilation true for the muon lifetime; plaque 19 Oct 2017 | States "about 3,200 m"; does not name Hall |
| F46 | ADS 1992PhRvD..46..603H | "strongly support the chronology protection conjecture: The laws of physics do not allow the appearance of closed timelike curves" | States claim |
| F46 | lweb.cfa.harvard.edu/~loeb/Hawking_C.pdf | Full paper, Phys. Rev. D 46 (2), 15 Jul 1992: "so makes the universe safe for historians" | States the quote (no longer rests on Wikipedia) |
| F38 | feynmanlectures.caltech.edu/I_16.html | Sec 16-2 "The twin paradox": Paul "will be younger than Peter" | States claim |
| F7 | einstein-online.info explandict constancy | "The speed of light in a vacuum is the same for all observers drifting through gravity-free space", independent of source motion; Max Planck Institute for Gravitational Physics | States claim |
| Credit | esahubble.org/images/heic1502a | Credit "NASA, ESA, J. Dalcanton (University of Washington, USA), B. F. Williams (University of Washington, USA), L. C. Johnson ..., the PHAT team, and R. Gendler" | Matches the new CREDITS line |

12 pages for 9 rows plus the credit; none stopped on a permission prompt. All of them state the claim they are cited for, with the gaps noted.

## 2. Description URLs vs facts.json
I pulled every URL from the added lines in `posting.tmpl.md`, `POSTING.md`, `pack.json` and `PACK.md` (25 unique). All 25 match a `facts.json` source string exactly. No URL in the whole of `POSTING.md` is missing from `facts.json`. "[check the credit line]" no longer appears in POSTING.md, PACK.md or pack.json. The only Wikipedia link left in any description is Hafele–Keating (Part 3), which sits next to its HyperPhysics primary. That was already there and is fine.

## 3. Script dependencies on F4 and F18
- F4: the long cut 7.09 quote card is "I sat there a long time, but no one came." and the voice line is "*2012* mein unhone bataya ..." (`parts.src:509,514`). The NBC page has the quote word for word. The year 2012 is still not on any page opened tonight (note C). Part 1's 1.01 "not a single guest came" is also covered by F1 and F3. Nothing is broken.
- F18 chip "1940 · Rossi & Hall: counts matched time dilation, roughly" (`parts.src:240`) still agrees with the reworded claim ("agreed with time dilation, though not yet as a quantitative proof"). Nothing in the script uses "0.99 c".
- **Not fixed:** the same 3.08 visual line (`parts.src:240`, and `KIT-NEEDS.md:37` item 24) still puts "Echo Lake, 3,240 m" and "Denver, 1,616 m" on screen. The fact-checker's own F18 status says these exact altitudes are on no primary page opened (APS gives about 3200 m, ADS gives none). The claim was reworded to "about 3,200 m" and "about 1,600 m lower", but the on-screen labels were not. See note A.
- Invitations: 1.03 "SENT AFTER THE PARTY", with no date on screen. Still true against Live Science ("the next day").

## 4. Rebuild
- I copied the current tree to `scratchpad/gate16/cur` (repo layout, with `ep01.src` and `ep01-time-travel.md` beside it) and ran `python3 gen_parts.py` from `src/`. It exited 0, and `diff -rq` against the repo's `scripts/ep01-parts` came back clean. The committed-to-be outputs reproduce.
- For HEAD, I rebuilt `scripts/ep01-parts` from `git show HEAD:<file>` for every tracked file in `scratchpad/gate16/head`, then ran gen_parts.py. It exited 0, and all tracked files match HEAD byte for byte. HEAD vs the current tree differs only in the 3 changed inputs plus FACT-CHECK.md and POSTING.md. STORYBOARD, timings, voice JSON, PARTS and KIT-NEEDS are unchanged.
- The "caption chunk mismatches 15" line is in both logs, and the two logs are identical. It was already there before tonight's change, which did not cause it.
- `node productions/brahmand/launch/week-01/check-pack.mjs` (no --write): "OK PACK.md is current", "PASS: 0 failures, 2 warning(s)" (the 90 s Reels warning and the 5-hashtag warning, both old). pack.json was byte-identical before and after. Long description is 4208/5000 characters.

## 5. Language and punctuation
132 added lines: 0 with Devanagari and 0 em dashes. The 4 lines with an en dash are the existing names Hafele–Keating and Rossi–Hall. All copy is in English.

## 6. Scores (Facts per Part, rubric from week-scorecard-2026-11-08: 2 = every claim's row has a CHANNEL.md 9 kind source; authoritative secondaries count per tonight's brief)

| Part | Rows used | Before | After | Reason |
|---|---|---|---|---|
| 1 | F1 to F9, F32 | 1 | **2** | Every row now has a non-Wikipedia source I opened or the fact-checker opened: Live Science, Varsity, Euronews, BBC via RNZ, NBC, SEP, the Annalen DOI, Physics World, Einstein Online, NIST, NASA. Caveat: F1 and F2 rest on news reports from 2018 and 2023, not a 2009 first-hand report |
| 2 | F7, F10, F11 | 1 | **2** | Feynman ch 15, Einstein Online, HyperPhysics, NIST |
| 3 | F12 to F18 | 1 | **1** | F16 and F18 are now primary (PDG, Phys. Rev. 1941 via ADS). But the 3.08 on-screen labels "Echo Lake, 3,240 m" and "Denver, 1,616 m" rest on Wikipedia only, as F18's own status admits. Lifts to 2 when those labels change to the sourced wording (note A) |
| 4 | F19 to F23 | 2 | 2 | Unchanged |
| 5 | F24 to F31, F6, F19 | 2 | 2 | Unchanged (F6 is stronger now) |
| 6 | F32 to F34, F37 to F40 | 1 | **2** | Feynman ch 16 (I opened it, sec 16-2), HyperPhysics speed limit, NASA ISS; F40 is a standard formula |
| 7 | F43 to F49 | 1 | **2** | F46 now rests on Hawking 1992 (ADS abstract plus the full text, which has "safe for historians"), Visser 2002 and SEP. The image credit is a separate issue (note B) |

Long video "Sources in the description": **1 to 2.** F9 (NASA Earth fact sheet) is listed, the placeholder is replaced by the full heic1502a credit (I checked it against esahubble.org), every link matches facts.json, and all used rows are covered. The 2 depends on note B being fixed before render.

Bhaag Facts total across 7 Parts: 9/14 before, 13/14 after.

## Notes
- **A (Part 3, blocks Facts 2):** `parts.src:240` and `KIT-NEEDS.md:37` still say "Echo Lake, 3,240 m" and "Denver, 1,616 m". Either change them to "Echo Lake, ~3,200 m" and "Denver" with the gap "~1,600 m lower" (the reworded F18 has a source for this), or find a primary for the exact numbers (the arXiv history paper physics/0008012 may quote the original; the fact-checker's notes say only the 1,624 m difference appears). Text only; Part 3 is not voiced or rendered, so the fix costs nothing. Rerun gen_parts.py.
- **B (Part 7 and long video credit):** the long description now says the M31 credit is "also shown in full on screen", but `parts.src:488` still reads "NASA, ESA and the PHAT team; check the exact credit and licence on the item page" and points at a science.nasa.gov item, not heic1502a. Put the full heic1502a credit line into the 7.06 visual spec, and name heic1502a as the image, so the description's promise holds. Part 7's short description says "Images: NASA, ESA (credit on screen)", which needs the same check.
- **C (F4 year):** the NBC page carries the quote and the setting but no date. "2012" rests on ScienceAlert and KUOW, neither re-opened tonight, and a quick search found nothing better. It is spoken only in the long cut ("*2012* mein"). This is low risk (the first Seattle Science Festival was 2012, and Father's Day weekend fits June). Re-open ScienceAlert or find a dated Seattle report next run.
- **D (status labels):** the FACT-CHECK status key says "read (secondary)" means an encyclopedia or news page reporting a primary source. Tonight F1, F2 (Live Science, Euronews, Varsity) and F7, F10, F38, F39 (Feynman, Einstein Online, HyperPhysics) moved from "read (secondary)" to plain "read (...)". The "change" cells say "authoritative secondary found", so the table contradicts itself. Suggest "read (secondary: Live Science ...)" for these rows, so a reader can still see which rows have a primary.
- The outside expert read of FACT-CHECK before publishing is still open. That is Ishan's call.
