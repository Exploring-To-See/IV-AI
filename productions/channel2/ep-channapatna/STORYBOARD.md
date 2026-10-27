# IV-AI Bharat, Zila aur Shehar, episode 1: Channapatna toys (storyboard, script, fact check)

| | |
|---|---|
| Working title | **चन्नपटना: एक छोटे शहर के खिलौने दुनिया तक कैसे पहुँचे? \| Channapatna Toys, Sourced** |
| Shelf and slot | Shelf 1 "Zila aur Shehar", first long episode (`research/niche/channel2-2026-10/endless-engine.md` section 7.4, row 1); the GI row is Channapatna Toys and Dolls |
| Format | Hindi (Devanagari VO for Kokoro or Sarvam, Roman Hinglish captions), 16:9 long video, two characters (Ishu asks, IV-AI draws the maps), map and "one chart, one story" visuals, plus 5 Shorts |
| Length | **8:27 computed** (target 8 to 10 min), 1,174 spoken words, 38 shots, 26 key frames. Shot 2.14 is optional (17 s); without it 8:10 |
| Status | Storyboard and script for Ishan's review, 27 Oct 2026. Not voiced, not built, not public |
| As-of date for every status on screen | **27 Oct 2026** (the date the sources were read) |
| Source of truth | `src/ep.src.json` (edit there, then `python3 src/gen.py && node src/sheet.mjs` from this folder). The chapter, shot, Shorts, beats, stats and source blocks below between the GEN markers are generated; do not edit them by hand |
| Companion files | `storyboard-sheet.png` / `.html` (26 key frames), `thumbnail-concept.png` / `.html`, `FACT-CHECK.md`, `SOURCES-IMAGES.md`, `data/SOURCES.md` |

## 1. The subject, and why this angle

**Subject: "A small town's toys reached the world. What do the opened documents actually say about how they are made, who started it, how many people make them, and what the GI tag protects?"**

Why this and not a "history of Channapatna":

- **It uses the channel's own rule as the plot.** The first 30 seconds promise solid line = a page we opened, dashed line = a claim or story, hatched stamp = "pata nahi". Then the episode earns it: the origin story has three versions that disagree (Tipu Sultan and Persian artisans; a Gazetteer saying early 20th century; a craftsman who went to Japan or Punjab), the artisan counts are five numbers that count five different things, and the colour question has three sources with three answers.
- **It has one real twist that is checkable.** The cold-open line "colour is melted, not painted" is true on two sources (GI application 2005, FAO 1991). The popular line "natural colours" is not settled: the 1991 FAO case study lists synthetic aniline dyes and a white mineral pigment; the 2005 application mentions the same pigment; the Ministry of Tourism page says vegetal dyes. We stamp today's colours "pata nahi" and say plainly that the video is not a safety certificate.
- **It is evergreen and sourced from pages we could open.** The 2005 GI application (a scan), the FAO 1991 case study, the PIB Research note of 4 Aug 2026, the Tourism page, Sahapedia, Mongabay India, an IMEDF note. The PIB press pages and the GI Registry's own site refused automated readers, so the Registry entry (GI number, grant date, authorised users, approved area) is **not opened** and is a listed verify item.
- **It is a template that does not look like a template.** Every future "Zila aur Shehar" row can reuse the engine (map, process, three-sources-disagree beat, count chart, GI card) but the question and the twist change each time (originality rule, `CHANNEL.md` section 6).

## 2. Title options (3)

| # | Title | Why |
|---|---|---|
| 1 (**recommended**) | **चन्नपटना: एक छोटे शहर के खिलौने दुनिया तक कैसे पहुँचे? \| Channapatna Toys, Sourced** | A named thing plus a question: the pattern that won on the closest successful account (Stories That Matter, median 248K, `endless-engine.md` 0 and 7.4). Pairs with the thumbnail's hook line "रंग पिघलता है" |
| 2 | **रंग लगाया नहीं, पिघलाया जाता है: चन्नपटना के खिलौने कैसे बनते हैं \| GI Toys of Karnataka** | The cold-open line as the title. Strong curiosity, but it can read as "colour is not paint" clickbait; keep for an A/B test |
| 3 | **चन्नपटना के खिलौनों के रंग किस चीज़ के हैं? तीन पन्ने, तीन जवाब \| Channapatna Toy Colours** | The honest twist as the title. Best for comments, narrower search match; it hints at safety, so the description must carry "jaankari hai, salah nahi" |

Never put in a title: "natural colours", "safe for children", "chemical free", "first/oldest toy craft", or any rank of states or toys (no rankings rule).

## 3. Thumbnail concept (`thumbnail-concept.png`, 1280x720)

![thumbnail concept](thumbnail-concept.png)

- Left: **रंग / पिघलता है** in big paper-white type with a teal underline (3 words, readable at 168 px). Bottom-left in kesar: "चन्नपटना के खिलौने".
- Right: a stack of coloured lac bands (a turned top, drawn in the lit style) with a lac stick entering from the right and a warm glow at the contact point. Bottom-right: the Karnataka district shapes in dark slate with one glowing pin for Channapatna (no India outline, no neighbour states).
- Rules: no person, no real toy photo with a deity, no logo, no claim word; the headline is true on two opened sources (S1, S3). The final version should add Ishu and IV-AI small from `productions/ivai-cast/brand/templates/thumbnail.html` (one on each side), then run the 168 px check.
- A/B variant: "तीन पन्ने, तीन जवाब" on three stacked source cards with the hatched stamp.

## 4. Cast, look and tools

- **Ishu** (curious) asks the question that the viewer would ask; **IV-AI** draws the maps and states what is solid, dashed, or unknown, and always says "jaankari hai, salah nahi" when a safety question comes up (shot 2.13). Poses used from `productions/ivai-cast/cast/`: Ishu talk, think, surprised; IV-AI talk, point. Voices: Kokoro `hm_psi` +2 semitones (Ishu), `hf_beta` with a light chorus (IV-AI); Sarvam Bulbul only if Ishan approves a paid call. Listen-check every line (Whisper small never hears "ए" in "आई वी ए आई"; Kokoro garbles "हफ़्ते", so shot 6.2 says "अगली बार").
- **Map rule from the cast kit:** solid = built or confirmed, dashed kesar = proposed or claimed. Here: **solid teal = page opened and read, dashed kesar = claim or story, hatched grey = pata nahi.** Same grammar, one more stamp.
- **Visual style:** lit hero shots (cold open, friction close-up, hand lathe, Ishu and IV-AI at the table, about 20 to 25% of runtime), cheaper map-template and diagram style for the rest. The sheet frames are paper-and-ink sketches of layout and content; the build uses the cast tokens (ink `#171B23`, beam `#19D3C5`, kesar `#F2792C`, Hind and Tiro Devanagari, OFL).
- **Maps:** `data/karnataka-adm2.json` (30 Karnataka district shapes, geoBoundaries ADM2, boundary year 2021, ODbL: attribute "District shapes: geoBoundaries, ODbL 1.0, boundary year 2021" in the corner badge and in the description). Never India's outline, never a neighbour state's outline; lac origin is shown as text labels at the frame edge. The inter-state edge near Belagavi is never zoomed. The shapes are not current (31 districts today; Ramanagara renamed Bengaluru South in May 2025): shot 1.3 says so on screen.
- **Tools (all free):** HyperFrames CLI `npx hyperframes@0.8.150` with `DO_NOT_TRACK=1` and `HYPERFRAMES_NO_TELEMETRY=1`; previews at 960x540 for the long cut and 540x960 for each Short before any final render; d3-geo for maps; Kokoro and Whisper for voice and caption timing; GSAP for motion.
- **Photos and clips:** only the files logged in `SOURCES-IMAGES.md` (Wikimedia Commons, per-file licence) or Ishan's own footage. Toy selection rule: animals, fruit, tops, rattles, bead strings, whistles; no deity or saint figure, even a small one (the FAO list shows mythology dolls are made; shot 2.10 says we skip them). No close-up of an identifiable artisan's face without a model release.
- **Cost:** no paid call needed for the storyboard or a first cut. A field shoot at Channapatna (the best hero footage: lathe, lac stick, palm leaf) would be Ishan's own time and travel; stock or Commons stills are the fallback.

