# Brahmand Ep 01: Time travel sach mein possible hai?

| | |
|---|---|
| Pillar | Cosmos (time and relativity), with a "how tech works" chapter (GPS) |
| Length | **17:54 (1074 s)** computed (target 15 to 18 min), 2285 spoken words |
| Cast | **A** = the curious one, **B** = the one who knows (placeholders: T9's names get swapped in later; every line is tagged A or B) |
| Status | Draft 1, 26 Oct 2026, for Ishan's review. Not voiced, not published. |
| Sources | Every science claim is in the FACT CHECK table at the end, with the page we opened |

**How the timing is computed.** Spoken time = Devanagari words ÷ 2.4 words per second (the brief's Hindi rate), plus a 0.35 s gap after every line (turn change and breath, as in the talking-characters demo and the dialogue-skit template's 0.4 to 0.8 s gaps), plus each beat's hold (reaction beats, visual payoffs, title card, end screen), plus a 2 s card at the start of chapters 2 to 8. The numbers below come from `gen.py`, not from guesses. Source and tools: `.iv-ai/teams/2026-10-26-brahmand/agents/scriptwriter/out/` (`ep01.src` is the script source; rebuild with `python gen.py ep01.src ep01` then `python build.py productions/brahmand/scripts/ep01-time-travel.md`). Once Kokoro voices the lines, replace them with the measured times from `audio/timeline.json`.

**TTS rules used in the Devanagari lines** (from the talking-characters demo and BitSense learnings): numbers are spelled out in Hindi words, English words are written in Devanagari, the captions carry digits and Roman Hinglish, "कि" (that) and "की" (of) are kept apart, no line under about 10 words stands alone where it can be bundled, and "हफ़्ते", which every Kokoro voice garbled in the demo, is replaced ("सात दिन", "वीक", "अगली बार"). English-led Hinglish (BitSense rule 7) is applied to science words people say in English: time, speed, light, clock, satellite, phone, GPS.

---

## 1. Title options

| # | Title | Why |
|---|---|---|
| 1 (**recommended**) | **Time Travel Sach Mein Possible Hai? Einstein, GPS aur Hawking ki Party** | "Time" titles score 1.31× channel median on Hindi space channels, the best of any topic (science-tech.md); a plain question in the viewer's words; matches T9's thumbnail example; keeps NASA/ISRO out of the title (0.79× and 0.68×) |
| 2 | Future Mein Jaana Possible Hai. Past Mein? Time Travel ki Asli Science | Two-part promise; the second half is the open loop the episode closes honestly |
| 3 | Hawking ne Party Di, Koi Nahi Aaya: Time Travel ka Sach | Story-first (the cold open); stronger curiosity, weaker search match |

Add "(Hindi)" or "| हिंदी" at the end for search, as the small faceless Hindi hits do (Sleep Over It, Cosmion in science-tech.md).

## 2. Thumbnail text

- **Main (with title 1):** **टाइम ट्रैवल: सच?** (big, 3 words) + a small chip "Einstein ✓". Visual: one clock face stretched like taffy across a deep-space background, character A's surprised face at the edge (T9's thumbnail template, 1280×720).
- A/B option: **"मेरा फ़ोन?!"** with a map pin drifting off a road and a clock inside the pin (pairs with title 2).
- Rule: no fake NASA logo, no "SHOCKING", no red arrows at nothing; the thumbnail promises only what the video shows.

## 3. Cold open: the first 30 seconds

| Part | Time | What happens |
|---|---|---|
| Grab | 0:00–0:09 | Frame 0 is already inside the empty party room (no logo, no greeting). B: "28 June 2009, Cambridge. Stephen Hawking ek party rakhte hain... aur ek bhi mehmaan nahi aata." In medias res, the history-mini-doc hook. |
| Twist (curiosity) | 0:09–0:26 | The invitation went out after the party: only a time traveller could come. A: "Toh ye party asal mein ek experiment tha!" |
| Promise | 0:27–0:40 | "Ek tarah ka time travel saabit ho chuka hai: hawai jahaz mein, lab mein, aur tumhari jeb ke phone mein bhi." |
| Stakes and honesty | 0:40–0:55 | The real question (going back) gets an honest "science abhi nahi jaanti", which is the open loop held until chapter 6. Title card on the hold. |

The ending returns to the same room (beat 8.3), so the last frame loops into frame 0 (H1 "in medias res + payoff promise", hook-library).

## 4. Chapters (paste into the YouTube description)

0:00 Cold open: ek party jismein koi nahi aaya
0:58 Time sabke liye ek jaisa nahi
4:14 Saboot: hawai jahaz, ghadiyan aur muon
6:49 Gravity bhi time ko dheema karti hai
8:36 Aapka phone aur Einstein
10:27 Future ka ticket
13:32 Past mein wapas?
15:48 Aap roz ateet dekhte ho

Computed breakdown:

| # | Chapter | Starts | Ends | Words | Length |
|---|---|---|---|---|---|
| 1 | Cold open: ek party jismein koi nahi aaya | 0:00 | 0:58 | 124 | 0:58 |
| 2 | Time sabke liye ek jaisa nahi | 0:58 | 4:14 | 428 | 3:16 |
| 3 | Saboot: hawai jahaz, ghadiyan aur muon | 4:14 | 6:49 | 337 | 2:35 |
| 4 | Gravity bhi time ko dheema karti hai | 6:49 | 8:36 | 225 | 1:47 |
| 5 | Aapka phone aur Einstein | 8:36 | 10:27 | 236 | 1:51 |
| 6 | Future ka ticket | 10:27 | 13:32 | 399 | 3:05 |
| 7 | Past mein wapas? | 13:32 | 15:48 | 298 | 2:17 |
| 8 | Aap roz ateet dekhte ho | 15:48 | 17:54 | 238 | 2:06 |

Totals: 2285 spoken words in 129 lines (A 486 words, B 1799 words). Speech 952 s at 2.4 words/s + line gaps 45 s (0.35 s × 129) + holds 63 s + chapter cards 14 s = **1074 s (17:54)**.

## 5. Retention plan (youtube skill: retention-scripting-guide)

| Device | Where | Note |
|---|---|---|
| Hook: grab, promise, stakes | 0:00–0:55 | Promise lands at 0:27; the guide wants it by about 0:15, so if the first cut tests weak, move B's "ek tarah ka time travel saabit ho chuka hai" up to follow line 2 |
| Soft CTA | 4:01 (about 22%) | Placed inside an open loop: the forward hook ("ghadiyon ko hawai jahaz mein...") has just been set, the payoff comes right after the CTA |
| Re-hook at about 60% | 10:29 | "Toh seedhi baat: future mein jaana mumkin hai?" restates the title question |
| Second re-hook | 13:08 | The ticket flips from FUTURE to PAST: the hardest question is saved for the last third |
| Pattern interrupts | every beat (median beat about 30 s) | Each beat changes the main visual (MG, IMG, AI scene or character pose); chapter cards every 2 to 3 min (Anchor pattern: the title question returns in 1.2, 6.1, 6.7, 8.1) |
| Payoff and loop | 16:53 | Back to Hawking's room; the joke "invitation der se mila" is the button, then the comment ask |
| Hard CTA + next episode | 17:13 | A comment prompt tied to the story, then next week's question (Suraj gayab) and a 15 s end screen |

Risks to watch: B speaks about 79% of the words (A 486, B 1799). No B turn runs longer than about 18 s and A interrupts at least every second B line, following the dialogue-skit rule (cut on every change of speaker, reaction beats on wide two-shots). The guide's "AI narration costs retention" warning applies: the cast is openly a pair of cartoon characters, so the voices must be the best we can make (Sarvam test for long episodes, per CHANNEL.md §7), with a listen-check on every line.

## 6. The script

Tags: **[MG]** motion graphic we build in HyperFrames · **[IMG]** public NASA/ESA/US-government image, with source and licence (verify each item page at download) · **[AI]** AI-made illustration with its prompt, always flat vector, never photoreal, labelled "illustration" on screen · **[CHAR]** character pose for T9's set (talk, think, surprised, point). Each spoken line shows its computed start time, word count and duration, the Devanagari line for TTS, and the Roman Hinglish caption (keywords in *asterisks* get the accent colour).

### 1. Cold open: ek party jismein koi nahi aaya (0:00–0:58)

#### 1.1 · Grab: the empty party · 0:00–0:27 (60 words, hold 0.6 s)

- [AI] Frame 0, already in the room (no logo, no greeting). Illustration, labelled "illustration" on screen. Prompt: "flat vector illustration, an empty wood-panelled room in an old university college at midday, pastel balloons, untouched champagne flutes and small plates on a white tablecloth, a hand-lettered banner reading WELCOME TIME TRAVELLERS, deep navy shadows with one warm amber light, calm, no people, no text other than the banner". Slow push-in.
- [MG] Date chip slides in, top left: "28 June 2009 · Cambridge". Very soft clock tick.
- [IMG] On "Stephen Hawking": a real photo of Hawking: first search images.nasa.gov for a NASA photo (NASA media guidelines: not copyrighted in the US, credit NASA, no endorsement implied); otherwise a Wikimedia Commons photo whose page shows a free licence, credited as it asks. Candidate not yet checked: we did not open any Hawking image page. Never an AI likeness of Hawking.
- [CHAR] B half-lit in the corner, talk pose; A pops in on "Kyun?", surprised.

**B** `0:00` · 21 w · 8.8 s  
अट्ठाईस जून, दो हज़ार नौ, कैम्ब्रिज। स्टीफ़न हॉकिंग एक पार्टी रखते हैं। गुब्बारे, शैम्पेन, खाना। और एक भी मेहमान नहीं आता।  
Caption: *28 June 2009*, Cambridge. *Stephen Hawking* ek party rakhte hain: gubbare, champagne, khaana. Aur *ek bhi mehmaan nahi* aata.

**A** `0:09` · 9 w · 3.8 s  
क्यों? इतने बड़े वैज्ञानिक की पार्टी में, कोई नहीं?  
Caption: *Kyun?* Itne bade vaigyanik ki party mein koi nahi?

**B** `0:13` · 21 w · 8.8 s  
क्योंकि इनविटेशन, पार्टी ख़त्म होने के बाद भेजा गया। आ सकता था सिर्फ़ वो, जो भविष्य से टाइम ट्रैवल करके आए।  
Caption: Kyunki invitation *party ke baad* bheja gaya. Aa sakta tha sirf woh jo *future se* time travel karke aaye.

**A** `0:22` · 9 w · 3.8 s  
ओह! तो ये पार्टी असल में एक एक्सपेरिमेंट था!  
Caption: Oh! Toh ye party asal mein ek *experiment* tha!

#### 1.2 · Promise and stakes · 0:27–0:58 (64 words, hold 3.0 s)

- [MG] An envelope stamped "SENT AFTER THE PARTY" flips over; a dotted arrow loops from the future back to the party date. No exact sending date on screen (sources differ: "the following day" vs "long after").
- [MG] As B lists them, three icons light up: plane, lab clock, phone with a map pin. Then a fourth, a clock running backwards, gets a "?" stamp.
- [CHAR] A think, then points at his own phone on "mere phone mein?".
- [MG] On the 3 s hold: title card "TIME TRAVEL: SACH MEIN?" builds in Devanagari and Roman, Brahmand wordmark small (T9 brand kit), ambient swell.

