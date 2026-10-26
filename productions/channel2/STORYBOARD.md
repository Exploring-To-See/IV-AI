# Channel 2, video 1: storyboard (India's chip map, "built vs proposed")

| | |
|---|---|
| Working title | **भारत की चिप फ़ैक्टरियाँ (Oct 2026): 12 प्रोजेक्ट, 3 चालू, 1 फ़ैब अभी बन रही है** |
| Format | Hindi (Devanagari script, Hinglish captions), faceless, diagram and map led, 16:9 long video, plus 5 Shorts cut from it |
| Length | **9:28 computed** (target 8 to 12 min), 1,299 spoken words, 49 shots |
| Status | Storyboard, 26 Oct 2026, for Ishan's review. Not voiced, not built, not public. Draft script lines are the VO column of the shot table. |
| As-of date for every status on screen | **26 Oct 2026** (the date the sources were read). The video must be re-checked, and the title date changed, if it publishes later. |
| Source of truth | `src/video1.src.json` (edit there, then `python3 src/gen.py && node src/sheet.mjs`). The chapter, shot, Shorts, beats and source blocks below between the GEN markers are generated. |
| Companion files | `storyboard-sheet.png` / `.html` (21 key frames), `thumbnail-concept.png` / `.html`, `FACT-CHECK.md`, `CHANNEL-SKETCH.md` |

## 1. The subject and why

**Subject: "Which of India's 12 approved chip projects are actually producing, which are being built, and which do we not know?"**, told by following one memory chip through Micron's Sanand plant and then the Tata fab at Dholera. It merges sample titles 2 and 4 from `research/niche/channel2-2026-10/trending-topics.md` (topic A, rank 1 of 5, 26/30).

Why this one and not the other sample titles:

- **It can be checked on official pages.** Two PIB Research documents I opened in full (14 Aug 2026 and 7 Feb 2026) give the counts, the money per project and the production status of three plants. Micron's own release gives the Sanand facts. ASML's annual report and the SIA pages give the process facts. Sample title 1 ("sand to 3nm") would rest on foreign company pages with no India status; sample title 3 (the one EUV maker) is a world story with one India link; sample title 5 (water and power for a fab) has no source I opened.
- **It carries the reference account's habit.** The Indian Origin states "proposed, not built" in plain words. Here every project gets a stamp (चालू, बन रहा है, सिर्फ़ मंज़ूर, पता नहीं) and the video shows its own unknowns instead of hiding them.
- **It needs no India map.** All maps are city or coast scale, or a world silhouette of merged land. No country border and no external boundary of India is drawn anywhere (see section 11).
- **It has a real twist that is not clickbait.** The first "made in India" memory modules come from a plant that, by the company's own words, turns wafers from Micron's global network into finished products. That is a true and checkable sentence, and it explains the difference between a packaging plant and a wafer fab, which is the whole subject.

**The honest weak spot:** for 8 of the 12 projects I could not find an official page that states today's status (the PIB pages themselves returned HTTP 403 to my reader). The video says so on screen. Before production, a person opens the PIB and MeitY pages in a browser and fills the statuses (section 12, item 1); some of the eight will move to "बन रहा है" or "चालू".

## 2. Working titles (3)

| # | Title | Why |
|---|---|---|
| 1 (**recommended**) | **भारत की चिप फ़ैक्टरियाँ (Oct 2026): 12 प्रोजेक्ट, 3 चालू, 1 फ़ैब अभी बन रही है \| India's Chip Map: Built vs Proposed** | A statement with numbers, like the reference channel's winners ("$10 Billion", "Complete Map Explained" in `trending-topics.md` 1.4). The earlier creator study found confident statement titles beat questions on small faceless Hindi channels (`productions/brahmand/CHANNEL.md` section 4). Carries the keyword "India chip" and the status date. |
| 2 | **Micron Sanand असल में क्या बनाता है? वेफ़र नहीं, पैकेजिंग \| India Semiconductor Mission Explained** | The twist as the title. Higher curiosity, narrower search match. Needs the Micron quote card in the first 10 s so it cannot read as an accusation. |
| 3 | **Tata Dholera फ़ैब: पहली चिप कब? 12 में से 3 प्लांट चालू \| India Chip Plants Status** | The open question as the title. Ages fastest (the answer depends on beat 5.3 being verified). |

All three keep the English subtitle after `|` as TIO and the Hindi tech channels do. Add the status date to whichever is used. Do not use "पहली मेड-इन-इंडिया चिप" in any title: the sources call different things "first" (Micron's modules, Kaynes' multi-chip module, the Mohali 180 nm chips) and the claim is contested.

## 3. Thumbnail concept (`thumbnail-concept.png`, 1280x720)

![thumbnail concept](thumbnail-concept.png)

- Left: three big lines that are the whole message: **3 चालू**, **1 बन रहा**, and a hatched stamp **8 का पता नहीं**. Right: a chip drawn as a card with a dashed red cut line down the middle. Left half "वेफ़र ?", right half "पैकेज" with a green tick. Footer: "भारत की चिप फ़ैक्टरियाँ · अक्टूबर 2026".
- Rules: no fake logos (Micron, Tata and ASML marks stay off); no person; no red arrow at nothing; every number on it is shown in the video with its source; text is 4 words plus numbers; the date stays so the thumbnail cannot go stale silently.
- Look: paper and ink with the four status colours. Green and amber carry the meaning, so the thumbnail is readable in greyscale (the stamps differ by shape and word, not only colour).
- A/B variant to test after upload: the Micron quote card alone ("...wafers from Micron's global manufacturing network...") on the map pin.

## 4. The 30-second cold open (it runs 0:00 to 0:34)

| Time | Shot | What happens | Why it is there |
|---|---|---|---|
| 0:00 to 0:09 | 0.1 | "आपका फ़ोन भारत में बना है" and a counter rolls to 99.2%. The first 3 s carry 7 words. | Starts on the viewer's own object and a true, surprising number (PIB). |
| 0:09 to 0:13 | 0.2 | "पर उसके अंदर की चिप कहाँ बनी?" then 0.8 s of silence on the glowing chip. | The question, with a pattern-interrupt pause. |
| 0:13 to 0:21 | 0.3 | Sanand pin, "28 FEB 2026", and the company's own sentence about wafers. | The twist, in the company's words. |
| 0:21 to 0:27 | 0.4 | "हाँ भी, और नहीं भी" with two half-faded stamps. | Open loop; paid off at shot 3.6 (3:34). |
| 0:27 to 0:34 | 0.5 | Twelve empty slots, four stamps. | The promise and the format of the whole video. |

No logo sting, no greeting. The cold open runs 4 s over the 30 s target because the promise beat needs its legend; if it must be cut to 30 s, drop the 0.8 s hold in 0.4 and the clause "कंपनी ख़ुद लिखती है" from 0.3.

## 5. Chapters and timestamps

<!-- GEN:chapters -->
| # | Chapter (paste into the YouTube description) | Starts | Ends | Words | Holds (s) |
|---|---|---|---|---|---|
| 0 | Cold open: फ़ोन भारत में बना, चिप? / Cold open: phone India mein bana, chip? | 0:00 | 0:34 | 75 | 1.6 |
| 1 | चिप का सफ़र: तीन पड़ाव / Chip ka safar: teen padav | 0:34 | 1:26 | 121 | 1 |
| 2 | फ़ैब: सबसे मुश्किल हिस्सा / Fab: sabse mushkil hissa | 1:26 | 2:47 | 189 | 2 |
| 3 | पैकेजिंग और सानंद की सच्चाई / Packaging aur Sanand ki sachchai | 2:47 | 3:54 | 148 | 4 |
| 4 | बारह प्रोजेक्ट, चार मुहर / Barah project, chaar muhar | 3:54 | 6:55 | 426 | 4 |
| 5 | धोलेरा: जो अभी बन रहा है / Dholera: jo abhi ban raha hai | 6:55 | 8:11 | 174 | 3 |
| 6 | इसका मतलब और आगे क्या देखें / Iska matlab aur aage kya dekhein | 8:11 | 9:28 | 166 | 7 |
| | **Total** | 0:00 | **9:28** | **1299** | 22.6 |

