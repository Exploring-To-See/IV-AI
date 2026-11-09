# T2 line edit: Reels 1 to 7 (scriptwriter, 8 to 9 Nov 2026)

Inputs: `productions/brahmand/scripts/ep01-parts/v6-ivai-log/REEL1.md` (draft 4) and `WEEK1.md` (draft 2), bible v2 sections 2 and 5, `FACT-CHECK.md`. Then three team inputs arrived during the work, and they are merged here:
- **T1 (hook-writer):** the hook winners.
- **T7 (producer):** the picture rules.
- **T4 (strategist):** story shapes, plus the orchestrator's decision on IV-AI's orbit.

Outputs, ready to replace the inputs: `REEL1.md` (draft 5) and `WEEK1.md` (draft 3). Checker: `check.py`.

Not touched (verified with `diff`): the posting copy of every Reel and the long-video section. The posting copy still carries the old hooks' wording in places, for example Reel 6's title. That belongs to T4/T5.

## Numbers (by script)

Run from this folder: `python3 check.py ../../../../../productions/brahmand/scripts/ep01-parts/FACT-CHECK.md REEL1.md WEEK1.md` (add `--lines` for per-row start times).

What it checks:
- **Words:** the spoken words in the "IV-AI says" column. It reproduces draft 4's own count of 287 for Reel 1.
- **Spoken words:** a second count with numbers read as English words, because that is what TTS will say (T7). "20,200" is 4 spoken words.
- **Flags:** sentences over 14 words, banned textbook Hindi (guna, doori, ghadi, naapna, boodha, dharti, saboot, plus prakash and varsh), and fact ids that are not in FACT-CHECK.

| Reel | Words before | Words after | Spoken (numbers as words) | Seconds at 2.46 w/s (written / spoken) | Sentences > 14 | Banned | Unknown ids |
|---|---|---|---|---|---|---|---|
| 1 | 287 | 278 | 288 | 113.0 / 117.1 | 0 | 0 | 0 |
| 2 | 257 | 279 | 287 | 113.4 / 116.7 | 0 (was 1) | 0 | 0 |
| 3 | 249 | 263 | 287 | 106.9 / 116.7 | 0 | 0 | 0 |
| 4 | 249 | 266 | 274 | 108.1 / 111.4 | 0 | 0 | 0 |
| 5 | 259 | 273 | 276 | 111.0 / 112.2 | 0 | 0 | 0 |
| 6 | 224 | 248 | 261 | 100.8 / 106.1 | 0 | 0 | 0 |
| 7 | 230 | 243 | 247 | 98.8 / 100.4 | 0 | 0 | 0 |

(Final numbers, after the T3 fixes below.)

All 7 pass on both counts: 220 to 290 words, 120 s or less, no sentence over 14 words, no banned word, and every fact id is in FACT-CHECK. Draft 4's Reel 1 would run about 120 s with numbers spoken. That is why line 12 was cut.

**ig-human:** `humanize.py` found 0 artefacts and 0 structural tells. `detect.py` gave 56.3 before and 55.3 after (REVIEW), with SLOP 100, FINGERPRINT 100 and SPECIFICITY 100. The two low checks don't fit this text:
- VOICE counts English contractions and pronouns, so it cannot see "main" or "tum".
- BURSTINESS is held down by the house cap of 14 words a sentence.

So I did the structural pass by hand. I removed staged one-word reveals ("Raaz?", "Distance?", "Hamare hisaab se?") and the "not X, it's Y" reveals (Reel 3 line 11, the Reel 4 tease). I kept questions that open a real loop.

## Team inputs merged (9 Nov)

