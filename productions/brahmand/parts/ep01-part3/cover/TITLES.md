# Ep 01 Part 3: titles and packaging

Copywriter desk, Sunday 29 Nov 2026 (nightly run). Same method as Part 2 (`../../ep01-part2/cover/TITLES.md`) and Part 1 (`../../ep01-part1/cover/TITLES.md`). The posting copy is generated: edit `../../../scripts/ep01-parts/src/posting.tmpl.md`, then run `python3 productions/brahmand/scripts/ep01-parts/src/gen_parts.py` from the repo root. This file explains the choices. The designer adds the cover build to this folder next. Nothing here is posted; Ishan says go first.

Scorecard lines used (IMPROVE.md section 3, "Title and thumbnail"), 0 to 2 each:
- **L1** Confident statement in English, searchable words in the first ~40 characters.
- **L2** What wins in the niche: time first (CHANNEL.md section 4: time topics 1.31× the channel median on Hindi space channels; NASA and ISRO in the title 0.79× and 0.68×; on Cosmion, titles naming time or light sit at 1.62× and authority words such as Scientists, NASA, JWST at 0.63×, LEARNINGS 22 Nov).

Search phrase aimed for: "time" + "plane" + "atomic clocks" (the shape of the common question "does time run differently on a plane"). Where the Part says and shows them (Short timings from `timings.json`; the second inside a shot is estimated by character share of the voiced text in `voice/part3.short.json`, because Part 3 has no per-line timings yet):
- **"Time"**: said at about 1.2 s ("Time badal gaya", shot 3.01, 0 to 2.64 s) and shown at frame 0 as the hook text "Clocks flew. Time changed."
- **"atomic clock"**: said at about 7.8 s ("chaar atomic clock", shot 3.02, 2.64 to 17.73 s), on screen in the burned-in caption. There is no separate ATOMIC CLOCK label in Part 3 (Part 2 shows one at 2.08).
- **Planes**: the two airliners at frame 0 (3.01), said as "aam yatri vimaanon" (3.02) and "jahaz" (3.04).
- Not used: **"time dilation"** is shown (the "NO TIME DILATION" ghost path in 3.07, the Rossi & Hall chip in 3.08) but never said aloud in Part 3, and Part 2 already leads with it. **"Muon"** is said and shown (label MUONS, 3.06, said at about 63 s), but only from the second half on.

## 1. Part 3 YouTube Shorts title

Shorts get one title (no Test & Compare), so the other idea goes to the Instagram test in section 2. Positions are measured with code, counting from character 1.

| | Title | Length | Key phrase positions | L1 | L2 |
|---|---|---|---|---|---|
| Before | In 1971, Four Clocks Flew Around the World and Came Back Changed \| Hindi | 72 | "time" absent; "1971" 4 to 7; "Four Clocks" 10 to 20; "Flew Around the World" 22 to 42; "Changed" 58 to 64 | 1 | 1 |
| **After** | **Time Runs Differently on a Plane: Atomic Clocks Flew Around the World in 1971 \| Hindi** | 85 | "Time" 1 to 4; "Time Runs Differently" 1 to 21; "Plane" 28 to 32; "Atomic Clocks" 35 to 47; "Flew Around the World" 49 to 69; "1971" 74 to 77; "\| Hindi" from 79 | 2 | 2 |

The first 40 characters of the new title are exactly "Time Runs Differently on a Plane: Atomic". The claim and the time word survive the mobile cut (about 40 to 50 characters); "Atomic Clocks" ends at 47, inside that window.

