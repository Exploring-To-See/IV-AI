# Brahmand Ep 01 "Time Travel": Week-1 Shorts, v2 (condensed)

| | |
|---|---|
| Status | Draft, 4 Nov 2026. Not voiced, not animated, nothing public. **Superseded on 5 Nov by `../voice-v3/`** (the social strategist's order, with a new black-hole Reel; the flying clocks and muons move to the long video). |
| Why | Ishan (4 Nov), on Part 1 at 1:45: "sounded way too stretched; people don't have so much time". v1 parts ran 107 to 118 s (estimated; Part 1 measured 104.7 s on Sarvam). v2 targets 60 to 80 s. |
| Files | `part1.short.json` to `part7.short.json` (same schema as `../voice/`, plus two top-level fields: `hook`, the English on-screen hook text, and `idea`, the one idea of the part) |
| Facts | Only claims already in `../FACT-CHECK.md`, numbers kept as verified there. Nothing new. The fact ids used per part are listed below. |
| Cast | Ishu (curious, about 30, warm and funny) and IV-AI (playful gold satellite sidekick, a bit cheeky). IV-AI's lines still avoid first-person gendered verbs. |
| Voices | `characters` now carries the Sarvam voices fixed in CHANNEL.md section 7 (Ishu = Kabir, pace 1.05; IV-AI = Anand, pace 0.95, with the fx used in `parts/ep01-part1/work/voices.json`). v1 still had the provisional Kokoro voices. |
| Pacing | `gap_seconds` 0.25 (v1: 0.3); holds 0.2 to 0.8 s (v1: up to 1.5 s). Every line is 14 caption words or fewer (v1 had lines of 25 to 33 words). |

## How the words and seconds were counted

- **Words** = spoken words in the `tts` (Devanagari) text, the text Sarvam reads. Numbers count as they are spoken ("दो हज़ार बाईस" = 3 words), so the Roman caption count is a little lower; both are given.
- **Estimated seconds** = Ishu's words ÷ 3.06 + IV-AI's words ÷ 2.41 (the rates **measured** on Sarvam Bulbul v4 Flash for v1 Part 1, `parts/ep01-part1/work/voices.json`: 63 Ishu words in 20.6 s, 180 IV-AI words in 74.6 s) + 0.25 s between lines + the holds + 1.0 s tail. The range shows the same script at a flat 2.8 and 2.4 words per second. Ishu's measured pace (3.06) is faster than that band, so the flat 2.4 figure is the worst case.
- These are estimates until the lines are voiced; then use the measured timeline. Recount from the JSON (PowerShell or bash, repo root):

```powershell
python -c "import json,glob; [print(f, sum(len(' '.join(l['tts']).split()) for l in json.load(open(f,encoding='utf-8'))['lines'])) for f in sorted(glob.glob('productions/brahmand/scripts/ep01-parts/voice-v2/part*.short.json'))]"
```

## The week at a glance

| Part | Hook (on screen, 0 to 2 s) | First spoken line | The one idea | Words (Ishu / IV-AI) | Caption words | Lines | Est. s (range) | v1 |
|---|---|---|---|---|---|---|---|---|
| 1 | Hawking threw a party. Nobody came. | *Stephen Hawking ne party di.* (2.1 s) | Light's speed is the same for everyone, however they move | **171** (54 / 117) | 166 | 21 | **74** (69 to 79) | 243 words, 109.0 s est., 104.7 s measured |
| 2 | A moving clock runs slow | *Chalti ghadi, dheemi chalti hai.* (2.1 s) | Light's speed can't change, so time does: a moving clock ticks slower for an outside observer, ageing included | **170** (51 / 119) | 168 | 20 | **74** (69 to 79) | 261, 116.1 s |
| 3 | 4 clocks flew. Time changed. | *Chaar ghadiyan, duniya ghoomin.* (1.7 s) | It is measured: flown atomic clocks came back changed, and muons reach the ground | **171** (37 / 134) | 163 | 20 | **75** (69 to 79) | 265, 117.6 s |
| 4 | Your head is older than your feet | *Tumhara sir, pairon se boodha hai.* (2.5 s) | Gravity slows time: the higher clock runs faster (NIST 33 cm, JILA 1 mm) | **165** (39 / 126) | 158 | 18 | **72** (66 to 76) | 239, 107.0 s |
| 5 | Without Einstein, your map drifts 10 km a day | *Tumhara map, roz lagbhag 10 km bhatakta.* (2.9 s) | GPS clocks gain about 38 µs a day (−7 speed, +45 gravity); uncorrected, about 10 km a day | **170** (44 / 126) | 167 | 20 | **75** (69 to 79) | 261, 116.2 s |
| 6 | 1 year in a rocket = 10 years on Earth | *Rocket mein 1 saal.* (1.7 s) | Going to the future is real physics; the limit is energy, not the maths | **173** (58 / 115) | 165 | 19 | **74** (69 to 80) | 266, 116.7 s |
| 7 | You see the past every night | *Tum har raat ateet dekhte ho.* (2.5 s) | Going back: science does not know. Seeing the past: every night, because light takes time | **171** (39 / 132) | 169 | 20 | **76** (70 to 80) | 264, 117.4 s |
| **Week** | | | | **1,191** | 1,156 | 138 | **521 s (8:41)** | 1,799 words, 800 s (13:20) |

v2 is about a third shorter than v1 (34% fewer words, 35% less time). Every part ends on a "Kal: ..." tease; Part 7's tease opens the next macro topic (`../../SERIES-PLAN.md`).

## Part by part

### Part 1: Hawking's party, and the light-speed rule
- **Hook:** "Hawking threw a party. Nobody came." The date chip "28 June 2009 · Cambridge" carries the date on screen (F1).
- **One idea:** light's speed is the same for every observer (F7, F8); the 7.5 laps of the Earth make it feel real (F9).
- **Facts:** F1 (chip), F3, F4, F5, F6, F7, F8, F9, F32.
- **Personality and India:** Ishu: "Matlab shaadi ka card, shaadi ke baad?", "Usmein toh bas reels hain!", "Aur main office tak, ek ghanta!"; IV-AI: "Light ko traffic nahi milta." The ending loops: Ishu asks "Kaise?" and the answer is tomorrow.
- **Cut from v1, and why:** the spoken date and the balloons-and-champagne line (F2) are now the date chip and the set, because 7.8 s of dates before the first joke is where v1 dragged; "Itni jaldi nahi, Ishu"; the planes / lab / phone list became "tumhare phone mein bhi" (the rest of the week shows planes and labs); Newton's one-big-clock image became one line (F5 is still the claim); "ek seedha sa niyam... poori tasveer ulat di" (the rule is stated straight away instead); Ishu's two reactions after the party merged into one.

### Part 2: A moving clock runs slow
- **Hook:** "A moving clock runs slow". The qualifier "bahar se dekhne waale ke liye" (for someone watching from outside) is now in the first spoken line, so **flag F10 is resolved**: v1 waited until 2.06.
- **One idea:** light's speed can't add up, so time does; the light clock shows why; it covers heartbeats, chai cooling and ageing (F10); at everyday speeds you need an atomic clock to see it (F11).
- **Facts:** F7, F10, F11.
- **Personality and India:** Rajdhani Express, the chai, "bike tez chalaun, toh jawaan rahunga?"; IV-AI: "Light cheating nahi karti", "Disco nahi, ghadi", "Aur helmet bhi."
- **Cut from v1, and why:** "Platform waale ko gend kitni tez dikhegi?" (Ishu answers it straight away); "Ye kaise ho sakta hai?"; the spoken formula "speed = doori ÷ time" (the conclusion stays: doori aur time badlenge); "Andar waale ko light seedhi dikhti hai" (the animation shows it); "Bahar waale ke hisaab se, haan... roz ki speed pe" merged into one line. All of it repeated what the animation already shows.

### Part 3: The proof, planes and muons
- **Hook:** "4 clocks flew. Time changed."
- **One idea:** time dilation has been measured: Hafele and Keating's clocks (−59 ns east, +273 ns west, close to Einstein's estimates; F12 to F14), and muons that should die within about 660 m reach the ground (F16, F17).
- **Facts:** F12, F13, F14, F15 (chip "1 ns = one billionth of a second"), F16, F17, F18 (chip).
- **On screen, must stay:** the chip "1940 · Rossi & Hall: counts matched time dilation, roughly" (F18 flag): "pahunchte hain, kyunki unki ghadi dheemi hai" rests on it. The Einstein's-prediction line under each result (−40 ±23 / +275 ±21) stays as in v1.
- **Personality and India:** Ishu: "Dadaji ki chaabi waali?", "Muon? Koi nayi mithai hai?", "Mithai nahi, time traveller nikla!"; IV-AI: "Mithai hoti, toh tum kha chuke hote."
- **Cut from v1, and why:** the long description of the flights (now two short lines); "Ruko, ruko, ek minute!"; "Ye toh ghadiyon ki baat hui"; "2 microsecond mein ye kitni door ja paayenge?"; "Par tumne kaha abhi mere sir ke upar se guzar rahe hain"; "Unke 2 microsecond hamare liye kai guna lambe" (the cause, "unki ghadi dheemi hai", stays). IV-AI carries more of this part (78% of the words): the numbers are the payoff. If the animatic feels like a lecture, give Ishu the "660 metre?" beat back (3 words).

