# Ep 01 Part 4: titles and packaging

Copywriter desk, Monday 30 Nov 2026 (nightly run). Same method as Part 3 (`../../ep01-part3/cover/TITLES.md`). The posting copy is generated: edit `../../../scripts/ep01-parts/src/posting.tmpl.md`, then run `python3 productions/brahmand/scripts/ep01-parts/src/gen_parts.py` from the repo root. This file explains the choices. Nothing here is posted; Ishan says go first.

Scorecard lines used (IMPROVE.md section 3, "Title and thumbnail"), 0 to 2 each:
- **L1** Confident statement in English, searchable words in the first ~40 characters.
- **L2** What wins in the niche: time first (CHANNEL.md section 4; LEARNINGS 22 Nov, Cosmion: titles naming time or light 1.62×, authority words 0.63×).

Search phrase aimed for: "gravity" + "time" (researcher, `agents/researcher/out/part4-title-research-2026-11-30.md`: "gravity ... time" titles reach 1M to 3M in English and 148K to 224K in Hindi; "Your Head Ages Faster Than Your Feet" is the title of all 20 search results for it, 136 to 16,928 views). Where the Part says and shows them (Short shot windows from `timings.json`; the second inside a shot is not measured, because Part 4 has no per-line timings):
- **"gravity"**: said at the end of 4.01 ("Aur iski wajah hai gravity", S 0 to 7.84 s) and again in 4.02 ("gravity ka matlab hai space aur time ka mudna", S 7.84 to 22.21 s).
- **"time ... slow"**: said in 4.03 ("Bhaari cheez ke paas time dheema. Dharti ke jitna paas, ghadi utni dheemi.", S 22.21 to 30.76 s), shown as clocks deep in the grid's dent ticking slowest (4.02, 4.03).
- **"head ... feet"**: the frame-0 hook, said ("Mera sir, mere pairon se zyada boodha hai?", 4.01) and shown (label HEAD +ns · FEET), and again in 4.07.
- Not used: **"time dilation"** (never said in Part 4; Part 2 leads with it). **"upstairs"** (not said; that search is under 1,100 views).

## 1. Part 4 YouTube Shorts title

| | Title | Length | Key phrase positions (measured with code) | L1 | L2 |
|---|---|---|---|---|---|
| Before | Your Head Ages Faster Than Your Feet (by Nanoseconds) \| Hindi | 61 | "Gravity" absent; "time" absent; first 40 = "Your Head Ages Faster Than Your Feet (by" | 1 | 2 |
| **After** | **Gravity Slows Time: Your Head Ages Faster Than Your Feet \| Hindi** | 64 | "Gravity" 1 to 7; "Gravity Slows Time" 1 to 18; "Your Head Ages Faster" 21 to 41; "Than Your Feet" 43 to 56; "\| Hindi" 58 to 64 | 2 | 2 |

The first 40 characters are "Gravity Slows Time: Your Head Ages Faste". The searched term and a complete claim (3 words, 18 characters) come before the ~40-character mobile cut (vidIQ, LEARNINGS 30 Nov).

Why:
- **Before, L1 = 1:** a confident statement, but its first 40 characters are a phrase 20 other videos already use, and neither "gravity" nor "time" appears anywhere.
- **After, L1 = 2:** the mechanism the Part names leads, then the hook. Statement, not a question.
- **After, L2 = 2:** a time claim at character 15, the effect named in plain words. No NASA, NIST, JILA, Einstein or "scientists" in the title: NIST and JILA stay in the description and on the chips (4.05, 4.07), Einstein in the description's source and #Einstein.
- **"(by Nanoseconds)" dropped.** The scale is still honest in the description ("a few hundred nanoseconds in a lifetime (our arithmetic)"), the pinned comment (476 ns) and the 4.07 chip.
- **Series fit:** Part 2 "Time Dilation: ...", Part 3 "Time Runs Differently on a Plane: ...", Part 4 "Gravity Slows Time: ...".
- **Description unchanged:** it already opens "Gravity slows time.", so the title and the first description line now say the same claim. No "Part 5 tomorrow" line was added (that waits on Ishan); the bridge line and sources are as before.

### Fact check of the title
- **"Gravity Slows Time"** rests on:
  - F20, "Clocks run faster higher up" (NIST 2010, two aluminium-ion clocks 33 cm apart). Said from below, the same fact is "the lower clock, deeper in Earth's gravity, runs slower".
  - F19, gravity as a curvature of space-time (1915), the frame the Part uses for it (4.02).
  - F22, JILA 2022 "measured gravitational time dilation across about 1 mm".
  - The voiced 4.03 line, "Dharti ke jitna paas, ghadi utni dheemi" ("the closer to Earth, the slower the clock"), and the `payoff:` line of Part 4 in `parts.src` ("Gravity slows time: higher clocks run faster...").
- **No facts.json change tonight.** The researcher suggested adding "lower = slower (gravity slows time)" to F20. The rule is to edit a row only when its source says the words, and the NIST 2010 page could not be re-opened tonight (the fetch was not approved in time). F20's claim already implies the title by plain logic, so the title holds; the fact-checker can add the wording, and "4.03" to F20's "used" column, after re-reading the page (request below).
- **"Your Head Ages Faster Than Your Feet"**: F23 (our arithmetic, g·h/c² × 79 yr = 476 ns at 1.75 m), voiced in 4.01 and 4.07.

## 2. Cover words and the Instagram A/B with Trial Reels