Why:
- **Before, L1 = 1:** a confident English statement, but the first 40 characters ("In 1971, Four Clocks Flew Around the Wor") hold no term anyone searches. "Four Clocks" leaves out "atomic", and the result ("Came Back Changed") sits at 58, past the cut, and is vague: changed how?
- **Before, L2 = 1:** no time word anywhere. The lead is a year, and history leads are not what wins in this niche. It does keep NASA, ISRO and Einstein out of the title.
- **After, L1 = 2:** a statement, and literally true. In both directions the flown clocks disagreed with the ground clocks: east about −59 ns, west about +273 ns, close to the predictions (F12, F13). "Differently" rather than "slower" because the westbound clocks gained (F13): "Time runs slower on a plane" would be false for half the experiment. The difference comes from speed and height together (F14), and both belong to the plane. "Atomic clocks flew around the world in 1971" is F12 word for word.
- **After, L2 = 2:** the time word is character 1. No NASA, ISRO, Einstein or "scientists" in the title: Hafele and Keating stay in the description and on the names chip (3.02), Einstein in the description and #Einstein.
- **No attribution words:** no "proof", no "Einstein's", no "scientists prove". The chapter is called "The proof", but F18 says Rossi and Hall were "not yet a quantitative proof", so the title says what was measured and nothing more.
- **Lessons applied (27 Nov):** clear beats clever (gwilym.substack.com, 24 May 2024): it names the effect and the test, with no wordplay. Familiar but unexpected (Paddy Galloway show notes, colinandsamir.com, 2024): a plane is familiar; time running differently on one is the surprise. Packaging first: the title, cover and caption are set together, and cover A's words are the Part's frame-0 hook text.
- **Series fit:** Part 2 "Time Dilation: A Moving Clock Runs Slow...", Part 3 "Time Runs Differently on a Plane...", Part 4 "Your Head Ages Faster...". Each Part leads with a different plain claim about time.
- **Description:** it now opens with the claim ("Time runs differently on a plane, and atomic clocks have measured it.", F12, F13). The rest is unchanged, plus the "Part 4 tomorrow: why the top floor ages faster." line above the bridge, the same pattern as Parts 1 and 2 (the Instagram caption already has it).
- **Pinned comment fixed:** it said "Kyun? Part 2 mein jawaab hai", but Part 3 answers the question itself at about 99 s ("kyunki hamare hisaab se unki ghadi dheemi hai", shot 3.08, 89.15 to 106.47 s). Part 2 only explains why a moving clock is slow (F10). It now reads "Kyun? Jawaab video ke end mein hai; chalti ghadi dheemi kyun hoti hai, woh Part 2 mein 😉". The arithmetic is unchanged and correct (F17: 299,792,458 m/s × 2.2 µs = 659.5 m). It is the same text on YouTube, Instagram and Facebook.
- **Hinglish option** unchanged: "1971 Mein Ghadiyan Duniya Ghoomkar Aayin, Aur Unka Time Badal Gaya".
- **Not changed, by precedent (Parts 1 and 2):** the working title and the `cover:` value in `src/parts.src` (so PARTS.md and STORYBOARD.md) still read "In 1971, Four Clocks Flew..." and "Clocks that flew and changed". The posting copy is the one that ships. No voiced line changed, so nothing needs revoicing.

## 2. Cover words and the Instagram A/B with Trial Reels

Trial Reels are shown to non-followers first. Metrics arrive after about 24 h, and a trial can auto-share to followers within 72 h (Instagram, creators.instagram.com/blog/instagram-trial-reels, 10 Dec 2024). The conditions are the same as Parts 1 and 2: Ishan's yes (a trial is public to non-followers), an Instagram professional account, and an in-app check that two trials of the same Reel are allowed. That last one is not verified.

The two versions differ in one idea only. **A** gives the event in the Part's own hook words: what happened ("clocks flew") and the result ("time changed"), without saying how. **B** names the rule the event shows ("time runs differently on a plane"). The video, the caption's second sentence, lines 2 to 5, the hashtags and the posting hour stay the same.

| | Cover words (ALL CAPS, line breaks as `/`) | Accent phrase (the stake) | Caption first line | Lines 2 to 5 |
|---|---|---|---|---|
| A, the event (frame-0 hook) | CLOCKS FLEW. / **TIME CHANGED.** | TIME CHANGED. | Clocks flew. Time changed. You can't feel it, but in 1971 four atomic clocks went around the world and caught it. | identical (POSTING.md, Part 3 Instagram caption) |
| B, the rule named | TIME RUNS / **DIFFERENTLY** / ON A PLANE | DIFFERENTLY | Time runs differently on a plane. You can't feel it, but in 1971 four atomic clocks went around the world and caught it. | identical |

