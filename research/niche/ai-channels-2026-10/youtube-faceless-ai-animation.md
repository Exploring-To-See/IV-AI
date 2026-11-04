# Faceless AI-made animated, cartoon and story channels (the @ai.veerse "path 1")

Researcher R2, team `2026-10-25-ai-channel-research`. All numbers pulled **25 Oct 2026** unless marked.

**How the numbers were got**
- **YouTube (yt-dlp, metadata only, no login, no cookies, no downloads).** 10 searches (`ytsearch30/40`) plus, for each of 20 channels, the uploads playlist (total upload count, latest 100 uploads with views and length), the Videos tab (subscriber count, description) and, for channels with more than 100 uploads, YouTube's "popular uploads" list. That made 64 yt-dlp calls, spaced 7 to 10 s apart, with no 429, bot check or login wall. YouTube rounds the counts it shows (for example "21M views"), and yt-dlp gives only approximate upload dates ("2 weeks ago"), so the cadence figures are approximate.
- **vidIQ public stats pages** (read with WebFetch) for views in the last 28 days, channel creation date and vidIQ's *modelled* monthly ad-revenue estimate. Snapshot 24 Oct 2026 unless marked. vidIQ's earnings figures are model estimates, not reported income, and they are inconsistent with each other (Dream Toon: 11.7M views in 28 days, modelled at $3.7K/month; Sabzi Story Tv: 23.3M views, modelled at $22.1K/month). Treat them as a very rough guide only.
- **Made for kids:** yt-dlp metadata does not expose this setting, so it is **unknown** for every channel below. Our view on each channel's audience is marked "our guess".
- **Is it AI-made?** Some channels say so in their name, description or titles; those are marked "AI (says so)". For the rest, "our guess" is a judgement from titles, descriptions, creation dates and output rate. Nobody watched the videos frame by frame.
- **Instagram and X were not read** (the team rules forbid scraping them). @ai.veerse was checked only through web search.

---

## 1. The short answer
1. **AI-made cartoon story channels do pull huge views, and fast.** *Sabzi Story Tv* (AI-look vegetable stories, a hero called "Gareeb Aloo") was **created on 11 Aug 2026, has 70 videos, 37.4M lifetime views and 23.3M views in the last 28 days** (vidIQ, 24 Oct). That is about 4x the "6M views in 28 days" on the @ai.veerse slide. *JoJo ai Visual Zone* (AI fruit babies) got 30.0M views in 28 days, and one Short has 81M views.
2. **The income claim cannot be checked.** No public source names the @ai.veerse channel or confirms "$28K in 28 days". The arithmetic below shows the claim needs a non-kids, mostly-Western audience.
3. **The winning Indian formats are family dramas, not toddler content:** rags-to-riches vegetable characters, "gareeb / anaath / sas-bahu" village dramas pegged to weather and food, mythology "untold stories", and cozy Ghibli-style 1990s Indian village videos. Long-form (13 to 30 min) dominates the Hindi story niche; Shorts dominate fruit-baby and "satisfying" AI content.
4. **The formula that travels is the same thing YouTube's "inauthentic content" rule targets** ("templated storylines", "AI-generated content made with generic or unoriginal templates"). Enforcement is real: 16 large AI channels removed in Jan 2026, kids' AI channels pulled from the Partner Program in Feb 2026, and channel churn is visible in our data.

---

## 2. Shortlist: 20 channels (read with yt-dlp) + 2 tracked from the web

"Mix" = Shorts (3 min or less) vs long uploads among the latest 100 (or all, if fewer). "Last month" = uploads dated within about 31 days (approximate). "Long median" = median length of the long uploads in that sample.