### Part 4: Gravity slows time too
- **Hook:** "Your head is older than your feet", now said by IV-AI as a claim (v1 opened on Ishu's question).
- **One idea:** gravity slows time; the higher clock runs faster: NIST over 33 cm (about 90 ns in 79 years for two steps up a staircase), JILA over 1 mm; head versus feet is a few hundred nanoseconds in a lifetime (our arithmetic, 1.75 m).
- **Facts:** F19, F20, F21, F22, F23.
- **Personality and India:** "Mere baal abhi kaale hain!", "Maggi jaise?", the 25th floor; IV-AI: "Maggi nahi, par haan."
- **Cut from v1, and why:** "Space mudta hai, suna hai"; "Dharti ke jitna paas, ghadi utni dheemi" (merged into "bhaari cheez ke paas dheema, upar tez"); "Lagbhag ek foot" (the chip says it); "Kitni tez?"; "Mazaak kar rahe ho"; the long last line became two short ones. "Lagbhag" was added back to the 90 ns line (F21 says about 90).

### Part 5: Your phone runs on Einstein
- **Hook:** "Without Einstein, your map drifts 10 km a day".
- **One idea:** GPS satellite clocks run about 38 µs a day fast (7 slow from speed, 45 fast from weaker gravity); uncorrected, positions would drift about 10 km a day (70 km a week), so engineers build the correction in.
- **Facts:** F24, F25, F26, F27, F28, F29, F30, F31.
- **Personality and India:** Ishu does the sum ("45 minus 7... 38!") and the delivery rider looking for him in another city; IV-AI: "Shabaash!"
- **Cut from v1, and why:** the satellites' speed "~14,000 km/h" (the 7 µs result is what matters; the number stays available for a chip); "Jab map kholte ho, phone aasmaan ke satellites ke signal sunta hai" and "Kai satellites milao" (now "deri se doori, doori se location"); "1905 aur 1915" spoken years (now "Einstein ki dono theory"; Parts 1 and 4 already said the years). **Changed:** the orbit height is now "lagbhag 20,200 km", F24's verified figure (v1 rounded it to 20,000).
- **Note:** the first spoken sentence takes about 2.9 s; the hook text on screen carries the claim from frame 0.

### Part 6: A ticket to the future
- **Hook:** "1 year in a rocket = 10 years on Earth". "99.5% of light speed" is now said in the third line, about 7 s in (v1 said it in shot 6.05, from 0:54), so **flag F37 is mostly resolved**: keep the 99.5% chip on screen from frame 0 anyway.
- **One idea:** going to the future is established physics (F32); the ISS gives about 4.5 ms in 6 months (our arithmetic, F34); at 99.5% of light speed 1 year on board is about 10 on Earth and a twin comes back 9 years younger (F37, F38); the limit is energy, and nothing material goes faster than light (F39, F40).
- **Facts:** F32, F33, F34, F37, F38, F39, F40.
- **Personality and India:** "Itne mein toh chai bhi thandi nahi hoti", the judwaan bhai; IV-AI: "9 birthday gift baaki rahenge."
- **Cut from v1, and why:** the long "tez bhaago ya bhaari cheez ke paas jao..." explanation (Parts 2 and 4 have done it; now one line); the "anti-ageing cream" joke (replaced by the chai, so the joke makes no claim about a product); "Mushkil bas engine ki hai" and "Aisa rocket aaj kisi ke paas nahi" (the energy line makes the point).

### Part 7: Can we go back? And you see the past every night
- **Hook:** "You see the past every night".
- **One idea:** the past. Going back: Einstein's theory allows strange paths on paper, such as a wormhole, but they rest on a huge "if"; the grandfather paradox is still argued; Hawking's idea that nature forbids it is a guess, not proof; science does not know (F43 to F46). Seeing it: the Sun you see is about 8.3 minutes old, and Andromeda's light left about 2.5 million years ago (F47 to F49).
- **Facts:** F43, F44, F45, F46, F47, F48, F49.
- **On screen:** the stone-tools line is NASA's wording (F49); "NASA ke shabdon mein" is no longer spoken, so credit NASA on the quote card. The wormhole chip names the 1988 paper (F44) and the Hawking chip says "1992" (F46), as in v1.
- **Personality and India:** dadaji ki shaadi, "dimaag gol-gol"; IV-AI: "Aur bina filter ke."
- **Cut from v1, and why:** "Sau saal pehle?"; "Accha maan lo machine ban gayi"; "Toh kul milaakar, peeche jaane ka koi raasta nahi?"; "Jaane ka, pata nahi. Par dekhne ka ek raasta hai" (Ishu's "aur ateet dekhne waali baat?" does the turn); "dhundhle dhabbe jaisi"; "Har taara kisi aur saal ki tasveer" (Ishu's photo-album line is the payoff now). **Added back:** "Bahas aaj bhi jaari" (F45 "still debated"; v1 had cut it).
- **Tease:** "Kal, nayi kahani: agar Suraj 1 second ke liye gaayab ho jaaye?" This is Part 1 of the next macro topic, LIGHT (`../../SERIES-PLAN.md`). If LIGHT is not in the buffer by then, use v1's variant B ("poori kahani, ek saath, lambe video mein") and pin the long video.

## What did not change

- The arc and order (PARTS.md section 1), the one-week buffer and the calendar proposal (Part 1 on Sunday to Part 7 on Saturday, the long video on Saturday evening).
- The text rule: hooks and captions are English letters only (the script checks that no caption or hook contains Devanagari).
- The bonus Shorts B1 to B6 in PARTS.md section 4 (Interstellar, Gödel and wormholes, Hawking's "time police", Rossi and Hall, Parker Solar Probe, Hawking's 2012 quote). In v2 they become the long cut's extra beats (`../../SERIES-PLAN.md`). F35 ("fastest human-made object") still needs a re-check on NASA before it is used.

## Before voicing

1. Ishan reads the 7 scripts (about 9 minutes in all). The lines meant as jokes: shaadi card, reels, office traffic, battery, disco, helmet, chaabi waali ghadi, mithai, baal, Maggi, delivery rider, chai, birthday gifts, bina filter.
2. Voice Part 1 v2 first (about Rs 1 on Sarvam, inside the approved test) and measure it against the 74 s estimate. If it comes out over 80 s, the cut order is: Ishu's office line + IV-AI's traffic reply (P1), the disco exchange (P2), "Mithai hoti..." (P3).
3. Update `parts/ep01-part1/part1.js`: its line indices follow v1's `part1.short.json` and will not match v2.
4. The 9:16 storyboard (`../STORYBOARD.md`) and `../PARTS.md` timings still describe v1; rebuild them once Ishan approves v2.