## 5. Chapters, timestamps and the description list

<!-- GEN:chapters -->
| # | Chapter (paste into the YouTube description) | Starts | Ends | Words | Holds (s) |
|---|---|---|---|---|---|
| 0 | कोल्ड ओपन: रंग पिघलता है / Cold open: rang pighalta hai | 0:00 | 0:32 | 71 | 1.4 |
| 1 | नक्शे पर चन्नपटना / Naksha par Channapatna | 0:32 | 1:38 | 153 | 2 |
| 2 | खिलौना बनता कैसे है / Khilona banta kaise hai | 1:38 | 4:29 | 397 | 5 |
| 3 | शुरुआत किसने की? तीन जवाब / Shuruaat kisne ki? Teen jawab | 4:29 | 5:50 | 195 | 0 |
| 4 | कितने कारीगर? पाँच संख्याएँ / Kitne kaarigar? Paanch sankhyaayein | 5:50 | 7:04 | 170 | 3 |
| 5 | जी-आई की मुहर क्या करती है / GI ki muhar kya karti hai | 7:04 | 8:00 | 130 | 2 |
| 6 | आज का नक्शा और अगला / Aaj ka naksha aur agla | 8:00 | 8:27 | 58 | 3 |
| | **Total** | 0:00 | **8:27** | **1174** | 16.4 |

Description-ready chapter list:

```
0:00 Cold open: rang pighalta hai
0:32 Naksha par Channapatna
1:38 Khilona banta kaise hai
4:29 Shuruaat kisne ki? Teen jawab
5:50 Kitne kaarigar? Paanch sankhyaayein
7:04 GI ki muhar kya karti hai
8:00 Aaj ka naksha aur agla
```
<!-- /GEN:chapters -->

## 6. Shot table

Columns: shot, time, who speaks and the Devanagari VO with the Roman caption, on-screen visual, map or data used, motion, numbers on screen with source codes (S1 to S15 are listed in section 9 and in `FACT-CHECK.md`), tool.

<!-- GEN:shots -->
#### Chapter 0: कोल्ड ओपन: रंग पिघलता है  (Cold open: rang pighalta hai)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 0.1 | 0:00 (4 s) | **Ishu:** रंग लगाया नहीं जाता, पिघलाया जाता है।<br>*Rang lagaya nahi jaata, pighlaya jaata hai.*<br>Holds: 0.4 s silent | Macro of a wooden top spinning on a lathe, a lac stick pressed on it; the stick tip glows and a ribbon of colour smears across the wood. No cast yet; only the object. Source tag bottom-left. | none (no map) | Slow push-in 3 s; stick contact flash at 1.2 s; colour ribbon wipes along the top over 1.5 s. | colour is melted lac applied by friction, not brushed paint [S1, S3] | Own render or licensed macro clip; fallback: layered SVG + GSAP |
| 0.2 | 0:04 (6 s) | **Ishu:** ये लट्टू एक छोटे शहर में बना है, बेंगलुरु से करीब साठ किलोमीटर दूर।<br>*Ye lattu ek chhote shehar mein bana hai, Bengaluru se kareeb saath kilometre door.* | Ishu holds the top beside the map table; the table lights a Karnataka interior map (state outline only, no India outline). A pin drops on Channapatna; Bengaluru and Mysuru as dots, a solid line between them. | Karnataka district shapes (geoBoundaries ADM2, ODbL, 2021); pin at 12.653 N, 77.205 E; Bengaluru and Mysuru dots | Pin drops with a bounce; solid line draws Bengaluru to Mysuru; '~60 km' label appears. | about 60 km from Bengaluru (state highway to Mysuru) [S1] | ivai-cast rig + SVG map + GSAP |
| 0.3 | 0:10 (6 s) | **IV-AI:** मैं आईवी-एआई हूँ। आज का सवाल: इस छोटे शहर के खिलौने दुनिया तक कैसे पहुँचे?<br>*Main IV-AI hoon. Aaj ka sawaal: is chhote shehar ke khilone duniya tak kaise pahunche?* | IV-AI points at the pin; light threads leave the pin toward the edge of the table, ending on five small labels: USA, UK, Germany, Italy, Netherlands (export destinations named in the 2005 application). | none beyond labels (no world or India outline drawn) | Five thin threads fan out of the pin, one per label, 0.2 s apart. | export destinations named in 2005: USA, UK, Germany, Italy, Netherlands [S1] | ivai-cast rig + SVG + GSAP |
| 0.4 | 0:16 (6 s) | **Ishu:** और एक सवाल मेरा: इन खिलौनों में 'कुदरती रंग' का मतलब सच में क्या है?<br>*Aur ek sawaal mera: in khilono mein 'kudrati rang' ka matlab sach mein kya hai?* | Ishu in 'think' pose; a speech card 'कुदरती रंग = ?' floats beside the top. | none | Card pops in with a small question-mark wobble. | none | ivai-cast rig + SVG |
| 0.5 | 0:22 (9 s) | **IV-AI:** नक्शा खोलो, सच देखो। जिस पन्ने को हमने खोला, उसका नाम बताएँगे। जो नहीं खुला, उस पर लिखेंगे: पता नहीं।<br>*Naksha kholo, sach dekho. Jis panne ko humne khola, uska naam batayenge. Jo nahi khula, us par likhenge: pata nahi.*<br>Holds: 1 s silent<br>**Beat:** Rule of the channel stated in the first 30 s (solid / dashed / pata nahi) | Legend card on the table: solid line = 'पन्ना खुला, पक्का'; dashed kesar line = 'दावा या कहानी'; hatched stamp = 'पता नहीं'. Title card 'चन्नपटना' lands. | none | Three legend rows slide in; title card stamps with a thud at the end. | none | SVG + GSAP |