| # | Channel (handle) | What it makes | Language | Subs | Uploads | Views, last 28 d (vidIQ) | Created (vidIQ) | Mix S/L | Long median | Last month | AI-made? |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hindi Kahaniya (@HindiKahaniyan) | Classic 2D fairy tales and moral stories, now "Gaon mein ___" food stories | Hindi | 11.4M | 2,482 | 12.6M | unknown | 69/31 | 14:50 | ~76 | Classic catalogue looks like studio 2D (our guess: not AI); recent uploads unknown |
| 2 | Dream Toon (@DreamToonOfficial) | Hindi kahaniya: lalchi / chatur / rahasyamayi stories | Hindi | 1.88M | 736 | 11.7M | 5 Mar 2022 | 0/100 | 24:38 | ~28 | Unknown |
| 3 | Modern Toonss (@ModernToonss) | "Garib / anaath behnein" rain and house stories | Hindi | 124K | 74 | 3.59M | 1 Jan 2025 | 0/74 | 29:22 | ~14 | AI-assisted visuals (our guess) |
| 4 | Akku Toon (@AkkuToonOfficial) | Same genre: barish, lakadhara, garib ki rasoi | Hindi | 80.8K | 122 | 3.13M | 21 Jul 2024 | 0/100 | 22:21 | ~12 | AI-assisted visuals (our guess) |
| 5 | Spicy SAS BAHU Stories (@spicysasbahustories1080) | Sas-bahu kitchen and wedding dramas | Hindi, some English titles | 707K | 793 | 15.2M | 17 Aug 2022 | 0/100 | 29:24 | ~30 | AI-generated imagery (our guess) |
| 6 | Abundance Sas Bahu ke DRAME (@AbundanceSasBahukeDRAME) | "3 bahu ki rasoi" + weather (garmi, barish) | Hindi / English titles | 437K | 362 | 2.72M | 8 Jun 2023 | 0/100 | 28:25 | ~1 (newest ~1 month old) | AI-generated imagery (our guess) |
| 7 | Sabzi Story Tv (@SabziStoryTv-r1v) | Vegetable rags-to-riches: "Gareeb Aloo bana ___ ka Malik", villain Baingan | Roman Hindi/Urdu | 60.4K | 71 | **23.3M** | **11 Aug 2026** | 10/61 | 13:35 | ~61 | AI look (our guess) |
| 8 | Super AI (@superaichannel1) | 3D vegetable and fruit moral stories (Aalu, Baingan, Strawberry) | English titles | 7.04K | 28 | 0.80M | 8 Dec 2025 | 2/26 | 7:55 | ~11 | AI (says so in name) |
| 9 | Ai Sabzi Studio (@AiSabzii_Studio) | Aalu stories ("Ghareeb Aalu vs Ameer Aalu") | Roman Urdu/Hindi (an Islamabad story suggests Pakistan, our guess) | 1.57K | 12 | n/a (166.9K over 14 days) | 3 Sep 2026 | 3/9 | 14:50 | 12 | AI (says so) |
| 10 | AI SABJI WALA (@AISABJIWALA001) | "Garib Aloo" Hindi vegetable stories | Hindi | 850 | 23 | unknown (vidIQ 404) | unknown | 2/21 | 10:46 | 23 | AI (titles say "Hindi AI Vegetable Story") |
| 11 | JoJo ai Visual Zone (@JoJoAi_Visual_Zone) | "Nice or Cute? AI fruit babies" oddly satisfying | None / English | 89.4K | 226 | **30.0M** | 19 Dec 2025 | 79/21 | 3:13 | 0 (newest ~2 months old) | AI (says so) |
| 12 | TrainFun Tv (@TrainFunTv) | VFX "magic" edits, now AI fruit-baby dance Shorts | Bengali / Hindi / none | 3.91M | 373 | 22.3M | 16 Sep 2021 | 98/2 | n/a | ~33 | AI for the fruit babies (title says so) |
| 13 | mini meownmeow (@minimeownmeow) | AI cat rags-to-riches ("poor cat became a fashion designer") | English | 111K | 166 | 0.13M | 5 Mar 2025 | 79/21 | 9:41 | 0 (newest ~6 months old) | AI (tags #aicat) |
| 14 | Pure AI Films (@pureaifilms) | AI fan-fiction battles: "Simba and Shere Khan vs ___" | English | 66.2K | 265 | 0.90M | 8 Nov 2023 | 55/45 | 5:39 | ~4 | AI (says so) |
| 15 | Ghibli Breeze AI (@GhibliBreezeAI) | Ghibli-style "1990s rainy Indian village life" | Little or no speech (our guess) | 43K | 36 | 5.40M | 30 Mar 2026 | 4/32 | 7:16 | ~10 | AI (says so) |
| 16 | Sanatan Legends AI (@sanatanlegendsai) | Hindu mythology episodes | English | 85K | 25 | 0.24M | 19 Feb 2025 | 3/22 | 12:52 | ~1 | AI (description says AI-generated visuals) |
| 17 | True Realms (@TrueRealms01) | Mythology "untold story" (Vasuki, Ganga, Yamraj) | English, some Hindi | 179K | 31 | 1.18M | 29 Oct 2024 | 1/30 | 23:12 | ~2 | AI visuals (our guess) |
| 18 | PunToon Kids - Hindi (@PunToonKids-Hindi-r9j) | 3D family kids series (Gattu, Chinki) | Hindi + 5 Indian languages | 3.94M | 997 | 21.9M | 14 Jun 2019 | 37/63 | 9:14 | ~25 | Studio 3D (our guess: not AI) |
| 19 | CVS 3D Rhymes & Kids Songs (@CyberVillageSolution) | 3D nursery rhymes (benchmark) | English, Hindi, Telugu, others | 38.4M | 340 | unknown (vidIQ 404) | unknown | 23/77 | 6:51 | 0 (newest ~1 year old) | Studio 3D, pre-AI era |
| 20 | Magic Pencil Kids (@MagicPKids) | 3D baby animals, animal sounds, toddler learning | English | 69.1K | 78 | **−19.4M** net change shown by vidIQ (views removed? our guess) | 26 Jul 2025 | 39/39 | 3:36 | ~10 | AI look (our guess) |
| W1 | Bandar Apna Dost (@bandarapnadost60) | Realistic monkey + Hulk-like figure in dramatic situations | Little speech | 3.97M (vidIQ) | 60 (vidIQ) | 205.3M | 3 Nov 2020 | n/a | n/a | n/a | AI (Kapwing calls it the world's most-viewed "AI slop" channel) |
| W2 | ai.cinema021 ("Fruit Love Island") | 22-episode AI fruit dating-show parody, 2 to 4 min each | English | unknown | 22 episodes | 300M+ total views (C21, 31 Mar 2026) | first episode 13 Mar 2026 | n/a | n/a | n/a | AI |

**Bandar Apna Dost, two snapshots that don't match.** Kapwing (data as of Oct 2025) counted 2.07B views, 500+ videos and an estimated $4.25M a year. vidIQ (24 Oct 2026) shows 60 videos and 814M lifetime views. Our guess is that most older uploads were removed or made private; the cause is unknown and no news report of it was found.

### Top 10 videos per channel (views as YouTube rounds them, length, title)
From YouTube's popular-uploads list, or from all uploads when there are 100 or fewer.
1. **Hindi Kahaniya:** 212M (31:01) रॅपन्ज़ेल; 176M (11:51) सौतेली माँ; 161M (26:50) स्लीपिंग ब्यूटी; 113M (22:52) जादुई बकरी; 112M (11:47) जादुई मछली; 109M (19:05) चूहे की शादी; 107M (53:00) स्नो व्हाइट की कहानी; 91M (15:28) जादुई चेहरा; 85M (22:13) जादुई छाता और जादुई चेहरा; 74M (22:27) जादुई घड़ा
2. **Dream Toon:** 20M (26:39) चतुर बुढ़िया; 13M (18:16) लालची समोसेवाला; 12M (19:23) पुरानी हवेली; 11M (21:20) गरीब का ढाबा; 10M (54:43) चतुर महाबली; 10M (22:48) जादुई गुफा; 9.9M (18:18) मेहनती किसान; 9.7M (16:10) आदमखोर बूढ़ा; 8.9M (16:43) जादुई बिरयानी; 8.5M (16:43) लालची छोले भटूरे वाला
3. **Modern Toonss:** 8.3M (29:07) बारिश में गरीब के घर मेहमान; 7.1M (28:49) दो अनाथ बहनों का घर; 3.9M (38:58) गरीब मछुआरे की किस्मत; 3.7M (32:41) दो अनाथ बहनों की अनोखी तक़दीर; 2.7M (32:55) जंगल में दो अनाथ बहनों का घर; 2.6M (27:36) पहाड़ों में दो बहनों का घर; 2.5M (29:15) दो बहनों का ससुराल; 2.2M (33:47) जंगल में दो सहेलियों का घर; 1.7M (27:56) बूढ़ी की लापरवाह बेटा; 1.1M (27:44) कर्मों का फल
4. **Akku Toon:** 8.1M (20:49) बारिश में तीन बहनों का नदी किनारे घर; 3.8M (20:12) बारिश में गरीब के घर मेहमान; 3.0M (20:49) लकड़हारे की चतुर पत्नी; 2.7M (23:25) बारिश में गरीब का नदी किनारे घर; 2.4M (18:53) गरीबी की बरसात; 1.6M (22:11) ठंड में लकड़हारे की चतुर बुद्धि; 1.5M (21:06) आंधी बारिश में गरीब की रसोई; 1.4M (24:32) बारिश की तबाही; 1.1M (20:58) सब्र का फल; 1.1M (31:34) दो बहनों का ससुराल
5. **Spicy SAS BAHU Stories:** 17M (10:36) अमीर और गरीब बहू का शादी का जोड़ा; 15M (16:19) चार अंग्रेजन जेठानीयों की एक काली देवरानी; 9.1M (9:45) गरीब भाभी ने बनाया तीन नंद के लिए बर्फ का लहंगा; 8.4M (17:05) लंबे हाथ वाली गरीब नंद ने सजाई पत्तों की सेज; 7.5M (26:13) दो गवार और एक मॉर्डन बहु की पहली रसोई; 6.7M (29:45) नदी किनारे 3 बहू के हरे भरे पकवान; 5.7M (45:02) गांव की गरीब दर्जी बहू; 5.7M (42:35) गरीब सास बहू के घर अमीर का खाना; 4.9M (41:00) एक काली देवरानी की चार गौरी जेठानी; 3.9M (25:08) सपनों से भी खूबसूरत ससुराल
6. **Abundance Sas Bahu ke DRAME:** 21M (16:07) नई बहू ने अपनी पहली रसोई में बनाए दाल चावल; 8.0M (20:41) Daughter-in-law Who Cooks Three Meals at Once; 6.5M (19:53) गर्मी में 3 बहू की रसोई; 6.0M (21:47) बारिश में 3 बहू की रसोई; 5.6M (17:42) एक सास की 3 जादुई बहुएं; 5.5M (17:21) Three Rich Daughters-in-Law Cooking in One Kitchen During the Heatwave; 4.5M (23:07) एक रजाई में पूरा ससुराल; 4.3M (17:07) एक रसोई में तीन धर्म वाली बहुएं; 3.9M (21:03) In-laws who eat hot food in a moving boat; 3.9M (28:57) Entry of poor daughter-in-law in a house worth Rs 150 crore
7. **Sabzi Story Tv:** 3.9M (13:53) Gareeb Aloo Bana Ice Cream Wala… Phir Kharid Li Puri Ice Cream Factory; 3.0M (14:19) Gareeb Aloo Bana Fashion Designer!; 3.0M (12:04) Aloo Ne Apni Behno Ka Sapna Kaise Pura Kiya?; 2.0M (13:12) Baingan Ki Factory Mein Mazdori Karne Wala Gareeb Aloo Bana Usi Factory Ka Malik; 1.9M (14:16) Gareeb Aloo Ne Bijli Se Mehroom Poore Gaon Ko Roshan Kar Diya!; 1.8M (14:12) Aloo Bana Dairy Farm Ka Malik; 1.6M (14:27) Mitti Ke Khilone Bechne Wala Gareeb Aloo Bana Toy Factory Ka Malik; 1.5M (13:35) Aloo Ne Banaya Sabse Bara Safari Park!; 1.3M (13:17) Chai Bechne Wala Gareeb Aloo Bana Restaurant Ka Malik!; 1.2M (14:11) Gareeb Aloo Ne Banai Apni Bakery!
8. **Super AI:** 760K (9:36) Aalu and the Little Fish Who Returned with a Diamond; 709K (7:52) Aalu Milk Farm: Baingan's Shocking Betrayal; 446K (5:15) Aalu Wins the Bull Race; 333K (7:59) Aalu and Strawberry Magical Matka; 301K (10:00) Aalu Promised His Daughter an iPhone; 165K (9:51) Aalu Opened a Sweet Shop; 100K (5:52) The Magical Book of Aalu; 98K (8:13) Aalu Cheated in His Exam; 74K (9:07) The Race That Changed Everything for Aalu; 68K (9:45) Aalu Found a Hidden Treasure Chest & a Magical Genie
9. **Ai Sabzi Studio** (only 12 uploads): 669K (14:50) Ghareeb Aalu vs Ameer Aalu; 185K (16:22) Aalu Aur Tamatar Ki Pizza Shop; 38K (19:41) Kala Pahad Ka Raaz?; 27K (11:33) Aalu Ki Purani Machine Aur Ek Bara Imtehan; 8.5K (32:00) Aalu Ne Dushman Ki Chaal Palat Di; the remaining five are under 2.5K each
10. **AI SABJI WALA:** 270K (12:42) गरीब आलू ने बनाई फ्रूटी की फैक्ट्री; 44K (12:54) गरीब आलू की टूटी साइकिल देखकर हँसा; 34K (12:19) गरीब आलू की पत्नी बनी कलेक्टर; 29K (12:38) प्यासे कौए को नहीं मिला पानी; 27K (11:33) गरीब आलू के पास नहीं थी साइकिल; 15K (10:09) आलू और सेब का पोलर बीयर से सामना; 8.7K (10:46) सबने गरीब आलू का मजाक उड़ाया, फिर चंद्रयान-3…; 8.2K (10:59) गरीब आलू ने अकेले पहाड़ काट डाला; 4.1K (12:29) गरीब आलू ने खोली जूतों की दुकान; 3.9K (3:26) The Secret of Old Corn's Hut
11. **JoJo ai Visual Zone:** 81M (2:25) Nice or Cute? AI fruit Babies & Big Fruit; 7.9M (1:53) Adorable Orange Baby Turns Into Life!; 7.9M (2:01) Veggies Baby; then seven more "Nice or Cute? AI fruit Babies …" variants at 225K to 442K. One hit carries the channel.
12. **TrainFun Tv:** 3.4M (1:40) Cute Fruit Babies Dance Party; 602K (2:10) Cute Vegetables Babies Dance Party; 306K, 203K, 113K, 101K … The list YouTube returned has only 40 items and cannot hold the channel's biggest videos (2.95B lifetime views per vidIQ), so treat this top 10 as **incomplete**.
13. **mini meownmeow:** 1.4M (19:37) From Poor Cat to Fashion designer; 776K (5:11) Poor cat became a fashion designer; 398K (7:44) Poor cat girl became a fashion designer; 340K (16:24) Poor cat rises to become fashion designer; 306K (11:16) From Struggle to Style…; 63K, 46K, 32K, 21K, 7.7K, all retellings of the same story
14. **Pure AI Films:** 3.7M (6:55) Simba and Shere Khan face the Mighty Orc Army; 2.6M (3:38) Simba and Shere Khan vs Dark Lion; 1.3M (6:41) … vs the Alien Creature Invasion; 1.0M (5:10) … vs Venom Lion; 971K (1:53) THE LION KING 3 (2026); 842K (4:53) … vs King Louie; 819K (8:14) Simba Na'vi vs Black Thanator (Avatar-style); 730K, 668K, 648K: more versus battles
15. **Ghibli Breeze AI:** 11M (7:11) 1990s Rainy Indian Village Life; 2.3M (7:35) same title; 2.0M (8:23) A Peaceful Rainy Day in 1990s India; 1.2M (5:13) 1990s Village Life; 1.2M (7:51) A Peaceful Rainy Day in 1990s Indian Village; 952K (7:16); 904K (8:36); 612K (8:10) A Mother's Peaceful Rainy Day; 344K; 290K
16. **Sanatan Legends AI:** 4.2M (12:52) When Hanuman Stopped Yamraj; 1.9M (18:50) Matsya Avatar; 1.1M (14:23) Shani Dev – The God of Justice; 970K (25:13) Maa Durga vs Mahishasura; 926K (17:54) Why Mahadev Became Mahakal; 267K (5:05) Lord Krishna; 230K (3:24) Garuda vs Hanuman; 229K (4:08) The Birth of Lord Ganesha; 218K (18:10) Krishna Lifts Govardhan; 214K (27:17) Radha Rani
17. **True Realms:** 10M (23:26) Vasuki the Serpent King; 5.3M (24:28) Ganga Maa: Trapped in Shiva's Jata; 2.3M (25:20) Yamraj's Court; 1.8M (21:56) Karkotak Naag Story; 1.3M (28:18) Mansa Devi; 1.3M (18:37) Baglamukhi; 1.1M (19:29) जगन्नाथ की अधूरी भुजाएं; 1.1M (25:32) Kamadev; 1.1M (24:47) Mahavidya Matangi; 1.0M (29:19) 14 Lokas
18. **PunToon Kids - Hindi:** 64M (7:34) Baby ka Makeup; 37M (5:43) रंगीन पतंगबाजी; 33M (16:59) Family Wedding; 30M (15:44) नई स्टेशनरी; 29M (6:08) बर्फ का गोला; 26M (9:29) बाहर का खाना VS घर का खाना; 25M (8:10) दिवाली का अनोखा पटाखा; 24M (8:47) नई रिमोटवाली गाड़ी; 21M (7:03) Skater Gattu; 20M (16:33) मेहनती माँ
19. **CVS 3D Rhymes:** 3.1B (3:07) Johny Johny Yes Papa; 1.6B (3:49) Johny Johny Yes Papa; 952M (5:01) Humpty Dumpty; 820M (2:15) Veeri Veeri Gummadi Pandu (Telugu); 753M (5:51) Old MacDonald; 666M (1:57) Five Little Monkeys; 613M (69:41) Johny Johny compilation; 517M (45:24) ABC Song; 489M (8:54) Johny Johny collection; 448M (1:24) Ek Kauwa Pyaasa tha (Hindi)
20. **Magic Pencil Kids:** 3.6M (5:38) 30 Cute Animal Sounds for Kids; 2.3M (3:36) Golden Puppy Helps Lost Kitten…; 2.1M (6:26) Sorting Colorful Candy with Baby Dolls; 1.9M (3:07) Baby Learns Fruits & Vegetables…; 1.6M (3:24) Monkey Farmer's Busy Farm Day; 1.4M (3:30); 996K; 932K; 932K; 921K

### Recurring characters seen
| Channel | Character(s) | Look and role (from titles and descriptions; videos not watched) |
|---|---|---|
| Sabzi Story Tv, AI SABJI WALA, Ai Sabzi Studio, Super AI | **Aloo / Aalu** (hero), **Baingan** (rival or villain), Moli / Mooli, Tamatar, Strawberry; Aloo has a mother, sisters, wife and daughter | A potato with a face. In every title he starts "gareeb" and ends "malik" of a factory, shop or farm; Baingan copies him, cheats him or betrays him |
| PunToon Kids | **Gattu**, **Chinki**, mom and dad | A human 3D family; school, festivals, food |
| Pure AI Films | **Simba**, **Shere Khan** | Borrowed famous characters (Disney's *Lion King* look; Kipling's tiger) fighting a new monster each episode |
| JoJo ai, TrainFun Tv | "Fruit babies" | Babies with fruit bodies; no story, just visual novelty |
| mini meownmeow | "Poor cat" girl | A human-like cat, rags to riches as a fashion designer |
| Modern Toonss, Akku Toon, Dream Toon | Archetypes, not names: do anaath behnein, garib lakadhara, lalchi dukaandaar, chatur budhiya | Village-poor heroes, greedy rivals; weather (barish, thand) as the hook |
| Spicy / Abundance Sas Bahu | Archetypes: 3 bahus (amir / garib, gori / kali, gaon / modern), the sas | Kitchen and wedding contests between daughters-in-law |
| Sanatan Legends AI, True Realms | Deities (Hanuman, Shiva, Durga, Yamraj, Vasuki) | Epic "untold story" framing |
| Bandar Apna Dost | A realistic monkey + a Hulk-like man | Kapwing: "hilarious, dramatic, and heart-touching human-style situations", many repeats of the same set-up |

---

## 3. Checking the @ai.veerse claim (a faceless kids' cartoon channel, ~6M views and $28K in 28 days)
**What was tried:** web searches for "ai.veerse" (plain, with "instagram", and with "Wan2GP" / "$28K" / "28 days"); a third-party Instagram stats page (socialveins.com returned 503); the library's notes on the post (`library/social-marketing/ig-De39wVMAQlT.md`, read from Ishan's screenshots). Instagram itself was not read (team rule).

**What was found:**
- **No public source names the channel** behind the slide-6 analytics card, and no web result mentions the @ai.veerse account at all. The claim stays **unverified (claimed)**.
- "$X in 28 days" is a common guru-marketing line, for example a Skool course post: "this faceless YouTube channel made $19,000 in 28 days", with no channel named. Our guess is that the slide follows the same genre.
- **The view half of the claim is plausible.** Public numbers show new AI cartoon channels at or above that pace: Sabzi Story Tv 23.3M views in 28 days at 2.5 months old; JoJo ai Visual Zone 30.0M; Ghibli Breeze AI 5.4M at 7 months old; Super AI 0.80M (vidIQ, 24 to 25 Oct 2026).
- **The money half needs a specific kind of audience.** $28K on ~6M views is an RPM (earnings per 1,000 views) of about **$4.70**. Published figures for kids' content are far lower:
  - AIR Media-Tech, 2026: median RPM for Kids & Teens (made for kids) **$0.33**, which would make 6M views ≈ $2K.
  - TechTimes, 13 Jul 2026: made-for-kids RPM **$1 to $3**, which would make 6M views ≈ $6K to $18K.
  - Indian audiences pay less again: about Rs 100 to 180 per 1,000 views was reported for India in 2017 (Quartz, ChuChu TV profile; old figure).
  
  So the $28K only works if the audience is mostly US/European **and** the channel is not set as made for kids. That contradicts "kids' cartoon" unless the channel mislabels its audience, which is a COPPA risk.

Verdict: the view pace is possible (public evidence, above), the income is unconfirmed, and income at that level would need an English, non-kids, Western audience.

---

## 4. Patterns

### Characters and story types that travel
1. **Rags to riches with a food character** ("Gareeb Aloo bana ___ ka Malik"). It is the fastest-growing pattern in this sample: Sabzi Story Tv's top 10 are all this plot, and three other new channels copy it. One hero, one rival (Baingan), a family to win for, a business to build.
2. **Village + weather + food** ("Barish mein garib ka ghar", "Gaon mein Chowmein / Momos / Paneer Roll", "3 bahu ki rasoi garmi mein"). The weather word works as a seasonal hook; the food word is the clickbait. This pattern runs Hindi Kahaniya's current output, Akku Toon, Modern Toonss and Abundance.
3. **Family conflict (sas-bahu, amir-garib, anaath behnein).** Long (17 to 45 min), adult or family audience (our guess), 7 to 21M views at the top. Some top titles lean on colourism ("kali devrani, gori jethani"), which is a brand-safety risk.
4. **Mythology "untold stories"** (Vasuki 10M, Hanuman vs Yamraj 4.2M). Low upload counts (25 to 31 videos) reach 85K to 179K subscribers, so each video is evergreen.
5. **Visual novelty with no story** (fruit babies, "Nice or Cute?"). One 81M Short; huge spikes, but no character equity.
6. **Cozy nostalgia** ("1990s Rainy Indian Village Life", 11M): no dialogue, so it travels across languages.
7. **Benchmark (human-made):** the biggest durable kids' channels (CVS 3D 38.4M subs; PunToon 3.94M subs, 21.9M views a month) run on named families and nursery rhymes that are years old and still earning.

### Episode length and series shape
- Hindi story long-form: median 13:35 (Sabzi Story Tv) to 29:24 (Spicy Sas Bahu). Every channel in the family-drama and village group posts **0 Shorts** in its latest 100 uploads, except Hindi Kahaniya (69 of 100) and PunToon (37 of 100), which use Shorts as trailers.
- Fruit, animal and novelty AI channels are Shorts-first (79 to 98 of the latest 100) at 1 to 3 min.
- Series are **title formulas, not numbered seasons**: the same hero, the same verb, a new noun ("Aloo bana Dairy Farm / Toy Factory / Bakery ka Malik"). Pure AI Films runs "Simba & Shere Khan vs [new monster]". Fruit Love Island was the exception: a true 22-episode serial (2 to 4 min each) that ended after about 3 weeks.
- Cadence of new AI channels is high: Sabzi Story Tv ~61 uploads in the last month (about 2 a day), AI SABJI WALA 23, Ai Sabzi Studio 12. The older family-drama channels post about 1 a day (Spicy, ~30 a month).

### How they keep a character consistent (method; not verified per channel)
- A fixed written character sheet reused in every prompt, a multi-angle reference sheet, and a LoRA (a small add-on trained on one character) once the character recurs (fal.ai, getimg.ai, Morphic guides). Video models are still uneven at this (Morphic).
- For a local route: **image-to-video from one locked character PNG** (Wan2GP i2v), already the plan in `productions/chai-pe-ai/engine/README.md`.
- The genre itself helps: a potato or a fruit baby has few features to drift, so simple shapes are easier to keep on-model than humans. That is our reading of why vegetables dominate.

### How they earn
- **YouTube ads are the only visible income** for the AI channels in this sample. No merch, memberships or brand deals appear in their descriptions. vidIQ's *modelled* ad revenue (not reported income) ranges from $104 a month (Sanatan Legends AI) to $22.1K a month (Sabzi Story Tv). Kapwing estimated Bandar Apna Dost at $4.25M a year (Social Blade midpoints, Oct 2025).
- **Made for kids cuts revenue and features:** no personalised ads, comments, notifications, memberships, merch shelf, Super Chat, end screens or Miniplayer (YouTube Help). Median RPM is $0.33 for made-for-kids content against $10.22 for Education & Science (AIR, 2026).
- **The durable money is IP and licensing, not ads.** ChuChu TV built a consumer-products business on 8 to 10% royalties and a 2018 Moose Toys deal (indiantelevision, tubefilter). Animaj (owner of Pocoyo) says it distributes on more than 100 platforms, joined Google's AI Futures Fund in Mar 2026 and raised $85M in Jun 2025 to buy more IP (Animaj, Kidscreen and press). AI slop channels with borrowed or generic characters cannot license anything.
- **The meta-niche earns too:** "how to make an AI cartoon channel" tutorials rank alongside the cartoons. From our searches: Roboverse "How to Make Cartoon Videos with AI" 1.1M views; dost pappu "How I Create VIRAL AI Shorts Videos FREE" (Hindi) 2.2M; Journey With The Hintons "How Faceless AI Kids Songs Channels Actually Make Money" 878K; Spreading Gyan "Ai se Cartoon Video Kaise Banaye" 280K; Jack Vs. AI "How to Build a Kids Animation Channel with AI" 304K.

### Risks seen
- **Policy.** YouTube's monetisation policy (renamed "inauthentic content" on 15 Jul 2025) excludes "AI-generated content made with generic or unoriginal templates giving the impression of mass production" and "templated storylines … with minimal or no narrative, commentary, or educational value". YouTube says AI use itself is allowed (Rene Ritchie, Jul 2025). AIR adds that YouTube judges whole channels, not single videos.
- **Enforcement.** On 29 Jan 2026, 16 of the top 100 AI slop channels were reported removed: 4.72B views and 35.0M subscribers combined, about $9.8M a year by estimate. Eleven were deleted and five emptied (Kapwing via Netinfluencer). After a New York Times investigation (late Feb 2026), five kids' AI channels were removed from the Partner Program (secondary reports). Fruit Love Island episodes were taken down as "low quality content", and ITV warned against use of its *Love Island* brand (C21).
- **Churn in our own sample:** JoJo ai (no upload in ~2 months), mini meownmeow (~6 months), Abundance (~1 month), Magic Pencil Kids (vidIQ shows −19.4M views in 28 days), Bandar Apna Dost (500+ → 60 videos). Causes are unknown; read these as warning lights, not proof.
- **Kids' law.** COPPA penalties run up to $53,088 per violation (FTC, cited by TechTimes and AIR). Disney paid $10M to settle FTC claims that it mislabelled kids' videos (settled Sep 2025, approved Dec 2025).
- **Safety backlash.** Fairplay's open letter (1 Apr 2026, 200+ signatories) asked YouTube to act on AI content for kids. WIRED found AI cartoon gore aimed at kids (May 2025). Kapwing found 21% of the first 500 Shorts shown to a fresh account were AI slop (Nov 2025).
- **IP:** Simba, Lion King 3, Avatar and Love Island are all borrowed brands. Copying them is the fastest way to lose a channel.
- **Disclosure:** realistic AI content must be disclosed; clearly non-realistic animation need not be (YouTube Help, "Disclosing use of GenAI content").

### Production route: Wan2GP-type local generation
- Wan2GP (open-source, runs on your own NVIDIA GTX 10XX+ or AMD RDNA 2 to 4 card; some models need only 6 GB VRAM; has a queue and a headless batch mode; WanGP Community License 2.0, not MIT) is the free route. It is already vetted in `library/video-reel-production/repo-wan2gp.md`.
- **What it fits:** the generated clips are short (seconds each), so a 13-minute "Gareeb Aloo" episode means stitching on the order of 100 shots. That figure is our arithmetic, not tested. Wan2GP fits **Shorts and cutaways** (6 to 12 shots each) far better than daily 15 to 30 min episodes.
- The long Hindi drama channels post 20 to 45 min daily. Our guess (not verified) is that they use AI still images with light motion, not full video generation.
- Writing: an AI model writes a week of episodes plus each scene prompt (the slide's method). Keep a human script pass, because "templated storylines" is the exact policy trigger.

---

## What this means for Ishan
- **Path 1 is real for views, unproven for money.** New AI cartoon channels reach 5M to 30M views a month within weeks (Sabzi Story Tv, JoJo ai, Ghibli Breeze AI). Nobody can confirm the @ai.veerse $28K, and at published made-for-kids rates 6M views pays about $2K to $18K. Never repeat the $28K.
- **Don't build a toddler channel.** "Made for kids" removes comments, notifications and personalised ads (median RPM $0.33). That would kill Chai Pe AI's comment-to-get loop. The big Hindi AI story channels aim at families and adults, and so should we.
- **Steal the method, not the plot:** one hero with a clear wish, one rival, a family stake, a business or problem solved in about 13 minutes, a title formula with a fixed verb ("___ bana ___ ka Malik"). For Chai Pe AI this could be a **"Botu ki Kahani"** series where an everyday character (a chaiwala, a mother, a kirana owner) solves a real problem with a free AI tool. That combines the story format that travels with the teaching promise.
- **Give Botu a foil and a world**, the way Aloo has Baingan: a sceptical customer or a scammer, for recurring conflict. Keep Botu's design simple (round shapes stay on-model in image-to-video).
- **Stay clear of the "inauthentic" trigger:** Ishan's own voice, a fresh lesson every episode, fewer and better uploads (not 2 a day), no borrowed IP, no colourism or cruelty hooks.
- **Use seasonal and food hooks:** barish, Diwali, exam season and street food all show up in top titles across channels. Plan the calendar around them.
- **Production fit:** Wan2GP from fixed Botu PNGs for Shorts openers and cutaways; HyperFrames for the lesson body. Don't promise 15-minute generated episodes until Ishan's GPU is tested (one episode could need about 100 clips).
- **There is a second, on-brand niche:** teaching Indians "AI se cartoon video kaise banaye". The tutorials already reach 280K to 2.2M views, and it is adult education content, so it is not capped like kids' content. A Chai Pe AI long-form episode on this is cheap to test.
- **Earn beyond ads:** none of the AI channels here show merch, memberships or brands. Durable money is owned IP (ChuChu TV royalties, Pocoyo licensing), so Botu should stay an original, licensable character.
- **Check before copying anything:** re-read any reference channel with vidIQ and yt-dlp first. Several hot channels in this sample stopped or lost views within months.

## Sources (all pulled 25 Oct 2026)
- YouTube metadata via yt-dlp 2026.10.23 (no login): search results for the queries in the brief and five extra (`AI animated story shorts`, `3d cartoon kids nursery rhymes`, `AI fruit vegetable story`, `AI animal story shorts`, `hindi mythology animation`); uploads, Videos tab and popular-uploads lists for the 20 channels in section 2 (channel IDs in the raw notes: scratchpad `yt_summary_R2.txt`, `top10_R2.txt`).
- vidIQ public channel stats pages (snapshot 24 Oct 2026 unless marked), e.g. https://vidiq.com/youtube-stats/channel/@SabziStoryTv-r1v/ , …/@HindiKahaniyan/ , …/@DreamToonOfficial/ , …/@spicysasbahustories1080/ , …/@AbundanceSasBahukeDRAME/ , …/@superaichannel1/ , …/@ModernToonss/ , …/@AkkuToonOfficial/ , …/@AiSabzii_Studio/ (snapshot 17 Oct) , …/@JoJoAi_Visual_Zone/ , …/@BandarApnaDost/ , and the channel-ID pages for TrainFun Tv, mini meownmeow, Pure AI Films, Ghibli Breeze AI, Sanatan Legends AI, True Realms, PunToon Kids, Magic Pencil Kids. vidIQ returned 404 for CVS 3D, AI SABJI WALA, Sabzi Ka Raj and ai.cinema021.
- Kapwing, "AI Slop Report: The Global Rise of Low-Quality AI Videos" (28 Nov 2025, data Oct 2025): https://www.kapwing.com/blog/ai-slop-report-the-global-rise-of-low-quality-ai-videos/
- MediaNama (29 Dec 2025): https://www.medianama.com/2025/12/223-ai-slop-videos-youtube ; Tabla (1 Jan 2026): https://www.tabla.com.sg/news/india/indias-bandar-apna-dost-tops-global-ai-video-charts
- Netinfluencer (29 Jan 2026): https://www.netinfluencer.com/youtube-removes-major-ai-slop-channels-with-combined-9-8m-in-estimated-annual-revenue/
- TechTimes, "The AI Kids Cartoon Gold Rush Has a Hidden Tax" (13 Jul 2026): https://www.techtimes.com/articles/320340/20260713/ai-kids-cartoon-gold-rush-has-hidden-tax-coppa-cuts-revenue-80.htm
- AIR Media-Tech, "What does Made for Kids mean on YouTube" (2026 RPM table): https://air.io/en/youtube-glossary/what-does-made-for-kids-mean-on-youtube ; "How YouTube Treats AI in 2026" (updated 31 May 2026): https://air.io/en/news-air/how-youtube-treats-ai-in-2026-new-update
- YouTube Help: channel monetisation policies (inauthentic content, 15 Jul 2025): https://support.google.com/youtube/answer/1311392 ; features unavailable on made-for-kids content: https://support.google.com/youtube/answer/9632097 ; determining made for kids: https://support.google.com/youtube/answer/9528076 ; disclosing GenAI content: https://support.google.com/youtube/answer/14328491
- BetaNews on the Jul 2025 policy update (Rene Ritchie quote): https://betanews.com/2025/07/10/youtube-is-fighting-ai-slop-with-new-monetization-guidelines/
- NYT kids' AI investigation, via secondary reports (originals not read): https://mezha.ua/en/news/youtube-shows-kids-ai-videos-308931/ , https://aichief.com/news/youtubes-algorithm-favors-ai-slop-for-kids/
- C21Media, Fruit Love Island (31 Mar 2026): https://www.c21media.net/news/fruit-love-island-takes-social-media-by-storm-as-ai-microdramas-set-to-surge/
- CO/AI summary of the WIRED cartoon-gore investigation (2 May 2025): https://getcoai.com/news/monster-cats-gnarly-minions-ai-generated-cartoon-gore-floods-youtube-channels/
- ChuChu TV: Quartz (2017): https://qz.com/india/1033031/chuchutv-an-indian-dad-turned-his-daughters-favourite-nursery-rhymes-into-a-million-dollar-business-on-youtube ; Tubefilter (2018): https://www.tubefilter.com/2018/10/08/chuchu-tv-childrens-channel-licensing-toys/ ; indiantelevision: https://indiantelevision.com/mam/chuchu-tvs-new-consumer-products-biz-expects-8-to-10-per-cent-as-royalty-161013/
- Animaj: https://www.animaj.com/post/animaj-joins-googles-ai-futures-fund-to-redefine-how-kids-content-gets-made ; Kidscreen: https://kidscreen.com/?p=223428
- Guru claim example: https://www.skool.com/ai-agency-os-by-coldiq-3150/this-faceless-youtube-channel-made-19000-in-28-days-yours-could-be-next
- Character consistency guides: https://fal.ai/learn/tools/ai-character-consistency , https://getimg.ai/blog/how-to-create-consistent-characters-with-ai , https://morphic.com/ai-glossary/character-consistency
- Repo context: `productions/chai-pe-ai/CHANNEL.md`, `productions/chai-pe-ai/engine/README.md`, `library/video-reel-production/repo-wan2gp.md`, `library/social-marketing/ig-De39wVMAQlT.md`
- Refused or unavailable: socialveins.com (503), business-standard.com (403), Instagram (not attempted, per rules).
