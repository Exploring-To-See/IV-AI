# Week 1: "Is time travel real?" as 7 Reels of 60 to 90 s, and one long video called TIME

Social strategist, 4 Nov 2026, for Ishan and the script and edit team. It answers Ishan's feedback on Part 1 (1:45): "sounded way too stretched; people don't have so much time". **Reels and Shorts target 60 to 90 s, never over 120.** YouTube long videos become **macro topics**: several chapters, each leading into the next.

**Source rule.** Every claim below is either in `productions/brahmand/scripts/ep01-parts/FACT-CHECK.md` (IDs F1 to F49) or in a source opened today (IDs N1 to N4, section 6). Nothing new is invented. Lines marked **NEW** are new wording around claims that already have a source. Ishan hears them before they are voiced.

**Text rule (CHANNEL.md).** On-screen text is English. The voice is Hinglish, written here in Roman letters as the captions show it (the TTS line stays in Devanagari).

## 1. Why these lengths, and what changes from the current parts

- Ishan's ear matches the best data we found. In 9.77M brand Reels (Jan to Jun 2026), median views were highest at **45–60 s (10,374)**, then **60–90 s (9,790)**, then **90–120 s (8,000)** (Socialinsider, updated 20 Oct 2026: https://socialinsider.io/blog/instagram-reels-length/). Instagram recommends videos of "3 minutes or less" to non-followers (Creators FAQ: https://creators.instagram.com/faq). Instagram had earlier advised that Reels over 90 s may not perform as well (FACT-CHECK P2).
- **The current parts are 107 to 118 s.** Each Reel below is built from the existing storyboard shots (`STORYBOARD.md` shot IDs, which carry their own timings), with whole shots dropped rather than lines rushed. Estimated lengths come from those timings. **Re-measure after voicing.**
- **The order changes to Ishan's arc:** party, moving clocks, GPS, gravity, **black holes (new)**, twins, can we go back. GPS now comes before gravity, which gives the week its best cliffhanger: the GPS clock *should* run slow from speed, yet it runs fast, and Reel 4 explains why.
- **Dropped from the Reels and kept for the long video:** Newton's one big clock (1.06 to 1.08), the 1971 flying clocks and the muons (Part 3), the staircase and top-floor beats (4.04, 4.06), and the Sun-gayab tease (7.08).
- **The generator must change.** `src/gen_parts.py` refuses Shorts outside 90 to 120 s and long videos outside 12 to 14 min. The new guards are **60 to 90 s for each Reel (hard cap 120)** and **15 to 20 min for the long video**. The script team has to make this change before rebuilding.

## 2. The seven Reels at a glance