#### Chapter 1: नक्शे पर चन्नपटना  (Naksha par Channapatna)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 1.1 | 0:32 (19 s) | **IV-AI:** कर्नाटक का नक्शा। बेंगलुरु और मैसूरु के बीच की सड़क पर चन्नपटना। सन दो हज़ार पाँच के जी-आई आवेदन में यह चन्नपटना तालुक का मुख्यालय है; तालुक पाँच सौ चौंतीस वर्ग किलोमीटर, आबादी करीब ढाई लाख, जनगणना दो हज़ार एक।<br>*Karnataka ka naksha. Bengaluru aur Mysuru ke beech ki sadak par Channapatna. 2005 ke GI aavedan mein yeh Channapatna taluk ka mukhyalay hai; taluk 534 varg km, aabaadi kareeb dhai lakh, janganana 2001.*<br>Holds: 2 s silent | Zoom from the Karnataka map to the Bengaluru-Mysuru corridor; Channapatna pin with a taluk label card (534 sq km, 2.52 lakh, 2001). | geoBoundaries ADM2 districts (2021) Bangalore Rural, Ramanagara, Mandya, Mysore highlighted; labels from S1 | Camera zoom 2 s; label card slides in at 4 s. | taluk area 534 sq km (2001) [S1]; taluk population 2.52 lakh (2001 census) [S1]; about 60 km from Bengaluru [S1] | SVG map (d3-geo) + GSAP |
| 1.2 | 0:51 (13 s) | **Ishu:** और अब वही सड़क बदल गई है। मार्च दो हज़ार तेईस में बेंगलुरु-मैसूरु एक्सप्रेसवे खुला। एक दुकानदार का दावा है कि सड़क किनारे की बिक्री आधे से भी कम रह गई।<br>*Aur ab wahi sadak badal gayi hai. March 2023 mein Bengaluru-Mysuru expressway khula. Ek dukaandar ka daava hai ki sadak kinare ki bikri aadhe se bhi kam reh gayi.* | Two lines on the corridor: the old highway (solid, grey) and the expressway (solid, teal, 'खुला 12 मार्च 2023'). A dashed kesar claim card: one shopkeeper, weekend sales Rs 40-50 thousand then, about Rs 25 thousand now. | corridor line (schematic, not surveyed) | Teal line draws over 2 s; claim card with dashed border fades in at 5 s. | expressway inaugurated 12 Mar 2023 [S10]; one shopkeeper claims weekend sales Rs 40,000-50,000 before, about Rs 25,000 after [S6] | SVG + GSAP |
| 1.3 | 1:03 (17 s) | **IV-AI:** ज़िले का नाम देखिए: नक्शे को तारीख़ चाहिए। सन दो हज़ार पाँच के आवेदन में चन्नपटना बैंगलोर रूरल ज़िले में था। दो हज़ार सात में रामनगर ज़िला बना। मई दो हज़ार पच्चीस में राज्य सरकार ने उसका नाम बेंगलुरु साउथ किया।<br>*Zile ka naam dekhiye: naksha ko taareekh chahiye. 2005 ke aavedan mein Channapatna Bangalore Rural zile mein tha. 2007 mein Ramanagara zila bana. May 2025 mein rajya sarkar ne uska naam Bengaluru South kiya.* | Three stacked mini-maps with the same area: 2005 (one big Bangalore Rural shape), 2007 (Ramanagara split off), May 2025 (label 'Bengaluru South' over the Ramanagara shape). Date chips on each. | geoBoundaries ADM2 2021 shapes (Bangalore Rural, Ramanagara) reused; labels only change | Shape splits along the real shared edge at the 2007 step; label swaps at the 2025 step. | 2005 application: Bangalore Rural District, 8 taluks [S1]; Ramanagara carved out of Bengaluru Rural in 2007 [S8]; renamed Bengaluru South, notification 23 May 2025 [S8, S9] | SVG map + GSAP |
| 1.4 | 1:20 (17 s) | **IV-AI:** इस पर राजनीतिक मतभेद रहे हैं; हम किसी का पक्ष नहीं लेते, सिर्फ़ तारीख़ें दिखाते हैं। इसीलिए हर नक्शे के कोने में तारीख़ और स्रोत होंगे। ये आकृतियाँ दो हज़ार इक्कीस के आँकड़ों की हैं, आज की सीमा की गारंटी नहीं।<br>*Is par rajneetik matbhed rahe hain; hum kisi ka paksh nahi lete, sirf taareekhein dikhate hain. Isiliye har naksha ke kone mein taareekh aur srot honge. Ye aakritiyaan 2021 ke aankdon ki hain, aaj ki seema ki guarantee nahi.* | Corner badge appears on the map: 'आकृतियाँ: geoBoundaries 2021, ODbL; तारीख़: 27 अक्टू 2026'. | none new | Badge slides into the bottom-right corner and stays for the rest of the episode. | district shapes: geoBoundaries, boundary year 2021, ODbL 1.0 [S11] | SVG + GSAP |