Trial Reels conditions are as Parts 1 to 3: Ishan's yes (a trial is public to non-followers), an Instagram professional account, and an in-app check that two trials of one Reel are allowed (not verified).

The two versions differ in one idea only. **A** is the surprise about you, in the Part's frame-0 hook words. **B** is the rule behind it. The video, the caption's shared second and third sentences, lines 2 to 5, the hashtags and the posting hour stay the same.

| | Cover words (caps, line break `/`) | Accent (the stake) | Caption first line | Lines 2 to 5 |
|---|---|---|---|---|
| A, the hook | YOUR HEAD / **AGES FASTER** | AGES FASTER | Your head ages faster than your feet. On Earth, very, very slightly. You won't feel it. | identical (POSTING.md, Part 4 Instagram caption) |
| B, the rule | GRAVITY / **SLOWS TIME** | SLOWS TIME | Gravity slows time. On Earth, very, very slightly. You won't feel it. | identical |

Lines 2 to 5 (unchanged): "Clocks run faster higher up: NIST measured it with clocks just 33 cm apart." / "Over a lifetime the difference is a few hundred billionths of a second." / "Part 4 of 7. Tomorrow: the machine in your pocket that can't ignore this." / "Poori kahani, ek video mein. Saturday, 7 pm IST, on YouTube." Hashtags: #gravity #einstein #physics #scienceinhindi #ivaibrahmand.

Was: caption first line "Your head is older than your feet. Very, very slightly." and no trial variant (`trial_variant: null`).

Facts and "said in the video":
- **A:** F23. The Part's spoken hook (4.01, frame 0) and its HEAD +ns · FEET label; said again in 4.07.
- **B:** F20 and F22 (and F19 for the frame). Said as "iski wajah hai gravity" (4.01) and "time dheema ... ghadi utni dheemi" (4.03). B is a faithful summary, not a line said word for word, like Part 2's and Part 3's B.
- **"On Earth, very, very slightly":** the 4.04 chip VERY, VERY SLIGHTLY and its line "Bahut hi thoda, par haan". "On Earth" keeps B literally true: the Part also shows a black hole (4.03), where the slowing is not slight.
- **"You won't feel it":** F21 and F23 (about 90 ns and a few hundred ns in a lifetime).

**ig-human (detect.py) on the whole caption:**
- Before ("Your head is older than your feet. Very, very slightly."): 74.0 PASS.
- Caption A: 74.2 REVIEW (no slop words, no em dashes; the only structural tell is the 5-hashtag line at the house limit).
- Caption B: 79.4 PASS.
- Rejected drafts: "..., here on Earth." without "You won't feel it" scored 67.4 (A) and 66.9 (B); dropping "On Earth" scored higher (78.5, 81.1) but makes B overclaim.
- Pinned comment unchanged: 44.0 (formula line, low VOICE by nature).

**Default and decision rule:** as Part 3. The pack posts A with caption A; B is the `trial_variant`. If an earlier Part's test has run by Wednesday, its winning style sets the default (mechanism named: B; hook or mystery: A). Both trials in the same hour, auto-share off; winner needs 1.2× the other's 24 h views (our rule of thumb), otherwise tie and keep A. Fallback if two trials are refused: post A.

**YouTube last-frame cover (open, for Ishan):** with this title, each cover repeats one clause of it. B repeats the lead ("Gravity Slows Time"); A repeats "Your Head Ages Faster", which is also inside the 40-character mobile cut. The thumbnail-design rule is that title and thumbnail do not repeat. The researcher and this desk recommend **A**: it is the frame-0 hook, so the burned-in last second loops into the opening, and the title's lead (the rule) is what A does not show. The pack still says "This Part's cover as the last frame".

## 3. Pack and checks
- `src/posting.tmpl.md`, Part 4: the title, caption line 1, the caption note, and the A/B table. POSTING.md regenerated; `gen_parts.py` changed only POSTING.md (the 15 known caption-chunk mismatches, unused `speed-bar`, as before).
- `launch/week-01/pack.json`, Part 4: `cover_status`, `youtube_short.title`, the Instagram and Facebook caption line 1, `instagram_reel.cover` and `instagram_reel.trial_variant`. PACK.md rebuilt with `check-pack.mjs --write`.
- `check-pack.mjs` (no `--write`): PASS, 0 failures, the 2 known warnings. Part 4: YT title 64/100, description 830/5000, IG and FB captions 428/2200, tags 3/3 and 5/5.
- Not changed, by precedent (Parts 1 to 3): the working `title:` and `cover:` lines in `src/parts.src` (so PARTS.md, STORYBOARD.md and the storyboard sheet). No voiced line changed, so nothing needs revoicing.

## Sources
- Facts: `productions/brahmand/scripts/ep01-parts/FACT-CHECK.md` (rows in `src/facts.json`): F19, F20, F21, F22, F23.
- Script lines: `src/parts.src` shots 4.01 to 4.08; `timings.json` Part 4 shot windows.
- Research: `.iv-ai/teams/2026-10-26-brahmand/agents/researcher/out/part4-title-research-2026-11-30.md` (yt-dlp listings and vidIQ, "How to Write the Best Titles for YouTube Shorts", updated 5 Jun 2026, as read by the researcher; this desk did not re-open them).
- Skills: the copywriter role file; `copywriting` (clarity over cleverness); `copy-editing`; `viral-captions-and-ctas` (first line earns the tap, one change per test); `youtube` (front-load the keyword; mobile cut); `thumbnail-design` (title and thumbnail never repeat); `ig-human` detect.py before and after.
