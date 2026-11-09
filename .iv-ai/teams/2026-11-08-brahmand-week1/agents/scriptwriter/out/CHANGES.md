# T2 line edit: Reels 1 to 7 (scriptwriter, 9 Nov 2026)

Inputs: `productions/brahmand/scripts/ep01-parts/v6-ivai-log/REEL1.md` (draft 4) and `WEEK1.md` (draft 2), bible v2 sections 2 and 5, `FACT-CHECK.md`.
Outputs, ready to replace the inputs: `REEL1.md` (draft 5), `WEEK1.md` (draft 3). Checker: `check.py`.

What was **not** touched:
- Hook rows 1 and 2 of every Reel. They are marked `[T1 slot]` in the Beat column, and a "Hook slot" note sits above each table. A script compared all 14 hook rows with the originals: VO, picture and facts are identical.
- Posting copy in every Reel, and the long-video section. Verified with `diff`: identical.

## Numbers (by script)

`python3 check.py ../../../../../productions/brahmand/scripts/ep01-parts/FACT-CHECK.md REEL1.md WEEK1.md` (add `--lines` for per-row start times). It counts the spoken words in the "IV-AI says" column (it matches the drafts' own count of 287 for Reel 1 draft 4). It also flags sentences over 14 words, banned textbook Hindi (guna, doori, ghadi, naapna, boodha, dharti, saboot, plus prakash and varsh) and fact ids not in FACT-CHECK.

| Reel | Words before | Words after | Seconds at 2.46 w/s | Sentences > 14 words | Banned words | Unknown fact ids |
|---|---|---|---|---|---|---|
| 1 | 287 | 288 | 117.1 | 0 | 0 | 0 |
| 2 | 257 | 270 | 109.8 | 0 (was 1: line 15, 18 words) | 0 | 0 |
| 3 | 249 | 265 | 107.7 | 0 | 0 | 0 |
| 4 | 249 | 272 | 110.6 | 0 | 0 | 0 |
| 5 | 259 | 283 | 115.0 | 0 | 0 | 0 |
| 6 | 224 | 250 | 101.6 | 0 | 0 | 0 |
| 7 | 230 | 241 | 98.0 | 0 | 0 | 0 |

All 7 pass: 220 to 290 words, no sentence over 14 words, no banned word, every fact id in FACT-CHECK. Reel 1 (288) and Reel 5 (283) are near the top of the range. If a T1 hook makes either longer, the cuts are named in the notes below.

**ig-human:** `humanize.py` found 0 artefacts and 0 structural tells to rewrite. `detect.py` scored 56.3 (before) and 55.7 (after), REVIEW, with SLOP 100, FINGERPRINT 100 and SPECIFICITY 100. The two low checks don't really measure this script. VOICE counts English contractions and pronouns, so it cannot see "main" or "tum". BURSTINESS is held down by the house cap of 14 words a sentence. I did the structural pass by hand instead. I removed staged one-word question reveals ("Raaz?", "Distance?", "Hamare hisaab se?") and the "not X, it's Y" reveals (Reel 3 line 11, Reel 4 tease), and kept the questions that open a real loop.

## Findings that apply to every Reel
1. **IV-AI's own orbit is not in FACT-CHECK.** The drafts let IV-AI own the GPS numbers ("upar mera clock roz 45 microseconds fast" in Reel 4, "mere comparison mein ... 38 microseconds" in Reel 1, "Mere liye 38 microseconds" in Reel 5). Those hold only at GPS height, 20,200 km, and on the ISS the sign flips (Reel 6). The fix: IV-AI now credits "mere GPS cousins". The bible's "hum" (us machines) stays where it means GPS satellites as a family (Reel 1, lines 7 to 13). Question for Ishan in the report.
2. **Verbs go English** (house rule): khoyenge/kamayenge → lose/gain karenge, milaya → compare kiya, chhapa → publish hua, pakka kiya → confirm kiya, nikaali → calculate ki, takraate → hit karte, utra → land karta. Also aasmaani → removed, "shabdon mein" → "kehta hai", "mara hua" → dead, kheenchti → pull karti, lautegi → wapas aayegi.
3. **A personal IV-AI line before every "Kal:"** (bible section 2: the sign-off is a personal line plus tomorrow's question). Reels 3, 4 and 7 had none. They now end on jealousy of the muons, "down to earth", and "main roz upar se ye messages padhta hoon".
4. **Hooks run long (for T1, not changed here).** The blueprint gives the hook 0 to 5 s. Row 1 runs: R1 14 words (5.7 s), R2 23 (9.3 s), R3 22 (8.9 s), R4 17 (6.9 s), R5 19 (7.7 s), R6 16 (6.5 s), R7 15 (6.1 s).
5. **The "Kal:" teases restate the next Reel's current hook** (R2 → R3 word for word, R3 → R4 word for word). If T1 changes a hook, the tease the day before must be checked again.

## Reel 1 (draft 4 → draft 5)

Audit:
- Facts: the tease said two clocks flew (F12 says four). Line 15 dated the failure to 2017, but I1 dates the report (Jan 2017). Line 4 said the phone uses four satellites, but F25 says at least 4 are visible and usually 6 to 12 are used. Line 17 claimed the GPS clock gain for IV-AI itself.
- Retention: the first open loop after the hook only came at line 6 (about 34 s). That left 24 s of set-up with nothing pulling the viewer forward.
- Language: "clock" switched gender (hamara clock / clock kitni zaroori, clock gayi). Now masculine throughout.
- India story: earns its place (a real clock failure, so the clocks matter). Line 16 now shows it in the picture.
- Persona, payoff and loop: good. "Thoda sa future mein" echoes the hook.

| Line | Old | New | Why |
|---|---|---|---|
| 3 | Har ek ke andar, ek atomic clock. | Har ek mein ek atomic clock. Poora game usi ka hai. | Opens a loop at about 19 s (why the clock is everything). The picture adds a thread of light from the clock to the blue dot, and it pays off in line 16. |
| 4 | Tumhara phone chaar satellites ke signals pakadta hai. Aur check karta hai: ... | Tumhara phone chaar ya zyada satellites ke signals pakadta hai. Phir check karta hai: ... | F25: at least 4, usually 6 to 12. "Chaar distances" in line 5 stays as the minimum. |
| 8 | 1915 ki unki theory kehti hai: ... | Unki 1915 waali theory: ... | −2 words to pay for line 3. Same claim (F19, F20). |
| 14 | Clock kitni zaroori hai, ye India ne bhi dekha. | Clock kitna zaroori hai, India ne bhi dekha. | Consistent gender, −1 word. |
| 15 | 2017 mein uske ek satellite, IRNSS-1A, ki teeno atomic clocks fail ho gayi. | 2017 mein khabar aayi: uske satellite IRNSS-1A ke teeno atomic clocks fail ho gaye. | I1 is "reported Jan 2017". The failure date itself is not sourced. Facts cell now says so. |
| 16 | Satellite zinda tha. Par uska time ab location ke kaam ka nahi raha. Clock gayi, toh map gaya. | Satellite zinda tha, par location ke kaam ka nahi raha. Clock gaya, map gaya. | Tighter (−4), same I1 claim. Picture: line 3's thread of light frays. |
| 17 | Toh mere comparison mein, tum neeche roz 38 microseconds kam age karte ho. | Mere cousins se compare karo, toh tum roz 38 microseconds kam age karte ho. | The 38 µs is the GPS satellites' (F28), not IV-AI's. 14 words. |
| 18 | Kal: 1971, do atomic clocks plane mein duniya ghoome. Wapas aaye, toh match nahi kar rahe the. | Kal: 1971 mein chaar atomic clocks plane se duniya ghoome. Wapas aaye, toh time match nahi hua. | **Fact fix:** F12 says four clocks. The end pill now says "four clocks". |

Re-hook map (start times): 19 s line 3's loop · 36 s "Bas ek problem hai" · 44 s Einstein · 57 s "Par" · 65 s key number · 68 s "Chhota lagta hai na?" · 86 s India · 103 s payoff of the hook. Longest gap about 17 s. If the T1 hook adds words, cut line 12 (5 words), then "Poora game usi ka hai".

## Reel 2: The clocks that flew round the world

Audit:
- Facts: line 17 said the clocks went round once, but F12 says they went round the world twice (east, then west). Line 12 called the prediction "Einstein ka hisaab", but it was the experimenters' calculation from the theory. Line 14's "later clocks confirmed it" was resting on a note, not on fact ids.
- Retention: 25 s from the end of the hook (about 14 s) to "Ab twist suno" (about 40 s) with no question.
- The "heist" shape from the week table was missing.
- The single over-long sentence of the week was in line 15 (18 words).
- India: the Delhi–Mumbai line was tacked on ("yaad rakhna"). It now ties to the experiment itself: commercial jets, the same physics.

| Line | Old | New | Why |
|---|---|---|---|
| 6 | ... Par fark itna chhota ... | ... Toh jeetega kaun? Fark itna chhota ... | Opens the speed-vs-height loop at about 35 s. The east/west result answers it. |
| 9 | ... time khoyenge. ... time kamayenge. | ... time lose karenge. ... time gain karenge. | English verbs. |
| 10 | Wapas aake clocks ko US Naval Observatory ke clocks se milaya gaya. | Phir aaya result ka din. Clocks ko US Naval Observatory ke clocks se compare kiya gaya. | Heist beat (the reveal day) and an English verb. Picture: the boxes wheeled in like a heist's loot. |
| 12 | Aur Einstein ka hisaab? | Aur theory ka prediction? | Accuracy: the predictions (F13) were computed by Hafele and Keating from relativity. |
| 13 | ... phir bhi Einstein ke kaafi kareeb. | ... phir bhi theory ke kaafi kareeb. | Same reason. Keeps "came close", not "proved" (carried-over note). |
| 14 | ... chhapa. ... aur pakka kiya. | ... publish hua. ... aur confirm kiya. | English verbs. Facts now F13, F20, F22: NIST 2010 and JILA 2022 are the later clocks, both read. |
| 15 | Toh agli baar Delhi se Mumbai ki flight lo, yaad rakhna: tumhara time bhi thoda badal raha hai. (18 words) | Ab apni Delhi se Mumbai waali flight socho. Wahi commercial jet, wahi physics. | Under 14 words a sentence. India now mirrors the experiment (F12: commercial flights). Picture mirrors the 1971 shot. |
| 16 | Bas itna kam, ki koi wristwatch pakad na sake. | Tumhara time bhi thoda badal raha hai. Bas itna kam, ki koi wristwatch pakad na sake. | Carries the second half of the old line 15. "Badal raha hai" has no sign on purpose: a Delhi–Mumbai flight's net direction is not in FACT-CHECK. |
| 17 | Wo clocks ek baar ghoome. Main roz ghoomta hoon, ... | Wo clocks do baar duniya ghoome. Main toh roz ghoomta hoon, ... | **Fact fix:** F12, round the world twice. |

Re-hook map: 14 s mission question · 35 s "jeetega kaun?" · 40 s "Ab twist suno" · 52 s prediction · 57 s result day · 63 s key number · 85 s India · 96 s sign-off.

## Reel 3: The particles that should never reach you

Audit:
- Repeats: line 6 repeated line 3 ("atmosphere ke top pe").
- Staged reveals: line 9 opened on a one-word "Raaz?". Line 11 was a "not X, Y" construction.
- Language: "aasmaani" is literary.
- No personal sign-off line.
- India: it read as an add-on. It now follows the muon into GRAPES-3, and "har muon pakda gaya ... time traveller" ties Ooty to the payoff.
- Accuracy: line 8's "kahin zyada" (far more) is a quantitative claim. F18 supports only "confirmed in a qualitative manner", so the line now says "usse zyada". The physics backs "far more", but that arithmetic is not in FACT-CHECK (see the requests in the report).

| Line | Old | New | Why |
|---|---|---|---|
| 3 | Atmosphere ke top pe takraate hain, aur bante hain muons. | Wo atmosphere ke top ko hit karte hain, aur muons bante hain. | English verb, natural word order. |
| 6 | Aur wo bante hain atmosphere ke top pe. Toh raaste mein hi khatam ho jaane chahiye. | Matlab zameen tak aane se pehle hi, raaste mein khatam. | Cuts the repeat. Same F16, F17 logic. |
| 8 | ... usse kahin zyada. | ... usse zyada. | F18 is qualitative. |
| 9 | Raaz? Muons ... | Wajah simple hai. Muons ... | Staged one-word reveal removed. |
| 11 | Toh 660 metre nahi, lagbhag 4.7 km tak. | Toh muon 660 metre ki jagah, lagbhag 4.7 km chal leta hai. | No "not X, Y" reveal. F51 (our arithmetic). |
| 14 | Aur aaj? Ooty mein TIFR ka GRAPES-3, ... | Aur aaj bhi ye muons count hote hain. Ooty mein TIFR ka GRAPES-3 hai, ... | Joins 1940 to today. Picture follows one muon into the hall. |
| 15 | Lagbhag 4,000 counters, in aasmaani muons ke liye. | Lagbhag 4,000 counters, in muons ko pakadne ke liye. | Literary word out (I3). |
| 16 | Toh har muon jo zameen tak aata hai, ek chhota sa time traveller hai. | Ooty mein pakda gaya har muon, ek chhota sa time traveller hai. | Lands the payoff in India. |
| 17 (new) | — | Aur mujhse kahin tez. Mujhe thodi jealousy hoti hai. | Personal sign-off. True (F18: above 0.99 c). IV-AI's own feeling, not a real person's. |

Re-hook map: 22 s "2.2 µs, phir khatam" · 34 s "raaste mein khatam" · 38 s "Lekin 1940" · 51 s why · 59 s key number · 80 s India · 97 s sign-off.

## Reel 4: Your head is older than your feet

Audit:
- Line 4 gave IV-AI the GPS 45 µs, and line 5 repeated "20,200 km".
- "Hamare hisaab se?" and "Poori life" were vague. F53 and F23 are both over 79 years.
- Order: Shimla came after the head payoff, so the Reel ended on an afterthought. The zoom-in shape (space → lab → city → body) now ends on the body and brings back the hook text.
- The tease was a "not X, Y" construction, and there was no personal line.

| Line | Old | New | Why |
|---|---|---|---|
| 3 | gravity sirf kheenchti nahi | gravity sirf pull nahi karti | English verb. |
| 4 | Isliye upar mera clock roz 45 microseconds fast chalta hai. | Isliye mere GPS cousins ke clocks upar roz 45 microseconds fast chalte hain. | IV-AI's orbit is unsourced. F28 is about GPS. |
| 5 | Par wo 20,200 km upar ki baat hai. | Par wo space ki baat hai. | Cuts the repeat. F24 dropped from Facts (the number is no longer said). |
| 10 | 1 millimetre ke fark pe time ka fark | 1 millimetre ki height pe time ka fark | "fark ... fark" repeat. |
| 13 | Hamare hisaab se? Poori life mein around 16 microseconds zyada age. | Hamare hisaab se, 79 saal mein around 16 microseconds zyada age. | No staged question. Matches F53's 79 years. |
| 14 ↔ 15 | Head (old 14) then Shimla (old 15) | Shimla (14) then head (15) | Ends the zoom on your body, which loops to the hook. |
| 15 | Aur tumhara head? Feet se 1.75 metre upar. Poori life mein lagbhag 476 nanoseconds zyada. | Aur tumhara head, feet se 1.75 metre upar. 79 saal mein, lagbhag 476 nanoseconds zyada age. | Matches F23's 79 years. |
| 16 (new) | — | Toh agli baar koi bole tum down to earth ho, thank you bolna. Neeche waale thoda slow age karte hain. | Personal, cheeky sign-off. True by F20 (lower clocks run slower). |
| 17 | ... fark nanoseconds nahi, minutes ban jaata hai. | ... fark seedha minutes ka ho jaata hai. | No "not X, Y" reveal. |

Re-hook map: 25 s "Kya ek building mein bhi?" · 38 s NIST · 47 s key number · 60 s JILA · 74 s Mumbai · 83 s Shimla · 90 s head · 97 s sign-off.

## Reel 5: 6 hours near a black hole

Audit:
- Story flow: the draft jumped between NASA's falling camera and the orbiting astronaut (camera → astronaut → gravity → camera freezes → frozen stars → astronaut returns). That makes two scenarios tangled together.
- The fix reorders it into two clear steps: the camera and the freeze (the problem), then "Ab camera ki jagah ek astronaut socho" (set-up 2, the trip) leading to 36 minutes (the turn).
- India: Chandrasekhar arrived as "ek Indian naam bhi hai", which is tacked on. It now answers a question the Reel raises (how does a black hole form?).
- Accuracy: the 1983 Nobel was shared with Fowler (I5), so the line now says "share kiya", the same as the Kip Thorne line. "Iska ek bada hissa ek Indian ne samjhaya" does not say he derived it in Madras.
- Line 16: IV-AI owned the GPS 38 µs.

| Line | Old | New | Why |
|---|---|---|---|
| 5, 6 (were 7, 8) | (unchanged text) | moved up | The camera and the freeze now sit together as the problem. |
| 7 | Scenario: ek astronaut uske bilkul paas round lagati hai, horizon cross kiye bina. | Ab camera ki jagah ek astronaut socho. Wo horizon ke bilkul paas round lagati hai, cross kiye bina. | A clear second step. N1 (orbits near, never crosses). |
| 8 | 6 ghante. Crew door rukta hai. | 6 ghante ka trip. Crew door ship pe rukta hai. | N1: colleagues far away. "Ship" matches N4's "shipmates". |
| 9 (was 6) | (unchanged text) | moved | Now explains the trip just described. |
| 11 | ... younger lautegi. | ... younger wapas aayegi. | Casual over literary. |
| 12 | Interstellar mein crew ek planet pe utra, aur ship pe 23 saal guzar gaye. | Film mein crew ek planet pe land karta hai. Ship pe 23 saal nikal jaate hain. | English verb. "Interstellar" was just said in line 11. F42. |
| 14 | Par black holes ki kahani mein ek Indian naam bhi hai. | Par black hole banta kaise hai? Iska ek bada hissa ek Indian ne samjhaya. | India answers the Reel's own question. I5 (the limit above which remnants collapse). |
| 15 | Subrahmanyan Chandrasekhar, Madras ke Presidency College se padhe. | Subrahmanyan Chandrasekhar, jo Madras ke Presidency College mein padhe. | Split from line 14 (I5). |
| 16 | Unhone ek limit nikaali. Mara hua star ... | Unhone ek limit calculate ki. Ek dead star ... | English-led. |
| 17 | ... Stars pe unke kaam ke liye, 1983 ka Physics Nobel. | ... Stars pe kaam ke liye, 1983 mein unhone Physics Nobel share kiya. | **Accuracy:** shared with William Fowler (I5). |
| 18 | Mere liye 38 microseconds hi kaafi hain. | Mere liye GPS waala 38 microseconds ka time travel hi kaafi hai. | The 38 µs is GPS's (F28), not IV-AI's. |

Re-hook map: 27 s "freeze" · 32 s frozen stars · 36 s astronaut · 52 s key number · 56 s Interstellar · 76 s "banta kaise hai?" · 102 s sign-off. At 283 words, if the T1 hook grows, cut line 13 (Kip Thorne, 14 words) first. It is the one line that does not move the story.

## Reel 6: An Indian astronaut came home younger

Audit:
- Line 5 leaned on Reel 1 ("Yaad hai GPS ki kahani?"), so it failed for a viewer who only sees this Reel. It is now a standalone tug-of-war image.
- Shukla disappeared after the hook, so the key number now names him.
- "Our arithmetic" was not marked in the voice of line 12.
- India: strong (the whole Reel is his flight).
- The Reel was the shortest (224 words), so lines were added without trimming.

| Line | Old | New | Why |
|---|---|---|---|
| 3 | ... ISS pe mission kiya. | ... ISS pe mission kiya. Mujhe bhi bada proud feel hua. | IV-AI's warmth. Its own feeling, not Shukla's (bible: never invent a feeling for a real person). |
| 5 | Yaad hai GPS ki kahani? Upar gravity kam, toh clock fast. Speed se slow. Wahan gravity jeet gayi. | Time pe do cheezein tug of war khelti hain. Kam gravity clock ko fast karti hai. Speed use slow karti hai. | Standalone, with a picture (a rope with a clock as the knot). F20, F10. |
| 6 (new) | — | Mere GPS cousins ke upar, gravity jeet jaati hai. Clock fast. | Keeps the GPS contrast that line 7 flips. F28. |
| 9 | Hamare hisaab se, 18 din mein lagbhag 0.44 milliseconds kam age. | Hamare hisaab se, 18 din mein Shukla ne lagbhag 0.44 milliseconds kam age kiya. | Brings the Indian story back at the key number. F54. |
| 12 | 99.5% speed pe rocket ka clock around 10 times slow. | Hamare hisaab se, 99.5% speed pe rocket ka clock around 10 times slow. | F37 is our arithmetic. Bible: mark it. |

Re-hook map: 25 s tug of war · 38 s "ISS pe ulta" · 50 s key number · 55 s six months · 64 s near light speed · 82 s "kyun nahi jaate?" · 93 s sign-off.

## Reel 7: You see the past every night

Audit:
- Line 14 repeated line 13's "time machine".
- Line 10 opened on a staged "Distance?". "NASA ke shabdon mein" is formal.
- No personal IV-AI line.
- India: earns its place (Hanle is where you would see Andromeda with the naked eye), and Hanle's telescope returns in line 13.

| Line | Old | New | Why |
|---|---|---|---|
| 10 | Distance? Lagbhag 25 lakh light-years. | Aur ye kitni door hai? Lagbhag 25 lakh light-years. | A natural question, not a one-word reveal. |
| 12 | NASA ke shabdon mein, jab hamare ancestors ... | NASA kehta hai, tab hamare ancestors ... | Casual over formal. F49 is NASA's own wording, paraphrased. |
| 14 | Har star ek purana message hai. Aasmaan ek time machine hai, bas one-way. Past ki taraf. | Har star ek purana message hai, jo bahut pehle chala tha. | Cuts the repeat of line 13's "time machines". F47, F48. |
| 15 (new) | — | Main roz upar se ye messages padhta hoon. Aaj raat tum bhi padhna. | Personal sign-off and a gentle ask for tonight (the long video). |

Re-hook map: 18 s "instant nahi" · 28 s 8-minute-old Sun · 37 s Andromeda · 44 s Hanle · 50 s key number · 64 s stone tools · 79 s sign-off · 90 s the week's question.
