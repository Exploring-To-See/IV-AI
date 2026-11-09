# Week 1 "TIME": hooks for all 9 posts and the long video (T1, hook-writer)

Team 2026-11-08-brahmand-week1. Inputs: `REEL1.md` (draft 4), `WEEK1.md` (draft 2), `LAUNCH-KIT.md` section 6, `FACT-CHECK.md`, `SERIES-BIBLE-v2.md`, the creator study and STYLE-STUDY section 2. Draft for the orchestrator; nothing here is voiced or public.

## How each hook is scored

Each hook has three layers: **frame 0** (what moves in the first frame), **spoken** (the first line, Manav as IV-AI) and **text** (English, 7 words or fewer). Each one is scored 1 to 5 on five criteria:

| Code | Criterion | Taken from |
|---|---|---|
| **C** | Curiosity gap: the viewer can name the kind of answer but not the answer itself | hook-library "Writing a hook" step 3; viral-hooks anti-pattern "vague tease"; marketing-psychology Zeigarnik effect (open loops) |
| **S** | Specificity: a number, date, named machine, place or person | hook-library step 3 and rule 3; viral-hooks principle 4 ("specific beats clever"); ig-reel rule "say the number" |
| **V** | Stakes for the viewer: it lands on their body, phone, city or night | hook-library step 3; viral-hooks Koe "relevance"; ig-reel "THE STAKE"; STYLE-STUDY §2 points 1 and 6 |
| **B** | Brand fit: literally true, uses FACT-CHECK only, English-led Hinglish, IV-AI in first person, a statement rather than a question, no bait-and-switch, India angle | hook-library step 3 and its "brand filters" rule; viral-hooks principle 5; house rules; bible §2 (IV-AI never quizzes the viewer); creator study finding 3 (statements beat questions) |
| **F** | Three layers and speed: frame 0 moves and shows the story's world with IV-AI in it, the twist is spoken by about 3 to 5 s, the text is up at frame 1 and works with the sound off | viral-hooks three-layer hook and checklist; hook-library rules 1 and 2; ig-reel "The shape"; bible §5 hook beat (0 to 5 s, "LOG 00N" flash) |

The maximum is 25. **Timing:** the spoken seconds use Manav's pace of 2.46 words a second, with numbers counted as they are spoken (for example, "six hundred sixty" is 3 words). Sentence lengths are checked against the 14-word limit.

**Why ig-reel's `hookscore.py` was not used.** It is an English-only heuristic. I tried it on 5 of these lines, and it ranked the greeting "Namaste. Main IV-AI hoon..." above the real hooks and gave every Hinglish line STAKES 20. Its own docstring says it barely separates a creator's hits from their misses. All the scores below are judgement against the rubric above.

**Patterns** are the hook-library ids: H1 in medias res + payoff promise · H2 stakes + specific number + you · H4 negation of the obvious · H6 jargon dump → one simple idea · H7 the proof is the video + day-1 series · H8 pre-empt the question · H9 familiar line + role reversal · H10 a visible, complete set · H11 paradox, stated · H12 you, in the cosmos. H13 was not used, because it needs a recent finding.

---

## 0a. Teaser: "Meet IV-AI" (Fri 20 Nov, 7:30 PM)

**Current** (LAUNCH-KIT §6). Frame 0: IV-AI powers on in orbit, its screen face blinks awake and turns to camera. Spoken: "Namaste. Main IV-AI hoon, ek chhota sa satellite." Text: none until the end card "MEET IV-AI".
**Score: C2 S2 V1 B4 F2 = 11.** It opens with a greeting and then a name, which hook-library rule 1 and viral-hooks' "welcome intro" anti-pattern both rule out. No twist, nothing at stake, and no text at frame 1.

| # | Pattern | Frame 0 | Spoken (first line) | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H1** in medias res | IV-AI mid-boot in orbit, its screen flickering "LOG 000"; a clock readout on its face ticks ahead of a small clock glowing on the Indian coast below | "Clock check. Mera clock aaj phir tumhare clock se aage nikal gaya." (2 + 10 words, ~4.9 s) | MY CLOCK RUNS AHEAD OF YOURS | 5 | 3 | 3 | 4 | 5 | **20** |
| B | **H9** familiar line + role reversal | Night sky from a rooftop; the camera rises through it to IV-AI, which is looking back down | "Tum aasmaan ko dekhte ho. Main roz aasmaan se tumhe dekhta hoon." (5 + 7) | THIS TIME, SPACE LOOKS BACK | 4 | 2 | 3 | 5 | 4 | 18 |
| C | **H7** day-1 series | IV-AI's screen types "LOG 000" as it powers on | "Ye ek satellite ki diary hai. Aur aaj, Day 0." (6 + 4) | DAY 0: A SATELLITE'S LOG | 3 | 3 | 2 | 5 | 4 | 17 |
| D | **H4** negation | IV-AI drifts past a chalkboard of formulas that dissolve into stars | "Na lecture, na formula. Bas space ki true stories, upar se." (4 + 7) | NOT A LECTURE. A SATELLITE'S STORIES | 3 | 2 | 2 | 5 | 3 | 15 |