Description-ready chapter list:

```
0:00 Cold open: phone India mein bana, chip?
0:34 Chip ka safar: teen padav
1:26 Fab: sabse mushkil hissa
2:47 Packaging aur Sanand ki sachchai
3:54 Barah project, chaar muhar
6:55 Dholera: jo abhi ban raha hai
8:11 Iska matlab aur aage kya dekhein
```
<!-- /GEN:chapters -->

Chapter numbers match the shot prefix: shot 4.7 is in chapter 4, and the cold open is chapter 0.

Timing rule (from `.iv-ai/memory/scriptwriter.md`): spoken time = Devanagari words ÷ 2.45 words per second, plus 0.3 s a line, plus the explicit "Holds" for silent screen time. Re-time after any edit with `python3 src/gen.py`. The real figure comes from the Kokoro render (section 9); expect the final length to move by a few percent either way.

## 6. The rule that makes the channel: built vs proposed

| Stamp | Means | How a project earns it |
|---|---|---|
| **चालू** | Producing | An official page (PIB, ministry, or the company's own release) says commercial production has started. |
| **बन रहा है** | Being built or fitted out | An official or company statement says construction, tool fitting or readiness work is under way and no production is claimed. |
| **सिर्फ़ मंज़ूर** | Approved only | The approval is on record and nothing later is. Not used in video 1 (no project qualified from the pages opened). |
| **पता नहीं** | Unknown | No official page I opened states today's status. This is shown, never hidden, and is the reason the video tells viewers what the next check will be. |

Every status carries its source tag and the as-of date on screen. Capacity figures are always labelled "planned". "Approved investment" is never described as money spent.

## 7. Shot table

Source codes (S1, S2, and so on) are explained in `FACT-CHECK.md`; the list is at the end of this file. `CALC` means our own arithmetic from two sourced numbers. Tools come from `research/niche/channel2-2026-10/open-source-toolkit.md`: D3 (d3-geo) for maps, SVG and GSAP for everything else, HyperFrames to render. MapLibre, three.js and Manim are **not** needed for this video.

<!-- GEN:shots -->
#### Chapter 0: Cold open: फ़ोन भारत में बना, चिप?  (Cold open: phone India mein bana, chip?)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 0.1 | 0:00 (9 s) | आपका फ़ोन भारत में बना है। सरकार के मुताबिक़, भारत में चलने वाले निन्यानवे दशमलव दो प्रतिशत फ़ोन यहीं बनते हैं।<br>*Aapka phone India mein bana hai. Sarkar ke mutabik, India mein chalne wale 99.2% phone yahin bante hain.* | Flat phone outline centred on paper; the counter 99.2% rolls up beside it. Source tag bottom-left. | none (no map) | Counter tween 0 to 99.2 over 2.5 s, phone draws on with stroke-dash. | 99.2% of phones used in India made domestically [S1] | SVG + GSAP counter |
| 0.2 | 0:09 (4 s) | पर उसके अंदर की चिप कहाँ बनी?<br>*Par uske andar ki chip kahan bani?*<br>Holds: 0.8 s silent | Phone splits open; a small chip square glows. Everything else fades to paper. | none | Hard stop on the question, 1 s of silence on the chip (pattern interrupt). | none | SVG + GSAP |
| 0.3 | 0:13 (8 s) | इसी साल सानंद में एक चिप फ़ैक्टरी खुली। कंपनी ख़ुद लिखती है: वेफ़र माइक्रॉन के ग्लोबल नेटवर्क से आते हैं।<br>*Isi saal Sanand mein ek chip factory khuli. Company khud likhti hai: wafer Micron ke global network se aate hain.* | Gulf of Khambhat coast, one pin at Sanand, date chip 28 FEB 2026, quote card with the company's own sentence (English original under the Hindi). | Natural Earth land 1:50m (coast only, no borders drawn); pin from Wikipedia coordinates | Slow push-in from the coast to the pin (scale 1 to 2.2 over 5 s); quote card slides up after the pin lands. | 28 Feb 2026 opening [S3]; wafers 'from Micron's global manufacturing network' [S3] | D3 map (d3-geo) + GSAP |
| 0.4 | 0:21 (6 s) | तो क्या यह फ़ैक्टरी चिप बनाती है? जवाब: हाँ भी, और नहीं भी।<br>*Toh kya yeh factory chip banati hai? Jawab: haan bhi, aur nahi bhi.*<br>Holds: 0.8 s silent | Two stamps swing in side by side: HAAN and NAHI, both half-transparent. Title card holds under them. | none | Stamps thud in on the beat; title card fades up on the hold. | none | SVG + GSAP |
| 0.5 | 0:28 (6 s) | बारह प्रोजेक्ट। हर एक पर एक मुहर: चालू, बन रहा है, या सिर्फ़ मंज़ूर।<br>*Barah project. Har ek par ek muhar: chalu, ban raha hai, ya sirf manzoor.* | Twelve empty slots in a 4x3 grid, then the legend of four stamps (chalu, ban raha hai, sirf manzoor, pata nahin). | none | Slots draw in with a stagger of 60 ms; legend stamps land one by one. | 12 approved units [S1] | SVG + GSAP |

#### Chapter 1: चिप का सफ़र: तीन पड़ाव  (Chip ka safar: teen padav)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 1.1 | 0:34 (7 s) | चिप का सफ़र तीन पड़ाव में चलता है। पहला: डिज़ाइन। दूसरा: फ़ैब। तीसरा: पैकेजिंग और टेस्ट।<br>*Chip ka safar teen padav mein chalta hai. Pehla: design. Doosra: fab. Teesra: packaging aur test.* | Three cards in a row joined by arrows: DESIGN, FAB (front-end), PACKAGING + TEST (back-end). Each gets a number badge. | none | Cards arrive left to right, arrow draws between them. | stage names: chip design, front-end (fabrication), back-end (assemble, test, package) [S7] | SVG diagram + GSAP |
| 1.2 | 0:41 (8 s) | डिज़ाइन यानी चिप का ब्लूप्रिंट। उद्योग के अनुमान के मुताबिक़ दुनिया के क़रीब बीस प्रतिशत चिप-डिज़ाइन इंजीनियर भारत में हैं।<br>*Design yaani chip ka blueprint. Udyog ke anuman ke mutabik duniya ke qareeb 20% chip-design engineer India mein hain.* | Blueprint grid with a chip layout sketch; a 20% ring fills; label 'industry estimate'. | none | Ring sweeps to 20% over 1.5 s; layout lines draw on. | around 20% of global semiconductor design manpower in India (industry estimates) [S20] | SVG + GSAP |
| 1.3 | 0:49 (9 s) | फ़ैब में रेत से बने सिलिकॉन की गोल, पतली प्लेट पर, यानी वेफ़र पर, सर्किट उकेरे जाते हैं। इसे फ़्रंट-एंड कहते हैं।<br>*Fab mein ret se bane silicon ki gol, patli plate par, yaani wafer par, circuit ukere jaate hain. Ise front-end kehte hain.* | A grey wafer disc tilts into view; patterned squares appear on its face. | none | Disc rotates in 3D-ish (CSS rotateX), pattern wipes across. | front-end = fabricating a chip's design onto a raw wafer [S8] | SVG + GSAP (three.js only if the 3D tilt is wanted later) |
| 1.4 | 0:58 (9 s) | तीसरे पड़ाव में वेफ़र को काटकर छोटे टुकड़े, यानी डाई, बनते हैं। हर डाई पैकेज में लगती है और जाँची जाती है।<br>*Teesre padav mein wafer ko kaatkar chhote tukde, yaani die, bante hain. Har die package mein lagti hai aur jaanchi jaati hai.* | The wafer is sliced by a grid of lines; one die lifts out and drops into a package outline. | none | Grid lines wipe, one die lifts with ease-out, lands in the package. | back-end = assemble, test, package [S7] | SVG + GSAP |
| 1.5 | 1:08 (6 s) | और एक वेफ़र से, एसआईए के मुताबिक़, दसियों हज़ार तक तैयार चिप निकल सकती हैं।<br>*Aur ek wafer se, SIA ke mutabik, dasiyon hazaar tak taiyar chip nikal sakti hain.* | Wafer covered with a fine die grid; counter label 'tens of thousands' with the source line. | none | Grid fills in by rings from the centre; dies pop in a ripple. | a wafer can yield 'as many as tens of thousands of ready-to-use chips' [S9] | SVG + GSAP |
| 1.6 | 1:14 (12 s) | यानी चिप दो अलग फ़ैक्टरियों में बनती है: एक में वेफ़र, दूसरी में पैकिंग। दोनों को चिप फ़ैक्टरी कहा जाता है। पर दोनों बराबर नहीं हैं।<br>*Yaani chip do alag factoriyon mein banti hai: ek mein wafer, doosri mein packing. Dono ko chip factory kaha jaata hai. Par dono barabar nahin hain.*<br>Holds: 1 s silent<br>**Beat:** re-hook 1: two factories, not equal | Two factory icons side by side, labelled WAFER FAB and PACKAGING; an unequal sign between them. | none | Factories rise from the baseline; the unequal sign draws last. | none | SVG + GSAP |

#### Chapter 2: फ़ैब: सबसे मुश्किल हिस्सा  (Fab: sabse mushkil hissa)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 2.1 | 1:26 (13 s) | फ़ैब में वेफ़र पर एक पतली परत चढ़ती है। उस पर रोशनी से नक़्शा छपता है। फिर उसे उकेरा जाता है, और अशुद्धियाँ मिलाकर बिजली का बर्ताव बदला जाता है।<br>*Fab mein wafer par ek patli parat chadhti hai. Us par roshni se naqsha chhapta hai. Phir use ukera jaata hai, aur ashuddhiyan milakar bijli ka bartaav badla jaata hai.* | Four-step loop diagram: DEPOSIT, PRINT (photolithography), ETCH, DOPE, shown as a side-view layer stack that grows with each step. | none | Layer stack builds step by step; a ring arrow loops back to the start. | steps: thin-film deposition, photolithography, etching, doping [S8] | SVG cross-section + GSAP |
| 2.2 | 1:38 (8 s) | यह पूरा चक्र, एसआईए के अनुसार, कई सौ बार दोहराया जा सकता है।<br>*Yeh poora chakra, SIA ke anusar, kai sau baar dohraya ja sakta hai.*<br>Holds: 2 s silent | The loop spins faster while the layer stack grows tall; a counter ticks 'x several hundred' (no exact number). | none | Ease-in speed-up of the loop, stack height tween. | steps 'can be repeated several hundred times' [S8] | SVG + GSAP |
| 2.3 | 1:46 (8 s) | सबसे बारीक परतों के लिए ईयूवी मशीन चाहिए। उसे बनाने वाली दुनिया में एक ही कंपनी है: एएसएमएल, नीदरलैंड।<br>*Sabse bareek parton ke liye EUV machine chahiye. Use banane wali duniya mein ek hi company hai: ASML, Netherlands.* | World land silhouette (no country borders), one dot at Veldhoven, big label 'ONE company'. Dotted arcs leave the dot toward Taiwan. | Natural Earth land 1:110m (merged land, no borders); dot from Wikipedia coordinates | Dot pulses once, arcs draw out over 2 s. | 'currently the world's only manufacturer of EUV lithography systems' [S5] | D3 map (d3-geo) + GSAP |
| 2.4 | 1:54 (4 s) | उसकी रोशनी की तरंगदैर्ध्य सिर्फ़ तेरह दशमलव पाँच नैनोमीटर है।<br>*Uski roshni ki tarangdairdhya sirf 13.5 nanometre hai.* | A wave drawn at human scale squeezes down to a tiny wave; label 13.5 nm. | none | Wavelength compresses with ease-in-out. | EUV wavelength 13.5 nm [S6] | SVG + GSAP |
| 2.5 | 1:58 (11 s) | भारत सरकार के अपने नोट के मुताबिक़, दुनिया के साठ प्रतिशत से ज़्यादा सेमीकंडक्टर, और सबसे उन्नत चिप का क़रीब नब्बे प्रतिशत, अकेला ताइवान बनाता है।<br>*Bharat sarkar ke apne note ke mutabik, duniya ke 60% se zyada semiconductor, aur sabse unnat chip ka qareeb 90%, akela Taiwan banata hai.*<br>**Beat:** pattern interrupt: the scale jump | Two horizontal bars, over 60% and nearly 90%, with Taiwan marked on the small world silhouette. | Natural Earth land 1:110m, no borders | Bars grow with a 300 ms stagger; Taiwan dot pulses. | Taiwan: over 60% of world semiconductors [S2]; nearly 90% of the most advanced chips [S2] | SVG bars + D3 map |
| 2.6 | 2:09 (11 s) | भारत में भी चिप बनती हैं, छोटे पैमाने पर। मोहाली की सेमीकंडक्टर लैबोरेटरी में विश्वविद्यालयों के डिज़ाइन की छप्पन चिप एक सौ अस्सी नैनोमीटर पर बनी हैं।<br>*India mein bhi chip banti hain, chhote pamane par. Mohali ki Semiconductor Laboratory mein universities ke design ki 56 chip 180 nm par bani hain.* | Data card: MOHALI, SEMICONDUCTOR LABORATORY (SCL), 180 nm, 56 chips, 'academic designs'. Plain text card; no comparison bar (a process node and a light wavelength are not the same kind of number). | none (card; a dot on a blank graticule, no outline) | Card slides in; the three figures count up one after another. | 56 chips fabricated at 180 nm at SCL Mohali, from designs by more than 46 universities [S2] | SVG card + GSAP |
| 2.7 | 2:21 (10 s) | अगर आपको शोर के बिना, स्रोत के साथ हिसाब पसंद है, तो चैनल को फ़ॉलो कीजिए। आगे हर प्रोजेक्ट पर हम यही मुहर लगाएँगे।<br>*Agar aapko shor ke bina, source ke saath hisaab pasand hai, toh channel ko follow kijiye. Aage har project par hum yahi muhar lagayenge.*<br>**Beat:** soft CTA at about 25 percent | Small lower-third subscribe chip (no animation spam); the four stamps sit in the corner as the series mark. Placed right after the Mohali card, about 25 percent in. | none | Chip slides in for 3 s then out. | none | SVG + GSAP |
| 2.8 | 2:31 (17 s) | तो असली सवाल बड़ी, व्यावसायिक फ़ैब का है। उसके लिए सरकार ने बारह में से एक ही सिलिकॉन फ़ैब मंज़ूर की है: टाटा, धोलेरा। उस पर हम थोड़ी देर में आएँगे। पहले वह हिस्सा देखते हैं जो चालू है: पैकेजिंग।<br>*Toh asli sawaal badi, vyavsayik fab ka hai. Uske liye sarkar ne barah mein se ek hi silicon fab manzoor ki hai: Tata, Dholera. Us par hum thodi der mein aayenge. Pehle woh hissa dekhte hain jo chalu hai: packaging.*<br>**Beat:** open loop (Dholera) held to chapter 5 | The three-card flow from 1.1 returns; FAB is outlined in amber, PACKAGING in green. | none | Outline colours wipe in; camera pans right to PACKAGING. | one silicon fab among the 12 approved units [S1] | SVG + GSAP |

#### Chapter 3: पैकेजिंग और सानंद की सच्चाई  (Packaging aur Sanand ki sachchai)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 3.1 | 2:47 (11 s) | पैकेजिंग पाँच क़दम में होती है: वेफ़र को काटना, डाई को आधार पर चिपकाना, बाहर के सिरों से जोड़ना, सुरक्षा के खोल में बंद करना, और जाँचना।<br>*Packaging paanch qadam mein hoti hai: wafer ko kaatna, die ko aadhar par chipkana, bahar ke siron se jodna, suraksha ke khol mein band karna, aur jaanchna.* | Five-step strip: DICING, DIE ATTACH, BONDING, ENCAPSULATION, TESTING, each with a small pictogram. | none | Strip fills left to right; a die travels along it. | five back-end steps [S9] | SVG pictograms + GSAP |
| 3.2 | 2:59 (6 s) | भारत की योजना में इसे एटीएमपी या ओसैट कहते हैं: असेंबली, टेस्टिंग, मार्किंग और पैकेजिंग।<br>*Bharat ki yojana mein ise ATMP ya OSAT kehte hain: assembly, testing, marking aur packaging.* | Acronym card: ATMP / OSAT expanded; the scheme name under it (support up to 50 percent of capital). | none | Letters split into words. | ATMP/OSAT = Assembly, Testing, Marking, Packaging / Outsourced Semiconductor Assembly and Test [S2]; fiscal support up to 50 percent [S2] | SVG typographic card |
| 3.3 | 3:05 (11 s) | सानंद में माइक्रॉन ने ड्रैम और नैंड मेमोरी के वेफ़र लिए, और उन्हें तैयार मेमोरी और स्टोरेज प्रोडक्ट में बदला। पहली खेप डेल को गई।<br>*Sanand mein Micron ne DRAM aur NAND memory ke wafer liye, aur unhein taiyar memory aur storage product mein badla. Pehli khep Dell ko gayi.* | Left edge of the frame: a wafer crate arrives from OUTSIDE the frame ('Micron global network'). Centre: SANAND box (dice, attach, test). Right: module leaves toward 'Dell'. | none (flow diagram) | Crate slides in from off-screen left, passes through the Sanand box, exits right. | converts DRAM and NAND wafers 'from Micron's global manufacturing network into finished memory and storage products' [S3]; first shipment of made-in-India memory modules to Dell Technologies [S3] | SVG flow + GSAP |
| 3.4 | 3:16 (6 s) | कंपनी के अपने शब्दों में: इस साल दसियों मिलियन चिप, और अगले साल सैकड़ों मिलियन।<br>*Company ke apne shabdon mein: is saal dasiyon million chip, aur agle saal saikdon million.* | Two bars: 2026 'tens of millions', 2027 'hundreds of millions', labelled as the company's expectation, not a result. | none | Bars rise; an 'expected' tag stays on both. | tens of millions of chips in 2026, scaling to hundreds of millions in 2027 (company expectation) [S3] | SVG bars + GSAP |
| 3.5 | 3:22 (12 s) | प्रोजेक्ट में कंपनी और सरकार, दोनों का मिलाकर क़रीब दो दशमलव सात पाँच अरब डॉलर है। सरकारी दस्तावेज़ में यह बाईस हज़ार पाँच सौ सोलह करोड़ रुपये दर्ज है।<br>*Project mein company aur sarkar, dono ka milakar qareeb 2.75 billion dollar hai. Sarkari dastavez mein yeh 22,516 crore rupaye darj hai.* | Two number cards side by side: US$2.75 billion (Micron + government partners) and Rs 22,516 crore (PIB). | none | Cards flip in with a 200 ms stagger. | about $2.75 billion combined, Micron and government partners [S3]; Rs 22,516 crore [S2] | SVG cards |
| 3.6 | 3:34 (12 s) | तो सानंद चिप बनाता है? पैकेज करके तैयार चिप, हाँ। वेफ़र, नहीं। कोई ग़लत नहीं कह रहा। बस मेड-इन-इंडिया का मतलब यहाँ पैकेजिंग और टेस्ट है।<br>*Toh Sanand chip banata hai? Package karke taiyar chip, haan. Wafer, nahin. Koi galat nahin keh raha. Bas made-in-India ka matlab yahan packaging aur test hai.*<br>Holds: 1 s silent<br>**Beat:** payoff of the cold-open loop | Two-column check card for SANAND: WAFER MADE HERE? cross. PACKAGED AND TESTED HERE? tick. The earlier HAAN / NAHI stamps resolve into the two rows. | none | Rows fill in; the 0.4 stamps fly down and land on the matching rows. | PMO statement says 'first made-in-India semiconductor memory modules' and does not mention wafers or a fab [S4] | SVG + GSAP |
| 3.7 | 3:46 (8 s) | रुकिए। अंदाज़ा लगाइए: बारह में से कितने प्रोजेक्ट आज चालू हैं?<br>*Rukiye. Andaza lagaiye: barah mein se kitne project aaj chalu hain?*<br>Holds: 3 s silent<br>**Beat:** pattern interrupt: quiz with a silent countdown | Twelve slots, a question mark pulsing, a 3-second countdown ring (viewer guesses). | none | Countdown ring sweeps 3 s with no voice. | none | SVG + GSAP |

#### Chapter 4: बारह प्रोजेक्ट, चार मुहर  (Barah project, chaar muhar)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 4.1 | 3:54 (23 s) | गिनती भी बदलती रहती है। दिसंबर दो हज़ार पच्चीस तक दस प्रोजेक्ट मंज़ूर थे, कुल एक दशमलव छह लाख करोड़ रुपये। जुलाई दो हज़ार छब्बीस तक दो और जुड़े, और कुल एक दशमलव छह चार लाख करोड़ हो गया। मैंने दस प्रोजेक्ट की रक़में जोड़कर यह जाँचा, और वह मेल खाती हैं।<br>*Ginti bhi badalti rehti hai. December 2025 tak 10 project manzoor the, kul 1.60 lakh crore rupaye. July 2026 tak do aur jude, aur kul 1.64 lakh crore ho gaya. Maine das project ki raqam jodkar yeh jaancha, aur woh mel khaati hain.*<br>Holds: 1 s silent | Two-step counter: 10 projects / Rs 1.60 lakh crore (Dec 2025) to 12 projects / Rs 1.64 lakh crore. A small sum strip shows the ten amounts adding up. | Per-project Rs crore from S2; the two later additions (approved 5 May 2026 per press reports, S15; count of 12 as of July 2026 from S1) | 0 to 8 s: counters tick 10 to 12; 8 to 20 s: the sum strip adds the ten amounts item by item and lands on 1,60,365. | 10 projects, Rs 1.60 lakh crore approved across 6 states as of Dec 2025 [S2]; 12 projects, over Rs 1.64 lakh crore [S1]; sum of the ten listed amounts = Rs 1,60,365 crore [CALC] | SVG + D3 + GSAP |
| 4.2 | 4:16 (16 s) | सरकार के चौदह अगस्त के दस्तावेज़ के मुताबिक़: बारह यूनिट मंज़ूर, कुल निवेश एक दशमलव छह चार लाख करोड़ रुपये से ज़्यादा। एक सिलिकॉन फ़ैब, एक सिलिकॉन कार्बाइड फ़ैब, एक गैलियम नाइट्राइड माइक्रो-एलईडी डिस्प्ले फ़ैब, और नौ पैकेजिंग यूनिट।<br>*Sarkar ke 14 August ke dastavez ke mutabik: 12 unit manzoor, kul nivesh 1.64 lakh crore rupaye se zyada. Ek silicon fab, ek silicon carbide fab, ek gallium nitride micro-LED display fab, aur nau packaging unit.* | Twelve blocks colour-grouped: 1 + 1 + 1 + 9, with the totals and the date 'as of July 2026 (PIB, 14 Aug 2026)'. | none | Blocks drop into the grid group by group. | 12 units, over Rs 1.64 lakh crore [S1]; 1 silicon fab, 1 silicon carbide fab, 1 integrated GaN Micro LED display fab, 9 packaging units [S1] | SVG + GSAP |
| 4.3 | 4:33 (15 s) | इनमें से तीन ने कमर्शियल प्रोडक्शन शुरू कर दिया है: माइक्रॉन, कायनेस और सीजी सेमी। तीनों गुजरात में हैं। एक और कंपनी के इस साल शुरू करने की उम्मीद है, पर दस्तावेज़ उसका नाम नहीं बताता।<br>*Inmein se teen ne commercial production shuru kar diya hai: Micron, Kaynes aur CG Semi. Teenon Gujarat mein hain. Ek aur company ke is saal shuru karne ki ummeed hai, par dastavez uska naam nahin batata.* | Three blocks turn green with the CHALU stamp; a fourth block pulses with a question mark ('one more expected in 2026, name not given'). | none | Stamp thud x3, then the question block pulses. | Micron, Kaynes and CG Semi have started commercial production; one more expected to begin operations in 2026 [S1]; all three in Gujarat [S2] | SVG + GSAP |
| 4.4 | 4:48 (22 s) | तीनों का काम अलग है। कायनेस: तीन हज़ार तीन सौ सात करोड़ रुपये, योजना रोज़ छह दशमलव तीन तीन मिलियन से ज़्यादा चिप। सीजी सेमी: सात हज़ार पाँच सौ चौरासी करोड़, रेनेसास और थाईलैंड की स्टार्स माइक्रोइलेक्ट्रॉनिक के साथ साझेदारी में। ध्यान रहे, ये क्षमता योजना की है, असली उत्पादन की नहीं।<br>*Teenon ka kaam alag hai. Kaynes: 3,307 crore rupaye, yojana roz 6.33 million se zyada chip. CG Semi: 7,584 crore, Renesas aur Thailand ki STARS Microelectronic ke saath saajhedari mein. Dhyan rahe, ye kshamta yojana ki hai, asli utpadan ki nahin.* | Two project cards with a PLANNED CAPACITY ribbon across the capacity line. Micron's card (from chapter 3) sits beside them with 'about 14 million units per week, planned'. | S2 (investment, planned capacity, partners) | Kaynes card 0 to 8 s, CG card 8 to 16 s, PLANNED CAPACITY ribbon stamps over both at 16 s; Micron's card slides beside them. | Kaynes Rs 3,307 crore, capacity 'more than 6.33 million chips per day' (planned) [S2]; CG Rs 7,584 crore, JV with Renesas Electronics America (USA) and STARS Microelectronic (Thailand) [S2]; Micron capacity around 14 million units per week (planned) [S2] | SVG cards + GSAP |
| 4.5 | 5:09 (11 s) | अब पैसे का हिसाब, मेरी अपनी गणना। मंज़ूर निवेश का क़रीब बीस प्रतिशत इन तीन चालू प्रोजेक्ट का है। और क़रीब छप्पन प्रतिशत अकेले धोलेरा फ़ैब का।<br>*Ab paise ka hisaab, meri apni ganana. Manzoor nivesh ka qareeb 20% in teen chalu project ka hai. Aur qareeb 56% akele Dholera fab ka.*<br>**Beat:** pattern interrupt: the lopsided bar | One stacked bar of approved investment: green slice (the three producing, about 20%), amber slice (Dholera fab, about 56%), grey remainder. Footnote: approved investment, not money spent. | Per-project Rs crore figures from S2; total from S1 | Slices grow left to right in status order. | three producing units = Rs 33,407 crore of about Rs 1.64 lakh crore [CALC]; Dholera fab = Rs 91,526 crore [S2] | D3 stacked bar + GSAP |
| 4.6 | 5:21 (18 s) | एक और बात। दिसंबर दो हज़ार पच्चीस में राज्यसभा में पूछा गया कि अब तक कितना पैसा जारी हुआ और इस्तेमाल हुआ। जवाब में बँटी हुई रक़म का कोई आँकड़ा नहीं है। इसलिए मंज़ूर निवेश को ख़र्च हुआ पैसा मत समझिए।<br>*Ek aur baat. December 2025 mein Rajya Sabha mein poochha gaya ki ab tak kitna paisa jaari hua aur use hua. Jawab mein banti hui raqam ka koi aankda nahin hai. Isliye manzoor nivesh ko kharch hua paisa mat samajhiye.*<br>Holds: 1 s silent<br>**Beat:** re-hook 2 (about 60 percent in) and honesty beat 1: approved is not spent | Document card: the question text (a) highlighted, the reply beneath it with no figure, a blank 'disbursed: not stated' field. | Rajya Sabha Unstarred Question 1496, 12 Dec 2025 (read in full) | Highlight sweeps the question; the blank field pulses. | question asked about funds disbursed and utilised; the written reply gives no figure [S20] | SVG document card |
| 4.7 | 5:39 (16 s) | अब बाक़ी आठ। असम में टाटा की पैकेजिंग यूनिट: सत्ताईस हज़ार एक सौ बीस करोड़ रुपये, योजना रोज़ अड़तालीस मिलियन यूनिट। उत्तर प्रदेश में वामा सुंदरी: तीन हज़ार सात सौ छह करोड़, योजना हर महीने छत्तीस मिलियन चिप।<br>*Ab baaqi aath. Assam mein Tata ki packaging unit: 27,120 crore rupaye, yojana roz 48 million unit. Uttar Pradesh mein Vama Sundari: 3,706 crore, yojana har mahine 36 million chip.* | Two flash cards (state name as a text tile, no map): ASSAM, UTTAR PRADESH, each with company, Rs crore, planned capacity and a hatched PATA NAHIN stamp. | S2 | Cards deal in from the bottom; the grey stamp fades on rather than thuds. | Tata Electronics, Assam: Rs 27,120 crore, 48 million units per day (planned) [S2]; Vama Sundari Investments (Delhi), Uttar Pradesh: Rs 3,706 crore, 36 million chips per month (planned) [S2] | SVG cards + GSAP |
| 4.8 | 5:54 (14 s) | ओडिशा में दो। थ्री-डी ग्लास सॉल्यूशंस: उन्नीस सौ तैंतालीस करोड़, ग्लास पैनल सब्सट्रेट बनाने की योजना। और सिकसेम: दो हज़ार छियासठ करोड़, योजना पाँच हज़ार वेफ़र हर महीने, साथ में आठ मिलियन पैकेज्ड यूनिट।<br>*Odisha mein do. 3D Glass Solutions: 1,943 crore, glass panel substrate banane ki yojana. Aur SiCSem: 2,066 crore, yojana 5,000 wafer har mahine, saath mein 8 million packaged unit.* | Two cards: ODISHA / 3D GLASS SOLUTIONS and ODISHA / SICSEM, with planned capacity and the grey stamp. | S2 | Same card dealing rhythm as 4.7. | 3D Glass Solutions Inc., Odisha: Rs 1,943 crore; planned 5,800 glass panels per month [S2]; SiCSem Private Limited, Odisha: Rs 2,066 crore; 5,000 wafers per month plus 8 million packaged units per month (planned) [S2] | SVG cards + GSAP |
| 4.9 | 6:09 (21 s) | पंजाब में सीडीआईएल, एक सौ सत्रह करोड़, मौजूदा यूनिट का विस्तार। आंध्र प्रदेश में एएसआईपी, चार सौ अस्सी करोड़। और रिपोर्टों के मुताबिक़ मई में गुजरात की दो यूनिट और मंज़ूर हुईं: धोलेरा में गैलियम नाइट्राइड डिस्प्ले फ़ैब, और सूरत में पैकेजिंग यूनिट, मिलाकर क़रीब तीन हज़ार नौ सौ छत्तीस करोड़।<br>*Punjab mein CDIL, 117 crore, maujooda unit ka vistar. Andhra Pradesh mein ASIP, 480 crore. Aur reporton ke mutabik May mein Gujarat ki do unit aur manzoor hui: Dholera mein gallium nitride display fab, aur Surat mein packaging unit, milakar qareeb 3,936 crore.*<br>**Beat:** VERIFY the two May units on an official page before publish | Four small cards in a row: PUNJAB / CDIL, ANDHRA PRADESH / ASIP, DHOLERA / CRYSTAL MATRIX, SURAT / SUCHI SEMICON. The last two carry a 'per press reports' tag. | S2 (first two); S15 (last two, press reports; official page not opened) | Punjab and Andhra cards 0 to 8 s; a beat of silence; the two Gujarat cards deal in with the 'per press reports' tag. | CDIL (Punjab): Rs 117 crore, expansion of an existing facility [S2]; ASIP (Andhra Pradesh): Rs 480 crore [S2]; Crystal Matrix (GaN display fab, Dholera) and Suchi Semicon (OSAT, Surat): about Rs 3,936 crore together, approved 5 May 2026 [S15] | SVG cards + GSAP |
| 4.10 | 6:30 (15 s) | अब बारहों पर मुहर। तीन चालू। धोलेरा बन रहा है। बाक़ी आठ के लिए मुझे किसी आधिकारिक पन्ने पर आज की स्थिति नहीं मिली। इसलिए उन पर लिखा है: पता नहीं।<br>*Ab barahon par muhar. Teen chalu. Dholera ban raha hai. Baaqi aath ke liye mujhe kisi adhikarik panne par aaj ki sthiti nahin mili. Isliye un par likha hai: pata nahin.*<br>Holds: 2 s silent<br>**Beat:** honesty beat 2: the unknowns are shown, not hidden | Status board: twelve rows (company, state, Rs crore, stamp, source). Stamps land row by row; the eight 'pata nahin' stamps are hatched grey. | Rs crore and states from S2 (first ten) and S15 (last two); stamps from S1, S3, S11 | Rows slide in, stamps thud, grey stamps fade rather than thud. | per-project investments and states [S2]; Crystal Matrix (Dholera, GaN display) and Suchi Semicon (Surat, OSAT), approved 5 May 2026, about Rs 3,936 crore together [S15] | HTML table in HyperFrames + GSAP |
| 4.11 | 6:45 (11 s) | सानंद और धोलेरा दोनों अहमदाबाद ज़िले में हैं, सीधी दूरी लगभग चौरासी किलोमीटर। गुजरात का यह छोटा-सा हिस्सा भारत की चिप कहानी का केंद्र है।<br>*Sanand aur Dholera dono Ahmedabad zile mein hain, seedhi doori lagbhag 84 kilometre. Gujarat ka yeh chhota-sa hissa India ki chip kahani ka kendra hai.* | Gulf of Khambhat map: one green Micron pin at Sanand plus two green pins for Kaynes and CG marked '* per press, verify', one pin at Dholera (amber), straight dashed line with '~84 km (straight line)'. Other states appear only as a plain list on the right: Assam, Uttar Pradesh, Odisha, Punjab, Andhra Pradesh. | Natural Earth land 1:50m (coast only); pins from Wikipedia coordinates; distance is our arithmetic | Zoom from the full-Gujarat framing to the Sanand to Dholera pair; dashed line draws. | ~84 km straight-line, Sanand to Dholera [CALC]; both in Ahmedabad district [S14]; Kaynes and CG at Sanand: press reports only [S16] | D3 map (d3-geo) + GSAP |

#### Chapter 5: धोलेरा: जो अभी बन रहा है  (Dholera: jo abhi ban raha hai)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 5.1 | 6:55 (13 s) | सबसे बड़ा दाँव धोलेरा की फ़ैब है। सरकारी दस्तावेज़ में: टाटा इलेक्ट्रॉनिक्स, ताइवान की पीएसएमसी के साथ, इक्यानवे हज़ार पाँच सौ छब्बीस करोड़ रुपये, और हर महीने पचास हज़ार वेफ़र की योजना।<br>*Sabse bada daanv Dholera ki fab hai. Sarkari dastavez mein: Tata Electronics, Taiwan ki PSMC ke saath, 91,526 crore rupaye, aur har mahine 50,000 wafer ki yojana.* | Project card: TATA ELECTRONICS + PSMC, DHOLERA, Rs 91,526 crore, 50,000 wafer starts per month (planned). | none | Card builds line by line. | Rs 91,526 crore; 50,000 wafer starts per month; technology partner PSMC, Taiwan [S2] | SVG card |
| 5.2 | 7:08 (10 s) | तेरह मार्च दो हज़ार चौबीस को इलेक्ट्रॉनिक्स और आईटी मंत्री ने कहा था: धोलेरा से पहली चिप दिसंबर दो हज़ार छब्बीस में निकलेगी।<br>*13 March 2024 ko Electronics aur IT mantri ne kaha tha: Dholera se pehli chip December 2026 mein niklegi.* | Timeline strip: MAR 2024 quote card ('The first chip from Dholera plant will be out in December 2026', PTI); SEP 2026 Tata-Kelington card; DEC 2026 marker drawn dashed with a question mark. | none | Timeline draws left to right; the DEC 2026 marker stays dashed. | quote dated 13 Mar 2024 [S12] | SVG timeline + GSAP |
| 5.3 | 7:18 (10 s) | [दो में से एक लाइन, सत्यापन के बाद] क) छब्बीस अक्टूबर दो हज़ार छब्बीस तक मुझे ऐसा कोई आधिकारिक पन्ना नहीं मिला जो पहली चिप की नई तारीख़ बताए। ख) नई आधिकारिक तारीख़ यह है: [तारीख़ और स्रोत]।<br>*[Do mein se ek line, verification ke baad] A) 26 October 2026 tak mujhe aisa koi adhikarik panna nahin mila jo pehli chip ki nayi taareekh bataye. B) Nayi adhikarik taareekh yeh hai: [date aur source].*<br>Holds: 1.5 s silent<br>**Beat:** VERIFY BEFORE PUBLISH: wording A or B (timing uses branch A) | The dashed DEC 2026 marker either stays dashed with 'no official new date found' or is replaced by the official date with its source line. | none | Marker either holds or snaps to the new date. | press reports of a later date are contested and are NOT shown on screen [S12] | SVG + GSAP |
| 5.4 | 7:28 (11 s) | सितंबर में टाटा ने बताया कि मलेशिया की कंपनी केलिंगटन ज़रूरी इंफ़्रास्ट्रक्चर और सिस्टम लगाने में मदद करेगी, ताकि फ़ैब वेफ़र उत्पादन के लिए तैयार हो सके।<br>*September mein Tata ne bataya ki Malaysia ki company Kelington zaroori infrastructure aur system lagane mein madad karegi, taaki fab wafer utpadan ke liye taiyar ho sake.* | Quote card with the company's wording ('accelerate the facility's operational readiness for silicon wafer production') and the date. | none | Quote types on, key phrase underlined. | Kelington to support critical infrastructure and systems; 'operational readiness for silicon wafer production'; planned investment US$11 billion; 12-inch (300 mm) fab [S11] | SVG quote card |
| 5.5 | 7:39 (20 s) | उसी महीने टाटा ने सोजित्ज़ कॉर्पोरेशन और एनआरएस कॉर्पोरेशन के साथ धोलेरा फ़ैब के लिए सेमीकंडक्टर मटीरियल की सप्लाई चेन पर साझेदारी की घोषणा की, और सुमितोमो केमिकल के साथ मटीरियल पर एमओयू की भी। यानी फ़ैब सिर्फ़ मशीनों से नहीं, मटीरियल की पूरी श्रृंखला से चलती है।<br>*Usi mahine Tata ne Sojitz Corporation aur NRS Corporation ke saath Dholera fab ke liye semiconductor material ki supply chain par saajhedari ki ghoshna ki, aur Sumitomo Chemical ke saath material par MoU ki bhi. Yaani fab sirf machinon se nahin, material ki poori shrinkhla se chalti hai.* | Three logo-free name chips (text only) linked to a DHOLERA FAB node: SOJITZ + NRS, SUMITOMO CHEMICAL, KELINGTON; each tagged with its release date. | none (network diagram) | Kelington node first (0 to 6 s), then Sojitz+NRS and Sumitomo chips connect one by one. | partnership with Sojitz Corporation and NRS Corporation on a semiconductor materials supply chain for Dholera Fab; MoU with Sumitomo Chemical (headlines dated 18 Sep 2026) [S10] | SVG network + GSAP |
| 5.6 | 7:59 (12 s) | तो मुहर साफ़ है: बन रहा है। पहली चिप कब? फ़ैब में हर तारीख़ एक वादा है, जब तक कोई वेफ़र बाहर न निकले।<br>*Toh muhar saaf hai: ban raha hai. Pehli chip kab? Fab mein har taareekh ek vaada hai, jab tak koi wafer bahar na nikle.*<br>Holds: 1.5 s silent | Big amber stamp BAN RAHA HAI over the Dholera card; a faint empty wafer tray below it. | none | Stamp thud, slow zoom out. | none | SVG + GSAP |