**A** `0:27` · 7 w · 2.9 s  
तो बात ख़त्म? टाइम ट्रैवल नामुमकिन है?  
Caption: Toh baat khatam? Time travel *naamumkin* hai?

**B** `0:30` · 24 w · 10.0 s  
इतनी जल्दी नहीं। एक तरह का टाइम ट्रैवल, साबित हो चुका है। हवाई जहाज़ में, लैब में, और तुम्हारी जेब के फ़ोन में भी।  
Caption: Itni jaldi nahi. Ek tarah ka time travel *saabit* ho chuka hai: hawai jahaz mein, lab mein, aur tumhari jeb ke *phone* mein bhi.

**A** `0:41` · 3 w · 1.2 s  
मेरे फ़ोन में?  
Caption: Mere *phone* mein?

**B** `0:42` · 30 w · 12.5 s  
हाँ। और फिर असली सवाल: क्या कोई पीछे, बीते हुए कल में जा सकता है? वहाँ ईमानदार जवाब है, साइंस अभी नहीं जानती। पर वो कहानी और भी मज़ेदार है।  
Caption: Haan. Aur phir asli sawaal: kya koi *peeche*, beete hue kal mein ja sakta hai? Imaandaar jawaab: *science abhi nahi jaanti*. Par woh kahani aur bhi mazedaar hai.

### 2. Time sabke liye ek jaisa nahi (0:58–4:14)

#### 2.1 · Newton's clock vs Einstein's rule · 1:00–1:33 (73 words, hold 1.0 s)