| # | Day (proposal) | Hook text on screen (English) | First voice line (Hinglish) | The one idea | Ending (loop / CTA) | Est. length |
|---|---|---|---|---|---|---|
| 1 | Sun 7:30 PM | **Nobody came to this party** | IV-AI: "Stephen Hawking ne ek party rakhi. Aur ek bhi mehmaan nahi aaya." | The invitations went out after the party, so only a time traveller could come. Yet one kind of time travel is already proven, and it starts with one rule: light's speed is the same for everyone. | "Aur yahin se time khinchne lagta hai. Kal: ek ghadi jo chalte-chalte dheemi ho jaati hai." Pill: **Part 2 tomorrow** | ~75 s |
| 2 | Mon 7:30 PM | **A moving clock runs slow** (chip from frame 0: "as seen from outside") | IV-AI: "Chalti hui ghadi dheemi chalti hai. Samajhne ke liye bas ek train chahiye." | Light's speed can't add up, so time stretches instead: the light clock. It applies to every clock, heartbeats and ageing included, but at everyday speeds only an atomic clock can see it. | **NEW** IV-AI: "Aur aisi atomic ghadiyan abhi tumhare sir ke upar ghoom rahi hain. Kal: tumhara phone." Pill: **Part 3 tomorrow** | ~78 s |
| 3 | Tue 7:30 PM | **Your map runs on Einstein** | IV-AI: "Einstein ki theory ke bina tumhara map har din lagbhag 10 km aur galat hota jaata." | GPS satellites time their signals in nanoseconds. Their speed slows their clocks by 7 µs a day, yet the clocks actually run 38 µs a day fast. Left uncorrected, your position drifts about 10 km a day. | **NEW** Ishu: "Ruko. Speed ghadi ko dheema karti hai. Toh ye aage kaise bhaag rahi hai?" IV-AI: "Kyunki ek aur cheez time ko modti hai. Kal." Pill: **Part 4: gravity** | ~80 s |
| 4 | Wed 7:30 PM | **Your head is older than your feet** | Ishu: "Ruko. Mera sir, mere pairon se zyada boodha hai?" IV-AI: "Technically, haan. Aur iski wajah hai gravity." | Gravity slows time: clocks higher up run faster. NIST saw it over 33 cm and JILA over 1 mm. The same effect gives GPS its +45 µs a day (yesterday's mystery, solved). | **NEW** IV-AI: "Ek seedhi ka farq nanosecond hai. Ab socho, gravity hazaar guna ho toh? Kal: black hole." Pill: **Part 5 tomorrow** | ~83 s |
| 5 | Thu 7:30 PM | **6 hours here = 36 min younger** | **NEW** IV-AI: "Ek black hole ke paas 6 ghante ka chakkar lagao, aur wapas aao 36 minute jawaan." | Near a black hole, gravity slows time a lot. NASA's own scenario: a black hole of 4.3 million Suns (like the one at our galaxy's centre) leaves the traveller 36 minutes younger after a 6-hour trip. Watched from far away, a falling camera seems to slow and freeze at the edge. | **NEW** Ishu: "Black hole tak jaana toh mushkil hai." IV-AI: "Doosra raasta bhi hai: speed. Kal: do judwa bhai, ek rocket." Pill: **Part 6 tomorrow** | ~75 s |
| 6 | Fri 7:30 PM | **1 year in a rocket = 10 on Earth** (chip "at 99.5% of light speed" from frame 0) | IV-AI: "Rocket mein 1 saal, aur dharti pe 10 saal. Ye kahani nahi, Einstein ka hisaab hai." | The twin paradox. At 99.5% of light speed the travelling twin ages 1 year while Earth ages 10. Astronauts do a tiny version already (ISS, about 4.5 ms in 6 months, our arithmetic). The limit is energy, not the maths. | Ishu: "Future ka ticket mil sakta hai. Par kya main peeche ja sakta hoon?" IV-AI: "Kal, aakhri part." Pill: **Part 7 tomorrow** | ~83 s |
| 7 | Sat 10:30 AM | **You see the past every night** | IV-AI: "Peeche jaane ka pakka raasta ab tak kisi ko nahi mila. Par ateet ko dekhne ka raasta tum har raat istemaal karte ho." | Going back rests on a very big "if" (wormholes, the grandfather paradox, Hawking's conjecture): science doesn't know. But seeing the past is everyday: the Sun you see is 8.3 minutes old, and Andromeda's light left 2.5 million years ago. | **NEW** loop to Reel 1: back in Hawking's empty room. Ishu: "Aur Hawking ki party?" IV-AI: "Invitation abhi bhi khula hai." CTA text: **Full story tonight on YouTube · link in bio** | ~88 s |

Every Reel follows the same rules. Frame 0 is already moving. The English hook text and the first spoken words land inside 2 s (Instagram's skip rate counts the first 3 s). There is one idea and one payoff. The last line asks the question the next Reel answers. The "Part N of 7" pill sits top right from the first frame, so a stranger knows it is a series.

## 3. Reel by reel

### Reel 1 · Nobody came to this party (~75 s)
- **Shots kept:** 1.01 (10.8 s), 1.02 (4.0), 1.03 (9.1), 1.04 (7.7), 1.05 (12.4), 1.09 (15.5), 1.10 (9.2), then a shortened 1.11 (~6). **Dropped:** 1.06 to 1.08 (Newton and 1905 go to the long video). One **NEW** bridge into 1.09, on Ishu's "Mere phone mein?": IV-AI "Haan. Aur sab shuru hota hai ek niyam se." Ishu's "Kaun sa niyam?" is then cut.
- **Payoff:** light goes round the Earth about 7.5 times in one second (F9, our arithmetic).
- **Facts:** F1, F2, F3, F7, F8, F9, F32.
- **Comment question (pinned):** "Agar Hawking ka invitation milta, toh kis saal se aate? 👇"
- **Cover:** The party nobody came to.

### Reel 2 · A moving clock runs slow (~78 s)
- **Shots kept:** 2.01 (5.9), 2.02 trimmed to ~8 s (keep "Rajdhani… gend… 120"), 2.03 (15.2), 2.05 (8.3), 2.06 (22.9), 2.07 trimmed to ~10 s (keep "har ghadi… dil ki dhadkan… boodha hona"), 2.08 merged with the new tease (~8). **Dropped:** 2.04 (fold its last clause into 2.03: "…toh badlega time").
- **On-screen chip during 2.08 (optional):** "1971: atomic clocks flown round the world came back changed (Hafele & Keating)". That is F12 and F13. The full story stays in the long video.
- **F10 flag:** the hook drops "for an outside observer". Keep the chip "as seen from outside" on screen from frame 0, and keep 2.06's "bahar waale ke liye".
- **Facts:** F7, F10, F11 (and F12, F13 if the chip is used).
- **Comment question:** "Train mein torch jalao: light ki speed badhti kyun nahi? Apne shabdon mein 👇"
- **Cover:** Moving clocks run slow.

### Reel 3 · Your map runs on Einstein (~80 s)
- **Shots kept:** 5.01 (7.1), 5.02 (3.4), 5.03 (17.9), 5.04 trimmed to ~20 s (keep "atomic clock… deri se doori… light 1 nanosecond mein 30 cm"), then a **re-cut 5.05**. In the re-cut, IV-AI says only the speed half ("Satellite ~14,000 km/h bhaagte hain: ghadi roz 7 µs dheemi honi chahiye"), then **NEW**: "Par naapo, toh woh roz lagbhag 38 µs aage hai." Then 5.06 trimmed (~10: "theek na karo, toh roz 10 km… 70 km!"), then a ~5 s cut of 5.07 ("engineer ye farq pehle se jodkar chalte hain"), then the new cliffhanger (~8). **Dropped:** the +45 half of 5.05. Reel 4 resolves it.
- **Accuracy:** this does not change any claim. The net +38 µs, the −7 from speed and the 10 km a day are all F28 and F29. The +45 is simply told a day later.
- **Facts:** F24, F25, F26, F27, F28, F29, F30, F31.
- **Comment question:** "Aapke phone ka map kabhi galat jagah le gaya hai? Kahan? 👇"
- **Cover:** Your map runs on Einstein.

### Reel 4 · Your head is older than your feet (~83 s)
- **Shots kept:** 4.01 (7.8), 4.02 (14.4), 4.03 (8.6), 4.05 (15.9), 4.07 (21.7). Then **NEW** callback (~8 s) over the GPS satellite plate: IV-AI "Aur yahi kal ka jawaab hai: upar gravity kam, toh GPS ki ghadi roz 45 µs tez. 45 mein se 7 ghatao…" Ishu: "38!" Then the new tease (~6). **Dropped:** 4.04 (top floor) and 4.06 (staircase). Keep "2 steps up = ~90 ns in 79 years" as an on-screen chip during 4.05 (F21).
- **Facts:** F19, F20, F21 (chip), F22, F23 (our arithmetic, 476 ns at 1.75 m), F28.
- **Comment question:** "Kaun zyada jaldi boodha hoga: Everest pe rehne waala ya Mumbai mein? 👇" Both are higher-clock-runs-faster cases from F20. Answer in the pinned comment: Everest, by a tiny amount.
- **Cover:** Your head is older.

### Reel 5 · Black holes: 6 hours here, 36 minutes younger (~75 s, all NEW wording)
Beats (IV-AI about 65% of the words):
1. (0 to 5 s) IV-AI: "Ek black hole ke paas 6 ghante ka chakkar lagao, aur wapas aao 36 minute jawaan." Hook text **6 hours here = 36 min younger**. Chip: "NASA, 2024".
2. (5 to 20 s) Ishu: "36 minute? Kaise?" IV-AI: "Wahi kal waali gravity, bas bahut, bahut zyada. NASA ke scientist ne ye hisaab ek aise black hole ke liye lagaya jo Suraj se 43 lakh guna bhaari hai, jitna hamari galaxy ke beech waala." (N1, N2)
3. (20 to 45 s) Ishu: "Aur agar main seedha andar gir jaaun?" IV-AI: "Door khade dost ko tum dheere, aur dheere hote dikhoge, aur kinare ke paas jaise ruk jaoge. Isiliye pehle black holes ko 'frozen stars' kehte the." On-screen chip: "as seen from far away". (N3: this is what a distant observer sees, not the faller's own experience.)
4. (45 to 65 s) Ishu: "Interstellar waali baat sach thi?" IV-AI: "Film mein planet pe kuch ghante, aur ship pe 23 saal. Film ka drama Hollywood ka hai. Par NASA ke scientist kehte hain: tez ghoomne waala black hole, jaisa film mein tha, tumhe aur bhi zyada jawaan wapas bhejega." (F42, N4. Use the black-hole plate that already exists, per PARTS.md B1.)
5. (65 to 75 s) The tease, as in the table.
- **Visual:** the camera falling toward the disc, slowing to a freeze before the edge. Our own motion graphic; credit the NASA visualisation as the source of the numbers, not as footage, unless its licence is checked first.
- **Facts:** F42 (and F41 if Kip Thorne is named), N1 to N4.
- **Comment question:** "6 ghante black hole ke paas, 36 minute jawaan. Jaoge? Haan ya na 👇"
- **Cover:** Near a black hole.

### Reel 6 · 1 year in a rocket = 10 on Earth (~83 s)
- **Shots kept:** 6.01 (7.1), 6.02 trimmed to ~10 s ("Haan… tez bhaago ya bhaari cheez ke paas jao…", which now also calls back to Reel 5), 6.05 (33.4: the twins, 99.5%, 1 year vs 10, 9 years younger), 6.06 (15.7: energy, nothing faster than light), a ~10 s cut of 6.03 as a "you already do it" beat ("ISS pe 6 mahine: lagbhag 4.5 millisecond", with the chip "our arithmetic"), and 6.07's first half as the tease (~7).
- **F37 flag:** the chip "at 99.5% of light speed" is on screen from frame 0.
- **Facts:** F32, F33, F34 (our arithmetic), F37, F38, F39, F40.
- **Comment question:** "Ticket mile: rocket mein 1 saal, dharti pe 10 saal. Jaoge? 👇"
- **Cover:** A ticket to the future.

### Reel 7 · You see the past every night (~88 s)
- **Shots kept:** 7.01 (10.0), 7.02 trimmed to ~12, 7.03 trimmed to ~10 (keep the dadaji line and "peeche gaya kaun?"), 7.04 (16.0, the honest answer), 7.05 trimmed to ~15, 7.06 trimmed to ~14 (drop the "bina doorbeen" clause or keep it, whichever fits), then a 7.07 cut (~5: "aasmaan ek purana photo album"), then the **NEW** loop to Reel 1 (~6). **Dropped:** 7.08 (the Sun-gayab tease moves to Episode 2's first Reel).
- **The loop:** the last shot is the empty party room from Reel 1's frame 0, so the Reel ends where the week began, and a stranger who watches Reel 7 first is sent back to Reel 1.
- **Facts:** F1, F43, F44, F45, F46, F47, F48, F49.
- **Comment question:** "Aaj raat aasmaan dekho: jo taara sabse pehle dikhe, uski roshni kitni purani hogi? 👇"
- **CTA:** "Full story tonight on YouTube · link in bio" (Instagram), with the Related video set to the long video (YouTube).
- **Cover:** Every star is old light.

## 4. The carousel and the DM (Wednesday evening)

**"Time, in 7 facts"** (1080 × 1350, 8 slides, from `brand/templates/carousel.html`, with a source box on every fact slide):
1. Cover: **TIME IS NOT THE SAME FOR EVERYONE** (Starlight, one Marigold word) with IV-AI.
2. Hawking's party: invitations sent after it; nobody came. *Source: Hawking's time traveller party (Wikipedia)*
3. Light's speed is the same for every observer: 299,792,458 m/s. *Source: NIST*
4. GPS clocks run about 38 µs a day fast; uncorrected, about 10 km a day off. *Source: Ohio State University*
5. Higher clocks run faster: NIST measured it over 33 cm. *Source: NIST, 2010*
6. Near a 4.3-million-Sun black hole, a 6-hour trip leaves you 36 minutes younger. *Source: NASA, 2024*
7. At 99.5% of light speed, 1 year on board is about 10 on Earth. *Source: our arithmetic, formula in the caption*
8. You see the Sun as it was about 8.3 minutes ago. *Source: NASA Space Place.* Then: **Comment TIME for all 7 links.**

**The DM** (send by hand in weeks 1 and 2; keep it in your phone's notes):
```
Namaste! Aapne TIME likha tha, ye lo 🌌

1. Hawking's party: https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party
2. Speed of light (NIST): https://physics.nist.gov/cgi-bin/cuu/Value?c
3. GPS and relativity (Ohio State): https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html
4. Clocks 33 cm apart (NIST): https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale
5. Black hole visualisation (NASA): https://science.nasa.gov/universe/black-holes/new-nasa-black-hole-visualization-takes-viewers-beyond-the-brink/
6. Twin paradox (special relativity): https://en.wikipedia.org/wiki/Special_relativity
7. What is a light-year? (NASA): https://spaceplace.nasa.gov/light-year/en/

Poori kahani Saturday ko YouTube pe: youtube.com/@IVAIBrahmand
(IV-AI Brahmand kabhi OTP, password, paise ya photo nahi maangta.)
- Team IV-AI Brahmand
```

## 5. How the 7 Reels become one long video: the macro topic TIME

**The idea.** The Reels are seven doors into one big question, and the long video is the whole house. Each chapter ends on the question the next chapter answers, which is the same cliffhanger its Reel used. A Reel viewer who opens the long video meets familiar beats plus **chapters they have not seen**: the planes and particles, Newton, Interstellar, the time loops on paper, Hawking's time police. That is the reason to click.

**Working title (English, per the rule; A/B against a Hinglish one):** **TIME: Travel to the Future Has Already Happened. The Past? | Explained in Hindi**. Thumbnail: **TIME TRAVEL: REAL?**, the stretched clock, and Ishu's face at the edge (POSTING.md).

**Target length: 16 to 19 minutes**, inside CHANNEL.md's 15 to 20. Getsetfly's best long-video bucket is 20 to 30 min (creator study), so do not cut good material just to stay short.

| Ch. | Chapter (YouTube chapter title) | Built from | New in the long video only | Ends on (bridge to the next chapter) | Approx. |
|---|---|---|---|---|---|
| 0 | Cold open: one empty party | C.01 to C.03, plus a black-hole flash | the black-hole flash-forward | "Chalo, shuru karte hain ek party se." | 0:30 |
| 1 | Hawking's party nobody came to | Reel 1 | Newton's one big clock, Einstein's 1905 paper (1.06 to 1.08) | "Newton ki ek badi ghadi galat thi. Saboot? Ek torch." | 2:15 |
| 2 | A moving clock runs slow | Reel 2 | the full train-and-ball beat (2.04), the soft subscribe ask (the CTA at about 25%) | "Par kya kisi ne sach mein naapa?" | 2:15 |
| 3 | The proof: planes and particles | Part 3 (Hafele–Keating, muons) | **the whole chapter** (it is not in the Reels) | "Lab aur jahaz mein saboot. Aur ek saboot roz tumhari jeb mein." | 2:00 |
| 4 | Your phone runs on Einstein | Reel 3 | the 4-satellite diagram, at length | "Speed se dheemi honi chahiye thi. Toh aage kyun?" | 2:00 |
| 5 | Gravity bends time | Reel 4 | the staircase and the top floor (4.04, 4.06) | "Seedhi se nanosecond. Black hole se?" | 2:00 |
| 6 | Black holes: where time almost stops | Reel 5 | Interstellar's 23 years and Kip Thorne's Nobel (F41, F42) | "Black hole door hai. Par speed se bhi future mein ja sakte ho." | 2:15 |
| 7 | The twins: a ticket to the future | Reel 6 | the ISS at length, plus the Parker Solar Probe as the fastest machine (**re-check F35 on NASA first**) | "Future: haan. Past?" | 2:15 |
| 8 | Can we go back? | Reel 7, first half | the time loops on paper (F43), the wormhole time machine "toh bana lo!" (F44), Hawking's "time police" (F46) | "Jaana pata nahi. Par dekhna?" | 2:15 |
| 9 | You see the past every night, and back to the party | Reel 7, second half, plus 7.09 | Hawking's 2012 quote (F4), the outro, the next macro topic | end screen | 1:30 |
| | **Total** | | | | **~17:30** |

**Description chapters (draft; fill in the exact times after the cut):**
```
0:00 Cold open: one empty party
0:30 1. Hawking's party nobody came to
2:45 2. A moving clock runs slow
5:00 3. The proof: planes and particles
7:00 4. Your phone runs on Einstein
9:00 5. Gravity bends time
11:00 6. Black holes: where time almost stops
13:15 7. The twins: a ticket to the future
15:30 8. Can we go back?
17:45 9. You see the past every night
```
The times above are placeholders from the approximate lengths. Replace them with the measured cut, because YouTube chapters must match the video.

**The pattern for every later week:** pick a macro topic (TIME, then for example BLACK HOLES, LIGHT, THE SUN, MARS; Ishan picks), write it first as one long video with 7 to 9 chapters that hand off to each other, and cut a 60 to 90 s Reel from each of 7 chapters. Every Reel ends on its chapter's bridge question. Writing long first and cutting short keeps the week one story, and it means every Reel already has a "next" to point at.

## 6. New sources for the fact-check (read 4 Nov 2026)

Add these to `FACT-CHECK.md` before Reel 5 is scripted:

| ID | Claim | Source | Status |
|---|---|---|---|
| N1 | In NASA's scenario, an astronaut who flies a 6-hour round trip near the black hole, while her colleagues stay far away, returns 36 minutes younger | NASA, "New NASA Black Hole Visualization Takes Viewers Beyond the Brink", 6 May 2024: https://science.nasa.gov/universe/black-holes/new-nasa-black-hole-visualization-takes-viewers-beyond-the-brink/ | read |
| N2 | The simulated black hole is 4.3 million times the Sun's mass, "equivalent to the monster located at the center of our Milky Way galaxy" | same | read |
| N3 | To a distant observer, a falling camera's image "would slow and then seem to freeze just shy of" the horizon, which is why black holes were once called "frozen stars" | same | read |
| N4 | A rapidly spinning black hole "like the one shown in the 2014 movie 'Interstellar'" would make the traveller return younger still (Jeremy Schnittman, NASA Goddard) | same | read |

N1 is NASA's own calculation, so say "NASA ka hisaab", never "humara". The time the camera takes to fall ("about 3 hours" in NASA's piece) is not used.

## 7. Open items for Ishan

1. **Hook text style:** statements on screen (recommended, as above), or the questions? The creator study and the competitor data both favour statements.
2. **Reel 5 is all new script.** It needs your ear, then the voice. The black-hole plate exists; the falling-camera shot needs a new motion graphic.
3. **Teasers** (PLAYBOOK step 6): cut from existing renders (recommended, free), or approve HeyGen credits for one new Ishu line.
4. **The YouTube channel description** (`launch/youtube-kit/YOUTUBE-SETUP.md`) still says "a new part every day as a Short (about 2 minutes)" and "the full episode every Saturday (12 to 14 minutes)". Change it to "about a minute" and "15 to 20 minutes" before it goes live.