**Winner: A (H1).**
- Frame 0: IV-AI mid-boot, "LOG 000" on its screen, its clock ticking ahead of a clock on India's coast below.
- Spoken: "Clock check. Mera clock aaj phir tumhare clock se aage nikal gaya." Suggested line 2 for the scriptwriter: "Main IV-AI hoon, ek chhota sa satellite. Upar time thoda alag chalta hai."
- Text: MY CLOCK RUNS AHEAD OF YOURS.

**Why:** the teaser opens on a strange, true claim instead of a greeting, says who IV-AI is in line 2, and plants Reel 1's story. Facts: F28 (a GPS-height clock gains a net 38 µs a day), F24. **Flag:** "mera clock" is literally true only if IV-AI orbits at GPS height. The scripts already assume this (Reel 1 line 8, Reel 4 line 4, Reel 5 line 16: "mere liye 38 microseconds"); the fact-checker should confirm that canon. If it is rejected, the fallback is "Clock check. Upar mere cousins ke clocks aaj phir tumse aage." The teaser's 40-word budget means "Namaste" goes.

---

## 0b. Trailer: "7 days of TIME" (Sat 21 Nov, 7:30 PM)

**Current.** Frame 0: a fast flash of the first Reel with a clock ticking under it. Spoken: "Ek hafta. Saat true stories. Tum roz time travel karte ho." Text: "7 DAYS OF TIME".
**Score: C3 S3 V3 B5 F3 = 17.** The count of 7 is good, but the viewer can't see the set, so the list doesn't pull them through. "7 days of time" names a topic but no twist.

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H10** visible, complete set | Seven dark tiles in a row, SUN to SAT, each holding its Reel's cover silhouette; tile 1 lights as a clock ticks and IV-AI drifts along the row | "Saat din. Saat true stories. Sab time ki, sab sach." (2 + 3 + 5 words, ~4.1 s) | 7 DAYS. 7 TRUE STORIES OF TIME | 4 | 4 | 3 | 5 | 5 | **21** |
| B | **H6** jargon dump → one idea | "RELATIVITY", "TIME DILATION" and "SPACETIME" pile up, then collapse into one ticking clock | "Relativity. Time dilation. Spacetime. Matlab ek hi baat: time sabke liye same nahi chalta." (3 + 9) | TIME ISN'T THE SAME FOR EVERYONE | 4 | 3 | 3 | 5 | 4 | 19 |
| C | **H2** stakes + number | Straight into Reel 5's black-hole disc, IV-AI small against it | "Black hole ke paas 6 ghante. 36 minute younger. Aur ye is hafte ki sirf ek story hai." | 1 OF 7 TRUE TIME STORIES | 4 | 5 | 2 | 5 | 4 | 20 |
| D | **H12** you, in the cosmos | Phone, head and plane window in three quick tiles | "Tumhara phone, tumhara head, tumhari flight. Teeno mein Einstein chhupa hai." (6 + 5) | YOUR PHONE. YOUR HEAD. YOUR FLIGHT. | 4 | 4 | 5 | 3 | 4 | 20 |

**Winner: A (H10).**
- Frame 0: seven tiles, SUN to SAT, which light one by one as each flash plays.
- Spoken: "Saat din. Saat true stories. Sab time ki, sab sach." Then the current flashes carry on unchanged from "Tum roz time travel karte ho".
- Text: 7 DAYS. 7 TRUE STORIES OF TIME.

**Why:** a trailer's job is to show the set, and H10 lets the viewer see exactly what is coming and how far along they are. "Sab sach" is the brand promise. **Rejected:** D scores B3 because "Einstein is hidden in your phone" is loose. C opens on a number the viewer meets again on Thursday. Facts: none; the 7 is the series count, and each flash keeps its Reel's fact ids.

---

## 1. Reel 1: You time travel every day (Sun 22 Nov)