#### Chapter 6: इसका मतलब और आगे क्या देखें  (Iska matlab aur aage kya dekhein)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 6.1 | 8:11 (6 s) | तो आज का हिसाब: तीन चालू, एक बन रहा है, आठ में स्थिति पक्की नहीं।<br>*Toh aaj ka hisaab: teen chalu, ek ban raha hai, aath mein sthiti pakki nahin.* | The 4x3 grid from 0.5, now filled: 3 green, 1 amber, 8 hatched grey. | none | Grid fills in order. | as of 26 Oct 2026, from the sources shown [S1] | SVG + GSAP |
| 6.2 | 8:17 (13 s) | भारत में अभी जो चल रहा है, वह मुख्य रूप से पैकेजिंग और टेस्ट है। वेफ़र बनाने वाली बड़ी फ़ैब अभी बन रही है। दोनों ज़रूरी हैं, पर दोनों अलग हैं।<br>*India mein abhi jo chal raha hai, woh mukhya roop se packaging aur test hai. Wafer banane wali badi fab abhi ban rahi hai. Dono zaroori hain, par dono alag hain.* | The two-factory icons from 1.6 with stamps: PACKAGING = chalu, FAB = ban raha hai. | none | Stamps land on the icons. | none | SVG + GSAP |
| 6.3 | 8:30 (12 s) | जुलाई में कैबिनेट ने सेमीकॉन दो पॉइंट ज़ीरो मंज़ूर किया, एक लाख सत्ताईस हज़ार पाँच सौ करोड़ रुपये के बजट के साथ। असली नतीजे अगले कुछ साल में दिखेंगे।<br>*July mein cabinet ne Semicon 2.0 manzoor kiya, 1,27,500 crore rupaye ke budget ke saath. Asli nateeje agle kuch saal mein dikhenge.* | Number card: SEMICON 2.0, approved July 2026, Rs 1,27,500 crore, next to Semicon 1.0 (Dec 2021, Rs 76,000 crore). | none | Cards slide in. | Semicon 2.0 approved July 2026, Rs 1,27,500 crore [S1]; Semicon 1.0 approved Dec 2021, Rs 76,000 crore [S1] | SVG cards |
| 6.4 | 8:42 (13 s) | अगले तीन संकेत देखिए। एक: धोलेरा से पहले वेफ़र की आधिकारिक तारीख़। दो: चौथी कंपनी का नाम, जो इस साल शुरू करने वाली है। तीन: बाक़ी आठ प्रोजेक्ट की आधिकारिक स्थिति।<br>*Agle teen sanket dekhiye. Ek: Dholera se pehle wafer ki adhikarik taareekh. Do: chauthi company ka naam, jo is saal shuru karne wali hai. Teen: baaqi aath project ki adhikarik sthiti.* | Three checkpoint cards on a simple horizontal track (not a calendar); each has an empty checkbox. | none | Checkboxes draw in; the track fills as each card lands. | one more company expected to begin operations in 2026 [S1] | SVG + GSAP |
| 6.5 | 8:55 (10 s) | अगली बार कोई कहे भारत में चिप बनी, तीन सवाल पूछिए: वेफ़र कहाँ बना? पैकेजिंग कहाँ हुई? और स्रोत कौन-सा है?<br>*Agli baar koi kahe India mein chip bani, teen sawaal poochhiye: wafer kahan bana? Packaging kahan hui? Aur source kaun-sa hai?*<br>Holds: 1 s silent<br>**Beat:** Shorts cut point 5 candidate | Three-question card, the one frame worth a screenshot; the four stamps along the bottom. | none | Questions appear one per beat. | none | SVG + GSAP |
| 6.6 | 9:05 (22 s) | इस सीरीज़ में हम ऐसे ही हर बड़े प्रोजेक्ट पर मुहर लगाएँगे। अगली बार: एक नदी, एक बाँध, एक नहर। बनी, या सिर्फ़ मंज़ूर? यह वीडियो निवेश की सलाह नहीं है। आवाज़ कंप्यूटर-जनित है। सारे स्रोत डिस्क्रिप्शन में हैं।<br>*Is series mein hum aise hi har bade project par muhar lagayenge. Agli baar: ek nadi, ek baandh, ek nahar. Bani, ya sirf manzoor? Yeh video nivesh ki salah nahin hai. Awaaz computer-janit hai. Saare source description mein hain.*<br>Holds: 6 s silent | End card: next-video teaser tile, the four-stamp series mark, a source ledger QR-less list ('sources in the description'), small disclaimer lines. | none | Teaser tile slides in at 10 s from the end; end-screen slots reserved. | none | SVG + GSAP |