#### Chapter 2: खिलौना बनता कैसे है  (Khilona banta kaise hai)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 2.1 | 1:38 (6 s) | **Ishu:** चलो, खिलौने के तीन कच्चे माल देखते हैं: लकड़ी, लाख और एक पत्ता।<br>*Chalo, khilone ke teen kachche maal dekhte hain: lakdi, laakh aur ek patta.* | Three icon cards on the table: tree, lac stick, leaf. Each gets a numbered badge. | none | Cards arrive left to right. | three inputs: hale wood, lac, polishing leaf [S1, S3] | SVG + GSAP |
| 2.2 | 1:43 (14 s) | **IV-AI:** लकड़ी हाले की है, यानी राइटिया टिंक्टोरिया, जिसे आइवरी-वुड भी कहते हैं। एफ़एओ की उन्नीस सौ इक्यानवे की रिपोर्ट के मुताबिक़ यह पेड़ चन्नपटना, रामनगर, मैसूरु, शिमोगा, चिकमगलूरु, हासन और कोडगु में मिलता है।<br>*Lakdi haale ki hai, yaani Wrightia tinctoria, jise ivory-wood bhi kehte hain. FAO ki 1991 ki report ke mutabik yeh ped Channapatna, Ramanagara, Mysuru, Shimoga, Chikmagalur, Hassan aur Kodagu mein milta hai.* | Karnataka interior map; the districts named by FAO tint green (Ramanagara-with-Channapatna, Mysore, Shimoga, Chikmagalur, Hassan, Kodagu). A tree card 'हाला / aale mara / ivory-wood, Wrightia tinctoria'. | geoBoundaries ADM2 2021: Ramanagara, Mysore, Shimoga, Chikmagalur, Hassan, Kodagu (names as in 2021 data; 'Coorg' in FAO is Kodagu) | Districts fill one by one, 0.4 s apart. | hale = Wrightia tinctoria, found in Channapatna, Ramnagaram, Mysore, Shimoga, Chickmagalur, Hassan, Coorg (c. 1991) [S3] | SVG map + GSAP |
| 2.3 | 1:57 (10 s) | **IV-AI:** लकड़ी हल्की और बारीक दाने वाली है। मोड़ने से पहले टुकड़ों को छाँव में दस दिन से एक महीने तक सुखाया जाता है।<br>*Lakdi halki aur bareek daane wali hai. Modne se pehle tukdon ko chhaanv mein das din se ek mahine tak sukhaya jaata hai.* | Billets stacked in shade; a calendar strip '10 दिन ... 1 महीना'. | none | Calendar strip fills left to right. | seasoning 10 days to a month (c. 1991) [S3]; wood: light, close grained [S1, S3] | SVG + GSAP |
| 2.4 | 2:07 (4 s) | **Ishu:** और लाख? मुझे लगा किसी पेड़ का रस होगा।<br>*Aur laakh? Mujhe laga kisi ped ka ras hoga.* | Ishu 'surprised' pose. | none | Pose swap. | none | ivai-cast rig |
| 2.5 | 2:11 (21 s) | **IV-AI:** लाख एक कीड़े का स्राव है, जो कुसुम जैसे पेड़ों पर जमता है। एफ़एओ के मुताबिक़ उन्नीस सौ इक्यानवे में यह छह राज्यों में जमा होती थी, और चन्नपटना में ज़्यादातर मध्य प्रदेश से आती थी। आज कहाँ से आती है, यह हमें पक्का नहीं पता।<br>*Laakh ek keede ka sraav hai, jo kusum jaise pedon par jamta hai. FAO ke mutabik 1991 mein yeh chhah rajyon mein jama hoti thi, aur Channapatna mein zyaada-tar Madhya Pradesh se aati thi. Aaj kahan se aati hai, yeh humein pakka nahi pata.*<br>Holds: 2 s silent | Lac insect plate (public-domain 1909 drawing) beside the Karnataka frame. Dashed kesar arrows enter the frame from the edge labelled with six state names (no state outlines drawn). A hatched stamp 'आज: पता नहीं'. | none (text labels at the frame edge only; no outlines of other states) | Six dashed arrows slide in toward the pin; hatched stamp lands last. | lac collected in Bihar, MP, Maharashtra, Orissa, UP, West Bengal; imported mostly from MP (c. 1991) [S3]; one artisan says shellac comes 'from Bengal' (oral, undated) [S5] | SVG + GSAP + public-domain plate |
| 2.6 | 2:32 (17 s) | **IV-AI:** अब खराद। पुराने हाथ वाले खराद को पत्री कहते हैं: धनुष जैसी डोरी से लकड़ी घूमती है। अब बिजली के खराद भी हैं। मोंगाबे इंडिया के मुताबिक़ करीब डेढ़ सौ कारीगर आज भी पूरी तरह हाथ से काम करते हैं।<br>*Ab kharaad. Purane haath wale kharaad ko patri kehte hain: dhanush jaisi dori se lakdi ghoomti hai. Ab bijli ke kharaad bhi hain. Mongabay India ke mutabik kareeb dedh sau kaarigar aaj bhi poori tarah haath se kaam karte hain.* | Split diagram: hand lathe (bow string, wood spindle, foot pressure) \| power lathe (belt, motor). A small count card '~150 कारीगर पूरी तरह हाथ से (2024)'. | none | Bow string oscillates; spindle spins in both halves at different speeds. | about 150 artisans work entirely by hand (Jan 2024) [S6]; hand lathe 'patri' with bow string; electric lathe in use [S3] | SVG diagram + GSAP |
| 2.7 | 2:49 (17 s) | **IV-AI:** अब लाख की छड़ बनती है। लाख को गरम करके नरम किया जाता है, उसमें सफ़ेद पाउडर और रंग मिलाते हैं, फिर पंद्रह से बीस सेंटीमीटर की छड़ें काटते हैं। एफ़एओ के मुताबिक़ ऐसी छड़ एक महीने में सख़्त हो जाती है।<br>*Ab laakh ki chhad banti hai. Laakh ko garam karke narm kiya jaata hai, usmein safed powder aur rang milate hain, phir pandrah se bees centimetre ki chhaden kaatte hain. FAO ke mutabik aisi chhad ek mahine mein sakht ho jaati hai.* | Three-step strip: heat and soften lac; beat in white powder and dye; cut sticks 15 to 20 cm. A clock chip '1 महीना'. | none | Each step draws in with its arrow. | sticks cut to 15-20 cm; shelf life about one month (c. 1991) [S3] | SVG diagram + GSAP |
| 2.8 | 3:06 (13 s) | **Ishu:** और फिर वो पल, जो मैंने शुरू में दिखाया। घूमती लकड़ी पर छड़ दबाओ, रगड़ से गर्मी, और लाख पिघलकर फैल जाती है।<br>*Aur phir wo pal, jo maine shuru mein dikhaya. Ghoomti lakdi par chhad dabao, ragad se garmi, aur laakh pighalkar phail jaati hai.*<br>Holds: 3 s silent<br>**Beat:** Payoff of the cold-open line: the silent lathe hold | Cross-section: wood spinning, stick pressed, contact point glowing, arrows 'घर्षण > गर्मी > पिघलना'. Then a silent 3-second hold on the real lathe sound. | none | Contact glow pulses; smear travels along the wood; hold keeps picture + lathe sound only. | friction heat melts the lac stick and spreads it evenly [S1, S3] | Macro clip or SVG + GSAP |
| 2.9 | 3:19 (14 s) | **IV-AI:** आख़िर में एक सूखे पत्ते से घिसकर चमक दी जाती है। जी-आई आवेदन में इसे ताड़ का पत्ता लिखा है, एफ़एओ में स्क्रू-पाइन, यानी केवड़े के परिवार का। स्रोत अलग हैं, चमक वही।<br>*Aakhir mein ek sookhe patte se ghisakar chamak di jaati hai. GI aavedan mein ise taad ka patta likha hai, FAO mein screw-pine, yaani kewde ke parivaar ka. Srot alag hain, chamak wahi.* | Leaf buffing a finished bead; two small source tags 'GI 2005: ताड़ का पत्ता' and 'FAO 1991: screw-pine'. | none | Buffing sweep leaves a highlight streak. | polish leaf named 'palm leaf' (2005 application) and talegiri / screw pine, Pandanus odoratissimus (1991) [S1, S3] | SVG + GSAP |
| 2.10 | 3:33 (12 s) | **Ishu:** एक नियम यहाँ भी। एफ़एओ की सूची में पौराणिक किरदारों वाली गुड़ियाँ भी हैं, पर हम देवी-देवताओं के रूप नहीं दिखाते। यहाँ सिर्फ़ जानवर, फल, लट्टू और मनके हैं।<br>*Ek niyam yahan bhi. FAO ki soochi mein pauranik kirdaaron wali gudiyaan bhi hain, par hum devi-devtaon ke roop nahi dikhate. Yahan sirf jaanwar, phal, lattu aur manke hain.*<br>**Beat:** Trust signal and house rule stated in words, not hidden | Shelf of toys: elephant, horse, fruit set, top, bead string, rattle. A small note card: 'देवी-देवताओं के रूप वाले खिलौने नहीं दिखाए गए'. | none | Shelf slides in; note card fades in. | FAO Table 4 lists 'dolls depicting characters from Hindu mythology' among products (c. 1987) [S3] | Licensed photos (see SOURCES-IMAGES.md) or SVG toys |
| 2.11 | 3:45 (4 s) | **Ishu:** अब मेरा असली सवाल: रंग किस चीज़ के हैं?<br>*Ab mera asli sawaal: rang kis cheez ke hain?* | Ishu 'think' pose beside three blank source cards. | none | Three blank cards slide up. | none | ivai-cast rig + SVG |
| 2.12 | 3:49 (16 s) | **IV-AI:** तीन पन्ने, तीन जवाब। एफ़एओ, उन्नीस सौ इक्यानवे: एनिलीन रंग, जैसे रोडामीन और ऑरामीन, और लिथोपोन नाम का सफ़ेद पाउडर। जी-आई आवेदन, दो हज़ार पाँच: लिथोपोन का ज़िक्र। भारत सरकार का पर्यटन पन्ना, बिना तारीख़ का: वनस्पति रंग।<br>*Teen panne, teen jawab. FAO, 1991: aniline rang, jaise rhodamine aur auramine, aur lithopone naam ka safed powder. GI aavedan, 2005: lithopone ka zikr. Bharat sarkar ka paryatan panna, bina taareekh ka: vanaspati rang.*<br>**Beat:** The honest twist: three sources disagree; we stamp pata nahi | Three source cards in a row with year chips (1991, 2005, undated): quotes shortened to the colour words only. Under them, a hatched stamp: 'आज के रंग: पता नहीं'. | none | Cards flip in left to right; stamp lands at 9 s. | aniline colours: rhodamine, auramine, diamond green, purple, violet, red; lithopone white (c. 1991) [S3]; lithopone substituted for sulphur in colour (Gazetteer, quoted 2005) [S1]; 'vegetal dyes' (undated tourism page) [S4] | SVG + GSAP |
| 2.13 | 4:04 (10 s) | **IV-AI:** आज के रंगों की किसी जाँच-रिपोर्ट तक हम नहीं पहुँचे। इसलिए यह वीडियो खिलौने की सुरक्षा का सबूत नहीं है। जानकारी है, सलाह नहीं।<br>*Aaj ke rangon ki kisi jaanch-report tak hum nahi pahunche. Isliye yeh video khilone ki suraksha ka saboot nahi hai. Jaankari hai, salah nahi.* | IV-AI faces camera; card 'जानकारी है, सलाह नहीं'. | none | Card fades in; IV-AI nods. | none | ivai-cast rig + SVG |
| 2.14 | 4:15 (14 s) | **IV-AI:** एक और चीज़ मिली: दो हज़ार अट्ठारह के एक शोध-पत्र का सार कहता है कि चन्नपटना के खिलौने चीनी पीवीसी खिलौनों से कम ज़हरीले और कम ऊर्जा वाले थे। पूरा पर्चा हमने नहीं खोला।<br>*Ek aur cheez mili: 2018 ke ek shodh-patra ka saar kehta hai ki Channapatna ke khilone Chini PVC khilono se kam zehreele aur kam urja wale the. Poora parcha humne nahi khola.*<br>**Beat:** OPTIONAL: keep only if a person opens the abstract (VERIFY). If not verified, cut this shot; the video loses 17 s. | Card: paper title, venue (Procedia CIRP, 2018), one line of the abstract; stamp 'पूरा पर्चा नहीं खुला'. | none | Card drops in; stamp lands. | 2018 LCA abstract: Channapatna toys less toxic, less energy than PVC toys (abstract only) [S13] | SVG + GSAP |