**Current.** Frame 0: a phone glows in a hand on a busy Indian street at night; the map's blue dot pulses. Spoken: "Tum roz thoda sa future mein jaate ho. Aur proof tumhari pocket mein hai." (8 + 6 words; the twist lands at ~3.3 s). Text: YOU TIME TRAVEL EVERY DAY.
**Score: C5 S2 V4 B4 F3 = 18.** It is a strong paradox about the viewer, but it has no number. IV-AI is not in frame 0 (bible §5). It is true only compared with the satellites; line 17 says so.

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H12 + H2** (you + a hard stake) | The current street and phone, with IV-AI as a moving point of light crossing the sky above; at ~5 s the blue dot slides off the road | "Tum roz thoda sa future mein jaate ho. Ise ignore karo, toh tumhara map roz 10 km galat." (8 + 10, ~7.3 s) | YOU TIME TRAVEL EVERY DAY | 5 | 5 | 5 | 4 | 4 | **23** |
| B | **H2** stakes + number | The blue dot drifting off a Mumbai road into the sea | "Tumhare phone ka map roz 10 km bhatak jaata. Agar Einstein ka hisaab na lagta." (9 + 6) | YOUR MAP: 10 KM OFF EVERY DAY | 4 | 5 | 5 | 4 | 5 | 23 |
| C | **H8** pre-empt the question | A thumb pinches the map; the blue dot locks on | "Phone ko kaise pata tum kahan ho? Secret: ek satellite ka clock. Aur Einstein." | YOUR PHONE RUNS ON EINSTEIN | 4 | 3 | 4 | 3 | 4 | 18 |
| D | **H6** jargon → one idea | "GPS · ATOMIC CLOCK · RELATIVITY" stack over the street, then shrink to one blue dot | "GPS, atomic clock, relativity. Teen bhaari words. Kahani ek: time sabka same nahi." | 3 BIG WORDS. 1 TRUE STORY | 3 | 3 | 3 | 4 | 4 | 17 |

**Winner: A (H12 with an H2 stake).**
- Frame 0: the street and phone as now, with IV-AI crossing the sky as a moving light. The blue dot pulses and drifts at ~5 s.
- Spoken: "Tum roz thoda sa future mein jaate ho. Ise ignore karo, toh tumhara map roz 10 km galat."
- Text: YOU TIME TRAVEL EVERY DAY (unchanged, so it still matches the cover, title B and the trailer line).

**Why:** A ties with B on score. A keeps the series' signature twist and adds the hard number that the current hook lacks. B drops the time theme, so it would break the match between cover and voice. "Ise" (this time difference) is the same quantity that would cause the 10 km a day if ignored. B is kept as the A/B text for the week's one hook test (bible §10). Facts: F28 (time difference), F29 (10 km a day uncorrected), F31 (engineers correct it), F32. **Note for the scriptwriter:** line 11 now repeats the 10 km. Reword it as a callback ("Yaad hai wo 10 km?") rather than as new information.

---

## 2. Reel 2: The clocks that flew round the world (Mon 23 Nov)

**Current.** Frame 0: a 1971 airliner bursts out of dawn clouds, with four clock boxes in the cabin. Spoken: "1971. Do scientists ne chaar atomic clocks ko commercial flights pe duniya ghumaaya. Wapas aaye, toh clocks ka time match hi nahi kiya." (about 3 + 12 + 10 spoken words; the twist lands at ~10 s). Text: THEY FLEW CLOCKS ROUND THE WORLD.
**Score: C4 S4 V2 B5 F2 = 17.** The story is strong but it opens on the set-up. The twist comes too late, and the text describes the set-up instead of stating the twist (bible §5).

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H1** in medias res | A 1970s lab: a clock box wheeled in beside a rack of observatory clocks; a red "≠" blinks between their readouts; IV-AI leans in | "Ye clocks abhi duniya ghoom ke aaye hain. Aur inka time match nahi kar raha." (8 + 7, ~6.1 s) | THE CLOCKS CAME BACK DISAGREEING | 5 | 4 | 2 | 5 | 5 | **21** |
| B | **H2/H12** your flight | A window seat over India at dusk, a wristwatch on the armrest | "Tumhari har flight tumhara time thoda sa badalti hai. 1971 mein ise measure kiya gaya." (9 + 6) | YOUR FLIGHT CHANGES YOUR TIME | 4 | 3 | 4 | 4 | 4 | 19 |
| C | **H4** negation | The airliner out of the clouds, the four boxes strapped into seats | "Na time machine, na rocket. Bas commercial flights, aur chaar atomic clocks." (4 + 7) | NO TIME MACHINE. JUST 4 CLOCKS | 4 | 4 | 2 | 5 | 4 | 19 |
| D | **H8** pre-empt | A plane's shadow sweeping a clock face | "Kya plane mein time slow chalta hai? 1971 mein do scientists ne check kiya." | DOES TIME SLOW ON A PLANE? | 3 | 3 | 3 | 3 | 3 | 15 |