<!-- /GEN:shots -->

## 8. Sound notes

- **Voice:** Kokoro for the draft, with Devanagari text and the TTS rules already used in Brahmand (numbers spelled in Hindi words, English words in Devanagari; the VO column is already written that way). Avoid "हफ़्ते" (Kokoro garbles it; use "सात दिन" or "अगली बार"). Calm pace; no dramatic voice on the unknown stamps. Sarvam Bulbul for the final is a **paid** call: ask Ishan before any test (`CLAUDE.md` standing rules).
- **Music:** a quiet, steady bed at about -26 LUFS under the voice, cut out completely for the 0.8 to 3.0 s holds (0.2, 2.2, 3.7, 4.10) so the silence reads as a beat. No music during the quiz countdown (3.7). Free-licence source to be chosen by Ishan; the licence terms must be read before use (not checked).
- **Effects, few and soft:** a dry paper "thud" for every stamp (a softer, shorter thud for the grey पता नहीं stamps so they sound less certain); a faint tick for the counters; a single low swell under the 28 Feb Sanand reveal. No whooshes on every cut.
- **Silence is content:** the quiz countdown (3 s), the 0.8 s pause after "कहाँ बनी?", and the 2 s on the status board are all unvoiced on purpose.
- **Disclosure line** at the end (6.6) says the voice is computer-generated. A TTS narration over diagrams is not a photoreal synthetic scene, so YouTube's altered-content label is not expected (`research/niche/ai-channels-2026-10/monetisation.md` 1.3); disclosing costs nothing.