#### Chapter 3: शुरुआत किसने की? तीन जवाब  (Shuruaat kisne ki? Teen jawab)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 3.1 | 4:29 (5 s) | **Ishu:** तो ये कला शुरू कहाँ से हुई? मैंने तीन जवाब सुने हैं।<br>*To yeh kala shuru kahan se hui? Maine teen jawab sune hain.* | A timeline axis 1700 to 2026 with three empty callout slots. | none | Axis draws; slots appear. | none | SVG + GSAP |
| 3.2 | 4:34 (19 s) | **IV-AI:** पहला जवाब: अठारहवीं सदी, टीपू सुल्तान और फ़ारस के कारीगर। भारत सरकार के पर्यटन पन्ने पर यही लिखा है। पर सहापीडिया से बात करने वालों में मतभेद है: कुछ कहते हैं कारीगर आए, कुछ कहते हैं सुल्तान ने फ़ारसी व्यापारियों को खिलौने ख़रीदने के लिए बुलाया।<br>*Pehla jawab: atharvi sadi, Tipu Sultan aur Faras ke kaarigar. Bharat sarkar ke paryatan panne par yahi likha hai. Par Sahapedia se baat karne walon mein matbhed hai: kuch kehte hain kaarigar aaye, kuch kehte hain sultan ne Farsi vyapariyon ko khilone khareedne ke liye bulaya.* | Text-only claim cards on the timeline, dashed border, no portrait or depiction of any historical person: '18वीं सदी (दावा)' with two variant lines. Tourism-page logo-free source tag. | none | Card with dashed edge drops on the 18th-century slot; a second variant line appears below it. | Tourism page: 18th century, Persian artisans invited [S4]; Sahapedia: interviewees disagree (artisans vs traders) [S5] | SVG + GSAP |
| 3.3 | 4:53 (20 s) | **IV-AI:** दूसरा जवाब सरकारी गज़ेटियर का है, जिसे जी-आई आवेदन ने उद्धृत किया: लकड़ी के खिलौनों का उद्योग बीसवीं सदी के शुरू में उभरा, और पहले सिर्फ़ घर का काम था। एफ़एओ जोड़ता है कि सन अट्ठारह सौ बानवे में चित्रगार कारीगर लकड़ी की खराद का काम करते थे।<br>*Doosra jawab sarkari gazetteer ka hai, jise GI aavedan ne uddhrit kiya: lakdi ke khilono ka udyog beesvi sadi ke shuru mein ubhra, aur pehle sirf ghar ka kaam tha. FAO jodta hai ki 1892 mein Chitragar kaarigar lakdi ki kharaad ka kaam karte the.* | Solid card on the 1892 slot ('चित्रगार, लकड़ी की खराद': FAO) and on the early-1900s slot ('उभरा: गज़ेटियर, 2005 आवेदन में उद्धृत'). | none | Solid-border cards stamp in; the line between them draws solid. | Gazetteer (quoted in 2005): wooden toy industry emerged in early 20th century, household industry at first [S1]; as early as 1892 hereditary 'Chitragars' did wood-turnery [S3] | SVG + GSAP |
| 3.4 | 5:13 (20 s) | **IV-AI:** तीसरा जवाब एक आदमी का नाम है: बावस मियाँ। सहापीडिया में उनके वंशज कहते हैं कि वे सन उन्नीस सौ चार और नौ में जापान गए। एफ़एओ लिखता है कि उन्होंने पंजाब में लाख का काम सीखा। जापान या पंजाब? दोनों दावे हैं; कोई दस्तावेज़ हमने नहीं खोला।<br>*Teesra jawab ek aadmi ka naam hai: Bavas Miyan. Sahapedia mein unke vanshaj kehte hain ki ve 1904 aur 1909 mein Japan gaye. FAO likhta hai ki unhone Punjab mein laakh ka kaam seekha. Japan ya Punjab? Dono daave hain; koi dastavez humne nahi khola.* | A fork on the timeline near 1904 to 1914: one dashed arrow 'जापान (वंशज, सहापीडिया)', another dashed arrow 'पंजाब (एफ़एओ)'. A name card with dates 'मृत्यु 1914 (सहापीडिया)'. | none | Fork draws as two dashed lines; hatched 'दस्तावेज़ नहीं खुला' stamp. | trips to Japan 1904 and 1909; died 1914 (descendant's account) [S5]; 'went to study lacquerware in Punjab' (Bavasmia) [S3] | SVG + GSAP |
| 3.5 | 5:33 (17 s) | **IV-AI:** इतना पक्का है: उन्नीस सौ दो में चन्नपटना में कलाकार प्रशिक्षण केंद्र बना। उन्नीस सौ चौंसठ में राज्य हस्तशिल्प विकास निगम। उन्नीस सौ सतहत्तर से अखिल भारतीय हस्तशिल्प बोर्ड का प्रशिक्षण। इन तारीख़ों के लिए पन्ने खुले हैं; बाक़ी कहानियाँ हैं।<br>*Itna pakka hai: 1902 mein Channapatna mein kalakaar prashikshan kendra bana. 1964 mein rajya hastshilp vikas nigam. 1977 se Akhil Bharatiya Hastshilp Board ka prashikshan. In taareekhon ke liye panne khule hain; baaki kahaniyaan hain.*<br>**Beat:** Dashed vs solid timeline: the episode's one-chart-one-story | Timeline with only solid markers: 1902 (Artisan Training Centre), 1964 (KSHDC formed), 1977 (All India Handicrafts Board), 2005 (GI application), 2006 (GI recognition), 2021 (SFURTI sanctioned). Dashed markers (Tipu, Japan trip) greyed behind. | none | Solid markers pop in with ticks; dashed ones fade to 40%. | Artisan Training Centre, Channapatna, est. 1902 [S3]; KSHDC formed 1964 [S1]; AIHB role since 1977 [S3]; SFURTI cluster sanctioned 9 Feb 2021 [S7] | SVG + GSAP |

#### Chapter 4: कितने कारीगर? पाँच संख्याएँ  (Kitne kaarigar? Paanch sankhyaayein)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 4.1 | 5:50 (5 s) | **Ishu:** अच्छा, ये सब करते कितने लोग हैं? मुझे पाँच अलग संख्याएँ मिलीं।<br>*Achha, yeh sab karte kitne log hain? Mujhe paanch alag sankhyaayein milin.* | Ishu holds up five fingers; five blank dots appear on a number line. | none | Dots pop in one by one. | none | ivai-cast rig + SVG |
| 4.2 | 5:55 (18 s) | **IV-AI:** सन उन्नीस सौ चौरासी का सर्वे: नौ सौ बाईस इकाइयाँ, एक हज़ार पाँच सौ सत्तानवे कारीगर। दो हज़ार पाँच: निगम में पंजीकृत आठ सौ अड़सठ। दो हज़ार बाईस: एक सरकारी योजना के क्लस्टर में दो सौ बावन।<br>*1984 ka survey: nau sau baais ikaaiyaan, ek hazaar paanch sau sattanve kaarigar. 2005: nigam mein panjikrit aath sau adsath. 2022: ek sarkari yojana ke cluster mein do sau baavan.*<br>Holds: 3 s silent | Number line / dot chart, one dot per source with a label saying what it counts: 1984 survey (1,597 = 1,247 + 350, our sum), 2005 KSHDC-registered (868), 2022 SFURTI cluster (252). | none | Dots drop in left to right; each carries its 'what it counts' label. | 1984: 922 units, 1,247 male + 350 female artisans (Gazetteer, quoted 2005); sum 1,597 is our arithmetic [S1]; 2005: 868 artisans registered with KSHDC, turnover Rs 30 lakh a year [S1]; 2022: SFURTI cluster has 252 artisans, 42 women [S7] | SVG chart + GSAP |
| 4.3 | 6:13 (10 s) | **IV-AI:** पर्यटन पन्ना, बिना तारीख़ का: रामनगर ज़िले में पंद्रह सौ से ज़्यादा। एक दो हज़ार इक्कीस का अध्ययन, मोंगाबे के हवाले से: चार हज़ार।<br>*Paryatan panna, bina taareekh ka: Ramanagara zile mein pandrah sau se zyaada. Ek 2021 ka adhyayan, Mongabay ke hawale se: chaar hazaar.* | Two more dots join the same chart: '1,500+ (ज़िला, बिना तारीख़)' and '4,000 (अध्ययन 2021)'. | none | Dots drop in; the chart's right edge extends. | over 1,500 artisans of Ramanagara district (undated) [S4]; 4,000 artisans per a 2021 study cited by Mongabay [S6] | SVG chart + GSAP |
| 4.4 | 6:24 (17 s) | **IV-AI:** ये संख्याएँ एक ही चीज़ नहीं गिन रहीं: कहीं पंजीकृत कारीगर, कहीं एक योजना का क्लस्टर, कहीं पूरा ज़िला। इन्हें जोड़कर 'घट रहे हैं' या 'बढ़ रहे हैं' की रेखा खींचना ग़लत होगा। इसलिए हम रेखा नहीं खींचते, बिंदु रखते हैं।<br>*Ye sankhyaayein ek hi cheez nahi gin rahin: kahin panjikrit kaarigar, kahin ek yojana ka cluster, kahin poora zila. Inhein jodkar 'ghat rahe hain' ya 'badh rahe hain' ki rekha kheenchna galat hoga. Isliye hum rekha nahi kheenchte, bindu rakhte hain.*<br>**Beat:** Pattern interrupt: the line we refuse to draw | A trend line is drawn across the five dots, then crossed out with a big X; caption 'रेखा नहीं, बिंदु'. | none | Line draws, X stamps over it, line fades. | none | SVG + GSAP |
| 4.5 | 6:41 (23 s) | **IV-AI:** कमाई? मोंगाबे में एक कारीगर ने बताया एक सौ पचास रुपये रोज़, और निर्यात-स्तर के सौ मनकों पर तीन सौ रुपये। ये एक-दो लोगों की बातें हैं, औसत नहीं। एफ़एओ के मुताबिक़ बिजली के खराद आने पर महिलाओं का हिस्सा घटा; आज क्लस्टर में दो सौ बावन में से बयालीस महिलाएँ हैं, यानी करीब सत्रह प्रतिशत।<br>*Kamaai? Mongabay mein ek kaarigar ne bataya ek sau pachaas rupaye roz, aur niryaat-star ke sau manko par teen sau rupaye. Ye ek-do logon ki baatein hain, ausat nahi. FAO ke mutabik bijli ke kharaad aane par mahilaon ka hissa ghata; aaj cluster mein do sau baavan mein se bayalis mahilayein hain, yaani kareeb satrah pratishat.* | Two small cards: 'दावा: ₹150 रोज़; ₹300 प्रति 100 मनके (2024, दो लोग)' and a 42-of-252 pictogram bar (16.7%, our arithmetic). | none | Pictogram fills 42 of 252 dots (grouped in tens). | one artisan Rs 150 a day; Rs 300 for 100 flawless pieces a day (Jan 2024, two people) [S6]; 42 of 252 = 16.7% (our arithmetic) [S7]; electric lathes dominated by men, women displaced (1991) [S3] | SVG + GSAP |

#### Chapter 5: जी-आई की मुहर क्या करती है  (GI ki muhar kya karti hai)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 5.1 | 7:04 (19 s) | **IV-AI:** जी-आई यानी भौगोलिक संकेतक। आवेदन पर चौदह मार्च दो हज़ार पाँच की मुहर है; पीआईबी के मुताबिक़ मान्यता दो हज़ार छह में मिली। पीआईबी यह भी लिखता है: यह सिर्फ़ चन्नपटना क्षेत्र के लकड़ी के खिलौनों पर लागू है, जो वहाँ की लाख-कला से बने हों।<br>*GI yaani bhaugolik sanketak. Aavedan par 14 March 2005 ki muhar hai; PIB ke mutabik manyata 2006 mein mili. PIB yeh bhi likhta hai: yeh sirf Channapatna kshetra ke lakdi ke khilono par laagu hai, jo wahan ki laakh-kala se bane hon.* | Application cover with the registry diary-stamp area highlighted (we redraw it as a plain card, no registry logo copied), arrow to a '2006 मान्यता (PIB)' chip. A quote card from PIB. | none | Stamp drops; arrow draws to the 2006 chip. | application stamped 14 Mar 2005, GI Registry (Chennai) [S1]; GI recognition in 2006 [S2, S4] | SVG + GSAP |
| 5.2 | 7:23 (19 s) | **IV-AI:** तो इलाक़ा कौन सा? आवेदन में माँगा गया था: चन्नपटना शहर, नगरपालिका की सीमा के भीतर। पर सहापीडिया के मुताबिक़ नीलासंद्रा गाँव शहर से करीब छह किलोमीटर दूर है। रजिस्ट्री की असली प्रविष्टि हमने नहीं खोली, इसलिए मंज़ूर इलाक़ा: पता नहीं।<br>*To ilaaka kaun sa? Aavedan mein manga gaya tha: Channapatna shehar, nagarpalika ki seema ke bheetar. Par Sahapedia ke mutabik Neelasandra gaon shehar se kareeb chhah kilometre door hai. Registry ki asli pravishti humne nahi kholi, isliye manzoor ilaaka: pata nahi.*<br>Holds: 2 s silent | Karnataka-corridor map: a dashed circle 'आवेदन में माँगा: नगरपालिका सीमा' and a second dot 'नीलासंद्रा (~6 km)' with a dashed link; hatched stamp 'मंज़ूर इलाक़ा: पता नहीं'. | pin and offset dot are schematic (positions not surveyed); not a boundary | Circle draws, dot pulses, stamp lands. | geographical area asked for: Channapatna town within municipal limits [S1]; Neelasandra about 6 km from the main township [S5] | SVG + GSAP |
| 5.3 | 7:42 (18 s) | **IV-AI:** मुहर का फ़ायदा कितना? कपड़ा मंत्रालय का सामान्य दावा है कि जी-आई से कारीगरों की आमदनी बीस से तीस प्रतिशत बढ़ सकती है; चन्नपटना पर यह नापा नहीं गया। और क्राफ़्ट्स काउंसिल की निदेशक के मुताबिक़ नक़ल रोकने में अमल की कमी है।<br>*Muhar ka faayda kitna? Kapda mantralaya ka saamaanya daava hai ki GI se kaarigaron ki aamdani bees se tees pratishat badh sakti hai; Channapatna par yeh naapa nahi gaya. Aur Crafts Council ki nirdeshak ke mutabik nakal rokne mein amal ki kami hai.* | Two cards: '20 से 30% (मंत्रालय का सामान्य दावा, PIB 2026)' with a grey 'चन्नपटना पर नापा नहीं' tag; and a quote card from the Crafts Council director (Mongabay). | none | Cards slide in side by side. | Ministry of Textiles: GI can raise artisan incomes 20 to 30% (general claim) [S2]; Crafts Council of India director: GI enforcement is lacking [S6] | SVG + GSAP |

#### Chapter 6: आज का नक्शा और अगला  (Aaj ka naksha aur agla)

| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |
|---|---|---|---|---|---|---|---|
| 6.1 | 8:00 (17 s) | **IV-AI:** तो आज के नक्शे पर तीन तरह की लकीरें हैं। पक्की: तारीख़ें, प्रक्रिया, जी-आई की मुहर। बिंदीदार: टीपू, जापान और पंजाब की कहानियाँ। और पता नहीं: आज के रंग, लाख कहाँ से आती है, मंज़ूर इलाक़ा।<br>*To aaj ke naksha par teen tarah ki lakeerein hain. Pakki: taareekhein, prakriya, GI ki muhar. Bindeedar: Tipu, Japan aur Punjab ki kahaniyaan. Aur pata nahi: aaj ke rang, laakh kahan se aati hai, manzoor ilaaka.*<br>Holds: 2 s silent | Recap map: the Karnataka corridor with all marks: solid lines (confirmed), dashed (claims), hatched stamps (pata nahi). Source tags at the corner. | same as 0.2 | Each group of marks lights up as it is named. | none | SVG + GSAP |
| 6.2 | 8:17 (10 s) | **Ishu:** अगला नक्शा किसका? कमेंट में अपना ज़िला या कोई जी-आई चीज़ लिखिए: मेरा ज़िला। अगली बार के तीन उम्मीदवार अभी ये हैं।<br>*Agla naksha kiska? Comment mein apna zila ya koi GI cheez likhiye: Mera zila. Agli baar ke teen ummeedvaar abhi ye hain.*<br>Holds: 1 s silent | Three request cards (candidates from the plan, not committed): कोल्हापुरी चप्पल, मिथिला मखाना, मैसूर सिल्क; a 'मेरा ज़िला' comment bubble. Sign-off card 'नक्शा खोलो, सच देखो।' | none | Cards fan out; bubble pops. | none | SVG + GSAP |

<!-- /GEN:shots -->

## 7. Retention devices (beats)

First 3 seconds carry 7 words ("रंग लगाया नहीं जाता, पिघलाया जाता है।"). Pattern interrupts and the placed beats:

<!-- GEN:beats -->
| Time | % in | Shot | Device |
|---|---|---|---|
| 0:22 | 4% | 0.5 | Rule of the channel stated in the first 30 s (solid / dashed / pata nahi) |
| 3:06 | 37% | 2.8 | Payoff of the cold-open line: the silent lathe hold |
| 3:33 | 42% | 2.10 | Trust signal and house rule stated in words, not hidden |
| 3:49 | 45% | 2.12 | The honest twist: three sources disagree; we stamp pata nahi |
| 4:15 | 50% | 2.14 | OPTIONAL: keep only if a person opens the abstract (VERIFY). If not verified, cut this shot; the video loses 17 s. |
| 5:33 | 66% | 3.5 | Dashed vs solid timeline: the episode's one-chart-one-story |
| 6:24 | 76% | 4.4 | Pattern interrupt: the line we refuse to draw |
<!-- /GEN:beats -->

<!-- GEN:stats -->
- Computed length **8:27** (507 s), 1174 spoken words, 38 shots, average shot 13.3 s, silent holds 16.4 s in total.
- Longest shots: 4.5 (23 s), 2.5 (21 s), 3.3 (20 s), 3.4 (20 s), 3.2 (19 s), 5.1 (19 s). In the build, split each of these into two or three picture changes (the Motion cell gives the first one) so the picture changes at least every 8 s.
- Cold open (chapter 0) runs 0:00 to 0:32; first 3 s carry 7 words (limit 7 for a 3-second hook).
<!-- /GEN:stats -->

Other placements (by design): a soft CTA is not placed (nothing to sell); the re-hook is shot 3.1 ("तीन जवाब", about 53% in); the viewer request loop ("मेरा ज़िला") is the closing shot, with three candidate cards from the 7.4 plan (not committed).

## 8. Five Shorts (cut points and hooks, feed the daily Shorts)

Each is re-laid in 9:16 (preview at 540x960), captions burned in, and ends on the source tag. The hook is an on-screen text card in the first 2 s (the voice line follows). Lengths are computed from the shot timing; 30 to 60 s.

<!-- GEN:shorts -->
| # | Short (30 to 60 s) | Cut from | Length (computed) | Hook (first 2 s) | Note |
|---|---|---|---|---|---|
| 1 | रंग पिघलता है | shots 0.1, 0.2, 2.8, 2.9 (first at 0:00) | 36 s | रंग लगाया नहीं जाता, पिघलाया जाता है। | Pure process loop; lathe sound hold. Feeds 'Aaj ka khilona'. |
| 2 | तीन पन्ने, तीन जवाब: रंग किस चीज़ के? | shots 2.11, 2.12, 2.13 (first at 3:45) | 30 s | तीन पन्ने, रंगों पर तीन अलग बात। | Most comment-bait; ends on the pata-nahi stamp and 'jaankari hai, salah nahi'. |
| 3 | शुरुआत किसने की? तीन दावे | shots 3.2, 3.4, 3.5 (first at 4:34) | 56 s | टीपू सुल्तान, जापान या पंजाब? तीन जवाब, एक भी पक्का नहीं। | Tipu mention is text-only and neutral; keep the 'sources disagree' wording and the dashed-border cards. Skips 3.1 and 3.3 (the 1892 and Gazetteer lines stay in the long video). |
| 4 | कितने कारीगर? पाँच संख्याएँ | shots 4.1, 4.2, 4.3, 4.4 (first at 5:50) | 51 s | 252 या 4,000? चन्नपटना में कारीगर कितने हैं? | One chart, one story; the crossed-out trend line is the payoff. |
| 5 | नक्शे को तारीख़ चाहिए: रामनगर से बेंगलुरु साउथ | shots 1.1, 1.3, 1.4 (first at 0:32) | 53 s | इसी नक्शे पर चन्नपटना तीन ज़िलों के नाम में रहा। | Hook says three names because the 2005 application, 2007 and May 2025 labels differ; keep the dates on screen. Politics line stays (no side taken). |
<!-- /GEN:shorts -->

## 9. Sources used

Full ledger, claim table and statuses are in `FACT-CHECK.md`. Codes used in the shot table:

<!-- GEN:sources -->
- **S1**: GI Application Form GI-1, 'Geographical Indication Registry (Channapatna Toys and Dolls, Lacquer Ware Products)', prepared by Karnataka State Handicrafts Development Corporation; Geographical Indication Registry diary stamp 14 Mar 2005; 13-page scan, copy hosted at origin-gi.com/wp-content/uploads/2017/01/2017-01-12-16-05-23.pdf. OPENED (read text and checked pages 1 and 2 as images).
- **S2**: PIB Research, 'GI Tags: Scaling Traditional Wealth into Global Brands', 4 Aug 2026, static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc202684942501.pdf. OPENED.
- **S3**: FAO Community Forestry Note 4, 'Women's Role in Dynamic Forest-Based Small Scale Enterprises. Case Studies on Uppage and Lacquerware from India', Rome 1991, chapter 3 (fao.org/3/x5859e/x5859e04.htm). OPENED. Describes practice around 1987 to 1991.
- **S4**: Incredible India (Ministry of Tourism), 'Channapatna Toys & Dolls', incredibleindia.gov.in/en/karnataka/channapatna-toys-and-dolls, undated. OPENED.
- **S5**: Sahapedia, 'Channapatna Wooden Toys' by Manasa Gowda and Ram Raj D, sahapedia.org/channapatna-wooden-toys; publication date not on the extracted text. OPENED. Oral accounts, not documents.
- **S6**: Mongabay India, 'Channapatna's traditional artisans toy with modernity', Jan 2024 (date from URL path), india.mongabay.com/2024/01/. OPENED.
- **S7**: Indian Micro Enterprises Development Foundation (IMEDF) note, 'Visit to Channapatna Lacware Toys Cluster', 2022, devalt.org DA Digest 8 May 2022 (one-page PDF). OPENED.
- **S8**: ETV Bharat, 'Ramanagara Renamed Bengaluru South: Karnataka Govt Issues Official Notification', 23 May 2025. OPENED.
- **S9**: The News Minute (IANS), 'Karnataka govt renames Ramanagara as Bengaluru South District', 23 May 2025. OPENED.
- **S10**: Wikipedia, 'Bengaluru-Mysuru Expressway' (cites The Telegraph, 12 Mar 2023). OPENED, secondary.
- **S11**: geoBoundaries gbOpen IND ADM2 (v. built 12 Dec 2023, boundary year represented 2021, source Pathways Data Pvt. Ltd. / lgdirectory.gov.in, licence ODbL 1.0). API metadata and simplified GeoJSON OPENED.
- **S12**: Wikipedia, 'Channapatna toys' (lead only, never used as a source for a number). OPENED.
- **S13**: Rangaswamy, Kumar, Bhalla, 'A Comprehensive Life-Cycle Assessment of Locally Oriented Small-Scale Toy Industries', Procedia CIRP (25th CIRP LCE Conference, Copenhagen, 30 Apr to 2 May 2018), pp. 487 to 492. NOT-OPENED: IISc repository returned 502; only a search-engine summary of the abstract was seen.
- **S14**: Wikipedia, 'Channapatna' (coordinates 12.6530 N, 77.2050 E). OPENED, secondary; used for the map pin only.
- **S15**: Karnataka State Gazetteer, Bangalore Rural District, pp. 270 to 272. NOT-OPENED: quoted inside S1 only.
<!-- /GEN:sources -->

## 10. Risk notes (read before voicing)

1. **History and politics.** Tipu Sultan appears only as text on a dashed "claim" card, never as an image, never judged. The district renaming has opposing political positions in 2025 coverage; the script gives dates and says "हम पक्ष नहीं लेते". No party, minister or politician is named on screen.
2. **Religion and community.** No deity figure, no saint, no mythology doll on screen (shot 2.10). The sources mention the communities of artisans; the script does not use caste or religion labels.
3. **No rankings.** No "best toy town", "number one", "oldest craft". GI counts are context only (PIB 4 Aug 2026), no state compared with another.
4. **Safety claims.** "Non-toxic", "chemical-free" and "safe for children" appear only as quoted claims (stamped "दावा") and never in our voice. The 2018 life-cycle paper beat (2.14) stays only if a person opens the abstract.
5. **Names of living people.** Quoted artisans are not named on screen; the Crafts Council director is quoted through Mongabay, attributed, not named; no individual is accused of anything. The GI-area beat (5.2) says "हम नहीं कह रहे कि कोई बाहर है".
6. **Map law.** State-interior shapes only; ODbL attribution in the corner; the whole episode is checked against the Survey of India rule in `productions/brahmand/CHANNEL.md` and `research/niche/topics-2026-10/india-world.md` (no India outline anywhere).
7. **Inauthentic-content rule.** The episode has its own question, its own twist and its own chart; the voice is AI and says so in the description.

## 11. To do before voicing (a person, in a browser)

1. Open the **GI Registry** entry for Channapatna Toys and Dolls (ipindia.gov.in refused this reader: certificate mismatch) and fill: GI number, application number, grant date, registered proprietor and authorised users, approved geographical area. Update beat 5.1 and 5.2.
2. Open the **PIB** press pages (403 to this reader) for the toy-cluster releases (SFURTI Channapatna Lacware Toys Cluster) and any Parliament reply with artisan counts; replace shot 4.3's undated numbers if a dated official count exists.
3. Open the IISc/Procedia CIRP 2018 abstract (S13); keep or cut shot 2.14.
4. Check the date on the Tourism page (S4) and the Sahapedia essay (S5); both are undated in the text read.
5. Ask one artisan or the Crafts Park what the lac sticks and colours are made of today, on camera; if answered, replace the hatched stamp at 2.12 with the answer and its source.
6. Search the Indian trade-marks register before any wordmark is printed (company IV.AI exists; `CHANNEL.md` section 2).