Lines 2 to 5 (unchanged): "East: about 59 billionths of a second behind. West: about 273 ahead." / "And tiny particles that should decay within about 660 m reach the ground anyway." / "Part 3 of 7. Part 4 tomorrow: why the top floor ages faster." / "Poori kahani, ek video mein. Saturday, 7 pm IST, on YouTube." Hashtags: #einstein #physics #space #scienceinhindi #ivaibrahmand.

Was: cover text "Clocks that flew and changed" (no time word, and "changed" had no subject) and caption first line "In 1971, four atomic clocks flew around the world. They came back changed."

The facts and what is said on screen ("chips are said in the video" rule):
- **A:** F12 (the clocks flew round the world) and F13 (the measured change). The words are the Part's spoken hook ("Ghadiyan udin. Time badal gaya.", 3.01, said at 0 to about 2.3 s) and its frame-0 hook text, so the promise is kept inside 2 s. The accent TIME CHANGED is the stake.
- **B:** F13 (east −59 ns, west +273 ns against the ground clocks) and F14 (speed and height together, Earth's spin). B is an honest summary, not a line said word for word. The closest lines are 3.01 ("Time badal gaya"), 3.03 ("59 nanosecond peeche ... 273 nanosecond aage", 17.73 to 34.64 s, readouts EAST −59 ns · WEST +273 ns on screen) and 3.04 ("poorab waala jahaz asal mein zyada tez tha", 34.64 to 48.3 s). The planes are on screen from frame 0. Creative QA should confirm B passes the rule as a summary line, as it did for Part 2's B.
- **Shared second sentence:** "You can't feel it, but in 1971 four atomic clocks went around the world and caught it." This is F12 (1971, four atomic clocks, round the world) plus F13 (they recorded the difference). "You can't feel it" sums up F13 (at most a few hundred billionths of a second, F15) and F11 (at everyday speeds only atomic clocks catch it, the Part 2 line Part 3 picks up from). It adds a pronoun and a contraction, which lifted the ig-human VOICE score (below).

**ig-human (detect.py), before and after, on the whole caption:**
- Before ("In 1971, four atomic clocks flew... They came back changed."): 53.9.
- Caption A: 66.5.
- Caption B: 65.9.
- Pinned comment, before 50.6, after 61.6.
- All are REVIEW. The weakest signal is VOICE, in lines 2 to 5, which stay fixed for the test. The only structural tell is the 5-hashtag line, which is at the house limit. No em dashes, no invisible characters, no stock terms.

**For the designer (this folder):**
- Same template as Part 2: load Part 1's `../../ep01-part1/cover/cover.html` by URL with Part 3's params, with the same safe box, pills (TIME TRAVEL, PART 3 / 7), HINDI tag, background and cast.
- A has 2 title lines and B has 3. B's longest line, DIFFERENTLY (11 letters), will probably set the shared size; Part 2's longest line was FOR EVERYONE, 12 characters, at 111 px. Lock both to the smaller fitted size.
- **Ishu eye-line target:** top-align the title block in A and B, so that title line 2 sits in the same y band on both covers. Then aim `ishu-think` (unmirrored) up and to the viewer's right at **title line 2, right half**. That is where CHANGED. ends A's accent and the right end of DIFFERENTLY sits on B. Using Part 2's block as the guide (y 599 to 892 for three lines), line 2 is about y 700 to 800 of 1080x1920, at about x 500 to 900. Read the real box from the new build-report.json. One pose then serves both covers, and the pixel diff stays inside the title block.
- Check the HINDI tag against B's line 2 (DIFFERENTLY runs wide). Part 2 moved the tag between the faces for the same reason.

**Default and decision rule:**
- **Neither earlier test has run** (nothing is posted). If the Part 1 or Part 2 test has run by Tuesday, its winning style sets Part 3's default:
  - topic or mechanism named wins (Part 1 B, Part 2 A): default B;
  - mystery or open line wins (Part 1 A, Part 2 B): default A.
- Until then, the pack posts A with caption A, and B is the `trial_variant`. A's words are said at frame 0, and A is the cover that does not repeat the YouTube title (see below).
- Steps are as Part 1 section 2: both trials in the same hour, auto-share off, no Stories, links or boosts for 24 h.
  - The winner needs at least 1.2× the other's 24 h views. That is our rule of thumb, not a platform figure.
  - Inside 1.2×, call it a tie and keep A.
- Share the winner to followers inside 72 h, then write the result here and in LEARNINGS.md.
- **Fallback if two trials of one Reel are refused:** post A.

**Question vs statement (LEARNINGS 22 Nov, Cosmion):** both lines are statements, so this test reads one idea cleanly. A question line ("Does time run differently on a plane?") belongs in a test of its own, not here.

**YouTube Short cover frame (suggestion, not changed in the pack):** the Short's cover goes in as its last frame before YPP. Cover A pairs better with the new title, because B would repeat it word for word; the YouTube thumbnail guide says the title and thumbnail shouldn't repeat each other. The pack still says "This Part's cover as the last frame". Ishan or the social strategist picks.

## 3. Pack and checks
- `src/posting.tmpl.md`, Part 3: the title, the description's first line, "Part 4 tomorrow" in the description, the pinned comment, caption line 1, the cover text and the A/B table. POSTING.md was regenerated.
- `launch/week-01/pack.json`, Part 3: `cover_text`, `cover_status`, `youtube_short.title`, `youtube_short.description`, the pinned comment on all three platforms, the Instagram and Facebook caption line 1, `instagram_reel.cover` and `instagram_reel.trial_variant`. PACK.md was rebuilt with `check-pack.mjs --write`.
- `check-pack.mjs`: the PACK.md row label "Trial variant A" became "Trial variant (the other cover)". The old label was right for Part 1 (whose variant is A) and wrong for Parts 2 and 3 (whose variant is B). The label is the only change; no check logic changed.
- Results: gen_parts.py prints the 15 known caption-chunk mismatches; check-pack gives PASS, 0 failures and the 2 known warnings. The Part 3 YouTube title is 85/100 characters, the description 1165/5000, the Instagram and Facebook captions 441/2200 with 5/5 tags.

## Sources
- Facts: `productions/brahmand/scripts/ep01-parts/FACT-CHECK.md` (rows in `src/facts.json`):
  - F12: October 1971, four cesium-beam atomic clocks flown round the world on commercial jets, east then west, against the US Naval Observatory time scale.
  - F13: −59 ± 10 ns and +273 ± 7 ns, against predictions of −40 ± 23 and +275 ± 21.
  - F14: speed and height together, Earth's spin.
  - F15: 1 ns.
  - F16 and F17: muon lifetime, and 660 m as our arithmetic.
  - F18: Rossi and Hall, "not yet a quantitative proof".
  - F10 and F11: the Part 2 mechanism the pinned comment points to.
- Script lines: `src/parts.src` shots 3.01 to 3.09; `voice/part3.short.json`; `timings.json` Part 3 shot windows.
- Niche data: CHANNEL.md section 4; LEARNINGS 22 Nov (Cosmion) and 27 Nov.
- Lessons: gwilym.substack.com, 24 May 2024; colinandsamir.com, "The New Rules of YouTube From Paddy Galloway", 2024 show notes. Both are as filed on 27 Nov; this desk did not re-open them.
- Instagram, "Instagram Trial Reels", 10 Dec 2024: creators.instagram.com/blog/instagram-trial-reels.
- Skills:
  - The copywriter role file.
  - `copywriting`: clarity over cleverness, honest over sensational.
  - `viral-captions-and-ctas`: the first line earns the tap, the keyword goes early, one change per test.
  - `youtube`: seo-playbook and shorts-playbook (front-load the keyword; mobile cuts at about 40 to 50) and thumbnail-ctr-guide (the title and thumbnail don't repeat each other).
  - `ig-human`: detect.py before and after.