**Winner: A (H1).**
- Frame 0: the clock boxes arrive at the observatory lab; a "≠" blinks between the readouts; IV-AI peers in; "LOG 002".
- Spoken: "Ye clocks abhi duniya ghoom ke aaye hain. Aur inka time match nahi kar raha." Line 2: "1971. Hafele aur Keating ka experiment. Main IV-AI, aur ye kahani ek heist jaisi hai."
- Text: THE CLOCKS CAME BACK DISAGREEING (the same words as the IG caption's first line).

**Why:** the hook drops the viewer into the most dramatic second, the comparison, so the twist lands by ~6 s instead of ~10 s. Line 10 returns to this same lab, which is H1's loop and fits the heist shape. The −59 / +273 numbers stay hidden until the turn, so the hook teases them without giving them away. **Rejected:** D is a question, and B overstates the effect unless "thoda sa" carries it. Facts: F12 (four atomic clocks, flights, comparison with the US Naval Observatory), F13 (the disagreement), 1971 = F12.

---

## 3. Reel 3: The particles that should never reach you (Tue 24 Nov)

**Current.** Frame 0: streaks fall through glowing air towards the Nilgiri hills at night. Spoken: "Aasmaan se aise particles girte hain jo zameen tak pahunch hi nahi sakte. Phir bhi Ooty mein ek machine unhe pakadti hai." (13 + 8 words; the paradox lands at ~8.5 s). Text: THESE SHOULDN'T REACH THE GROUND.
**Score: C5 S3 V2 B3 F3 = 16.**
- **B3:** "pahunch hi nahi sakte" says they *cannot* reach the ground, which is false. They *shouldn't*, by the simple arithmetic, and they do. The text gets this right ("shouldn't") but the voice doesn't.
- **F3:** the paradox is slow, and IV-AI is missing from frame 0.

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H11** paradox, stated, with a number | One muon streaking down past IV-AI, a "2.2 µs" timer above it running out and a "660 m" ruler ending far above the Nilgiri hills | "Inhe lagbhag 660 metre mein khatam ho jaana chahiye. Phir bhi ye Ooty mein zameen tak pahunchte hain." (11 + 8 spoken, ~7.7 s; the paradox lands at ~4.5 s) | THESE SHOULDN'T GET PAST 660 M | 5 | 5 | 2 | 5 | 5 | **22** |
| B | **H1** in medias res (countdown) | The same falling muon, timer at "2.2 µs" counting down, the ground km away | "Is particle ke paas bas 2.2 microseconds hain. Aur zameen abhi bahut door hai." (9 + 5) | IT HAS 2.2 MICROSECONDS TO LIVE | 5 | 4 | 2 | 5 | 5 | 21 |
| C | **H8** pre-empt | Rows of GRAPES-3 counters lighting up | "Ye kaise possible hai? 2.2 microseconds ki life, aur kilometres ka safar." | 2.2 µS LIFE. KILOMETRES OF TRAVEL | 4 | 4 | 2 | 4 | 3 | 17 |
| D | **H4** negation | A cosmic ray hits the top of the air; a spray of muons | "Na rocket, na lab. Inhe aasmaan khud banata hai, aur Ooty pakadta hai." | NO LAB MADE THESE | 3 | 3 | 2 | 5 | 4 | 17 |

**Winner: A, with B's frame 0 (H11).**
- Frame 0: one muon falls past IV-AI, its 2.2 µs timer running out, the 660 m ruler stopping far above the hills; "LOG 003".
- Spoken: "Inhe lagbhag 660 metre mein khatam ho jaana chahiye. Phir bhi ye Ooty mein zameen tak pahunchte hain."
- Text: THESE SHOULDN'T GET PAST 660 M.

**Why:**
- It states the paradox with its number. The countdown makes the stakes visible even with the sound off.
- "chahiye" keeps it literally true, and the India place arrives in the first 8 s.
- The scriptwriter can now shorten line 5, which already gives 660 m: the hook has set the number, and line 5 explains it.

**Rejected:** the stake for the viewer is low in every option. A stronger one ("muons pass through you right now") is not in FACT-CHECK, so it is not used (see requests).

Facts: F16 (2.2 µs, made in the upper atmosphere), F17 (660 m, our arithmetic from F8 and F16), F18 (they reach the ground), I3 (GRAPES-3, Ooty).

---

## 4. Reel 4: Your head is older than your feet (Wed 25 Nov)

**Current.** Frame 0: a Mumbai high-rise at dusk, with one window glowing on the 20th floor. Spoken: "Tumhara head tumhare feet se zyada age karta hai. Aur 20th floor waale, ground floor waalon se." (9 + 7 words; the twist lands at ~3.7 s). Text: YOUR HEAD IS OLDER THAN YOUR FEET.
**Score: C5 S3 V5 B5 F4 = 22.** This is the H12 archetype from the library ("your body"): true, personal and Indian (Mumbai). Only frame 0 is weak, because IV-AI arrives in line 2.

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H12** (current, IV-AI at frame 0) | IV-AI already hovering at the glowing 20th-floor window, a faint "LOG 004", the building's lights coming on floor by floor | as current | YOUR HEAD IS OLDER THAN YOUR FEET | 5 | 3 | 5 | 5 | 5 | **23** |
| B | **H2** callout + number | The same window; "+16 µs" glows beside it | "20th floor pe rehte ho? Ground floor waalon se, poori life mein 16 microseconds zyada age." (5 + 10) | 20TH FLOOR: +16 µS OF AGE | 4 | 5 | 5 | 4 | 4 | 22 |
| C | **H1** in medias res | A lab: one of two atomic clocks is lifted a foot, and its readout pulls ahead | "Is clock ko bas ek foot upar rakha. Aur ye fast chalne laga." (8 + 5) | 1 FOOT HIGHER. FASTER TIME | 4 | 5 | 2 | 5 | 5 | 21 |
| D | **H6** jargon → one idea | "GRAVITATIONAL TIME DILATION" in big letters, shrinking onto a standing figure | "Gravitational time dilation. Bhaari naam. Matlab: tumhara head, feet se zyada age karta hai." (3 + 2 + 8) | ONE BIG WORD: YOUR HEAD AGES FASTER | 4 | 3 | 5 | 4 | 3 | 19 |

**Winner: A (H12; the current words, with a new frame 0).**
- Frame 0: IV-AI is already at the glowing Mumbai window, and the building's lights rise floor by floor.
- Spoken: unchanged.
- Text: unchanged.

**Why:** the current line is already the week's best hook. It is the exact H12 shape, it is literally true, and it is personal and Indian. Only the picture needed fixing (bible: IV-AI in the first shot, moving). **Rejected:** B starts with a question, and its number rests on our 3 m-a-floor assumption, which is better said later (line 13) with "lagbhag". Facts: F23 (head and feet), F53 (20th floor; our assumption and arithmetic).

---

## 5. Reel 5: 6 hours near a black hole (Thu 26 Nov)

**Current.** Frame 0: the black hole's glowing disc fills the frame. Spoken: "6 ghante black hole ke paas. Wapas aao, toh crew se 36 minute younger. Ye NASA ka hisaab hai." (5 + 8 + 5 words; the twist lands at ~5.3 s). Text: 6 HOURS HERE = 36 MINUTES YOUNGER.
**Score: C4 S5 V3 B5 F4 = 21.** It has a hard number and a credible source, and NASA stays inside the story, not in the title (creator study finding 4). IV-AI is missing from frame 0, and the disc on its own is close to static.

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H2** (current, IV-AI at frame 0) | IV-AI, tiny and silhouetted, edging along the bright disc as it swirls; a small ship's clock barely ticking | as current | 6 HOURS HERE = 36 MIN YOUNGER | 4 | 5 | 3 | 5 | 5 | **22** |
| B | **H9** familiar line + role reversal | The disc swallowing a streak of gas, then a small ship pulling away | "Sab kehte hain black hole sab kuch nigal jaata hai. Ye astronaut 36 minute younger laut aayi." (10 + 7) | IT DIDN'T EAT HER. IT SLOWED HER | 5 | 4 | 3 | 4 | 4 | 20 |
| C | **H12** you | A first-person cockpit view, the disc ahead | "Tum 6 ghante black hole ke paas bitao. Crew ke paas lauto, toh unse 36 minute younger." (7 + 10) | YOU: 36 MINUTES YOUNGER | 4 | 5 | 4 | 4 | 4 | 21 |
| D | **H8** pre-empt | The Interstellar-style spinning disc | "Interstellar sach tha? NASA ne 2024 mein hisaab lagaya. 6 ghante, 36 minute." | NASA DID THE INTERSTELLAR MATHS | 4 | 5 | 2 | 4 | 3 | 18 |

**Winner: A (H2; the current words, with IV-AI at frame 0).**
- Frame 0: IV-AI is small against the swirling disc, nervous, with "LOG 005" on its screen.
- Spoken: unchanged.
- Text: 6 HOURS HERE = 36 MIN YOUNGER (6 words; "MIN" keeps it inside the 7-word limit and matches the cover).

**Why:** this is the most specific hook of the week, and it is NASA's own number. It frames time as something gained (marketing-psychology framing effect). **Rejected:** B's text "it slowed her" overstates things, because her clock ran slow only as compared with the crew's. D is a question and promotes the film over the science. **Not used:** the 6 h + 36 min sum, because NASA's page doesn't say whose 6 hours they are (N1). Facts: N1 (6-hour trip, 36 minutes younger, NASA's calculation).