## 9. Shorts: 5 cut points

Each Short is vertical (9:16) and re-laid-out, not cropped, from the same components; first 2 s is the hook, the last 3 s points to the full video. Lengths below are computed from the same timing as the long video.

<!-- GEN:shorts -->
| # | Short (30 to 60 s) | Cut from | Length (computed) | Hook (first 2 s) | Note |
|---|---|---|---|---|---|
| 1 | Phone India mein bana, chip? | shots 0.1, 0.2, 0.3, 0.4, 0.5 (first at 0:00) | 34 s | Aapka phone India mein bana hai (99.2%). Par uske andar ki chip? | Native cold open; ends on the 12-stamp grid, then a pointer to the full video. |
| 2 | Duniya mein EUV machine sirf ek company banati hai | shots 2.2, 2.3, 2.4, 2.5 (first at 1:38) | 31 s | Duniya ki sabse bareek chip ek hi company ki machine se chhapti hai. | The Taiwan 60 percent and 90 percent bars are the payoff. |
| 3 | Micron ka 'made in India' memory: wafer kahan se? | shots 3.3, 3.4, 3.6 (first at 3:05) | 29 s | 'Made in India' memory chip. Par wafer? Company khud kya likhti hai. | Keep the Micron quote card on screen for a full 2 s; neutral tone. |
| 4 | 12 chip projects, 3 chalu | shots 3.7, 4.2, 4.3, 4.10 (first at 3:46) | 54 s | 12 chip projects mein se kitne aaj chalu hain? Guess karo. | Quiz hook from 3.7, then the status board with the eight 'pata nahin' stamps kept in. |
| 5 | Dholera fab: December 2026 ka vaada | shots 5.2, 5.3, 5.6 (first at 7:08) | 31 s | Mar 2024: 'Dholera se pehli chip December 2026 mein'. Aaj kya status hai? | Publish only after beat 5.3 is verified; wording A or B decides the ending. |
<!-- /GEN:shorts -->

