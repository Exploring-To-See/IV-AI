# Ep 01 Part 2: titles and packaging

Copywriter desk, Friday 27 Nov 2026 (designer + copywriter night). Same method as Part 1 (`../../ep01-part1/cover/TITLES.md`). The posting copy is generated: edit `../../../scripts/ep01-parts/src/posting.tmpl.md`, then run `python3 productions/brahmand/scripts/ep01-parts/src/gen_parts.py` from the repo root. This file explains the choices. Nothing here is posted; Ishan says go first.

Scorecard lines used (IMPROVE.md section 3, "Title and thumbnail"), 0 to 2 each:
- **L1** Confident statement in English, searchable words in the first ~40 characters.
- **L2** What wins in the niche: time first (CHANNEL.md section 4: time topics 1.31× the channel median on Hindi space channels; NASA and ISRO in the title 0.79× and 0.68×; on Cosmion, titles naming time or light sit at 1.62× and authority words such as Scientists, NASA, JWST at 0.63×, LEARNINGS 22 Nov).

Search phrase aimed for: "time dilation" (the term Part 2 says aloud at 2.06, "Ise kehte hain time dilation", and shows on screen as the TIME DILATION label).

## 1. Part 2 YouTube Shorts title

Shorts get one title (no Test & Compare), so the other idea goes to the Instagram test in section 2. Positions measured with code, counting from character 1.

| | Title | Length | Key phrase positions | L1 | L2 |
|---|---|---|---|---|---|
| Before | A Moving Clock Runs Slow: Einstein's Torch on a Train \| Hindi | 61 | "time" absent; "Moving Clock" 3 to 14; "Einstein" 27 to 34; "Train" 49 to 53 | 1 | 1 |
| **After** | **Time Dilation: A Moving Clock Runs Slow. A Train and a Torch Show Why \| Hindi** | 77 | "Time Dilation" 1 to 13; "Moving Clock Runs Slow" 18 to 39; "Train" 44 to 48; "\| Hindi" from 71 | 2 | 2 |

The first 40 characters of the new title are exactly "Time Dilation: A Moving Clock Runs Slow." The phrase and the claim both survive the mobile cut (about 40 to 50 characters).

Why:
- **Before, L1 = 1:** a confident English statement, and "moving clock" is in the first 40, but neither "time" nor "time dilation" appears anywhere, so the title misses the search phrase Part 2 is built on.
- **Before, L2 = 1:** no time word leads. The second half spends its words on Einstein, an authority name (0.63× on Cosmion). "Einstein's Torch" is also loose: no FACT-CHECK row says the torch-on-a-train or the light clock is Einstein's own demonstration. F10's sources (Feynman Lectures ch 15 sec 15-4, Einstein Online, HyperPhysics) present the light clock as the standard textbook picture.
- **After, L1 = 2:** a statement, and literally true. "A moving clock runs slow" is time dilation (F10, the textbook wording the FACT-CHECK flag already accepts for this title and hook; the part says "for the watcher outside" at 2.06 and 2.08). "A Train and a Torch Show Why" is what the Part does: the torch shows light's speed is the same for everyone (F7, shot 2.03), and the light clock riding the train shows the longer path and the slower tick (F10, shots 2.05 and 2.06). No new claim, so no new FACT-CHECK row.
- **After, L2 = 2:** the time word is character 1. No NASA, ISRO or Einstein in the title; Einstein stays in the description sources and #Einstein.
- **Tonight's lessons applied:**
  - Clear beats clever (gwilym.substack.com, 24 May 2024): it names the thing and the proof, with no wordplay.
  - Familiar but unexpected (Paddy Galloway, "The New Rules of YouTube From Paddy Galloway", colinandsamir.com show notes, 2024): a train and a torch are familiar; a clock running slow is the surprise.
  - Packaging first (same source): the title, cover and caption are set together before the Part is posted. Cover A's words are the Part's frame-0 hook text ("A moving clock runs slow", shot 2.01), so the promise is kept inside 2 s.
- **Description:** it now opens with the keyword ("Time dilation, explained with a train and a torch."), which says only what the Part shows. The rest is unchanged.
- **Hinglish option** unchanged: "Chalti Hui Ghadi Dheemi Chalti Hai | Time Travel Part 2".
- **Not changed, by precedent:** the working title in `src/parts.src` (and so PARTS.md and STORYBOARD.md) still reads "A Moving Clock Runs Slow: Einstein's Torch on a Train". Part 1 kept its working title there too. The posting copy is the one that ships.

## 2. Instagram A/B for Part 2 with Trial Reels

Trial Reels are shown to non-followers first. Metrics arrive after about 24 h, and a trial can auto-share to followers within 72 h (Instagram, creators.instagram.com/blog/instagram-trial-reels, 10 Dec 2024). The conditions are the same as Part 1: Ishan's yes (a trial is public to non-followers), an Instagram professional account, and an in-app check that two trials of the same Reel are allowed. That last one is not verified.