---

## 6. Reel 6: An Indian astronaut came home younger (Fri 27 Nov)

**Current.** Frame 0: the ISS glides over India at night, the coastline glowing. Spoken: "Shubhanshu Shukla 18 din space station pe rahe. Wapas aaye, toh hum sab se thode younger." (8 + 8 words; the twist lands at ~6.5 s). Text: HE CAME HOME YOUNGER.
**Score: C4 S4 V3 B5 F3 = 19.** The name and the 18 days are good. "He" on the text means nothing to someone watching muted. The shape is the same as Thursday's ("wapas aao... younger"), so two days running would feel like one template.

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H9** the week's own rule, reversed | The ISS over India's coast at night, IV-AI pacing it; a small clock on the ISS ticks just behind a clock glowing on the coast | "Upar time fast chalta hai, na? Par Shubhanshu Shukla 18 din space station pe rahe, aur younger laute." (6 + 11, ~7 s) | HIGHER UP. YET HE AGED LESS | 5 | 4 | 3 | 5 | 4 | **21** |
| B | **H2** (current words, sharper text) | An illustrated capsule splashing down at dawn under parachutes (no faces) | as current | 18 DAYS IN SPACE. CAME BACK YOUNGER | 4 | 5 | 3 | 5 | 5 | 22 |
| C | **H1** in medias res | The same splashdown | "15 July 2025. Capsule paani mein utra. Andar ek Indian, hum sab se thoda younger." | SPLASHDOWN. AND A YOUNGER INDIAN | 4 | 5 | 3 | 5 | 5 | 22 |
| D | **H12** you | A calendar flipping six months beside the ISS window | "Tum 6 mahine space station pe raho, toh 4.5 milliseconds kam age karoge." (12) | 6 MONTHS UP = 4.5 MS YOUNGER | 3 | 5 | 4 | 4 | 3 | 19 |