Shorts earn almost nothing in India ($0.008 RPM, AIR Media-Tech via `monetisation.md`) and do not count toward watch hours; they are for reach and for sending viewers to the long video. Shorts 3 and 5 are the two most sensitive and are published only after the verify items in section 12.

## 10. Retention plan

<!-- GEN:stats -->
- Computed length **9:28** (568 s), 1299 spoken words, 49 shots, average shot 11.6 s, silent holds 22.6 s in total.
- Longest shots: 4.1 (23 s), 6.6 (22 s), 4.4 (22 s), 4.9 (21 s), 5.5 (20 s), 4.6 (18 s). Each of these has two or more timed sub-beats in its Motion cell, so the picture still changes every 6 to 8 s.
- Cold open (chapter 0) runs 0:00 to 0:34; first 3 s carry 7 words (limit 7 for a 3-second hook).
<!-- /GEN:stats -->

Where the viewer is re-hooked or interrupted (generated from the `beat` fields):

<!-- GEN:beats -->
| Time | % in | Shot | Device |
|---|---|---|---|
| 1:14 | 13% | 1.6 | re-hook 1: two factories, not equal |
| 1:58 | 21% | 2.5 | pattern interrupt: the scale jump |
| 2:21 | 25% | 2.7 | soft CTA at about 25 percent |
| 2:31 | 27% | 2.8 | open loop (Dholera) held to chapter 5 |
| 3:34 | 38% | 3.6 | payoff of the cold-open loop |
| 3:46 | 40% | 3.7 | pattern interrupt: quiz with a silent countdown |
| 5:09 | 54% | 4.5 | pattern interrupt: the lopsided bar |
| 5:21 | 56% | 4.6 | re-hook 2 (about 60 percent in) and honesty beat 1: approved is not spent |
| 6:09 | 65% | 4.9 | VERIFY the two May units on an official page before publish |
| 6:30 | 69% | 4.10 | honesty beat 2: the unknowns are shown, not hidden |
| 7:18 | 77% | 5.3 | VERIFY BEFORE PUBLISH: wording A or B (timing uses branch A) |
| 8:55 | 94% | 6.5 | Shorts cut point 5 candidate |
<!-- /GEN:beats -->