The two versions differ in one idea only. **A** names the mechanism ("a moving clock runs slow"). **B** states the time claim without saying how ("time isn't the same for everyone"). The video, the caption's second sentence, lines 2 to 5, the hashtags and the posting hour stay the same.

| | Cover (designer, this folder) | Caption first line | Lines 2 to 5 |
|---|---|---|---|
| A, mechanism named | A MOVING CLOCK RUNS SLOW | A moving clock runs slow. You'll see why with just a train and a torch. | identical (POSTING.md, Part 2 Instagram caption) |
| B, time claim | TIME IS NOT THE SAME FOR EVERYONE | Time isn't the same for everyone. You'll see why with just a train and a torch. | identical |

Lines 2 to 5 (unchanged): "Speeds add up for a ball, never for light." / "So time stretches instead: for the watcher outside, the moving clock ticks slower." / "Part 2 of 7. Follow so you don't miss Part 3." / "Poori kahani, ek video mein. Saturday, 7 pm IST, on YouTube." Hashtags: #einstein #timedilation #physics #scienceinhindi #ivaibrahmand.

The facts and what is said on screen:
- **A:** F10. The words are the Part's spoken hook ("Chalti hui ghadi dheemi chalti hai", 2.01) and its hook text.
- **B:** F10 (time runs differently for the watcher outside) against F7 (light's speed is the same for everyone, the line the description already uses). B is a summary, not a line said word for word. The closest spoken lines are 2.06 ("bahar waale ke hisaab se chalti hui ghadi dheemi tick karti hai") and 2.07 ("chalti cheez ka poora time dheema chalta hai"). PARTS.md names Part 2 "time is not the same for everyone" in the Gate A arc. Creative QA should confirm it passes the "chips are said in the video" rule as a summary line.
- **Shared second sentence:** "You'll see why with just a train and a torch" is the hook's own promise ("Samajhne ke liye bas ek train chahiye", 2.01). It replaces "Einstein's proof needs just a train and a torch" for the same reason the title dropped "Einstein's Torch".

**ig-human (detect.py), before and after, on the whole caption:**
- Before ("Einstein's proof..."): 61.5.
- Caption A: 63.3.
- Caption B: 61.6.
- All three are REVIEW. The weakest signal is burstiness, in lines 2 to 5, which stay fixed for the test. The only structural tell is the 5-hashtag line, which is at the house limit.

**Default and decision rule:**
- **Part 1's test has not run** (nothing is posted). Part 1's winner decides Part 2's default style:
  - topic named wins (Part 1 B): default A;
  - mystery wins (Part 1 A): default B, the more open line.
- Until then, the pack posts A with caption A, and B is the `trial_variant`. A matches Part 1's tie style, and its words are said at frame 0.
- Steps are as Part 1 section 2: both trials in the same hour, auto-share off, no Stories, links or boosts for 24 h.
  - The winner needs at least 1.2× the other's 24 h views. That is our rule of thumb, not a platform figure.
  - Inside 1.2×, call it a tie and keep A.
- Share the winner to followers inside 72 h, then write the result here and in LEARNINGS.md.
- **Fallback if two trials of one Reel are refused:** post A.

**Question vs statement (LEARNINGS 22 Nov, Cosmion):** both lines here are statements, so this test reads one idea cleanly. The question-against-statement test belongs in a test of its own. One example: "Why does a moving clock run slow?" against A, on a later Part or in the long video's Test & Compare (title 1 already ends on a question). Putting it here would change two ideas at once.

**YouTube Short cover frame (suggestion, not changed in the pack):** the Short's cover goes in as its last frame before YPP. Cover B pairs better with the new title because the title already names the mechanism; the YouTube thumbnail guide says the title and thumbnail shouldn't repeat each other. The pack still says "This Part's cover as the last frame". Ishan or the social strategist picks.

## Sources
- Facts: `productions/brahmand/scripts/ep01-parts/FACT-CHECK.md`: F7 (light's speed the same for all observers), F10 (moving clocks tick slower for an outside observer; light clock; every process), F11 (atomic clocks needed at everyday speeds; unchanged description line).
- Script lines: `src/parts.src` shots 2.01, 2.03, 2.05 to 2.08.
- Niche data: CHANNEL.md section 4; LEARNINGS 22 Nov (Cosmion, `research/creators/cosmionspace/study.md`).
- Lessons: gwilym.substack.com, 24 May 2024 (clear beats clever); colinandsamir.com, "The New Rules of YouTube From Paddy Galloway", 2024 show notes (familiar but unexpected; packaging first). Both are as given in tonight's brief; this desk did not re-open them.
- Instagram, "Instagram Trial Reels", 10 Dec 2024: creators.instagram.com/blog/instagram-trial-reels.
- Skills: copywriter role file; `copywriting` (clarity over cleverness, honest over sensational); `viral-captions-and-ctas` (first line earns the tap, keyword early, one change per test); `youtube` seo-playbook and shorts-playbook (front-load the keyword in the first 40 characters; mobile cuts at about 40 to 50) and thumbnail-ctr-guide (the title and thumbnail don't repeat each other); `ig-human` (detect.py before and after).