- [MG] Chapter card "Time sabke liye ek jaisa nahi" (2 s, timed separately).
- [MG] One giant brass clock hanging over a stylised universe, ticking in sync with every small clock below it (Newton's picture). On "galat", the small clocks drift out of sync.
- [CHAR] A talk, holding a wristwatch; B think, then point.

**A** `1:00` · 19 w · 7.9 s  
पहले ये बताओ, टाइम तो टाइम है ना? मेरी घड़ी और तुम्हारी घड़ी, एक ही रफ़्तार से चलती हैं।  
Caption: Pehle ye batao: *time toh time hai* na? Meri ghadi aur tumhari ghadi ek hi raftaar se chalti hain.

**B** `1:08` · 22 w · 9.2 s  
न्यूटन भी यही मानते थे। जैसे पूरे ब्रह्मांड में एक ही बड़ी घड़ी है, जो हर जगह एक साथ टिक-टिक करती है।  
Caption: *Newton* bhi yahi maante the: poore brahmand mein jaise ek hi badi ghadi hai, jo har jagah ek saath tik-tik karti hai.

**A** `1:18` · 4 w · 1.7 s  
और ये ग़लत है?  
Caption: Aur ye *galat* hai?

**B** `1:20` · 28 w · 11.7 s  
उन्नीस सौ पाँच में अल्बर्ट आइंस्टीन ने एक पेपर छापा, चलती हुई चीज़ों के बारे में। उसमें एक सीधा सा नियम था, जिसने ये पूरी तस्वीर उलट दी।  
Caption: *1905* mein Albert Einstein ne ek paper chhapa, chalti hui cheezon ke baare mein. Usmein ek seedha sa niyam tha jisne poori tasveer ulat di.

#### 2.2 · The rule: light's speed is the same for everyone · 1:33–1:57 (52 words, hold 1.2 s)

- [IMG] Einstein portrait from Wikimedia Commons, choosing one whose file page says public domain (the often-used 1921 Ferdinand Schmutzer portrait is a candidate; its page was not opened). Paper title chip: "On the Electrodynamics of Moving Bodies, 1905".
- [MG] Speed counter "c = 299,792,458 m/s (exact)" then a light ray laps a flat Earth 7.5 times in one second (counter 1 → 7.5).

**A** `1:33` · 3 w · 1.2 s  
कौन सा नियम?  
Caption: Kaun sa *niyam*?

**B** `1:34` · 33 w · 13.8 s  
लाइट की स्पीड हर देखने वाले के लिए एक जैसी है। तुम खड़े हो, या रॉकेट में भाग रहे हो, लाइट तुम्हें हमेशा लगभग तीन लाख किलोमीटर प्रति सेकंड से ही चलती दिखेगी।  
Caption: *Light ki speed* har dekhne waale ke liye ek jaisi hai. Khade ho ya rocket mein bhaag rahe ho, light hamesha lagbhag *3 lakh km/s* se chalti dikhegi.

**A** `1:49` · 6 w · 2.5 s  
तीन लाख किलोमीटर, एक सेकंड में?  
Caption: 3 lakh km, *ek second* mein?

**B** `1:51` · 10 w · 4.2 s  
हाँ। एक सेकंड में, धरती के लगभग साढ़े सात चक्कर।  
Caption: Haan. Ek second mein dharti ke lagbhag *7.5 chakkar*.

#### 2.3 · Rajdhani and the torch · 1:57–2:40 (97 words, hold 1.0 s)

- [MG] Flat side-view train (generic Indian express train, no railway logos) at "100 km/h"; A throws a ball forward "20 km/h"; platform figure sees "120". Then the ball becomes a torch beam: both readouts lock at "c". The "+" sign shakes and breaks.
- [CHAR] A smug on "120. Aasaan hai", then surprised.

**B** `1:57` · 34 w · 14.2 s  
सोचो, तुम राजधानी एक्सप्रेस में हो। ट्रेन सौ की स्पीड पर है, और तुम आगे की तरफ़ एक गेंद फेंकते हो, बीस की स्पीड से। प्लेटफ़ॉर्म पर खड़े आदमी को गेंद कितनी तेज़ दिखेगी?  
Caption: Socho, tum *Rajdhani Express* mein ho. Train 100 ki speed pe, tum aage ki taraf gend phenkte ho 20 ki speed se. Platform waale ko gend kitni tez dikhegi?

**A** `2:12` · 5 w · 2.1 s  
एक सौ बीस। आसान है।  
Caption: *120.* Aasaan hai.

**B** `2:14` · 30 w · 12.5 s  
गेंद के लिए हाँ। पर अब गेंद की जगह टॉर्च जलाओ। ट्रेन में तुम्हें भी, और प्लेटफ़ॉर्म वाले को भी, लाइट बिल्कुल उतनी ही तेज़ दिखेगी। ज़रा भी ज़्यादा नहीं।  
Caption: Gend ke liye haan. Par ab gend ki jagah *torch* jalao. Tumhe bhi aur platform waale ko bhi, light *bilkul utni hi* tez dikhegi. Zara bhi zyada nahi.

**A** `2:27` · 9 w · 3.8 s  
ये कैसे हो सकता है? स्पीड तो जुड़नी चाहिए।  
Caption: Ye kaise ho sakta hai? Speed toh *judni* chahiye.

**B** `2:31` · 19 w · 7.9 s  
स्पीड मतलब, दूरी भाग टाइम। अगर लाइट की स्पीड नहीं बदल सकती, तो बदलेगा कुछ और। दूरी, और टाइम।  
Caption: Speed matlab *doori ÷ time*. Agar light ki speed nahi badal sakti, toh badlega kuch aur: *doori aur time*.

#### 2.4 · The light clock · 2:40–3:16 (79 words, hold 1.5 s)

- [MG] Light clock: two mirrors, a photon bouncing, one tick per bounce. Then the clock rides on the train: inside view straight up-down; outside view zig-zag, longer path, ticks visibly slower. Label "time dilation". Keep the geometry exact (same photon speed in both views).
- [CHAR] A think, finger tracing the zig-zag; B point.

**B** `2:40` · 19 w · 7.9 s  
एक खिलौना घड़ी सोचो। दो शीशे, आमने-सामने। लाइट की एक किरण ऊपर-नीचे टकराती रहती है। हर टक्कर, एक टिक।  
Caption: Ek *khilauna ghadi* socho. Do sheeshe aamne-saamne, light ki ek kiran upar-neeche takraati hai. Har takkar, *ek tick*.

**A** `2:49` · 5 w · 2.1 s  
ठीक है। ऊपर, नीचे, टिक।  
Caption: Theek hai. Upar, neeche, *tick*.

**B** `2:51` · 27 w · 11.2 s  
अब ये घड़ी ट्रेन में रख दो। अंदर वाले को लाइट सीधी ऊपर-नीचे दिखती है। पर बाहर वाले को लाइट तिरछी चलती दिखती है, ज़िगज़ैग। रास्ता लंबा।  
Caption: Ab ye ghadi train mein rakh do. Andar waale ko light seedhi dikhti hai. Bahar waale ko *zig-zag*. Raasta *lamba*.

**A** `3:03` · 11 w · 4.6 s  
और स्पीड वही है, तो लंबे रास्ते में ज़्यादा टाइम लगेगा।  
Caption: Aur speed wahi hai, toh lambe raaste mein *zyada time* lagega.

**B** `3:08` · 17 w · 7.1 s  
बिल्कुल! बाहर वाले के हिसाब से, चलती हुई घड़ी धीमी टिकती है। इसे कहते हैं टाइम डाइलेशन।  
Caption: Bilkul! Bahar waale ke hisaab se chalti hui ghadi *dheemi* tick karti hai. Ise kehte hain *time dilation*.

#### 2.5 · Every clock, even you · 3:16–4:01 (99 words, hold 1.2 s)

- [MG] Row of "clocks": a heartbeat line, a cup of chai cooling (steam fading), a candle burning down. All slow together when the row starts moving.
- [CHAR] A surprised on "dheere boodha"; B calm talk.

**A** `3:16` · 10 w · 4.2 s  
रुको। ये सिर्फ़ उस खिलौना घड़ी के साथ होगा ना?  
Caption: Ruko. Ye sirf us *khilaune* ke saath hoga na?

**B** `3:21` · 24 w · 10.0 s  
नहीं, हर घड़ी के साथ। दिल की धड़कन, चाय का ठंडा होना, बूढ़ा होना। चलती हुई चीज़ का पूरा टाइम ही धीमा चलता है।  
Caption: Nahi, *har ghadi* ke saath. Dil ki dhadkan, chai ka thanda hona, boodha hona. Chalti cheez ka *poora time* dheema chalta hai.

**A** `3:31` · 10 w · 4.2 s  
तो जो तेज़ भागता है, वो धीरे बूढ़ा होता है?  
Caption: Toh jo tez bhaagta hai, woh *dheere boodha* hota hai?

**B** `3:36` · 31 w · 12.9 s  
बाहर से देखने वाले के हिसाब से, हाँ। पर रोज़ की स्पीड पर ये फ़र्क़ इतना छोटा है, कि आम घड़ी उसे पकड़ ही नहीं सकती। उसके लिए एटॉमिक क्लॉक चाहिए।  
Caption: Bahar se dekhne waale ke hisaab se, haan. Par roz ki speed pe farq itna chhota hai ki aam ghadi pakad hi nahi sakti. Chahiye *atomic clock*.

**A** `3:49` · 8 w · 3.3 s  
और किसी ने सच में ये नापा है?  
Caption: Aur kisi ne *sach mein* ye naapa hai?

**B** `3:53` · 16 w · 6.7 s  
नापा है। एक बार तो घड़ियों को हवाई जहाज़ में बिठाकर, दुनिया के चक्कर लगवाए गए।  
Caption: Naapa hai. Ek baar toh ghadiyon ko *hawai jahaz* mein bithaakar duniya ke chakkar lagwaaye gaye.

#### 2.6 · Soft CTA (about 22%, inside an open loop) · 4:01–4:14 (28 words, hold 1.0 s)

- [CHAR] Both face camera, wide two-shot. A small subscribe pill animates under them (no bell spam, no pointing arrows).

**A** `4:01` · 23 w · 9.6 s  
अच्छा सुनो, अगर अब तक मज़ा आ रहा है, तो ब्रह्मांड को सब्सक्राइब कर लो। हर वीक, एक बड़ा सवाल, कहानी की तरह।  
Caption: Accha suno: agar ab tak mazaa aa raha hai, toh *Brahmand* ko subscribe kar lo. Har week ek bada sawaal, *kahani ki tarah*.

**B** `4:11` · 5 w · 2.1 s  
तो चलो, सबूत देखते हैं।  
Caption: Toh chalo, *saboot* dekhte hain.

### 3. Saboot: hawai jahaz, ghadiyan aur muon (4:14–6:49)

#### 3.1 · October 1971: clocks on airliners · 4:16–4:39 (50 words, hold 1.0 s)

- [MG] Chapter card "Saboot" (2 s). Then year card in the history-mini-doc manner: paper-white full frame "October 1971", ghost of the next plate behind.
- [MG] Flat globe; two generic airliners (no airline livery) carry four small clock icons, one loop east, one loop west; a ground clock labelled "US Naval Observatory" waits.
- [CHAR] A talk; B point at the globe.

**B** `4:16` · 19 w · 7.9 s  
अक्टूबर, उन्नीस सौ इकहत्तर। दो वैज्ञानिक, हेफ़ेले और कीटिंग, चार एटॉमिक क्लॉक लेकर, आम यात्री विमानों में बैठ गए।  
Caption: *October 1971.* Do vaigyanik, *Hafele aur Keating*, chaar atomic clock lekar aam yatri vimaanon mein baith gaye.

**A** `4:25` · 3 w · 1.2 s  
बस घड़ियाँ घुमाने?  
Caption: Bas *ghadiyan ghumaane*?

**B** `4:26` · 28 w · 11.7 s  
हाँ। पहले पूरब की तरफ़, दुनिया का एक चक्कर। फिर पश्चिम की तरफ़, एक चक्कर। और ज़मीन पर, अमेरिका की नेवल ऑब्ज़र्वेटरी की घड़ियाँ इंतज़ार कर रही थीं।  
Caption: Haan. Pehle *poorab* ki taraf duniya ka ek chakkar, phir *pashchim* ki taraf. Zameen pe US Naval Observatory ki ghadiyan intezaar kar rahi thin.

#### 3.2 · The result · 4:39–5:31 (114 words, hold 2.0 s)

- [MG] Two big readouts: "EAST: −59 ns (±10)" in cool blue, "WEST: +273 ns (±7)" in the warm accent; small grey line under each "Einstein's prediction: −40 ±23 / +275 ±21". Earth's spin arrow appears (eastward) on "dharti khud bhi".
- [MG] "1 ns = 1/1,000,000,000 s" chip.
- [CHAR] A surprised on "peeche bhi aur aage bhi".

**A** `4:39` · 3 w · 1.2 s  
फिर? घड़ियाँ बदलीं?  
Caption: Phir? Ghadiyan *badlin*?

**B** `4:41` · 25 w · 10.4 s  
पूरब वाले सफ़र में, उड़ती घड़ियाँ लगभग उनसठ नैनोसेकंड पीछे रह गईं। और पश्चिम वाले सफ़र में, लगभग दो सौ तिहत्तर नैनोसेकंड आगे निकल गईं।  
Caption: Poorab waale safar mein ghadiyan lagbhag *59 nanosecond peeche*. Pashchim waale mein lagbhag *273 nanosecond aage*.

**A** `4:52` · 11 w · 4.6 s  
एक मिनट। पीछे भी, और आगे भी? ये तो उल्टा-पुल्टा है।  
Caption: Ek minute. *Peeche bhi aur aage bhi?* Ye toh ulta-pulta hai.

**B** `4:57` · 42 w · 17.5 s  
क्योंकि दो चीज़ें एक साथ काम कर रही थीं। स्पीड, जो घड़ी को धीमा करती है, और ऊँचाई, जिसकी बात अभी करेंगे। धरती ख़ुद भी पूरब की तरफ़ घूमती है, तो पूरब जाने वाला जहाज़, असल में ज़्यादा तेज़ चल रहा था।  
Caption: Kyunki do cheezein ek saath kaam kar rahi thin: *speed* aur *oonchaai*. Dharti khud bhi poorab ki taraf ghoomti hai, toh poorab jaane wala jahaz asal mein *zyada tez* tha.

**B** `5:14` · 11 w · 4.6 s  
और नतीजे, आइंस्टीन की थ्योरी से निकले अंदाज़ों के क़रीब बैठे।  
Caption: Aur nateeje Einstein ki theory ke *andaazon ke kareeb* baithe.

**A** `5:19` · 3 w · 1.2 s  
नैनोसेकंड मतलब कितना?  
Caption: *Nanosecond* matlab kitna?

**B** `5:21` · 19 w · 7.9 s  
एक सेकंड का, एक अरबवाँ हिस्सा। इतना छोटा फ़र्क़। पर इसने दिखा दिया, कि टाइम सच में खिंचता है।  
Caption: Ek second ka *ek arabvaan* hissa. Itna chhota farq. Par isne dikha diya ki time *sach mein khinchta* hai.

#### 3.3 · Muons: something over your head right now · 5:31–6:01 (65 words, hold 1.0 s)

- [AI] Illustration (labelled): "flat vector night sky over a sleeping Indian town, faint cosmic-ray streaks striking the top of the atmosphere and branching into thin glowing particle tracks that rain down, deep navy, one amber accent, calm, no text". Push-in from sky to rooftops.
- [CHAR] A confused (think) on "mithai"; B laughs, then talk.

**A** `5:31` · 10 w · 4.2 s  
ये तो घड़ियों की बात हुई। कुछ असली चीज़ भी?  
Caption: Ye toh ghadiyon ki baat hui. Kuch *asli cheez* bhi?

**B** `5:36` · 12 w · 5.0 s  
असली चीज़, अभी तुम्हारे सिर के ऊपर से गुज़र रही है। म्यूऑन।  
Caption: Asli cheez abhi tumhare *sir ke upar* se guzar rahi hai: *muon*.

**A** `5:41` · 6 w · 2.5 s  
म्यूऑन? ये कौन सी मिठाई है?  
Caption: Muon? Ye kaun si *mithai* hai?

**B** `5:44` · 37 w · 15.4 s  
एक बहुत छोटा कण। जब अंतरिक्ष से आने वाली कॉस्मिक किरणें, हमारे वायुमंडल के ऊपरी हिस्से से टकराती हैं, तो म्यूऑन बनते हैं। और ये बहुत जल्दी ख़त्म हो जाते हैं। औसतन, सिर्फ़ दो माइक्रोसेकंड के आसपास।  
Caption: Ek bahut chhota *kan*. Cosmic kirnein jab vaayumandal ke upari hisse se takraati hain, toh muon bante hain. Aur ye jaldi khatam: ausatan sirf *~2.2 microsecond*.

#### 3.4 · They should not reach us. They do. · 6:01–6:49 (108 words, hold 1.5 s)

- [MG] A muon icon falls from the top; a "no time dilation" ghost path fades out after "~660 m" (our arithmetic: c × 2.2 µs); the real path reaches the ground. Then a mountain silhouette "Echo Lake, 3,240 m" and a city "Denver, 1,616 m", counters on both, year chip "1940 · Rossi & Hall".
- [CHAR] A point up at the sky, then surprised.

**A** `6:01` · 8 w · 3.3 s  
दो माइक्रोसेकंड में, ये कितनी दूर जा पाएँगे?  
Caption: 2 microsecond mein ye *kitni door* ja paayenge?

**B** `6:04` · 21 w · 8.8 s  
लगभग लाइट की स्पीड से भी चलें, तो भी कोई साढ़े छह सौ मीटर। ज़मीन तक पहुँचने से बहुत पहले, ख़त्म।  
Caption: Lagbhag light ki speed se bhi chalein, toh bhi koi *660 metre*. Zameen se bahut pehle *khatam*.

**A** `6:14` · 12 w · 5.0 s  
पर तुमने कहा, अभी मेरे सिर के ऊपर से गुज़र रहे हैं।  
Caption: Par tumne kaha abhi *mere sir ke upar* se guzar rahe hain.

**B** `6:19` · 28 w · 11.7 s  
यही तो! वो ज़मीन तक पहुँचते हैं। क्योंकि हमारे हिसाब से, उनकी घड़ी धीमी चल रही है। उनके दो माइक्रोसेकंड, हमारे लिए कई गुना लंबे हो जाते हैं।  
Caption: Yahi toh! Woh zameen tak pahunchte hain, kyunki hamare hisaab se unki *ghadi dheemi* hai. Unke 2 microsecond hamare liye *kai guna lambe*.

**B** `6:31` · 39 w · 16.2 s  
उन्नीस सौ चालीस में, रॉसी और हॉल ने अमेरिका में एक पहाड़ पर, लगभग तीन हज़ार दो सौ मीटर ऊँचाई पर, और नीचे डेनवर शहर में, म्यूऑन गिने। नतीजा, मोटे तौर पर आइंस्टीन के फ़ॉर्मूले से मेल खाता था।  
Caption: *1940* mein Rossi aur Hall ne ek pahaad pe, lagbhag *3,240 m* upar, aur neeche *Denver* mein muon gine. Nateeja mote taur pe *Einstein ke formula* se mel khaata tha.

### 4. Gravity bhi time ko dheema karti hai (6:49–8:36)

#### 4.1 · 1915: gravity bends space and time · 6:51–7:15 (52 words, hold 1.2 s)

- [MG] Chapter card "Gravity aur time" (2 s). Then the classic rubber-sheet grid denting under a planet, with small clocks on the grid: clocks deep in the dent tick slowest. Year chip "1915".
- [CHAR] A think; B talk.

**B** `6:51` · 23 w · 9.6 s  
उन्नीस सौ पंद्रह में, आइंस्टीन एक क़दम और आगे गए। उनकी नई थ्योरी में, ग्रैविटी का मतलब है, स्पेस और टाइम का मुड़ना।  
Caption: *1915* mein Einstein ek kadam aur aage gaye. Nayi theory mein gravity ka matlab hai *space aur time ka mudna*.

**A** `7:01` · 10 w · 4.2 s  
स्पेस मुड़ता है, ये सुना है। टाइम कैसे मुड़ता है?  
Caption: Space mudta hai, suna hai. *Time kaise mudta* hai?

**B** `7:05` · 19 w · 7.9 s  
भारी चीज़ के पास, टाइम धीमा चलता है। धरती के जितना पास, घड़ी उतनी धीमी। जितना ऊपर, उतनी तेज़।  
Caption: Bhaari cheez ke paas time *dheema*. Dharti ke jitna paas, ghadi utni dheemi. Jitna upar, utni *tez*.

#### 4.2 · The top floor ages faster · 7:15–7:29 (28 words, hold 1.2 s)

- [MG] A tall generic Mumbai-style residential tower cross-section; a clock on the ground floor and one on the top floor; the top one gets a tiny "+" counter. Caption chip "bahut, bahut thoda".
- [CHAR] A wide-eyed, then sceptical (arms crossed); B nods.

**A** `7:15` · 18 w · 7.5 s  
मतलब, किसी ऊँची बिल्डिंग की आख़िरी मंज़िल पर रहने वाला, ग्राउंड फ़्लोर वाले से जल्दी बूढ़ा होता है?  
Caption: Matlab oonchi building ki *aakhri manzil* waala, ground floor waale se *jaldi boodha* hota hai?

**B** `7:23` · 6 w · 2.5 s  
हाँ। बहुत ही थोड़ा, पर हाँ।  
Caption: Haan. *Bahut hi thoda*, par haan.

**A** `7:26` · 4 w · 1.7 s  
मज़ाक कर रहे हो।  
Caption: *Mazaak* kar rahe ho.

#### 4.3 · NIST, 2010: one foot higher · 7:29–7:59 (65 words, hold 1.5 s)

- [MG] Lab bench (flat vector, generic): two clock boxes, one raised on a block "33 cm". Staircase graphic: a figure two steps up; counter "≈ 90 ns in 79 years" with the source chip "NIST, 2010".
- [CHAR] A laughs on "jhel lunga".

**B** `7:29` · 35 w · 14.6 s  
बिल्कुल नहीं। दो हज़ार दस में, अमेरिका की नेशनल लैब, निस्ट, ने दो एटॉमिक क्लॉक लीं, और एक को सिर्फ़ तैंतीस सेंटीमीटर ऊपर रखा। लगभग एक फ़ुट। और ऊपर वाली घड़ी, सच में तेज़ चली।  
Caption: Bilkul nahi. *2010* mein US ki lab *NIST* ne do atomic clock leen, ek ko sirf *33 cm* upar rakha. Lagbhag ek foot. Upar waali ghadi sach mein *tez* chali.

**A** `7:44` · 2 w · 0.8 s  
कितनी तेज़?  
Caption: *Kitni* tez?

**B** `7:45` · 23 w · 9.6 s  
निस्ट का हिसाब कहता है, सीढ़ी के दो क़दम ऊपर खड़े रहो, तो उनासी साल की ज़िंदगी में, लगभग नब्बे नैनोसेकंड ज़्यादा बूढ़े।  
Caption: NIST ka hisaab: seedhi ke *do kadam upar* raho, toh 79 saal ki zindagi mein lagbhag *90 nanosecond* zyada boodhe.

**A** `7:55` · 5 w · 2.1 s  
इतना तो मैं झेल लूँगा।  
Caption: Itna toh main *jhel loonga*.

#### 4.4 · 2022: one millimetre · 7:59–8:22 (51 words, hold 1.2 s)

- [MG] Zoom into a tiny glowing cloud of atoms, two thin layers "1 mm" apart; chip "JILA, Nature, 2022 · strontium atoms".
- [CHAR] A pinches fingers almost shut.

**B** `7:59` · 21 w · 8.8 s  
और दो हज़ार बाईस में, अमेरिका की एक और लैब ने, यही फ़र्क़ सिर्फ़ एक मिलीमीटर की ऊँचाई पर नाप लिया।  
Caption: Aur *2022* mein ek aur US lab ne yahi farq sirf *1 millimetre* ki oonchaai pe naap liya.

**A** `8:08` · 11 w · 4.6 s  
एक मिलीमीटर! मतलब, मेरा सिर, मेरे पैरों से ज़्यादा बूढ़ा है?  
Caption: 1 mm! Matlab *mera sir*, mere *pairon se zyada boodha* hai?

**B** `8:13` · 19 w · 7.9 s  
टेक्निकली, हाँ। हमारा अपना हिसाब कहता है, पौने दो मीटर के फ़र्क़ पर, पूरी ज़िंदगी में, कुछ सौ नैनोसेकंड।  
Caption: Technically, haan. Hamara apna hisaab: *1.7 m* ke farq pe, poori zindagi mein *kuch sau nanosecond*.

#### 4.5 · Bridge to the phone · 8:22–8:36 (29 words, hold 1.2 s)

- [CHAR] B leans in; A pats his pocket. Close on a phone icon in A's hand, a map pin pulsing.

**A** `8:22` · 5 w · 2.1 s  
चलो, फ़िक्र की बात नहीं।  
Caption: Chalo, *fikr* ki baat nahi.

**B** `8:25` · 24 w · 10.0 s  
तुम्हारे लिए नहीं। पर यही छोटा सा फ़र्क़, एक मशीन के लिए बहुत बड़ा है। और वो मशीन, रोज़ तुम्हारी जेब में रहती है।  
Caption: Tumhare liye nahi. Par yahi chhota farq ek *machine* ke liye bahut bada hai. Aur woh machine roz *tumhari jeb* mein rehti hai.

### 5. Aapka phone aur Einstein (8:36–10:27)

#### 5.1 · How GPS finds you · 8:38–9:01 (48 words, hold 1.0 s)

- [MG] Chapter card "Phone aur Einstein" (2 s). Earth with GPS orbits drawn as thin rings at "~20,200 km"; satellites trace two laps while a "1 din" clock turns once.
- [IMG] GPS satellite artwork from gps.gov (US Government work, public domain; credit "GPS.gov"; verify the image page).
- [CHAR] A holding the phone up; B point at the sky.

**A** `8:38` · 2 w · 0.8 s  
मेरा फ़ोन?  
Caption: Mera *phone*?

**B** `8:39` · 25 w · 10.4 s  
तुम्हारे फ़ोन का जीपीएस। जब तुम मैप खोलते हो, या कैब वाला तुम्हें ढूँढता है, फ़ोन आसमान में घूम रहे सैटेलाइट्स के सिग्नल सुनता है।  
Caption: Tumhare phone ka *GPS*. Jab map kholte ho ya cab waala tumhe dhoondhta hai, phone aasmaan ke *satellites* ke signal sunta hai.

**A** `8:50` · 4 w · 1.7 s  
सैटेलाइट कितनी दूर हैं?  
Caption: Satellite *kitni door* hain?

**B** `8:52` · 17 w · 7.1 s  
लगभग बीस हज़ार किलोमीटर ऊपर। और हर सैटेलाइट, दिन में दो बार धरती का चक्कर लगाता है।  
Caption: Lagbhag *20,000 km* upar. Aur har satellite din mein *do baar* dharti ka chakkar lagata hai.

#### 5.2 · Time is distance · 9:01–9:33 (72 words, hold 1.0 s)

- [MG] Signals as expanding rings from 4 satellites; each ring carries a timestamp; where they cross, a pin drops on a generic city map. Then a ring with a "+1 ns" error: the pin slides 30 cm (scale bar).
- [CHAR] A think; B talk with hands apart ("30 cm").

**B** `9:01` · 41 w · 17.1 s  
हर सैटेलाइट में एटॉमिक क्लॉक है। वो लगातार बताता है, मैं कहाँ हूँ, और ये सिग्नल कब निकला। सिग्नल लाइट की स्पीड से आता है, तो देरी से दूरी निकलती है। कई सैटेलाइट्स की दूरियाँ मिलाओ, और तुम्हारी लोकेशन मिल गई।  
Caption: Har satellite mein *atomic clock*. Woh batata hai: main kahan hoon, aur signal *kab* nikla. Deri se *doori* nikalti hai. Kai satellites milao, location mil gayi.

**A** `9:18` · 8 w · 3.3 s  
तो घड़ी में ज़रा सी गड़बड़ हुई, तो?  
Caption: Toh ghadi mein *zara si gadbad* hui toh?

**B** `9:22` · 23 w · 9.6 s  
तो दूरी गड़बड़। लाइट एक नैनोसेकंड में लगभग तीस सेंटीमीटर चलती है। इसलिए इन घड़ियों का टाइम, बीस-तीस नैनोसेकंड तक सही होना चाहिए।  
Caption: Toh doori gadbad. Light *1 nanosecond* mein lagbhag *30 cm* chalti hai. Isliye ghadiyan *20–30 ns* tak sahi honi chahiye.

#### 5.3 · Both Einsteins at once: 38 microseconds · 9:33–9:56 (47 words, hold 2.2 s)

- [MG] A balance scale: left pan "speed: −7 µs/day" (satellite at ~14,000 km/h), right pan "gravity: +45 µs/day"; the beam tips; the result "+38 µs / din" stamps in the warm accent and HOLDS (this is the Short #1 moment).
- [CHAR] A counting on fingers, then point "38!".

**A** `9:33` · 5 w · 2.1 s  
और अब, आइंस्टीन आते हैं।  
Caption: Aur ab *Einstein* aate hain.

**B** `9:35` · 36 w · 15.0 s  
दोनों रूपों में! सैटेलाइट लगभग चौदह हज़ार किलोमीटर प्रति घंटा भाग रहे हैं, इसलिए उनकी घड़ी रोज़ लगभग सात माइक्रोसेकंड धीमी। पर वो ऊपर हैं, धरती की ग्रैविटी से दूर, इसलिए रोज़ लगभग पैंतालीस माइक्रोसेकंड तेज़।  
Caption: Dono roop mein! Satellite *~14,000 km/h* bhaagte hain: ghadi roz *7 µs dheemi*. Par woh upar hain, gravity kam: roz *45 µs tez*.

**A** `9:50` · 6 w · 2.5 s  
पैंतालीस में से सात घटाओ... अड़तीस!  
Caption: 45 mein se 7 ghatao... *38!*

#### 5.4 · Ten kilometres a day · 9:56–10:27 (69 words, hold 1.5 s)

- [MG] The map pin drifts off the city, a trail growing "10 km… 20 km… 70 km" over a 7-day calendar flip. Then a wrench icon: "engineers correct it in advance". The pin snaps back to the right lane.
- [CHAR] A panics (surprised); B calm, point.

**B** `9:56` · 22 w · 9.2 s  
हर दिन, लगभग अड़तीस माइक्रोसेकंड आगे। अगर इसे ठीक न किया जाए, तो पोज़ीशन की ग़लती, रोज़ लगभग दस किलोमीटर बढ़ती जाएगी।  
Caption: Har din lagbhag *38 µs aage*. Theek na karo, toh position ki galti roz lagbhag *10 km* badhti jaayegi.

**A** `10:05` · 14 w · 5.8 s  
सात दिन में सत्तर किलोमीटर! कैब वाला मुझे दूसरे शहर में ढूँढ रहा होगा!  
Caption: Saat din mein *70 km!* Cab waala mujhe *doosre shehar* mein dhoondh raha hoga!

**B** `10:11` · 33 w · 13.8 s  
इसीलिए इंजीनियर ये फ़र्क़ पहले से जोड़कर चलते हैं। हर बार जब तुम्हारा मैप सही गली दिखाता है, उसमें उन्नीस सौ पाँच और उन्नीस सौ पंद्रह, दोनों थ्योरी काम कर रही होती हैं।  
Caption: Isiliye engineer ye farq *pehle se* jodkar chalte hain. Har baar jab map sahi gali dikhata hai, usmein *1905 aur 1915*, dono theory kaam kar rahi hoti hain.

### 6. Future ka ticket (10:27–13:32)

#### 6.1 · Yes, the future is reachable · 10:29–10:53 (52 words, hold 1.2 s)

- [MG] Chapter card "Future ka ticket" (2 s). A one-way ticket graphic "→ FUTURE" gets punched; two clocks, one in a rocket, one on Earth, Earth's clock spins faster.
- [CHAR] A eager (talk); B confident (point).

**A** `10:29` · 8 w · 3.3 s  
तो सीधी बात। भविष्य में जाना, मुमकिन है?  
Caption: Toh seedhi baat: *future mein jaana* mumkin hai?

**B** `10:33` · 40 w · 16.7 s  
हाँ। और ये साइंस की सबसे पक्की बातों में से एक है। तेज़ भागो, या भारी चीज़ के पास जाओ, तो तुम्हारा टाइम धीमा चलेगा, और बाहर की दुनिया आगे निकल जाएगी। जब लौटोगे, तो तुम उनके भविष्य में होगे।  
Caption: Haan. Aur ye science ki sabse *pakki* baaton mein se ek hai. Tez bhaago ya bhaari cheez ke paas jao: tumhara time dheema, duniya aage. Lautoge toh unke *future* mein hoge.

**A** `10:50` · 4 w · 1.7 s  
तो कोई गया है?  
Caption: Toh *koi gaya* hai?

#### 6.2 · The space station: a tiny trip · 10:53–11:24 (68 words, hold 1.5 s)

- [IMG] ISS photographed from a departing spacecraft (NASA, images.nasa.gov; NASA media guidelines, credit NASA). Stats chips: "~400 km upar", "~28,000 km/h", "16 chakkar / din".
- [MG] A calendar "6 mahine" and a stopwatch reading "≈ 0.0045 s" with the chip "hamara hisaab".
- [CHAR] A mimes applying face cream on "anti-ageing".

**B** `10:53` · 25 w · 10.4 s  
थोड़ा सा। इंटरनेशनल स्पेस स्टेशन, लगभग चार सौ किलोमीटर ऊपर, लगभग अट्ठाईस हज़ार किलोमीटर प्रति घंटा की स्पीड से घूमता है। दिन में सोलह चक्कर।  
Caption: Thoda sa. *International Space Station* lagbhag *400 km* upar, lagbhag *28,000 km/h* se ghoomta hai. Din mein *16 chakkar*.

**B** `11:04` · 30 w · 12.5 s  
वहाँ स्पीड वाला असर, ऊँचाई वाले असर से बड़ा है। हमारा हिसाब कहता है, छह महीने स्टेशन पर रहने वाला, लौटकर हमसे लगभग साढ़े चार मिलीसेकंड कम बूढ़ा होता है।  
Caption: Wahan speed waala asar oonchaai waale se bada hai. Hamara hisaab: *6 mahine* station pe rehne waala lagbhag *4.5 millisecond* kam boodha.

**A** `11:16` · 13 w · 5.4 s  
साढ़े चार मिलीसेकंड! ये तो किसी भी एंटी-एजिंग क्रीम से कम असर है।  
Caption: 4.5 millisecond! Ye toh kisi bhi *anti-ageing cream* se kam asar hai.

#### 6.3 · The fastest machine is still slow · 11:24–11:48 (53 words, hold 1.2 s)

- [IMG] Parker Solar Probe artwork (NASA/Johns Hopkins APL; NASA media guidelines; check the credit line on the item page). Chip: "24 Dec 2024 · ~692,000 km/h". Then a speed bar: Parker's sliver vs the full bar "c" (Parker < 1/1,500 of c).
- [CHAR] A surprised on "saat lakh"; B shrugs.

**B** `11:24` · 39 w · 16.2 s  
क्योंकि स्टेशन की स्पीड, लाइट के मुक़ाबले कुछ भी नहीं। अब तक की सबसे तेज़ इंसानी मशीन, नासा का पार्कर सोलर प्रोब, दिसंबर दो हज़ार चौबीस में, सूरज के पास से लगभग सात लाख किलोमीटर प्रति घंटा से गुज़रा।  
Caption: Kyunki station ki speed light ke aage kuch nahi. Ab tak ki sabse tez insaani machine, NASA ka *Parker Solar Probe*, Dec 2024 mein Suraj ke paas se lagbhag *7 lakh km/h* se guzra.

**A** `11:40` · 2 w · 0.8 s  
सात लाख!  
Caption: *7 lakh!*

**B** `11:41` · 12 w · 5.0 s  
फिर भी, लाइट की स्पीड के डेढ़ हज़ारवें हिस्से से भी कम।  
Caption: Phir bhi light ki speed ke *1,500ve hisse* se bhi kam.

#### 6.4 · Near light speed: the twins · 11:48–12:26 (85 words, hold 1.5 s)

- [MG] Rocket at "99.5% c": two calendars, ship "1 saal", Earth "10 saal" flipping. Then two twin silhouettes (A and an A-lookalike twin with grey hair): "+9 saal".
- [CHAR] A surprised, then mock-offended.

**A** `11:48` · 10 w · 4.2 s  
और अगर कोई सच में लाइट के पास पहुँच जाए?  
Caption: Aur agar koi sach mein *light ke paas* pahunch jaaye?

**B** `11:52` · 38 w · 15.8 s  
तब खेल बदलता है। मान लो, एक रॉकेट लाइट की निन्यानवे दशमलव पाँच प्रतिशत स्पीड से जाए। तो उसके अंदर की घड़ी, धरती की घड़ी से लगभग दस गुना धीमी। रॉकेट में एक साल, धरती पर दस साल।  
Caption: Tab khel badalta hai. Rocket light ki *99.5%* speed se jaaye, toh andar ki ghadi lagbhag *10 guna dheemi*. Rocket mein *1 saal*, dharti pe *10 saal*.

**A** `12:09` · 18 w · 7.5 s  
मतलब मैं जाऊँ, एक साल घूमूँ, लौटूँ, तो मेरा जुड़वाँ भाई, मुझसे नौ साल बड़ा हो चुका होगा?  
Caption: Matlab main jaaun, ek saal ghoomun, lautun, toh mera *judwaan bhai* mujhse *9 saal bada*?

**B** `12:17` · 19 w · 7.9 s  
बिल्कुल। इसे ट्विन पैराडॉक्स कहते हैं। पैराडॉक्स सिर्फ़ नाम का है, हिसाब पक्का है। मुश्किल बस इंजन की है।  
Caption: Bilkul. Ise *twin paradox* kehte hain. Paradox sirf naam ka, hisaab pakka. Mushkil bas *engine* ki hai.

#### 6.5 · The speed limit · 12:26–12:44 (37 words, hold 1.2 s)

- [MG] An energy bar that grows steeper and steeper as speed approaches the "c" wall; the rocket never touches the wall.
- [CHAR] A think; B talk.

**A** `12:26` · 5 w · 2.1 s  
क्यों? बड़ा इंजन बना लो।  
Caption: *Kyun?* Bada engine bana lo.

**B** `12:29` · 32 w · 13.3 s  
क्योंकि कोई भी चीज़, लाइट से तेज़ नहीं जा सकती। और लाइट के जितना पास जाओ, एनर्जी की ज़रूरत उतनी तेज़ी से बढ़ती है। आज हमारे पास, ऐसा कोई रॉकेट नहीं है।  
Caption: Kyunki koi bhi cheez *light se tez* nahi ja sakti. Aur light ke jitna paas jao, *energy* ki zaroorat utni tezi se badhti hai. Aaj aisa koi rocket *nahi* hai.

#### 6.6 · Interstellar · 12:44–13:08 (55 words, hold 1.2 s)

- [AI] Illustration (labelled), our own style, no film imagery or stills: "flat vector, a small spacecraft above a shallow-water planet near a vast black hole with a thin bright accretion ring, deep navy, one amber accent, calm, no text". Chip: "Film: Interstellar (2014) · science adviser Kip Thorne".
- [CHAR] A excited talk; B nods.

**A** `12:44` · 21 w · 8.8 s  
इंटरस्टेलर फ़िल्म में भी तो, ब्लैक होल के पास वाले एक प्लैनेट पर, थोड़ी देर रुके, और बाहर बरसों निकल गए।  
Caption: *Interstellar* mein bhi toh black hole ke paas waale planet pe thodi der ruke, aur bahar *barson* nikal gaye.

**B** `12:53` · 34 w · 14.2 s  
फ़िल्म में, जहाज़ पर इंतज़ार कर रहे साथी के लिए तेईस साल बीत गए। उसके साइंस सलाहकार किप थॉर्न को बाद में फ़िज़िक्स का नोबेल मिला। ड्रामा फ़िल्म का है, पर विचार आइंस्टीन का।  
Caption: Film mein jahaz pe intezaar kar rahe saathi ke liye *23 saal* beet gaye. Science adviser the *Kip Thorne*, jinhe baad mein *Physics ka Nobel* mila. Drama film ka, par idea *Einstein* ka.

#### 6.7 · Re-hook: the real question · 13:08–13:32 (49 words, hold 2.0 s)

- [MG] The "→ FUTURE" ticket flips to "← PAST", and the stamp reads "?". A door labelled "ateet" (past) creaks open onto darkness. Music drops to a low pad.
- [CHAR] A leans in, serious; B, quiet, think pose.

**A** `13:08` · 27 w · 11.2 s  
ठीक है, मान लिया। भविष्य का टिकट मिल सकता है। पर असली सवाल तो उल्टा है। क्या मैं पीछे जा सकता हूँ? कल में? सौ साल पहले?  
Caption: Theek hai, maan liya: *future* ka ticket mil sakta hai. Par asli sawaal ulta hai. Kya main *peeche* ja sakta hoon? Kal mein? *Sau saal pehle*?

**B** `13:20` · 22 w · 9.2 s  
यहीं से, साइंस का सबसे अजीब कमरा शुरू होता है। और इस कमरे में, अब तक किसी को पूरा रास्ता नहीं मिला।  
Caption: Yahin se science ka *sabse ajeeb kamra* shuru hota hai. Aur is kamre mein ab tak kisi ko *poora raasta* nahi mila.

### 7. Past mein wapas? (13:32–15:48)

#### 7.1 · Gödel's looping universe · 13:34–14:04 (68 words, hold 1.2 s)

- [MG] Chapter card "Past mein wapas?" (2 s). A spacetime diagram: a worldline that curves round and meets itself (closed loop), drawn as a glowing ribbon. Chip "Kurt Gödel, 1949 · maths, not a map".
- [CHAR] A traces a circle in the air; B think.

**B** `13:34` · 33 w · 13.8 s  
आइंस्टीन की ग्रैविटी वाली थ्योरी, कुछ अजीब हल भी देती है। उन्नीस सौ उनचास में गणितज्ञ कर्ट गोडेल ने एक मॉडल-ब्रह्मांड लिखा, जिसमें कुछ रास्ते घूमकर, अपने ही अतीत में लौट आते हैं।  
Caption: Einstein ki gravity theory kuch *ajeeb hal* bhi deti hai. *1949* mein ganitagya *Kurt Gödel* ne ek model-brahmand likha jismein kuch raaste ghoomkar *apne hi ateet* mein laut aate hain.

**A** `13:48` · 7 w · 2.9 s  
अपने ही अतीत में? गोल चक्कर जैसा?  
Caption: Apne hi ateet mein? *Gol chakkar* jaisa?

**B** `13:51` · 28 w · 11.7 s  
हाँ। साइंटिस्ट इन्हें क्लोज़्ड टाइमलाइक कर्व कहते हैं। पर गोडेल का मॉडल गणित का एक उदाहरण था, जो दिखाता है कि थ्योरी किस चीज़ की इजाज़त देती है।  
Caption: Haan. Inhe kehte hain *closed timelike curve*. Par Gödel ka model ganit ka *udaharan* tha: theory kis cheez ki *ijaazat* deti hai.

#### 7.2 · Wormholes: a very big "if" · 14:04–14:43 (86 words, hold 1.5 s)

- [MG] Two funnel mouths joined by a tunnel through a folded sheet of space. One mouth takes a fast round trip (clock on it lags). A giant "AGAR" (IF) in the warm accent leans on the tunnel. Chip: "Morris, Thorne, Yurtsever · 1988".
- [CHAR] A eager point ("bana lo!"); B raises a hand, think.

**A** `14:04` · 5 w · 2.1 s  
और वर्महोल? फ़िल्मों वाली सुरंग?  
Caption: Aur *wormhole*? Filmon waali *surang*?

**B** `14:07` · 44 w · 18.3 s  
उन्नीस सौ अट्ठासी में, किप थॉर्न और उनके दो साथियों ने एक पेपर लिखा। तर्क था: अगर कोई बहुत आगे की सभ्यता, अंतरिक्ष में एक वर्महोल बना ले, और उसे खुला रख सके, तो उस वर्महोल को टाइम मशीन में बदला जा सकता है।  
Caption: *1988* mein Kip Thorne aur do saathiyon ka paper: *agar* koi bahut aage ki sabhyata wormhole bana le aur use khula rakh sake, toh use *time machine* mein badla ja sakta hai.

**A** `14:25` · 3 w · 1.2 s  
तो बना लो!  
Caption: Toh *bana lo!*

**B** `14:27` · 34 w · 14.2 s  
वो अगर बहुत बड़ा है। उसी पेपर ने माना, कि वर्महोल बन सकता है या नहीं, ये बहुत गहरे सवालों पर टिका है, जो आज भी ठीक से समझे नहीं गए। जैसे, क्वांटम ग्रैविटी।  
Caption: Woh *agar* bahut bada hai. Usi paper ne maana: ye *gehre, adhoore samjhe* sawaalon pe tika hai. Jaise *quantum gravity*.

#### 7.3 · The grandfather paradox · 14:43–15:11 (60 words, hold 1.5 s)

- [MG] A sepia wedding photo (illustrated, fictional couple) on a wall; A's silhouette steps in through a time door; on "toh tum paida hi nahi hoge", A's own outline starts flickering out, then a loop arrow chases its tail.
- [CHAR] A think, head spinning (small orbit lines around the head); B calm.

**A** `14:43` · 17 w · 7.1 s  
अच्छा मान लो, मशीन बन गई। मैं पीछे गया, और अपने दादाजी की शादी रुकवा दी। तो?  
Caption: Accha maan lo machine ban gayi. Main peeche gaya aur *dadaji ki shaadi* rukwa di. Toh?

**B** `14:50` · 15 w · 6.2 s  
तो तुम पैदा ही नहीं होगे। और अगर पैदा नहीं हुए, तो पीछे गया कौन?  
Caption: Toh tum *paida hi nahi* hoge. Aur paida nahi hue, toh peeche *gaya kaun*?

**A** `14:57` · 6 w · 2.5 s  
मेरा दिमाग़, गोल-गोल घूम रहा है।  
Caption: Mera dimaag *gol-gol* ghoom raha hai.

**B** `15:00` · 22 w · 9.2 s  
इसे ग्रैंडफ़ादर पैराडॉक्स कहते हैं। पीछे जाने के ख़िलाफ़, सबसे मशहूर दलील। फ़िलॉसफ़र और फ़िज़िसिस्ट, इस पर आज भी बहस करते हैं।  
Caption: Ise *grandfather paradox* kehte hain: peeche jaane ke khilaaf sabse mashhoor daleel. Philosopher aur physicist aaj bhi *bahas* karte hain.

#### 7.4 · Hawking's "time police" · 15:11–15:48 (84 words, hold 1.5 s)

- [MG] A tongue-in-cheek badge "CHRONOLOGY PROTECTION AGENCY" stamps onto a time-machine blueprint; then the word "CONJECTURE" with its meaning "soch-samjha andaaza, saboot nahi". Chip: "Hawking, 1992".
- [CHAR] A laughs ("time ki police!"); B smiles, then serious for the honest line.

**B** `15:11` · 42 w · 17.5 s  
स्टीफ़न हॉकिंग का अंदाज़ा था, कि क़ुदरत ख़ुद ऐसी टाइम मशीन बनने नहीं देगी। उन्नीस सौ बानवे में उन्होंने इसे नाम दिया, क्रोनोलॉजी प्रोटेक्शन कंजेक्चर। उनके मज़ाकिया शब्दों में, जैसे कोई एजेंसी है, जो ब्रह्मांड को इतिहासकारों के लिए सुरक्षित रखती है।  
Caption: Hawking ka andaaza tha ki *kudrat khud* aisi machine banne nahi degi. *1992*: "Chronology Protection Conjecture". Unke mazaakiya shabdon mein, ek *agency* jo brahmand ko *itihaaskaaron* ke liye surakshit rakhti hai.

**A** `15:29` · 3 w · 1.2 s  
टाइम की पुलिस!  
Caption: *Time ki police!*

**B** `15:30` · 39 w · 16.2 s  
पर याद रखना, ये एक कंजेक्चर है। सोचा-समझा अंदाज़ा, सबूत नहीं। सच ये है, कि पीछे जाना मुमकिन है या नहीं, आज साइंस नहीं जानती। जवाब शायद तब मिलेगा, जब हम ग्रैविटी और क्वांटम को, एक साथ समझ लेंगे।  
Caption: Par yaad rakhna: ye *conjecture* hai, andaaza, saboot nahi. Sach ye hai ki peeche jaana mumkin hai ya nahi, *aaj science nahi jaanti*. Jawaab shayad tab, jab *gravity aur quantum* ek saath samjhenge.

### 8. Aap roz ateet dekhte ho (15:48–17:54)

#### 8.1 · Seeing is time travel · 15:50–16:18 (59 words, hold 1.2 s)

- [MG] Chapter card "Aap roz ateet dekhte ho" (2 s). A photon leaves the Sun, a timer runs "8 min 18 s" as it crosses to Earth.
- [IMG] The Sun from NASA's Solar Dynamics Observatory (NASA/SDO; NASA media guidelines; credit NASA/SDO).
- [CHAR] A deflated (think); B gentle point.

**A** `15:50` · 9 w · 3.8 s  
तो कुल मिलाकर, पीछे जाने का कोई रास्ता नहीं?  
Caption: Toh kul milaakar, peeche jaane ka *koi raasta nahi*?

**B** `15:54` · 18 w · 7.5 s  
जाने का, पता नहीं। पर देखने का एक रास्ता है। और वो तुम हर रोज़ इस्तेमाल करते हो।  
Caption: Jaane ka, *pata nahi*. Par *dekhne* ka ek raasta hai, aur woh tum roz istemaal karte ho.

**A** `16:02` · 1 w · 0.4 s  
कैसे?  
Caption: *Kaise?*

**B** `16:03` · 31 w · 12.9 s  
लाइट को सफ़र में टाइम लगता है। सूरज की रोशनी, हम तक लगभग सवा आठ मिनट में पहुँचती है। मतलब, जो सूरज तुम देखते हो, वो सवा आठ मिनट पुराना है।  
Caption: Light ko safar mein time lagta hai. Suraj ki roshni humtak lagbhag *8.3 minute* mein aati hai. Jo Suraj tum dekhte ho, woh *8 minute purana* hai.

#### 8.2 · Andromeda: 2.5 million years ago · 16:18–16:53 (76 words, hold 2.0 s)

- [IMG] Andromeda galaxy (M31), Hubble/NASA mosaic on science.nasa.gov (NASA, ESA and the PHAT team; check the exact credit line and licence on the item page; ESA/Hubble versions are CC BY 4.0 with credit). Then a naked-eye simulation: a faint smudge in a dark-sky photo-style illustration.
- [MG] Timeline rewinding 2,500,000 years to a stone-tool icon; chip "NASA: light left when our earliest ancestors figured out stone tools".
- [CHAR] A surprised, then a slow smile.

**B** `16:18` · 27 w · 11.2 s  
और किसी साफ़, अंधेरी जगह से, रात में एंड्रोमेडा गैलेक्सी एक धुंधले धब्बे जैसी, बिना दूरबीन के दिख सकती है। वो लगभग पच्चीस लाख प्रकाश-वर्ष दूर है।  
Caption: Saaf, andheri jagah se raat mein *Andromeda galaxy* ek dhundhle dhabbe jaisi *bina doorbeen* dikh sakti hai. Woh lagbhag *25 lakh prakash-varsh* door hai.

**A** `16:29` · 3 w · 1.2 s  
तो उसकी रोशनी...  
Caption: Toh uski roshni...

**B** `16:31` · 23 w · 9.6 s  
पच्चीस लाख साल पहले निकली थी। नासा के शब्दों में, तब, जब हमारे सबसे पुराने पूर्वज, पत्थर के औज़ार बनाना सीख रहे थे।  
Caption: *25 lakh saal* pehle nikli thi. NASA ke shabdon mein, tab jab hamare sabse puraane poorvaj *patthar ke auzaar* banana seekh rahe the.

**A** `16:41` · 7 w · 2.9 s  
मतलब आसमान, एक पुराना फ़ोटो एल्बम है।  
Caption: Matlab aasmaan ek *purana photo album* hai.

**B** `16:44` · 16 w · 6.7 s  
हाँ। हर तारा, किसी और साल की तस्वीर। हम सब, हर रात, अतीत को देखते हैं।  
Caption: Haan. Har taara kisi aur saal ki tasveer. Hum sab har raat *ateet ko dekhte* hain.

#### 8.3 · Back to the party (loop) · 16:53–17:13 (41 words, hold 1.5 s)

- [AI] The cold-open party room again, same prompt, now at dusk; the banner sags slightly; the clock on the wall reads late. Quote card (Hawking, 2012): "I sat there a long time, but no one came." in English with a Hindi line under it.
- [CHAR] A deadpan on the "invitation late" joke; B laughs.

**A** `16:53` · 4 w · 1.7 s  
और हॉकिंग की पार्टी?  
Caption: Aur *Hawking ki party*?

**B** `16:55` · 28 w · 11.7 s  
दो हज़ार बारह में उन्होंने बताया, मैं बहुत देर बैठा रहा, पर कोई नहीं आया। उनके लिए, ये एक मज़ाकिया सबूत था, कि भविष्य से कोई नहीं आता।  
Caption: *2012* mein unhone bataya: "Main bahut der baitha raha, par *koi nahi aaya*." Unke liye ye ek *mazaakiya saboot* tha ki future se koi nahi aata.

**A** `17:07` · 9 w · 3.8 s  
या फिर, भविष्य वालों को इनविटेशन देर से मिला।  
Caption: Ya phir future waalon ko *invitation der se* mila.

#### 8.4 · Outro: ask, next episode, end screen · 17:13–17:54 (62 words, hold 15.0 s)

- [CHAR] Both to camera, wide two-shot; B gestures to a comment-bubble graphic.
- [MG] Next-episode card: "Agar Suraj 1 second ke liye gayab ho jaye?" with a Sun that blinks out. Then YouTube end screen (subscribe + 1 video slot) for the 15 s hold, with calm music; the party balloons drift across the end screen so the loop to frame 0 feels natural.

**B** `17:13` · 25 w · 10.4 s  
हो सकता है! तो सवाल तुमसे। अगर तुम भविष्य से ये वीडियो देख रहे हो, तो कमेंट में बता देना, वहाँ क्या चल रहा है।  
Caption: Ho sakta hai! Toh sawaal tumse: agar tum *future se* ye video dekh rahe ho, toh *comment* mein bata dena, wahan kya chal raha hai.

**A** `17:23` · 13 w · 5.4 s  
और अगर आज से देख रहे हो, तो अगली बार का सवाल सुनो।  
Caption: Aur agar *aaj* se dekh rahe ho, toh *agli baar* ka sawaal suno.

**B** `17:29` · 24 w · 10.0 s  
अगर सूरज एक सेकंड के लिए ग़ायब हो जाए, तो क्या होगा? जवाब, उन्हीं सवा आठ मिनट में छुपा है। मिलते हैं, ब्रह्मांड में।  
Caption: Agar *Suraj 1 second* ke liye gayab ho jaaye, toh kya hoga? Jawaab unhi *8 minute* mein chhupa hai. Milte hain, *Brahmand* mein.


## 7. Shorts cut points

Each Short stands alone (its own hook in the first 2 s, no "as I said"), 30 to 60 s, characters talking. The first one is written out in full as `ep01-short-pilot.md`.

| # | From | Hook (spoken, frame 0) | Payoff | Length |
|---|---|---|---|---|
| 1 | 5.3–5.4 (9:33–10:29), GPS | B: आइंस्टीन की थ्योरी के बिना, तुम्हारा मैप हर दिन लगभग दस किलोमीटर और ग़लत होता जाता। · *Einstein ki theory ke bina tumhara map har din lagbhag 10 km aur galat hota jaata.* | −7 + 45 = +38 µs a day; engineers correct it in advance | 59 s (written: pilot) |
| 2 | 4.3–4.4 (7:29–8:22), head vs feet | A: मेरा सिर, मेरे पैरों से ज़्यादा बूढ़ा है? B: टेक्निकली, हाँ। · *Mera sir mere pairon se zyada boodha hai? Technically, haan.* | NIST's 33 cm clocks (90 ns in 79 years), then 1 mm in 2022 | about 45 s |
| 3 | 1.1 + 8.3 (0:00–0:27 and 16:53–17:13), Hawking's party | B: हॉकिंग ने पार्टी रखी, और इनविटेशन पार्टी के बाद भेजा। · *Hawking ne party rakhi, aur invitation party ke baad bheja.* | Nobody came; "Main bahut der baitha raha"; A's "invitation der se mila" button; comment ask "future se ho toh batao" | about 40 s |
| 4 | 3.1–3.2 (4:16–5:31), clocks around the world | B: उन्नीस सौ इकहत्तर में, चार घड़ियाँ हवाई जहाज़ से दुनिया घूमकर आईं, और उनका टाइम बदल चुका था। · *1971 mein chaar ghadiyan hawai jahaz se duniya ghoomkar aayin, aur unka time badal chuka tha.* | East −59 ns, west +273 ns, close to Einstein's numbers | about 55 s |
| 5 | 8.2 (16:18–16:53), Andromeda | B: किसी अंधेरी जगह से, आज रात तुम पच्चीस लाख साल पुरानी रोशनी देख सकते हो। · *Kisi andheri jagah se, aaj raat tum 25 lakh saal purani roshni dekh sakte ho.* | NASA: the light left when our earliest ancestors figured out stone tools; "aasmaan ek purana photo album hai" | about 35 s |

Spare: the muons (3.3–3.4, "abhi tumhare sir ke upar se kuch guzar raha hai").

## 8. YouTube description

```
Time travel sach mein possible hai? Ek tarah ka time travel saabit ho chuka hai: hawai jahaz mein, lab mein, aur aapke phone ke GPS mein bhi. Past mein jaana? Wahan imaandaar jawaab hai: science abhi nahi jaanti. Brahmand ki pehli kahani, do characters ke saath.

CHAPTERS
0:00 Cold open: ek party jismein koi nahi aaya
0:58 Time sabke liye ek jaisa nahi
4:14 Saboot: hawai jahaz, ghadiyan aur muon
6:49 Gravity bhi time ko dheema karti hai
8:36 Aapka phone aur Einstein
10:27 Future ka ticket
13:32 Past mein wapas?
15:48 Aap roz ateet dekhte ho

SOURCES (sab links humne padhe hain)
- Hawking's time traveller party (28 June 2009): https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party
- Hawking quotes, Seattle Science Festival 2012 (reported): https://www.sciencealert.com/stephen-hawking-s-memorial-service-is-open-to-time-travellers
- Speed of light (exact value), NIST: https://physics.nist.gov/cgi-bin/cuu/Value?c
- A very brief history of relativity, Physics World: https://physicsworld.com/a/a-very-brief-history-of-relativity/
- Newton on absolute time, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/newton-stm/
- Hafele–Keating experiment (1971), HyperPhysics: https://hyperphysics.gsu.edu/hbase/Relativ/airtim.html
- Rossi–Hall muon experiment (1940): https://en.wikipedia.org/wiki/Rossi%E2%80%93Hall_experiment
- NIST 2010, clocks 33 cm apart: https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale
- JILA 2022, time dilation over 1 mm: https://www.nist.gov/node/1693351
- GPS and relativity, Ohio State University (R. Pogge): https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html
- GPS space segment, GPS.gov: https://www.gps.gov/space-segment
- International Space Station facts, NASA: https://www.nasa.gov/international-space-station/space-station-facts-and-figures/
- Parker Solar Probe's record pass, NASA: https://science.nasa.gov/science-research/heliophysics/nasas-parker-solar-probe-makes-history-with-closest-pass-to-sun/
- Special relativity: https://en.wikipedia.org/wiki/Special_relativity
- Kip Thorne and Interstellar, Caltech: https://www.caltech.edu/about/news/barish-and-thorne-awarded-nobel-prize-physics-52463
- Wormholes, time machines and the weak energy condition (1988), Caltech: https://authors.library.caltech.edu/records/m644f-tbz27
- Time travel, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/time-travel/
- Chronology protection conjecture: https://en.wikipedia.org/wiki/Chronology_protection_conjecture
- What is a light-year? NASA Space Place: https://spaceplace.nasa.gov/light-year/en/
- Andromeda, NASA Night Sky Network: https://science.nasa.gov/solar-system/skywatching/night-sky-network/catch-andromeda-rising/
"Hamara hisaab" wale numbers (ISS, sir-pair, 660 m, 99.5% c) humne khud calculate kiye hain; formula pinned comment mein.

CREDITS
Images: NASA, GPS.gov (US Government); Andromeda: NASA, ESA and the PHAT team [check credit line]. NASA does not endorse this channel.
Characters, animation and script: Brahmand. Voices are AI-generated (no real person's voice). Some backgrounds are illustrations made with AI tools and are labelled on screen.

#TimeTravel #Einstein #Hindi #Science #Brahmand
```

(Title and description to be checked against the bio and hashtag rules in T11's `launch/SETUP.md`.)

## 9. Pinned comment

```
Ek sawaal: agar aapko ticket mile, rocket mein 1 saal, dharti par 10 saal beet jaayenge. Jaoge? Haan ya na, aur kyun? 👇

Hamare apne hisaab (formula ke saath):
- ISS pe 6 mahine: speed se v²/2c² minus oonchaai se gh/c², lagbhag 2.85 × 10⁻¹⁰ × 6 mahine = ~4.5 ms
- Sir vs pair (1.7 m), 79 saal: g·h/c² × time = ~460 ns (NIST ka 33 cm = 90 ns, wahi formula)
- Muon bina time dilation: 299,792 km/s × 2.2 µs = ~660 m
- 99.5% light speed: 1/√(1 − 0.995²) = ~10 guna
Galti dikhe toh batao, hum sudhaarenge.
```

## 10. Production notes

- **Real people:** Hawking, Einstein, Kip Thorne appear only as real public-domain or NASA photos with credit, or as names on cards. Never an AI likeness or an AI voice for them; the Hawking 2012 quote appears as a text card in his English words with a Hindi line under it, said by B as reported speech.
- **AI scenes** (1.1, 3.3, 6.6, 8.3) are flat vector illustrations, not photoreal, labelled "illustration". No YouTube altered-content label needed for stylised animation (science-tech.md, policy section); tick it if any scene ever looks real.
- **Interstellar:** our own illustration, never film stills or the film's black-hole render.
- **No logos:** generic train (no Indian Railways logo), generic airliners, generic map UI (no Google Maps UI), no NASA insignia.
- **Voice:** Kokoro for the animatic and Shorts; Sarvam Bulbul test for the long episode (CHANNEL.md §7). After TTS, run the listen-check (Whisper character error rate per line) and re-voice any line above 15%, and any line whose pitch jumps more than 4 semitones from its neighbours (BitSense learnings).
- **Lip sync:** each line belongs to exactly one character, so the per-character tracks in `make_voices.py` work unchanged.

## 11. FACT CHECK

Status key: **read** = we opened the page on 26 Oct 2026 and it states the claim · **read (secondary)** = opened, but it is an encyclopedia or news page reporting a primary source · **our arithmetic** = calculated by us, inputs and formula given · **not opened** = cited but not opened.

| ID | Claim | Beat | Source | Status |
|---|---|---|---|---|
| F1 | Hawking held a party for time travellers on 28 June 2009 at Gonville and Caius College, Cambridge, and sent the invitations only after it | 1.1, 8.3 | https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party | read (secondary; cites The Daily Telegraph and Live Science) |
| F2 | Champagne, balloons and nibbles were laid out | 1.1 | https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party | read (secondary) |
| F3 | Hawking called it "experimental evidence that time travel is not possible" | 1.1 ("experiment"), 8.3 | https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party | read (secondary; cites BBC News and Ars Technica) |
| F4 | Hawking, 2012 Seattle Science Festival: "I gave a party for time-travellers, but I didn't send out the invitations until after the party" and "I sat there a long time, but no one came" | 8.3 | https://www.sciencealert.com/stephen-hawking-s-memorial-service-is-open-to-time-travellers | read (secondary, reported quote) |
| F5 | Newton's picture: "Absolute, true, and mathematical time, from its own nature, passes equably without relation to anything external" | 2.1 | https://plato.stanford.edu/entries/newton-stm/ | read |
| F6 | In 1905 Einstein published the paper "On the Electrodynamics of Moving Bodies" (special relativity) | 2.1, 2.2 | https://en.wikipedia.org/wiki/Special_relativity ; https://physicsworld.com/a/a-very-brief-history-of-relativity/ | read |
| F7 | "The speed of light in vacuum is the same for all observers, regardless of the motion of light source or observer" | 2.2, 2.3 | https://en.wikipedia.org/wiki/Special_relativity | read (secondary) |
| F8 | c = 299,792,458 m/s, exact ("about 3 lakh km per second") | 2.2 | https://physics.nist.gov/cgi-bin/cuu/Value?c | read |
| F9 | Light goes round the Earth about 7.5 times in one second | 2.2 | Earth equatorial radius 6,378.137 km: https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html | our arithmetic: 2π × 6,378.137 = 40,075 km; 299,792 ÷ 40,075 = 7.48 |
| F10 | Moving clocks tick slower for an outside observer (time dilation); the light clock shows why; it applies to every process, including ageing | 2.4, 2.5 | https://en.wikipedia.org/wiki/Special_relativity | read (secondary); light-clock picture is the standard textbook derivation, not quoted from the page |
| F11 | At everyday speeds the effect is too small for ordinary clocks; atomic clocks are needed | 2.5 | NIST 2010 page (speeds of "several meters per second" needed atomic clocks): https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale | read |
| F12 | October 1971: Hafele and Keating flew four cesium-beam atomic clocks round the world twice on commercial jet flights, eastward then westward, compared with the US Naval Observatory time scale | 3.1 | https://hyperphysics.gsu.edu/hbase/Relativ/airtim.html ; https://en.wikipedia.org/wiki/Hafele%E2%80%93Keating_experiment | read |
| F13 | Measured: eastward −59 ± 10 ns, westward +273 ± 7 ns; predicted −40 ± 23 ns and +275 ± 21 ns; published in Science, 1972 | 3.2 | same as F12 | read |
| F14 | The east/west difference comes from speed and height together, with Earth's own eastward spin making the eastbound plane faster in the non-rotating frame | 3.2 | https://hyperphysics.gsu.edu/hbase/Relativ/airtim.html | read (numbers); the explanation is standard physics, simplified, not quoted from the page |
| F15 | 1 nanosecond = one billionth (ek arabvaan hissa) of a second | 3.2 | SI prefix nano = 10⁻⁹ | verified (definition) |
| F16 | Muons are made when cosmic rays hit the upper atmosphere; mean lifetime about 2.2 µs | 3.3 | https://en.wikipedia.org/wiki/Rossi%E2%80%93Hall_experiment | read (secondary) |
| F17 | Without time dilation a muon at nearly light speed would travel only about 660 m | 3.4 | inputs F8 and F16 | our arithmetic: 299,792,458 m/s × 2.2 × 10⁻⁶ s = 659.5 m |
| F18 | 1940: Rossi and Hall counted muons at Echo Lake (3,240 m) and Denver (1,616 m); speeds above 0.99 c; results confirmed time dilation "in a qualitative manner" | 3.4 | https://en.wikipedia.org/wiki/Rossi%E2%80%93Hall_experiment | read (secondary) |
| F19 | 1915: general relativity, gravity as a curvature of space-time (field equations presented in November 1915) | 4.1 | https://physicsworld.com/a/a-very-brief-history-of-relativity/ | read |
| F20 | Clocks run faster higher up; NIST (2010) measured it with two aluminium-ion clocks 33 cm (about 1 foot) apart | 4.1–4.3 | https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale | read |
| F21 | "You age faster when you stand a couple of steps higher on a staircase": about 90 billionths of a second over a 79-year lifetime | 4.3 | same as F20 | read |
| F22 | 2022: JILA measured gravitational time dilation across about 1 mm in a cloud of strontium atoms (Nature, 17 Feb 2022 issue) | 4.4 | https://www.nist.gov/node/1693351 | read |
| F23 | Head (1.7 m above the feet) ages a few hundred nanoseconds more over a lifetime | 4.4 | g = 9.81 m/s², h = 1.7 m, 79 years | our arithmetic: g·h/c² × 79 yr = 463 ns; same formula gives 89.8 ns for 33 cm, matching NIST's 90 ns (F21) |
| F24 | GPS satellites orbit at about 20,200 km and circle the Earth twice a day | 5.1 | https://www.gps.gov/space-segment | read |
| F25 | Each GPS satellite carries an atomic clock; a receiver times signals from several satellites (at least 4 always visible, usually 6 to 12 used) and computes its position | 5.2 | https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html | read |
| F26 | GPS clocks must be known to 20 to 30 ns | 5.2 | same as F25 | read |
| F27 | Light travels about 30 cm in 1 ns and about 300 m in 1 µs | 5.2, Short | F8 | our arithmetic: 299,792,458 × 10⁻⁹ = 0.30 m; × 10⁻⁶ = 300 m |
| F28 | Satellites move at about 14,000 km/h: clocks fall behind about 7 µs a day (special relativity) but run ahead about 45 µs a day (general relativity); net about +38 µs a day | 5.3 | same as F25 | read |
| F29 | Uncorrected, position errors would grow by about 10 km each day | 5.4 | same as F25 | read |
| F30 | "A week = 70 km" | 5.4 | F29 × 7 | our arithmetic |
| F31 | Engineers correct it in advance (onboard clocks designed to tick at a slower frequency before launch; receivers apply the rest) | 5.4, Short | same as F25 | read |
| F32 | Going to the future by moving fast or staying near mass is established physics | 6.1 | F12–F22 (all read) | verified by the experiments above |
| F33 | ISS: about 17,500 mph (≈28,000 km/h), average altitude about 250 miles (≈400 km), 16 orbits a day | 6.2 | https://www.nasa.gov/international-space-station/space-station-facts-and-figures/ ; https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-the-international-space-station-grades-5-8/ | read (km conversions ours) |
| F34 | On the ISS the speed effect beats the height effect; 6 months there = about 4.5 ms less ageing | 6.2 | v = 7.66 km/s, h = 400 km, GM = 3.986 × 10¹⁴ m³/s² | our arithmetic: v²/2c² = 3.26 × 10⁻¹⁰ minus GM(1/R − 1/(R+h))/c² = 0.41 × 10⁻¹⁰ → 2.85 × 10⁻¹⁰ × 182.5 days = 4.5 ms (4.7 ms at 7.82 km/s) |
| F35 | Parker Solar Probe, 24 Dec 2024: about 430,000 mph, "faster than any human-made object has ever moved" | 6.3 | https://science.nasa.gov/science-research/heliophysics/nasas-parker-solar-probe-makes-history-with-closest-pass-to-sun/ | read |
| F36 | That is about 7 lakh km/h and less than 1/1,500 of light speed | 6.3 | F35, F8 | our arithmetic: 430,000 × 1.609 = 692,000 km/h = 192 km/s = 0.064% of c (1/1,560) |
| F37 | At 99.5% of light speed a clock runs about 10 times slower: 1 year on board = about 10 years on Earth; a twin comes back 9 years younger | 6.4 | Lorentz factor | our arithmetic: 1/√(1 − 0.995²) = 10.01 (acceleration phases ignored) |
| F38 | Twin paradox: the travelling twin returns to an Earth that has aged more | 6.4 | https://en.wikipedia.org/wiki/Special_relativity | read (secondary) |
| F39 | No material object can travel faster than light in vacuum | 6.5 | https://en.wikipedia.org/wiki/Special_relativity | read (secondary) |
| F40 | The energy needed rises ever more steeply near light speed | 6.5 | E = γmc², γ → ∞ as v → c | verified (standard formula; not quoted from a page we opened) |
| F41 | Interstellar (2014): Kip Thorne was executive producer and science adviser; he shared the 2017 Nobel Prize in Physics | 6.6 | https://www.caltech.edu/about/news/barish-and-thorne-awarded-nobel-prize-physics-52463 | read |
| F42 | In the film, 23 years pass on the Endurance while the crew is on the planet near the black hole | 6.6 | https://en.wikipedia.org/wiki/Interstellar_(film) | read (secondary; film plot) |
| F43 | Gödel presented models of general relativity that contain closed timelike curves (1949) | 7.1 | https://plato.stanford.edu/entries/time-travel/ | read (SEP section 4.1 and bibliography: Gödel 1949a, Reviews of Modern Physics 21: 447–450) |
| F44 | Morris, Thorne and Yurtsever (PRL 61, 1446, 26 Sep 1988): if a civilization can create and maintain a wormhole it can be turned into a time machine; whether wormholes can exist rests on "deep, ill-understood issues" including quantum gravity | 7.2 | https://authors.library.caltech.edu/records/m644f-tbz27 | read |
| F45 | The grandfather paradox is the most important objection to backward time travel; still debated | 7.3 | https://plato.stanford.edu/entries/time-travel/ | read |
| F46 | Hawking (1992) proposed the chronology protection conjecture: physics prevents closed timelike curves, "makes the universe safe for historians"; it is unresolved whether quantum gravity prevents time machines | 7.4 | https://en.wikipedia.org/wiki/Chronology_protection_conjecture (APS abstract https://journals.aps.org/prd/abstract/10.1103/PhysRevD.46.603 not opened: 403) | read (secondary) |
| F47 | Sunlight takes about 8.3 minutes to reach us | 8.1, 8.4 | https://spaceplace.nasa.gov/light-year/en/ | read |
| F48 | Andromeda is about 2.5 million light-years away; we see it as it was 2.5 million years ago | 8.2 | https://spaceplace.nasa.gov/light-year/en/ | read |
| F49 | Andromeda can be seen as a fuzzy patch with unaided eyes from a dark site; its light left "when our earliest ancestors figured out stone tools" | 8.2 | https://science.nasa.gov/solar-system/skywatching/night-sky-network/catch-andromeda-rising/ | read |

Notes:
- The Hafele–Keating numbers have one published critic (A. G. Kelly argues the raw data differ from the published figures); this is a minority view, and later clock experiments (NIST 2010, JILA 2022, both read) confirm time dilation far more precisely. The script says the results "came close to Einstein's estimates", not "proved".
- Sources differ on when Hawking's invitations went out ("the following day" in Wikipedia's source, "long after" in a 2018 tweet quoted by ScienceAlert). The script says only "after the party".
- The Hawking 1992 paper's APS abstract page refused automated reading (403), so "safe for historians" rests on the Wikipedia article (read), which quotes the paper.