Other devices, all in the shot table: a question every chapter closes ("हाँ भी, नहीं भी" opens at 0:21 and is paid off at 3:34; "धोलेरा" is promised at 2:31 and delivered in chapter 5); one soft call to follow (2:21, shot 2.7, about 25% in) and none before the viewer has had a payoff; the status board (4.10) reveals one stamp at a time so the viewer waits for each. Chapter 4 (the project cards) is the dullest stretch (about 3 minutes of numbers), so it is cut into 4 short card sets with one thud per stamp and a 1 s silence before the Gujarat pair. After upload, check the retention graph at 3:46 (quiz), 4:16 (the twelve blocks) and 6:30 (the board) and cut the cards if the curve falls there.

## 11. Map and data rules for this video

- **No country borders and no external boundary of India** is drawn in any frame. Maps are (a) the Gulf of Khambhat coast at 1:50m (Natural Earth, merged land, so there are no borders), (b) a world silhouette of merged land at 1:110m for ASML and Taiwan, and (c) plain text cards for other states. This avoids the Survey of India map-law exposure (`open-source-toolkit.md` section 4) without asking SoI for anything.
- Pins use Wikipedia coordinates (Sanand 22.98 N 72.38 E, Dholera 22.248 N 72.195 E, Veldhoven 51.42 N 5.405 E). The 84 km Sanand to Dholera figure is a straight-line (haversine) calculation from those coordinates, rounded; label it "straight line".
- If a later episode needs an India-wide map, it must use the Survey of India outline (terms check first) and add "boundary as per Survey of India" to the end card.
- Land data and the build's licences: `data/SOURCES.md`.