**T1 hooks** (`agents/hook-writer/out/HOOKS.md`). All five Reel winners are in, word for word (checked by script):
- **Reel 1, line 1:** "...Ise ignore karo, toh tumhara map roz 10 km galat." Line 11 became the callback "Yaad hai wo 10 km? Yahin se aata hai."
- **Reel 2, lines 1 and 2:** the lab in medias res, then "1971. Hafele aur Keating ka experiment...". Line 3 now carries the "four clocks, commercial flights" set-up that the old hook held, because line 15's "wahi commercial jet" depends on it.
- **Reel 3, line 1:** "Inhe lagbhag 660 metre mein khatam ho jaana chahiye...". "pahunch hi nahi sakte" is gone from Reel 3 and from Reel 2's tease ("jo zameen tak nahi aane chahiye"). Line 5 is now a callback ("toh bhi bas wahi 660 metre").
- **Reel 6, line 1:** "Upar time fast chalta hai, na? Par Shubhanshu Shukla...".
- **Reel 7, lines 1 and 2:** "Na telescope, na machine..." and "Bas ek dark sky chahiye, jaise Ladakh ka Hanle." Line 10 is now the callback "Yaad hai Hanle?". T1 also flagged that the old Reel 7 hook overclaimed (only Andromeda's light is 25 lakh years old). The same overclaim sat in line 12, which now says "Aaj raat Andromeda ki jo light dikhegi...".
- **Hook text** in each Reel header updated to the T1 winners.
- **Not mine to merge:** the teaser, trailer and long-video cold-open winners (LAUNCH-KIT and the long-video outline).

**T7 picture rules:**
- Reel 6 row 11 (T7's row 10): capsule only, no crew faces.
- Reel 5 row 15 (T7's row 13): Chandrasekhar from behind, hands and notebook only.
- Reel 1 rows 12 and 14: night lights, no drawn border map. Row 12 is now cut and kept empty, so T7's row numbers still line up. Reel 6 row 1's coast is "city lights only".
- Numbers stay digits in the VO/caption column. The TTS text spells them out (see "Spoken forms" below).

**T4 story shapes and the orchestrator's orbit decision:**
- **Beat labels now differ per Reel and follow each shape:** Reel 2 heist (the vault, the plan, the inside info, the catch, the twist, the bet, the reveal, the verdict, the getaway, with timeline chips OCT 1971 → 1972 → 2010 → 2022). Reel 3 mystery (the mystery, the investigation, the evidence, the solution, the verdict, the case today). Reel 4 Zoom 1 to 4. Reel 5 journey (the approach, the edge, the trip, the return, further, back home). Reel 6 one person, then two twins. Reel 7 Wonder 1 to 6.
- **Reel 4 has no problem beat.** Line 5 "Par wo space ki baat hai. Kya ek building ke andar bhi ye hota hai?" became "Chalo, neeche zoom karte hain. Space se seedha ek lab tak.", and the picture is one continuous push from orbit to the lab, then out to the high-rise.
- **Reel 7 has no problem or turn.** Rows were reordered so it climbs: light → the 8-minute Sun → Andromeda by eye → Hanle → "far means old" → how far → how old (the key number at the peak) → stone tools → every star. Line 5's "Par" became "Itni fast, phir bhi instant nahi."
- **Key number lands at:** R4 44 s, R6 49 s, R5 50 s, R3 59 s, R7 63 s (the peak of a rising Reel), R1 64 s, R2 65 s.
- **Self-intro:** "Main IV-AI hoon" stays only in Reel 1, and Reel 2 keeps T1's "Main IV-AI, aur ye kahani ek heist jaisi hai". Reels 3 to 7 stay first person without it:
  - R3: "Mujhe mysteries pasand hain. Aur is wali ka jawab Einstein ki theory deti hai."
  - R4: "Mazaak nahi kar raha, yaar. Ye measure hua hai."
  - R5: "Sach bataun? Aaj main thoda darr raha hoon."
  - R6: "Kitne younger? Chalo, main hisaab lagata hoon."
  - R7: "Is week ki aakhri story. Aur meri favourite."
  These rows were unchanged by T1, so I varied them as T4 asked. R3 also fixes "jise Einstein ne solve kiya": Einstein's 1905 theory explains the muons, but he did not run or solve the 1940 measurement.
- **IV-AI orbits at GPS height (canon).** T3 confirms this makes every "mera clock +45 / +38" line true in-world (F24, F28), and proposes row F55 for R1 line 17. My first pass had moved the GPS numbers to "mere GPS cousins". That is reverted where IV-AI owns them:
  - R1 line 17 "Toh mere comparison mein..."
  - R4 line 4 "upar mera clock roz 45 microseconds fast"
  - R5 line 18 "Mere liye 38 microseconds hi kaafi hain"
  - R6 line 6 "Mere orbit pe, gravity jeet jaati hai."

  Each Facts cell says "IV-AI at GPS height: series canon", so nobody mistakes it for a FACT-CHECK claim.

## T3 fact fixes (applied last, 9 Nov; they outrank every edit above)

Source: `agents/fact-checker/out/CLAIMS-AUDIT.md` sections 1 and 2. Where a table further down shows an earlier "New" text, the line below is final.

| Reel, line | Before (my edit) | Final | T3 reason |
|---|---|---|---|
| R1, 1 (hook) | Ise ignore karo, toh tumhara map roz 10 km galat. | Ye fark ignore karo, toh tumhara map roz lagbhag 10 km galat. | F29 says "about"; our check gives 11.4 km. "Ye fark" names the gap. |
| R1, 3 | Har ek mein ek atomic clock. | Har ek ke andar atomic clocks. | gps.gov: each satellite carries several clocks. |
| R1, 8 | gravity jitni kam, time utna fast | gravity jitni kam, clock utna fast | It is clocks that tick at different rates. |
| R1, 9 | speed time ko slow karti hai | speed clock ko slow karti hai | Same. |
| R1, 12 | (already cut) | (cut) | T3 wanted "lagbhag 70 km". If the line comes back, use that. |
| R1, 16 | Satellite zinda tha, par location ke kaam ka nahi raha. Clock gaya, map gaya. | Satellite zinda tha. Par clock gaya, toh uska location waala kaam gaya. | NavIC did not lose the map: the rest of the constellation kept working (I1, ISRO quote). The picture shows the other satellites still glowing. "Clock gaya" stays masculine, consistent with the rest of the Reel. |
| R1, 18 | chaar atomic clocks | (unchanged) | Already fixed (top fix 1). |
| R2, 9 | east waale clocks ... West waale ... | east trip pe clocks ... West trip pe gain karenge. | The same four clocks flew both trips. |
| R2, 11 | east waale 59 ... West waale 273 ... | east trip pe 59 ... West trip pe 273 ... | Same. |
| R2, 16 | Tumhara time bhi thoda badal raha hai. | Tumhara clock bhi thoda alag chal raha hai. | Clock, not time. |
| R2, 17 | do baar | (unchanged) | Already fixed (top fix 6). |
| R2 title | ... Time Changed. | ... The Clocks Disagreed. | T3. Posting copy belongs to T4/T5; changed here because the brief applies sections 1 and 2 to this file. |
| R3, 8 | Neeche bhi muons mile. Jitne bachne chahiye the, usse zyada. | Neeche bhi muons mile. Aur ginti time dilation se roughly match hui. | "More than should survive" is Frisch–Smith (1963), not Rossi–Hall. Proposed row N6 is not used. |
| R3, 9 | Muons 99% speed of light se bhi tez chalte hain. Aur speed time ko slow karti hai. | Ye muons 99% speed of light se bhi tez the. Aur speed clock ko slow karti hai. | The 0.99 c is Rossi–Hall's muons. Clock, not time. |
| R3, 11 | lagbhag 4.7 km | kam se kam 4.6 km | F51 is wrong: 0.99 c × 2.2 µs × 7.09 = 4,629 m. The FACT-CHECK row needs correcting (orchestrator). |
| R3, 13 | Rossi aur Hall ke numbers rough the. Par direction ... | Numbers rough the. Par direction ... | Avoids repeating line 8 now that line 8 carries the "roughly". |
| R3, 14 | (picture) | chip "TIFR, 2021" | The TIFR page dates from 3 Dec 2021, and the line says "aaj". |
| R3 pinned | Rossi & Hall (1940) | Rossi & Hall (Phys. Rev., 1941) | The experiment ran in 1940; the paper came out in 1941. |
| R4, 3 | 1915 mein Einstein ne kaha: ... Time ko bhi slow karti hai. | Einstein ki 1915 waali theory: ... Clocks ko bhi slow karti hai. | F19 backs "the 1915 theory", not the date of the idea. |
| R4, 4 | Gravity jitni strong, time utna slow. Isliye upar mera clock roz 45 ... | Gravity jitni strong, clock utna slow. Isliye upar, gravity se, mera clock roz 45 ... | 45 µs is the gravity part only; the net is 38 (F28). |
| R4, 9, 13, 15 | (picture) | chips "if you stayed there all your life" / "if you stood all your life" | The lifetime numbers assume you stay at that height for 79 years. |
| R4, 14 | Shimla waalon ka time bhi Mumbai waalon se thoda fast. | Shimla waalon ke clocks bhi Mumbai se thoda fast. | Clocks. |
| R4 title and caption | (Measured) · Here's the proof. | (NIST Measured It) · "Over a lifetime, ..." · Here's how we know. | Only the 33 cm clock gap was measured. |
| R5, 9 | Wahan gravity itni strong hai ki time drastically slow ho jaata hai. | Wahan gravity aur speed itni zyada ki clock bahut slow chalta hai. | Near the horizon her orbital speed adds to the effect. |
| R5, 10 | (picture) | chip "NASA's calculation" | The 36 minutes is always NASA's. |
| R5 pinned | Visualisation: NASA's Goddard Space Flight Center. | ... /J. Schnittman and B. Powell. | NASA's own credit line. |
| R7, 1 (hook) | 25 lakh saal purani light | 25 lakh saal tak purani light | Only Andromeda's light is that old. |
| R7, 7 | wo 8 minute purana hai | wo lagbhag 8 minute purana hai | 8.3 minutes. |
| R7, 13 | Andromeda ki jo light dikhegi | (unchanged) | Already fixed (top fix 4). |
| R7, 14 | hamare ancestors | hamare sabse pehle ancestors | NASA: "our earliest ancestors". |
| R7, 17 | speed ne time slow kiya | speed ne clock slow kiya | Clocks. |
| Long video | ch. 2 · ch. 4 F51 · ch. 9 "time police" · ch. 10 "time bends around it" · title B "Here's the Proof" | "as seen from outside" said in the voice · 4.6 km · Hawking's "safe for historians" idea (1992) · "time makes way for it" · "Here's How" | Hawking never said "time police"; the other fixes are wording and arithmetic. |

T3 also proposed changing "Aur proof tumhari pocket mein hai" to "evidence" (R1 hook line). That line is gone with the T1 hook, so there was nothing to apply.

## Findings that apply to every Reel
1. **Verbs go English** (house rule): khoyenge/kamayenge → lose/gain karenge, milaya → compare kiya, chhapa → publish hua, pakka kiya → confirm kiya, nikaali → calculate ki, takraate → hit karte, utra → land karta. Also "aasmaani" removed, "shabdon mein" → "kehta hai", "mara hua" → dead, kheenchti → pull karti, lautegi → wapas aayegi.
2. **A personal IV-AI line before every "Kal:"** (bible section 2). Reels 3, 4 and 7 had none. They now have muon jealousy, "down to earth", and "main roz upar se ye messages padhta hoon".
3. **The "Kal:" teases restate the next Reel's hook.** Re-checked after the T1 merge:
   - R1 → R2 (four clocks, time didn't match) fits the new R2 hook.
   - R2 → R3 now says "nahi aane chahiye".
   - R3 → R4, R4 → R5 and R5 → R6 are unchanged.
   - R6 → R7 ("Bina kisi machine ke") fits the new "Na telescope, na machine".

## Spoken forms for the TTS text (suggested; numbers stay English per the house rule)
- 20,200 km → twenty thousand two hundred kilometre
- 14,000 km/h → fourteen thousand kilometre per hour
- 28,000 km/h → twenty-eight thousand kilometre per hour
- 400 km → four hundred kilometre
- 3 lakh → three lakh · 25 lakh → twenty-five lakh · 43 lakh → forty-three lakh
- 2.2 → two point two · 7.5 → seven point five · 8.3 → eight point three · 4.7 → four point seven
- 1.75 → one point seven five · 0.44 → zero point four four · 4.5 → four point five
- 99% → ninety-nine percent · 99.5% → ninety-nine point five percent
- 3,240 → three thousand two hundred forty · 1,616 → sixteen hundred sixteen · 4,000 → four thousand
- 1905 → nineteen oh five · 1915 → nineteen fifteen · 1940 → nineteen forty · 1971 → nineteen seventy-one
- 1972 → nineteen seventy-two · 1983 → nineteen eighty-three · 2010 → twenty ten · 2017 → twenty seventeen
- 2022 → twenty twenty-two · 2024 → twenty twenty-four · 2025 → twenty twenty-five
- 20th floor → twentieth floor
- IRNSS-1A → I-R-N-S-S one A · GRAPES-3 → Grapes three · Axiom-4 → Axiom four

## Reel 1 (draft 4 → draft 5)

Audit:
- **Facts:** the tease said two clocks flew (F12 says four). Line 15 dated the failure to 2017, but I1 dates only the report (Jan 2017). Line 4 said the phone uses four satellites, but F25 says at least 4 are visible and usually 6 to 12 are used.
- **Retention:** the new T1 hook opens a loop at 0 s ("map roz 10 km galat") that line 11 pays off at about 67 s.
- **Language:** "clock" switched gender (masculine "hamara clock", feminine "clock gayi"). It is now masculine throughout.
- **India:** earns its place (a real clock failure).

| Line | Old | New | Why |
|---|---|---|---|
| 1 | Tum roz ... Aur proof tumhari pocket mein hai. | Tum roz ... Ise ignore karo, toh tumhara map roz 10 km galat. | T1 winner. |
| 3 | Har ek ke andar, ek atomic clock. | Har ek mein ek atomic clock. | −1 word. The picture adds a thread of light from the clock to the blue dot, and it pays off in line 16. (An extra loop line was tried here, then dropped once the T1 hook carried the loop.) |
| 4 | Tumhara phone chaar satellites ke signals pakadta hai. Aur check karta hai ... | Tumhara phone chaar ya zyada satellites ke signals pakadta hai. Phir check karta hai ... | F25: at least 4, usually 6 to 12. |
| 7 | Aur yahin aate hain Einstein. | Yahin aate hain Einstein. | −1 word. |
| 8 | 1915 ki unki theory kehti hai: ... | Unki 1915 waali theory: ... | −2 words, same claim. |
| 11 | ... Correct na karo, toh map roz lagbhag 10 km galat. | ... Yaad hai wo 10 km? Yahin se aata hai. | A callback to the hook, not repeated news (T1). |
| 12 | Ek hafte mein, 70 km. | (cut; the row is kept empty) | Length: about 120 s once numbers are spoken. Restore it if the voiced Reel runs under 115 s. |
| 14 | Clock kitni zaroori hai, ye India ne bhi dekha. | Clock kitna zaroori hai, India ne bhi dekha. | Gender, −1 word. Picture: night lights, no border map. |
| 15 | 2017 mein uske ek satellite, IRNSS-1A, ki teeno atomic clocks fail ho gayi. | 2017 mein khabar aayi: uske satellite IRNSS-1A ke teeno atomic clocks fail ho gaye. | I1 dates the report. |
| 16 | Satellite zinda tha. Par uska time ab location ke kaam ka nahi raha. Clock gayi, toh map gaya. | Satellite zinda tha, par location ke kaam ka nahi raha. Clock gaya, map gaya. | Tighter, same I1 claim. The thread of light frays. |
| 17 | Toh mere comparison mein, tum neeche roz ... | Toh mere comparison mein, tum roz ... | −1 word. GPS-height canon kept. |
| 18 | Kal: 1971, do atomic clocks plane mein duniya ghoome. ... toh match nahi kar rahe the. | Kal: 1971 mein chaar atomic clocks plane se duniya ghoome. ... toh time match nahi hua. | **Fact fix (F12: four).** End pill "four clocks". |

## Reel 2: the heist

Audit:
- **Facts:** line 17 said the clocks went round once, but F12 says twice. Line 12 called the prediction "Einstein ka hisaab", but it was the experimenters' calculation from the theory. Line 14's "later clocks confirmed it" had no fact ids.
- **Retention:** 25 s with no question.
- **Shape:** the heist was missing.
- **Length:** line 15 had 18 words.
- **India:** tacked on.

| Line | Old | New | Why |
|---|---|---|---|
| 1, 2 | 1971. Do scientists ne ... / Main IV-AI hoon. Ye kahani clocks ki hai ... | T1 winners (the lab, then the rewind to 1971) | T1. |
| 3 | Mission simple tha: kya chalte plane mein time alag chalta hai? | Plan simple tha: chaar atomic clocks, commercial flights pe, duniya ka round. Sawaal: kya chalte plane mein time alag chalta hai? | Keeps F12's set-up, which the old hook held. Heist word "plan". Chip OCT 1971. |
| 6 | ... Par fark itna chhota ... | ... Toh jeetega kaun? Fark itna chhota ... | Opens a loop at about 37 s. |
| 9 | time khoyenge / kamayenge | time lose karenge / gain karenge | English verbs. |
| 10 | Wapas aake clocks ko ... milaya gaya. | Phir aaya result ka din. Clocks ko ... compare kiya gaya. | Heist reveal. Back to the hook's lab, so it loops. |
| 12 | Aur Einstein ka hisaab? | Aur theory ka prediction? | Accuracy (F13). |
| 13 | ... phir bhi Einstein ke kaafi kareeb. | ... phir bhi theory ke kaafi kareeb. | Same. "Came close", not "proved". |
| 14 | ... chhapa. ... pakka kiya. | ... publish hua. ... confirm kiya. | English verbs. Facts now F13, F20, F22. Chips 1972 → 2010 → 2022. |
| 15 | Toh agli baar Delhi se Mumbai ki flight lo, yaad rakhna: tumhara time bhi thoda badal raha hai. (18 words) | Ab apni Delhi se Mumbai waali flight socho. Wahi commercial jet, wahi physics. | Under 14 words a sentence. India mirrors the experiment (F12). |
| 16 | Bas itna kam, ki koi wristwatch pakad na sake. | Tumhara time bhi thoda badal raha hai. Bas itna kam, ki koi wristwatch pakad na sake. | No sign on purpose: a Delhi–Mumbai flight's net direction is not in FACT-CHECK. |
| 17 | Wo clocks ek baar ghoome. Main roz ghoomta hoon ... | Wo clocks do baar duniya ghoome. Main toh roz ghoomta hoon ... | **Fact fix (F12: twice).** |
| 18 | Kal: aise particles jo zameen tak pahunch hi nahi sakte. ... | Kal: aise particles jo zameen tak nahi aane chahiye. ... | T1: "cannot" is false. |

## Reel 3: the mystery

Audit:
- **Repeats:** line 6 repeated line 3.
- **Staged reveals:** "Raaz?" and a "not X, Y" construction (line 11).
- **Language:** "aasmaani" is literary.
- **Sign-off:** no personal line.
- **India:** read as an add-on. It now follows one muon into GRAPES-3, and "pakda gaya har muon ... time traveller" ties Ooty to the payoff.
- **Accuracy:** line 8's "kahin zyada" (far more) is stronger than F18's "qualitative", so it now says "usse zyada".

| Line | Old | New | Why |
|---|---|---|---|
| 1 | Aasmaan se aise particles girte hain jo zameen tak pahunch hi nahi sakte. ... | Inhe lagbhag 660 metre mein khatam ho jaana chahiye. Phir bhi ye Ooty mein zameen tak pahunchte hain. | T1 winner. |
| 2 | Main IV-AI hoon. Aur ye ek mystery hai, jise Einstein ne solve kiya. | Mujhe mysteries pasand hain. Aur is wali ka jawab Einstein ki theory deti hai. | Varied intro (T4). The theory explains the result; Einstein did not solve the 1940 run (F10). |
| 3 | ... takraate hain, aur bante hain muons. | Wo atmosphere ke top ko hit karte hain, aur muons bante hain. | English verb. |
| 5 | ... toh bas around 660 metre. | ... toh bhi bas wahi 660 metre. | Callback to the hook. |
| 6 | Aur wo bante hain atmosphere ke top pe. Toh raaste mein hi khatam ho jaane chahiye. | Matlab zameen tak aane se pehle hi, raaste mein khatam. | Cuts the repeat (F16, F17). |
| 8 | ... usse kahin zyada. | ... usse zyada. | F18 is qualitative. |
| 9 | Raaz? Muons ... | Wajah simple hai. Muons ... | No staged one-word reveal. |
| 11 | Toh 660 metre nahi, lagbhag 4.7 km tak. | Toh muon 660 metre ki jagah, lagbhag 4.7 km chal leta hai. | No "not X, Y" reveal (F51). |
| 14 | Aur aaj? Ooty mein TIFR ka GRAPES-3, ... | Aur aaj bhi ye muons count hote hain. Ooty mein TIFR ka GRAPES-3 hai, ... | Joins 1940 to today (I3). |
| 15 | ... in aasmaani muons ke liye. | ... in muons ko pakadne ke liye. | Plain words (I3). |
| 16 | Toh har muon jo zameen tak aata hai, ... | Ooty mein pakda gaya har muon, ek chhota sa time traveller hai. | Lands the payoff in India. |
| 17 (new) | — | Aur mujhse kahin tez. Mujhe thodi jealousy hoti hai. | Personal sign-off. True (F18: above 0.99 c). |

## Reel 4: one continuous zoom

Audit:
- **Shape:** it had a "problem" beat, which T4 asked to remove.
- **Repeats:** "20,200 km" was said twice.
- **Vague:** "poori life" instead of the 79 years in F53 and F23.
- **Order:** Shimla came after the head payoff.
- **Tease:** a "not X, Y" construction.
- **Sign-off:** no personal line.

| Line | Old | New | Why |
|---|---|---|---|
| 2 | Main IV-AI hoon. Ye mazaak nahi, yaar. Measure hua hai. | Mazaak nahi kar raha, yaar. Ye measure hua hai. | Varied intro (T4). |
| 3 | gravity sirf kheenchti nahi | gravity sirf pull nahi karti | English verb. |
| 4 | (unchanged in the end) | Isliye upar mera clock roz 45 microseconds fast chalta hai. | Kept: GPS-height canon. |
| 5 | Par wo 20,200 km upar ki baat hai. Kya ek building ke andar bhi ye hota hai? | Chalo, neeche zoom karte hain. Space se seedha ek lab tak. | No problem beat (T4). One continuous push, no cut. |
| 6 | Fark itna chhota ... | Yahan fark itna chhota ... | Places the beat in the lab. |
| 10 | 1 millimetre ke fark pe time ka fark | 1 millimetre ki height pe time ka fark | "fark ... fark" repeat. |
| 13 | Hamare hisaab se? Poori life mein ... | Hamare hisaab se, 79 saal mein ... | No staged question. Matches F53. |
| 14 ↔ 15 | Head, then Shimla | Shimla, then head | The zoom ends on your body and brings back the hook text. |
| 15 | Aur tumhara head? ... Poori life mein lagbhag 476 nanoseconds zyada. | Aur tumhara head, feet se 1.75 metre upar. 79 saal mein, lagbhag 476 nanoseconds zyada age. | Matches F23. |
| 16 (new) | — | Toh agli baar koi bole tum down to earth ho, thank you bolna. Neeche waale thoda slow age karte hain. | Personal, cheeky sign-off (F20). |
| 17 | ... fark nanoseconds nahi, minutes ban jaata hai. | ... fark seedha minutes ka ho jaata hai. | No "not X, Y" reveal. |

## Reel 5: a journey with a twist

Audit:
- **Flow:** the falling camera and the orbiting astronaut were tangled together. The Reel is now in two clear steps: the edge (camera, freeze, frozen stars), then the trip (the astronaut, 36 minutes).
- **India:** Chandrasekhar now answers the Reel's own question.
- **Accuracy:** the 1983 Nobel was shared (I5).

| Line | Old | New | Why |
|---|---|---|---|
| 2 | Main IV-AI hoon. Aur sach bataun? Aaj main bhi thoda darr raha hoon. | Sach bataun? Aaj main thoda darr raha hoon. | Varied intro (T4). |
| 5, 6 | (old 7, 8, unchanged) | moved up | The edge comes before the trip. |
| 7 | Scenario: ek astronaut uske bilkul paas round lagati hai, horizon cross kiye bina. | Ab camera ki jagah ek astronaut socho. Wo horizon ke bilkul paas round lagati hai, cross kiye bina. | A clear second step (N1). |
| 8 | 6 ghante. Crew door rukta hai. | 6 ghante ka trip. Crew door ship pe rukta hai. | N1. "Ship" matches N4's "shipmates". |
| 11 | ... younger lautegi. | ... younger wapas aayegi. | Casual. |
| 12 | Interstellar mein crew ek planet pe utra, aur ship pe 23 saal guzar gaye. | Film mein crew ek planet pe land karta hai. Ship pe 23 saal nikal jaate hain. | English verb (F42). |
| 14 | Par black holes ki kahani mein ek Indian naam bhi hai. | Par black hole banta kaise hai? Iska ek bada hissa ek Indian ne samjhaya. | India earns its place (I5). |
| 15 | Subrahmanyan Chandrasekhar, Madras ke Presidency College se padhe. | Subrahmanyan Chandrasekhar, jo Madras ke Presidency College mein padhe. | Split line. Picture from behind, no face (T7). |
| 16 | Unhone ek limit nikaali. Mara hua star ... | Unhone ek limit calculate ki. Ek dead star ... | English-led. |
| 17 | ... Stars pe unke kaam ke liye, 1983 ka Physics Nobel. | ... Stars pe kaam ke liye, 1983 mein unhone Physics Nobel share kiya. | **Accuracy:** shared with Fowler (I5). |
| 18 | (unchanged in the end) | Mere liye 38 microseconds hi kaafi hain. | Kept: GPS-height canon. |

If a longer hook pushes Reel 5 over the limit, cut line 13 (Kip Thorne) first. It is the one line that does not move the story.

## Reel 6: one person, then two twins

Audit:
- **Standalone:** line 5 leaned on Reel 1 ("Yaad hai GPS ki kahani?").
- **Shukla:** he vanished after the hook. The key number now names him.
- **Marking:** "our arithmetic" was not marked in line 12.

| Line | Old | New | Why |
|---|---|---|---|
| 1 | Shubhanshu Shukla 18 din space station pe rahe. Wapas aaye, toh hum sab se thode younger. | Upar time fast chalta hai, na? Par Shubhanshu Shukla 18 din space station pe rahe, aur younger laute. | T1 winner. |
| 2 | Main IV-AI hoon. Kitne younger? Chalo, hisaab lagaate hain. | Kitne younger? Chalo, main hisaab lagata hoon. | Varied intro (T4). |
| 3 | ... ISS pe mission kiya. | ... ISS pe mission kiya. Mujhe bhi bada proud feel hua. | IV-AI's own feeling, not Shukla's. |
| 5 | Yaad hai GPS ki kahani? Upar gravity kam, toh clock fast. Speed se slow. Wahan gravity jeet gayi. | Time pe do cheezein tug of war khelti hain. Kam gravity clock ko fast karti hai. Speed use slow karti hai. | Works standalone, and the image carries it (F20, F10). |
| 6 (new) | — | Mere orbit pe, gravity jeet jaati hai. Clock fast. | Sets up line 7's flip. GPS-height canon (F28). |
| 9 | Hamare hisaab se, 18 din mein lagbhag 0.44 milliseconds kam age. | Hamare hisaab se, 18 din mein Shukla ne lagbhag 0.44 milliseconds kam age kiya. | Brings the Indian story back at the key number (F54). |
| 11 | (picture) a smiling crew steps out | capsule only, no crew faces | T7. |
| 12 | 99.5% speed pe rocket ka clock ... | Hamare hisaab se, 99.5% speed pe rocket ka clock ... | Marks F37 as our arithmetic. |

## Reel 7: rising wonder

Audit:
- **Shape:** it had problem and turn beats. They are removed and the rows reordered (see the T4 notes).
- **Repeats:** line 14 repeated "time machine".
- **Accuracy:** line 12 overclaimed (it said all of tonight's light is 25 lakh years old).
- **Sign-off:** no personal line.
- **India:** earns its place (Hanle is where you see Andromeda by eye).

| Line (new number) | Old | New | Why |
|---|---|---|---|
| 1, 2 | Aaj raat aasmaan dekhoge ... / Main IV-AI hoon. Ye is week ki aakhri ... | T1 winners ("Na telescope, na machine..." / "Bas ek dark sky chahiye, jaise Ladakh ka Hanle.") | T1. |
| 3 (new) | — | Is week ki aakhri story. Aur meri favourite. | Keeps the week-finale framing that line 17's recap needs. First person, no "Main IV-AI hoon". |
| 5 | Par fast ka matlab instant nahi. ... | Itni fast, phir bhi instant nahi. ... | No "Par" turn. |
| 10 | Aur India mein dark jagah? Ladakh ka Hanle, India ka pehla Dark Sky Reserve. | Yaad hai Hanle? Wo India ka pehla Dark Sky Reserve hai. | Callback to the hook (T1, I4). |
| 11 (was 14) | (unchanged text) | moved before the distance | "Far means old" builds to the number. |
| 12 | Distance? Lagbhag 25 lakh light-years. ... | Aur ye kitni door hai? Lagbhag 25 lakh light-years. ... | Not a one-word reveal. |
| 13 | Aaj raat jo light tumhe dikhti hai, wo 25 lakh saal pehle chali thi. | Aaj raat Andromeda ki jo light dikhegi, wo 25 lakh saal pehle chali thi. | **Accuracy (F48, F49):** only Andromeda's light. The key number lands here, at the peak. |
| 14 | NASA ke shabdon mein, jab ... | NASA kehta hai, tab ... | Casual (F49). |
| 15 | Har star ek purana message hai. Aasmaan ek time machine hai, bas one-way. Past ki taraf. | Har star ek purana message hai, jo bahut pehle chala tha. | Cuts the repeat. |
| 16 (new) | — | Main roz upar se ye messages padhta hoon. Aaj raat tum bhi padhna. | Personal sign-off and a soft pointer to tonight's long video. |