**Winner: A (H9).**
- Frame 0: the ISS over India's coast at night with IV-AI pacing it, and two small clocks, the ISS one just behind. "LOG 006".
- Spoken: "Upar time fast chalta hai, na? Par Shubhanshu Shukla 18 din space station pe rahe, aur younger laute."
- Text: HIGHER UP. YET HE AGED LESS.

**Why:**
- **Series fit.** A scores one point below B and C on its own, but B and C repeat Thursday's "came back younger" shape on the very next day. A is the only option with its own shape.
- **The twist.** A states this Reel's actual twist: on the ISS, speed beats height, the reverse of the GPS rule from Reels 1 and 4. Returning viewers will feel the reversal (marketing-psychology contrast effect).
- **Truth.** "Upar time fast chalta hai" is true for the gravity part (F20). "Younger laute" is the net result (F34, F54). The tag "na?" is rhetorical, not a quiz.
- **Shukla's image.** Shukla appears from line 3 only, in an official credited photo (I2 note); no likeness at frame 0.
- **A/B test.** C's splashdown is kept as the A/B frame 0 if Ishan prefers it.

Facts: I2 (18 days on the ISS, Axiom-4), F20 and F28 (higher means faster), F34 (on the ISS, speed wins), F54 (0.44 ms, our arithmetic; held back for the turn).

---

## 7. Reel 7: You see the past every night (Sat 28 Nov, 10:30 AM)

**Current.** Frame 0: a dark Ladakh sky thick with stars over a mud-brick house. Spoken: "Aaj raat aasmaan dekhoge, toh tum past dekh rahe hoge. 25 lakh saal purana past." (10 + 5 words). Text: YOU SEE THE PAST EVERY NIGHT.
**Score: C4 S4 V4 B3 F4 = 19.** **B3:** "25 lakh saal purana past" is true only for Andromeda, seen from a dark site (F49). A city viewer looking up tonight will not see that.

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H4** negation of the obvious | IV-AI over Ladakh; a child on a rooftop below; a faint smudge in the dark sky sharpens as the camera pushes in | "Na telescope, na machine. Bas aankhein, aur 25 lakh saal purani light." (4 + 9 spoken, ~5.3 s). Line 2: "Bas ek dark sky chahiye, jaise Ladakh ka Hanle." | NO TELESCOPE. 2.5 MILLION-YEAR-OLD LIGHT | 5 | 5 | 4 | 5 | 4 | **23** |
| B | **H12** you, in your day (fits the 10:30 AM slot) | Morning sun on an Indian balcony; IV-AI in the glare; an "8.3 MIN" timer | "Abhi jo dhoop tum par padi, wo lagbhag 8 minute purani hai." (11) | THIS SUNLIGHT IS 8 MINUTES OLD | 4 | 5 | 5 | 5 | 4 | 23 |
| C | **H12** (current, made literal) | As current | "Aaj raat aasmaan dekhoge, toh past dekh rahe hoge. Dark sky ho, toh 25 lakh saal purana bhi." (8 + 10) | YOU SEE THE PAST EVERY NIGHT | 4 | 4 | 4 | 5 | 4 | 21 |
| D | **H6** jargon → one idea | "LIGHT-YEAR" in large letters, then it stretches into a beam across space | "Light-year sunke lagta hai time hai. Par ye distance hai. Aur isi mein chhupa hai past." (6 + 4 + 6) | A LIGHT-YEAR ISN'T TIME | 4 | 3 | 2 | 5 | 3 | 17 |