## 12. Production estimate (honest) and open items

**Hours, one person plus Claude, using the toolkit above.** These are my estimates from the shot list, not measurements; the first video pays for the reusable parts.

| Task | Hours | Notes |
|---|---|---|
| Verify open items in a browser (below) and finalise the script (5.3 wording, status stamps) | 3 to 4 | Needs Ishan's browser: the PIB pages refuse automated readers |
| Reusable components in HyperFrames (stamp, status card, counter, bar, quote card, flow diagram, timeline, board table, wafer and die grid, layer stack, coast map, end card) | 10 to 14 | About 12 components; all SVG + GSAP; the maps are D3 paths computed once |
| Assemble the 49 shots on one timeline | 6 to 8 | Per-shot data is already in `video1.src.json` |
| Kokoro voice, timing check, caption file | 2 to 3 | Re-time from audio; update `gen.py` numbers |
| Sound pass | 1 to 2 | |
| Review at low-res previews, fix, final render | 3 to 4 | |
| Thumbnail (from the concept), title, description, chapters, source list | 1 to 2 | |
| 5 vertical Shorts | 5 to 6 | Layouts differ; reuse the components |
| **Total** | **31 to 43 hours** | About 35 h is a fair planning figure. Later episodes should need fewer hours once the components exist (assumption, not tested), but each needs its own fact check, which is the real cost. |

**Verify before production or publish (also in `FACT-CHECK.md`):**

1. **The statuses of the eight "पता नहीं" projects**, from current PIB or MeitY pages (Tata Assam, Vama Sundari, 3D Glass, SiCSem, CDIL, ASIP, Crystal Matrix, Suchi Semicon) and the name of the fourth company PIB says is expected to start in 2026.
2. **Beat 5.3, the Dholera first-chip date.** The only official-looking date I found is the March 2024 promise of December 2026 (PTI). Press reports of a later commercial date (mid-2028) and a different first node come from one critical article that I could not tie to an official page; they are not used. Open the ministry or Tata page and choose line A or line B.
3. **Kaynes (31 Mar 2026) and CG Semi (4 Jul 2026) start dates** are from press only; PIB confirms they started production but not the dates, so no date is shown on screen for them.
4. **The two May 2026 units** (Crystal Matrix, Suchi Semicon, about ₹3,936 crore together): the official page returned HTTP 403; I used press reports. The 12-unit total is from PIB.
5. **"Sand to silicon"** (shot 1.3): Intel's 2012 post is the usual reference but its body did not open; the claim is common and not shown with a number.
6. **Micron cleanroom size** (>500,000 sq ft) appeared in a search extract but not in the page text I read, so it is not on screen.
7. Legal: no stock views, no "buy" language; Kaynes and CG Power are listed companies. The video is not investment advice (6.6 says so).

## 13. Source codes used in the shot table

<!-- GEN:sources -->
- **S1**: PIB Research, 'Manufacturing Momentum: Building a Self-Reliant India', 14 Aug 2026
- **S2**: PIB Research, 'India Semiconductor Mission 2.0', 7 Feb 2026
- **S3**: Micron press release, 'Micron Celebrates Opening of India's First Semiconductor Assembly and Test Facility', 28 Feb 2026
- **S4**: PMO statement as quoted by Organiser, 28 Feb 2026
- **S5**: ASML FY2024 annual report (SEC Form 6-K)
- **S6**: ASML, 'EUV lithography systems' page
- **S7**: SIA, 'How are semiconductors made?' overview page
- **S8**: SIA, Stage 3 front-end manufacturing page
- **S9**: SIA, Stage 4 back-end manufacturing page
- **S10**: Tata Electronics home page (headlines dated 18 Sep 2026)
- **S11**: Tata Electronics + Kelington release, as reprinted by BIS Infotech, 24 Sep 2026
- **S12**: PTI via The Week, 13 Mar 2024
- **S14**: Wikipedia (coordinates of Sanand, Dholera, Jagiroad, Veldhoven)
- **S15**: Cabinet decision of 5 May 2026 on two more units (search extracts; PMO page returned 403)
- **S16**: CG Semi start of commercial production, 4 Jul 2026 (search extracts only)
- **S17**: Kaynes Semicon start of operations, 31 Mar 2026 (search extracts only)
- **S20**: Rajya Sabha Unstarred Question 1496, MeitY, 12 Dec 2025
- **CALC**: Our arithmetic from S1 and S2
<!-- /GEN:sources -->