**Winner: A (H4).**
- Frame 0: IV-AI above Ladakh, a child on a rooftop, and a faint smudge in the sky sharpening; "LOG 007".
- Spoken: "Na telescope, na machine. Bas aankhein, aur 25 lakh saal purani light." Line 2: "Bas ek dark sky chahiye, jaise Ladakh ka Hanle."
- Text: NO TELESCOPE. 2.5 MILLION-YEAR-OLD LIGHT.

**Why:** A and B tie at 23. A wins on two counts:
- **Variety.** Reels 1 and 4 already use H12, and A makes the week's 6th distinct pattern.
- **The story.** It keeps the Reel's world (the Ladakh night) and its biggest number. The obvious assumption it rules out ("you need a telescope") makes the payoff feel new. The "dark sky" qualifier and the India place (Hanle) both arrive by ~8 s.

B is the best A/B option, because the 10:30 AM post goes out in daylight. Use it as the week's hook test if Reel 1's is not run. Facts: F48 (2.5 million light-years; the light left 2.5 million years ago), F49 (visible to the eye from a dark site), I4 (Hanle), F47 (option B, 8.3 minutes).

---

## 8. Long video cold open: "TIME" (Sat 28 Nov, 7:30 PM)

**Current** (WEEK1.md outline). "Cold open: the party nobody came to (Hawking, 28 June 2009)". There is no spoken line or frame 0 yet. Scoring the planned subject: **C4 S4 V2 B5 F3 = 18** (F3 because none of the layers are written).

| # | Pattern | Frame 0 | Spoken | Text | C | S | V | B | F | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| A | **H1** in medias res | An illustrated Cambridge room: champagne glasses poured, balloons, an open door, nobody there; a wall clock ticking; IV-AI's light at the window | "28 June 2009. Champagne ready. Balloons ready. Par koi nahi aaya." (about 6 + 2 + 2 + 4 spoken, ~5.7 s). Line 2: "Host: Stephen Hawking. Aur invitations party ke baad bheje gaye the." | A PARTY FOR TIME TRAVELLERS | 5 | 5 | 2 | 5 | 5 | **22** |
| B | **H11** paradox, stated (matches the creator study's title idea) | IV-AI in orbit, a clock on its face running ahead | "Time travel ho chuka hai. Future ki taraf. Past ki taraf? Is video ke end tak pata chalega." | FUTURE: DONE. PAST: ? | 5 | 3 | 3 | 4 | 3 | 18 |
| C | **H10** visible set | The 10 chapter cards laid out, the last one locked | "Saat true stories, ek jagah. Aur ek sawaal jo science abhi tak solve nahi kar paayi." | 7 STORIES. 1 OPEN QUESTION | 4 | 3 | 2 | 5 | 4 | 18 |
| D | **H12** you | A crowd on a Mumbai street, every phone's blue dot glowing | "Is video ke dauran bhi tum time travel kar rahe ho. Thoda sa, future ki taraf." | YOU'RE TIME TRAVELLING RIGHT NOW | 3 | 2 | 4 | 4 | 3 | 16 |

**Winner: A (H1).**
- Frame 0: the empty, ready party room (illustrated; no AI likeness of Hawking. Use an official credited photo only, if one is licensed, after line 2).
- Spoken: "28 June 2009. Champagne ready. Balloons ready. Par koi nahi aaya." Then line 2 as above.
- Text: A PARTY FOR TIME TRAVELLERS.

**Why:** it is the week's one human story, it is literally true, and it is the long video's own open loop (Zeigarnik effect). It also matches thumbnail and title A ("Is Time Travel Real?"), because the party was Hawking's "experimental evidence" against travel into the past (F3). The cold open should pay off within ~30 s with F3, then use B's line "Future ki taraf, ho chuka hai. Past? Chalo dekhte hain." as the bridge into chapter 1. **Rejected:** B ends on a question and its frame is generic. D overlaps Reel 1, which these viewers have just seen. Facts: F1 (28 June 2009, invitations sent after), F2 (champagne, balloons), F4 ("no one came", reported quote), F3 (the bridge).

---

## Summary: the 10 winners

| Post | Pattern | Spoken (first line) | Text (≤7 words) | Score (was) | Numbers → FACT-CHECK ids |
|---|---|---|---|---|---|
| Teaser | H1 | "Clock check. Mera clock aaj phir tumhare clock se aage nikal gaya." | MY CLOCK RUNS AHEAD OF YOURS | 20 (11) | no number; "ahead" = F28 (net +38 µs a day), F24; IV-AI at GPS height is series canon (flagged) |
| Trailer | H10 | "Saat din. Saat true stories. Sab time ki, sab sach." | 7 DAYS. 7 TRUE STORIES OF TIME | 21 (17) | 7 = the series count, not a fact claim |
| Reel 1 | H12 (+H2) | "Tum roz thoda sa future mein jaate ho. Ise ignore karo, toh tumhara map roz 10 km galat." | YOU TIME TRAVEL EVERY DAY | 23 (18) | 10 km a day = F29; "daily" = F28; correction = F31; future = F32 |
| Reel 2 | H1 | "Ye clocks abhi duniya ghoom ke aaye hain. Aur inka time match nahi kar raha." | THE CLOCKS CAME BACK DISAGREEING | 21 (17) | (line 2) 1971 = F12; disagreement = F13 |
| Reel 3 | H11 | "Inhe lagbhag 660 metre mein khatam ho jaana chahiye. Phir bhi ye Ooty mein zameen tak pahunchte hain." | THESE SHOULDN'T GET PAST 660 M | 22 (16) | 660 m = F17 (our arithmetic from F8, F16); 2.2 µs on screen = F16; reaching the ground = F18; Ooty = I3 |
| Reel 4 | H12 | "Tumhara head tumhare feet se zyada age karta hai. Aur 20th floor waale, ground floor waalon se." | YOUR HEAD IS OLDER THAN YOUR FEET | 23 (22) | head and feet = F23; 20th floor = F53 (our assumption and arithmetic) |
| Reel 5 | H2 | "6 ghante black hole ke paas. Wapas aao, toh crew se 36 minute younger. Ye NASA ka hisaab hai." | 6 HOURS HERE = 36 MIN YOUNGER | 22 (21) | 6 hours, 36 minutes, NASA = N1 |
| Reel 6 | H9 | "Upar time fast chalta hai, na? Par Shubhanshu Shukla 18 din space station pe rahe, aur younger laute." | HIGHER UP. YET HE AGED LESS | 21 (19) | 18 days = I2; higher means faster = F20, F28; younger = F34, F54 (our arithmetic) |
| Reel 7 | H4 | "Na telescope, na machine. Bas aankhein, aur 25 lakh saal purani light." | NO TELESCOPE. 2.5 MILLION-YEAR-OLD LIGHT | 23 (19) | 25 lakh / 2.5 million years = F48; with the eye from a dark site = F49; Hanle (line 2) = I4 |
| Long video | H1 | "28 June 2009. Champagne ready. Balloons ready. Par koi nahi aaya." | A PARTY FOR TIME TRAVELLERS | 22 (18) | 28 June 2009 = F1; champagne and balloons = F2; nobody came = F4 |

**Patterns across the 9 posts:** H1 (teaser, Reel 2), H10, H12 (Reels 1 and 4), H11, H2, H9, H4. That is 7 distinct patterns; with the long video (H1), still 7. No two posts in a row share a pattern.

**Checks:**
- Every spoken sentence above is 14 words or fewer. The longest is Reel 6's second sentence, at 12 written words; with spoken numbers counted, the longest is Reel 3's at 11 to 12.
- Every text card is English and 7 words or fewer.
- No winner asks the viewer a quiz question. Reel 6's "na?" is a rhetorical tag, and the season question stays in the end lines.
- No new facts were used.

**What changes for other roles:**
1. **Covers** (strategist owns the cover words; designer). The cover is the Reel's first half-second (LAUNCH-KIT §1.2), so where the hook text changed, the cover and frame 0 should agree:
   - Reel 2: THEY FLEW CLOCKS → THE CLOCKS CAME BACK DISAGREEING
   - Reel 3: → THESE SHOULDN'T GET PAST 660 M
   - Reel 6: → HIGHER UP. YET HE AGED LESS
   - Reel 7: → NO TELESCOPE. 2.5 MILLION-YEAR-OLD LIGHT
   - Teaser: MEET IV-AI → MY CLOCK RUNS AHEAD OF YOURS (or keep MEET IV-AI as the end card only)
   - Trailer: → 7 DAYS. 7 TRUE STORIES OF TIME

   Reels 1, 4 and 5 are unchanged. Each Marigold word should be the twist word: DISAGREEING, 660 M, AGED LESS, 2.5 MILLION, AHEAD.
2. **Scripts** (scriptwriter):
   - Reel 1 line 11 becomes a callback to the 10 km.
   - Reel 2: line 1 is replaced and line 2 is suggested.
   - Reel 3 line 1 is replaced, and "pahunch hi nahi sakte" must go everywhere.
   - Reel 6 line 1 is replaced.
   - Reel 7: lines 1 and 2 are replaced, and the "Hanle" beat in line 9 becomes a callback.
   - Teaser: drop "Namaste".
   - Long video: the cold open is written.
3. **Frame 0 for production** (producer): IV-AI is moving in the first frame of every Reel (bible §5), with "LOG 00N" on its screen. Reels 1, 4 and 5 needed only this change.
4. **A/B candidates for the week's one hook test** (bible §10): Reel 1 option B (the 10 km map), or Reel 7 option B (8-minute-old sunlight, which suits the 10:30 AM slot).
