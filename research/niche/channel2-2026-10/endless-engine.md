# Channel 2 engine test: is "Bharat place by place", inside an "anything about India" umbrella, the right endless engine? (R12)

Researcher R12, team `2026-10-26-channel2`. Pulled on **26 Oct 2026** unless a date is given. Nothing here is public. Not legal advice.

**Ishan's asks:** (26 Oct) "what's best, most innovative and creative and best quality, grow endlessly on YouTube and Instagram ... choose an endless topic"; then "make it Bharat so we can talk anything and everything under it".
**Tested options:** **A-umbrella** = IV-AI Bharat, spine (districts, GI products, states, rivers, cities) plus shelves on any India topic. **A-narrow** = the spine only. **B** = a universal "how things work / how it's made" channel. **C** = a "why" question anthology (science of daily life).

## 0. Verdict in six lines

1. **The spine is endless, but "endless" means about 4 to 5 years of daily Shorts, not forever.** Districts (784 to 802) + GI products (684 to 822) + states/UTs (36) + World Heritage sites (45) = about 1,550 to 1,700 items = 4.2 to 4.6 years at one Short a day. Add the 3,688 ASI protected monuments and it is about 14 years. Long videos are a different count (section 1.3).
2. **The strongest demand evidence is not for "district profiles".** It is for **place-and-product stories**: Stories That Matter (156K subscribers, English, 30 videos from 27 Apr to 25 Oct 2026, median **248K**, best 2.5M) tells "Why is Agra obsessed with this one sweet?", "How Ooty became India's chocolate town?". Bare district videos in Hindi and four regional languages sit at tens to thousands of views. **The district is the index, the story is the title.**
3. **A broad India umbrella can grow** (India in Pixels, 781K subscribers, median 391.5K; Dhruv Rathee, median 12.5M), but both are held together by one voice or face and a fixed look, and The Indian Origin shows what scatter looks like (health and food long videos: median 655 views; infrastructure: 7,150).
4. **The four options score within a point of each other** (A-narrow 23, A-umbrella 22, B 22, C 20 out of 30). Honest reading: no option wins on numbers alone; **A wins on Ishan's stated tests (endless, hard to copy, Instagram-native), B wins on risk and money.**
5. **Recommendation: A-umbrella, staged.** Name and promise are "Bharat" from day one; the first 90 days publish only the spine plus two shelves (**Zila aur Shehar**, **Bana Bharat**, which *is* option B applied to Indian things) and one data shelf (**Bharat ka Hisaab**). Open the other shelves one at a time when a trigger is met (section 7). C is not a channel; it is a Shorts format ("Ek number").
6. **Biggest unknowns:** whether a *district-indexed* story format earns the 248K-type median for a faceless AI-cast channel (the best precedent films on location with people); the official GI count (684 in the register file versus "over 800" in PIB, unreconciled); what Survey of India permits for district polygons (written terms not found).

---

## How this was pulled

- **yt-dlp, metadata only, no login, no cookies, no downloads.** 33 invocations at 8 to 10 s spacing, no 429, no bot check: 17 results-page searches ("this year" filter `sp=CAMSBAgFEAE%3D`, or channel filter `sp=EgIQAg%3D%3D`), 8 channel tab pulls (`--flat-playlist`, approximate dates), 1 single-JSON pull for subscriber counts. Four searches returned nothing (query too narrow or too long). Views are YouTube's rounded lifetime counts on 26 Oct; dates are approximate ("x ago"), so cadence is rough. "Median" is over the newest N on the tab, N stated.
- **Instagram** was not scraped. Web sources only; they were thin (section 2.4).
- **Official pages read:** PIB backgrounder on GI tags (4 Aug 2026, PDF), the IP India state-wise register PDF (as on 31 Dec 2025), Wikipedia lists (districts, World Heritage), geoBoundaries API metadata, YouTube Help 1311392 and 14328491, Sarvam API reference, devgan.in text of BNS 196, 299, 356, bnblegal text of the Criminal Law Amendment Act 1961, SoI copyright page. **Not readable from the cloud box:** UNESCO (403), LGD (connection reset), PIB HTML (403, but the PDF opened), Census terms (page was the World Bank library's), DST guideline PDF (404).
- **Reused, not redone:** peer-channel numbers from `research/niche/topics-2026-10/india-world.md` and `trending-topics.md`; money rules from `monetisation.md`; compute and prices from `compute-and-cadence.md` (R11); license notes from `open-source-toolkit.md`.

---

## 1. Is it endless? The numbers

### 1.1 The catalogue, with the best source for each

| Catalogue | Count | Source and date | How firm |
|---|---|---|---|
| Districts | **784** on the Government's Local Government Directory (LGD) homepage snapshot; **802** on Wikipedia "as of 9 December 2025" (includes Mahe and Yanam as Census districts and a temporary Maha Kumbh Mela district); 640 in Census 2011 | LGD (via search summary; the page itself reset the connection), Wikipedia List of districts in India (read 26 Oct), Census 2011 figure from a MoSPI yearbook write-up (search summary) | **Moving target.** States create districts all the time; the LGD snapshot was described as old. Say "about 780 to 800" and put the as-of date on screen. Not a single official 2026 figure was readable |
| GI-tagged products | **684 rows** in the IP India register file "Details of GI Applications Registered as on December 31, 2025"; PIB (4 Aug 2026): "over 800 registered GI products", "607 granted since 2014"; secondary sites say **822** (as of 31 Mar 2026 / register of 2 May 2026) | IP India PDF (read, rows counted by me), PIB backgrounder PDF 4 Aug 2026 (read), usthadian.com and bookofexams (secondary) | **Unreconciled.** The register file ends at serial 684; PIB's five category counts (445 handicrafts + 27 logos, 251 agricultural, 64 manufactured, 66 food, 5 natural, "as of December 2025") add to 831 or 858 depending on whether logos are counted separately. Logos and word marks are counted separately in some tallies. Use "700 to 800+" until someone reads the live registry |
| GI by type (my count of 663 of the 684 rows that parsed) | handicraft **366 (55%)**, agricultural **218 (33%)**, food **54 (8%)**, manufactured **22 (3%)**, natural **3** | IP India register PDF, my parse | Approximate (21 rows with multi-line state or goods text were not parsed) |
| GI by state (same parse; PIB Dec 2025 in brackets) | Tamil Nadu 73 (76), Uttar Pradesh about 80 (81), Maharashtra 51 (55), Karnataka 44, Assam 39, Kerala 36, West Bengal 35, Gujarat 28, Uttarakhand 28, Madhya Pradesh 27, Odisha 25, J&K 24 | register PDF, PIB | PIB: UP 81, TN 76, Maharashtra 55 are the only state numbers it prints |
| States and UTs | 28 states + 8 UTs = 36 | Wikipedia table (read), LGD summary | firm |
| UNESCO World Heritage sites in India | **45** (37 cultural, 7 natural, 1 mixed); latest Ancient Buddhist Site of Sarnath, 2026; 81 on the tentative list | Wikipedia "List of World Heritage Sites in India" (read). UNESCO's own page returned 403. One earlier source said 44 | UNESCO not read; verify before use |
| ASI centrally protected monuments and sites | **3,688** | Culture Minister's written Lok Sabha reply, reported by Telangana Today, 3 Aug 2026 | reply not read directly; earlier replies gave 3,691 (2019) and 3,693 (2023 report) |
| Major rivers | 20 major river basins and 42 medium (GKToday citing CWC); another CWC summary says 12 major basins and 46 medium | two secondary sources | **Conflicting.** Treat "major rivers" as 12 to 20 basins until CWC's own page is read |
| Famous crafts and foods | covered by the GI list above (handicraft 366 + food 54 are the story-rich ones) | register | no separate registry exists |

### 1.2 What the register rows look like (so the "product" half of the spine is concrete)

Verified rows from the 31 Dec 2025 register: Channapatna Toys and Dolls (Karnataka, filed 2005), Kolhapuri Chappal (2009), Mithila Makhana (Bihar, 2020), Bastar Dhokra (Chhattisgarh, 2007), Kashmir Saffron (J&K, 2018), Joha Rice of Assam (2013), Araku Valley Arabica Coffee (2018), Mansooned Malabar Arabica Coffee (2007), Mysore Silk (2004), Tirupathi Laddu (2008), Nicobari Canoe (A&N Islands, 2022), Banglar Rasogolla (2015). The PIB backgrounder says Darjeeling Tea was the first GI in India. **Filing years show a surge: 121 rows filed in 2022**, so the later half of the register is full of lesser-known local products with no existing explainer (that is an inference from the filing dates, not a measured gap).

### 1.3 Runway at the target cadence (1 long a week, 1 Short a day, 1 Reel a day)

| Spine slice | Items | Daily Shorts (years) | Weekly longs if 1 in 4 weeks is spine (13 a year) |
|---|---|---|---|
| Districts | 784 | 2.1 | 60 years if every district got a long video (it will not; see below) |
| GI products | 684 to 822 | 1.9 to 2.3 | 53 to 63 years, same caveat |
| States and UTs + World Heritage sites | 36 + 45 | 0.2 | 6 |
| **Four slices together** | **about 1,550 to 1,700** | **4.2 to 4.6** | |
| + ASI monuments | + 3,688 | **14.3 total** | |

**Honest reading.**
- Long videos cannot be one-per-district; most districts have no story worth 10 minutes. A working number is **150 to 300 long-form-worthy place/product stories** in the spine (my judgement, not measured), which is **12 to 23 years** at 13 a year. Counting is cheap; story quality is the real limit, which is why the umbrella's other shelves matter.
- Shorts are where the catalogue is truly endless for years: any district or GI row can become a 30 to 45 s card with one number.
- **B (how it's made):** no registry, so the idea supply is unbounded but uncountable and nothing stops a competitor taking the same idea. **C (why anthology):** unbounded, nothing proprietary. Both rely on idea quality, not a dataset.

---

## 2. Demand evidence

### 2.1 Place, product and craft stories (the closest precedents)

| Channel | Language / format | Size | What the pull shows | Source |
|---|---|---|---|---|
| **Stories That Matter** | English, 7 to 14 min documentary shorts on Indian food, craft and place; "uplifts stories the media fails to cover" | **156K subscribers** | 30 videos from 27 Apr to 25 Oct 2026 (about 5 a month); **median 248K**, best 2.5M ("How Mumbai wakes up to Tamilian idlis"); also 848K ("The ₹20 lakh saree kept alive by 6 people"), 708K (mango crisis), 650K (pav bhaji), 545K ("How Ooty became India's chocolate town?"), 519K (haldi), 404K (Fafda Jalebi kitchen); low end 8K to 50K for dying-craft pieces ("Last artists of Gujarat's Mata ni Pachedi" 21K) | yt-dlp tab pull + single JSON, 26 Oct |
| KK Create | "How a ₹1,00,000 silk saree is made", Hindi/English craft | not pulled | one video 2.3M views (Feb 2026 per search) | yt-dlp search |
| Inside Factory Process | multilingual money-factory and process videos | not pulled | one Hindi video on how India makes its rupee notes: **26M** views; but median of its 30 newest is 2,450 (it posts the same format in many languages) | yt-dlp search + tab |
| Geo Study | Hindi map animation, exam prep (UP, Bihar, MP, Rajasthan, J&K state-by-state) | not pulled | 30 newest: **median 80K**, bests 977K (Uttar Pradesh), 773K (Bihar), 559K (Madhya Pradesh), 508K (J&K and Ladakh), 343K (Rajasthan 6:41); content is exam GK (districts, divisions, capitals) | yt-dlp tab pull |
| Process Decoder | Hindi, how it's made / engineering | 124K (from `trending-topics.md`) | median 61.5K; hits 1.9M, 555K | prior R8 pull |
| The Graphic Earth | Hindi/Hinglish maps and stats | 349K | median 352K over 30 in 5 years (about 6 a year); bests 3.5M ("Crazy geographical borders of India") | prior R8 pull |
| Kolkata-style infrastructure Shorts | The Indian Origin | 5,420 subs | infrastructure Shorts median 55,500; best 384K | prior R8 pull |

### 2.2 "Zila", "GI tag" and "state explained" searches (this year, by YouTube's ranking)

- **GI tag in Hindi: demand is exam-driven.** Top results are coaching "current affairs" shows: 139K (Parcham Classes, 43 min), 123K and 115K (Careerwill, Adda247), 104K (Winners Institute, MP GI tags), 70K (Next IAS). **No curiosity-led, storytelling GI channel surfaced.** That is the gap, and also a warning that "GI" as a word draws aspirants, not the general audience; titles should name the product and the question.
- **District-level, general audience, Hindi:** "District Court" videos (law) lead; a district-explained result was Baran District, Rajasthan, **184 views**; a Shorts search for district facts topped at **143 views**.
- **Regional languages** (one search each, this year): Tamil district history: 263 to 586 views; Telugu district history: 16 to 1,249 (one temple video 18K); Bengali district: 139 to 23.9K (an exam quiz); Marathi district: best 24.4K (a Dhule district video from "Viral Indian"), most under 1K. **Reading:** the supply of regional-language place explainers is thin and low-quality; this proves a gap in quality, **not** that audiences are waiting. Demand is unproven by this method.
- **How Banarasi saree is made (Hindi/English):** results are shop tours and vlogs (232K, 124K, 107K), not stories, plus the KK Create 2.3M; the "how it's made" slot for a named craft is open.

### 2.3 Broad India channels versus narrow channels (the umbrella test)

| Channel | Scope | Subscribers | Newest-30 median (window) | Cadence | What holds it together |
|---|---|---|---|---|---|
| **Dhruv Rathee** | everything: politics, health, science, geo, history, economy | 33.3M (prior) | **12.5M** (27 May to 25 Oct 2026); range 6.7M to 26M | about 6 a month | one face, one stance, "Reality of / EXPOSED" title grammar; about 12 of the 30 titles are politics or media (my reading of titles) |
| **India in Pixels (Ashris)** | languages, maps, cultures, history, philosophy of India | **781K** | **391.5K** (30 videos over Oct 2022 to Oct 2026, so about 7 a year); best 1.6M ("Why does Telugu sound so musical?"), 1.5M Malayalam, 1.3M Marathi, 1.2M Urdu/Hindi; Shorts median 102.5K, best 4.4M | slow, premium | one narrator, one visual system, channel text: "the premium side of Indian YouTube ... languages, maps, cultures, history, philosophy ... stories that are visual, clear, and worth your time" |
| StudyIQ | exam news, history, world | 20.6M (prior) | 280K | about 35 a week | course funnel (Adda247 bought it, FY24 revenue ₹76.7 crore per Inc42/Tofler, from `india-world.md`) |
| The Indian Origin | health, food, then infrastructure | 5,420 | long videos: health/food 655, infrastructure 7,150; Shorts: infrastructure 55,500 | 2 to 3 posts a day on Instagram | **no through-line until it moved to infrastructure** (`trending-topics.md`) |
| Stories That Matter | food, craft, place | 156K | 248K | about 5 a month | one promise ("stories that deserve the limelight"), one documentary look |
| HinExp (narrow) | animated business case studies | 93.8K | 130K | about 3 a week, 6 months old | one title grammar ("Economics of X") |
| Process Decoder (narrow) | how it's made | 124K | 61.5K | | |
| The Graphic Earth (narrow) | maps and stats | 349K | 352K | 6 a year | |

**What the table does and does not prove.** Broad channels with huge or mid-size audiences exist (Dhruv, India in Pixels), and narrow channels also work. The sample is small, survives only successful channels (survivorship), and cannot tell whether breadth helped or hurt. **What the broad winners share:** (1) one voice or face, (2) a fixed look, (3) a one-sentence promise that every topic must satisfy, (4) a repeatable title grammar. **What the broad failure looks like:** The Indian Origin's health and food long videos (22 videos, median 655).

### 2.4 Do local audiences share and comment? (regional pride)

- **Evidence for:** language and region topics are among the best performers of a broad channel: India in Pixels Telugu 1.6M, Malayalam 1.5M, Marathi 1.3M (long videos); Stories That Matter's Tamil-in-Mumbai idli film at 2.5M and its Tamil Nadu pieces (Ooty chocolate 545K, masala dosa 230K, jigarthanda 148K) outperform its median; Dhruv Rathee's Assam flooding film at 8.1M.
- **Evidence against / missing:** I could not read comments or share counts on any of these (per-video pages are bot-checked, Instagram is closed). The Indian Origin's reel comments (read earlier by R8) were jokes and slogans, not "my city" posts. A search for city-pride Instagram pages returned only influencer-marketplace listings with broken numbers (one showed 13 followers with a 10,423% engagement rate). **So "viewers will comment mera zila" is a hypothesis, not a finding.** The cheapest test is to ask for it in the first 10 Shorts and count.
- **Instagram ranking (what Instagram itself says):** its ranking post names, for Reels, predictions of watching a reel "all the way through" and liking it; for Explore, likes, saves and shares, with popularity signals mattering "much more in Explore than in Feed". It lists reels already posted on Instagram and watermarked or low-resolution reels as less visible (about.instagram.com, read 26 Oct). The widely repeated "sends per reach" claim comes from the head of Instagram in 2024 (secondary reports); Instagram's own ranking post does not list sends. **Design for sends anyway** ("send this to someone from X") but do not count on a number.

### 2.5 Regional-language dubbing

- **Sarvam Bulbul supports 11 languages** (API reference, read 26 Oct): Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, Telugu (`bn-IN, en-IN, gu-IN, hi-IN, kn-IN, ml-IN, mr-IN, od-IN, pa-IN, ta-IN, te-IN`); models v3 (30+ voices, 2,500 characters per request) and v4-flash (200+ personas). Price in R11: ₹1 (v4 Flash) or ₹3 (v3) per 1,000 characters, so a 10-minute episode of about 8,400 characters is about ₹8 to ₹25 per language.
- **YouTube multi-language audio:** available to all creators since Sept 2025; in YouTube's pilot, creators who added dubs got over a quarter of watch time from non-primary languages on average, and one chef's views tripled (secondary reports, not YouTube's page); YouTube's India year-end report said 77% of Gen Z viewers in India watched translated content (secondary). A MediaNama report listed Hindi, Bengali, Punjabi, Tamil and Telugu as auto-dub source languages but said auto-dubbing then only went Hindi to English.
- **No readable 2026 report on regional-language creator growth** turned up; language rankings found are inferences from population (e.g. about 190M Hindi users, about 37M Bengali; blog estimates, not YouTube data). **Treat dubbing as an upside test after the Hindi channel has a hit,** and use a human check: a district product name transliterates differently in each script.

### 2.6 B and C demand (for the comparison)

- **B (how things work / made):** Process Decoder 124K, median 61.5K, hits 1.9M; Wendover (English) median 1.1M; one "how India makes its rupee" at 26M; Stories That Matter proves the craft-and-food version at 248K. Demand is real; ownership is split among many.
- **C (why anthology):** Hindi science "why" leaders are face-led and big: Gaurav Thakur's channel (median 2.35M, `india-world.md`), clips and longs of 1.2M to 2.5M this year, Nidhi Ma'am Science "Why do people fall in love" 1.19M, Quera (13:55) 1.52M, BrainByte Labs borewell 477K. Top Hindi results for "science facts explained" were dominated by named teachers. A faceless cartoon pair enters against trusted faces.

---

## 3. The innovation test: what exists, the gap, and what is hard to copy

| | A: Bharat place by place | B: how it's made | C: why anthology |
|---|---|---|---|
| Who does it | Stories That Matter (English, filmed on location); Geo Study and Parcham (exam map GK, Hindi); India in Pixels (languages and maps, premium); The Indian Origin (maps, infrastructure); Graphic Earth (stats maps) | Process Decoder (Hindi, engineering), KK Create, Inside Factory Process (factory footage), Wendover (English systems) | Gaurav Thakur, Nidhi Ma'am, Quera, Kurzgesagt-type English channels |
| How well | Documentary quality at 156K but needs travel and crews; exam channels are dry; no one runs an **animated, sourced, two-character catalogue** | Strong on engineering; thin on craft *economics* and on named Indian GI products | Strong, trusted faces, very crowded |
| Gap | A **countable, sourced catalogue told as stories** (district as index, product as hero, one chart, one map), in Hinglish, with a request loop | A named-product "how it's made + why it's GI-tagged + who makes it" series | Almost none for a cartoon pair; lowest gap |
| Hard to copy | Dataset + per-row source ledger + fact-check table + characters + pipeline + request loop; **but the idea is copyable**: anyone can start "GI product explained" tomorrow | Nothing proprietary | Nothing proprietary |

**What actually makes A hard to copy** is cumulative: (1) the per-episode **source ledger** with dates (counts above show even official numbers disagree, so careful sourcing is a visible quality); (2) a **template pack** (district map card, GI product card, "one number" card) that makes the 1-Short-a-day cadence cheap; (3) the **request loop** (next three zilas on every end card); (4) the **characters and look** (Ishu and IV-AI, lit style); (5) a back catalogue that compounds in search. None of these is a legal moat; speed and quality are the moat.

### Instagram mechanics (proposed; none tested)

| Mechanic | How it works for this channel | Evidence |
|---|---|---|
| **Zila card** (carousel, 1 slide map + 1 number + 1 product + 1 question) | a saveable, sendable card; "Which zila next?" last slide | Explore weights saves and shares (Instagram ranking post). Carousel performance for India accounts: not measured |
| **Comment your zila** | the end card asks for district name; reply with the next card | hypothesis (section 2.4) |
| **Poll sticker in Stories** | choose the next GI product between two | no data |
| **Collab post with local makers and local pages** | invite the artisan, a district official page or a local creator as co-author (they must accept; it shows on both profiles) | mechanism from Instagram's product; reach effect not measured; get permission and avoid paid-looking placements |
| **Location tags and hashtags** | tag the town and the product | not measured |
| **Reels** | the day's Short, with burned-in captions, no watermark from other apps (Instagram ranks watermarked reels lower) | Instagram ranking post |
| **Beyond local pride (what makes it travel)** | (a) a **surprising number** with a source on screen ("640 districts in 2011, 784 now"), (b) **"send this to someone from X"** framing, (c) **pairs/contrasts** that are not rankings ("two towns, one craft"), (d) **maker-first stories** (the six people who keep a saree alive travel; the district table does not) | pattern from Stories That Matter's top videos (idli 2.5M, ₹20 lakh saree 848K); small sample |

---

## 4. Umbrella test: does "anything about India" stay one channel?

### 4.1 What the evidence says

1. **Breadth is not what fails; lack of a through-line is.** India in Pixels is broad in subject and narrow in promise (its own text lists languages, maps, cultures, history and philosophy and one quality bar). The Indian Origin's health-and-food phase had none, and its long-video median was 655.
2. **Broad winners are held by a person.** Dhruv Rathee mixes politics, health, geo and science under one face; StudyIQ mixes under a teacher and a course funnel. We have no face. **The cast must do the face's job:** Ishu and IV-AI appear in every video and every Short, same voice, same sign-off.
3. **Each shelf may have a different audience.** A viewer who loved a saree story may skip a GDP chart; the algorithm learns per video, so shelves with a separate audience dilute a young channel's signals. That is why section 7 stages them. (This is reasoning from how recommendation works; I have no measurement for this channel type.)
4. **Cadence tension:** India in Pixels publishes about 7 long videos a year at a 391K median; Stories That Matter about 5 a month at 248K; HinExp 3 a week at 130K. Quality and cadence trade off; our 1 long a week is the high end for a researched, sourced channel. R11 and section 6 cover the cost.

### 4.2 Format, cast and brand rules that make it feel like one thing

1. **One sentence every video must pass:** "Bharat ko samjho, zila-zila, kahani-kahani" (from CHANNEL.md). If a topic cannot be told as a place, a product, a number or a process in India, it is not a Bharat video.
2. **Same two characters, same sign-off, same colour system, same map style**, every shelf.
3. **A fixed title grammar** (one of four): "Why/How + named thing", "Inside + named thing", "N + thing", "X ka hisaab". Titles name the product or place, not "district".
4. **A catalogue ID on screen** (a small "Zila #412 / GI #138" tag) so every shelf visibly belongs to one library; the end card always shows the next three requests.
5. **A fixed evidence line:** every number carries its source and date; the last frame says what is verified and what is unknown (the Indian Origin does "proposed, not built" in plain words; copy the honesty, not the topic).
6. **Rotating shelves never share a thumbnail style with each other, but all use the same frame and logo corner.**
7. **No stance:** Dhruv's coherence comes from a political stance; ours must come from method (sources and maps), which also removes most legal exposure.

---

## 5. Risks and compliance for an "anything about India" channel (primary pages read where marked)

| Area | Rule and source | What we do |
|---|---|---|
| **India's map** | Criminal Law Amendment Act 1961, s.2(2): "Whoever publishes a map of India, which is not in conformity with the maps of India as published by the Survey of India shall be punishable with imprisonment, which may extend to six months, or with fine, or with both"; s.2(3): a court can take cognizance only on a complaint by the Government (text read at bnblegal.com). A government order to schools repeats the penalty, and a 2015 Lok Sabha answer says the Survey of India checks the depiction of the external boundary (search summaries). Nyaaya's explainer says to use SoI maps as the reference and follow SoI's publication instructions | No video draws India's external boundary unless it comes from the SoI outline file *and* we have written reproduction terms. City, river, product-site and **inside-state** maps are fine. Add "boundary as per Survey of India" on any national map |
| **Survey of India reuse** | SoI copyright page (read): website material is "prohibited for reproduction in whole or part without written permission of Survey of India"; reproduced material must not be misleading or derogatory; credit "Source: Survey of India, Government of India."; the page does **not** address commercial use and does not state the boundary rule. The OSM wiki (read) quotes "For political maps of India, the external boundary must match the ones published by Survey of India". The DST 2021 geospatial guidelines were not retrievable (404; Khaitan and SCC Online summaries say they liberalised producing maps for Indian entities) | **Send SoI a written request** (a decision for Ishan) for the outline and state boundaries; until it answers, internal-only shapes |
| **District boundary data** | **geoBoundaries IND ADM2:** 736 districts, year represented 2021, source "Pathways Data Pvt. Ltd., lgdirectory.gov.in", licence **ODbL 1.0** (share-alike and attribution on a *database*; a video of rendered maps is a "produced work" and needs attribution; the rule on the data derived from it is the part to read), build date Dec 2023 (API read 26 Oct). So it is **stale by about 50 to 65 districts** against 784 to 802. **DataMeet maps:** MIT code, CC BY 4.0 data, last pushed 2022, says it has errors (from `open-source-toolkit.md`). Neither is SoI data | Use geoBoundaries only for internal district shapes, never for the external edge; log every district created since 2021 and draw it by hand or from a state source; spot-check against SoI |
| **J&K, Ladakh, Arunachal** | These are where external-boundary depiction matters most (Ladakh now has 8 districts per Wikipedia; Arunachal 27). The statute above has no carve-outs | For episodes in these states, cut the frame to the district and the product (no national outline in shot), no neighbours drawn, wording by someone with legal judgement; the Kashmir saffron or Pashmina story works as a product story with a zoomed map |
| **Census data** | Census 2011 is the last count (640 districts). **Census 2027** houselisting runs 1 Apr to 30 Sep 2026 and population enumeration with caste in Feb 2027 (reference date 1 Mar 2027; snow-bound areas Sept 2026) per PIB-reported schedule (search summary). The Census terms page I opened was a World Bank library page, not Census of India terms; the rule that applies there (open access allows commercial reuse, other classes do not) is not Census-specific | Use 2011 only with the year on screen; plan a "what changed" Hisaab episode when 2027 numbers appear. Do not comment on caste counts |
| **Other data** | `data.gov.in`: GODL-India (credit provider, source and licence; each dataset's notice governs). **NITI Aayog district data**: I found no licence text and no 2026 dashboard status. India WRIS, MoSPI, Bhuvan: 503/terms unread/view-only (`open-source-toolkit.md`) | Use PIB, IP India and data.gov.in rows with citations; pull the licence from each dataset |
| **GI Registry data** | I did not find a stated reuse term for the register PDF (`ipindia.gov.in` copyright page 404). It is a public government list; names of GI products are public record, but the registry text, images and logos are separate | Quote names, dates and states with the source and date; **do not reproduce registry images or product logos**; ask a lawyer once about reuse |
| **Trademarks on product names** | A GI is a collective right for a place-name product; a same-name private trademark may exist (e.g. a brand called "Mysore Sandal"). I did not search the trade-mark register | Use names descriptively; do not use brand logos; no product endorsement or affiliate links in months 1 to 3 |
| **Defamation** | BNS s.356 (devgan.in, read): up to **2 years** simple imprisonment, fine, or both; imputations about deceased persons, companies and groups can qualify; truth alone is not enough, it must also be for the public good; ten listed exceptions including good-faith opinion on public conduct | No living-person blame, no "exposed" titles, no named politician or company wrongdoing; quote official text; corrections line; deceased people only from the public record |
| **Religion** | BNS s.299 (devgan.in, read): "deliberate and malicious intention of outraging the religious feelings of any class of citizens", up to **3 years**, listed as cognizable and non-bailable; reaches electronic means. Real example: Dhruv Rathee **took down his own** video "The Sikh Warrior Who Terrified the Mughals" (24:37) on 19 May 2025 after the Akal Takht, SGPC and Shiromani Akali Dal objected to AI images of Guru Gobind Singh and his sons; SGPC bars portrayals of the Gurus and their families in films and, since a 2019 sub-committee, animation (The Week, Tribune, Pioneer, ThePrint, OECD AI incidents) | **No face, figure or silhouette of any deity, guru, prophet or saint in any style, including our cartoon cast**; temple GI products (Tirupati laddu, Aranmula mirror) are told as food/craft and process, no theology. Note that the cartoon style does **not** protect: the SGPC rule covers animation |
| **Enmity between groups** | BNS s.196 (devgan.in, read): promoting enmity on grounds of "religion, race, place of birth, residence, language", up to 3 years (5 at a place of worship) | This one touches a place channel directly: **no "which state/district is better/worse" rankings of people, no language-superiority content, no community comparisons.** Count things (GI per state), do not rank pride |
| **Caste and communal topics** | Not an offence in itself; covered by s.196 and s.299 risk; the 2027 Census caste count is live news | Out of scope for the first 12 episodes; revisit with a lawyer's read |
| **Party politics** | not law-based: ad-friendly and defamation risk; Dhruv Rathee faces a ₹20 lakh suit (`india-world.md`) | Politics shelf does not exist; "Kaise Chalta Hai" explains process, never parties |
| **Finance and health advice** | SEBI Q7/Q8 (R10 memory): education-only creators are not barred, the 30-day price-data rule is the education test; YouTube's medical misinformation policy **not read** in this task | Ishu and IV-AI say "jaankari hai, salah nahi"; no stock views, no health claims about foods ("GI tag is about origin, not about health"); read YouTube's medical policy before a food episode makes any claim |
| **AI visuals** | YouTube Help 14328491 (read): disclose realistic AI of a real place or event; **not** required for "unrealistic" animation, scripts, outlines, infographics, captions | Cartoon cast and diagrams: no disclosure needed by that text; any **realistic** AI image of a real product, place or maker needs the label, and is better replaced with Wikimedia/government photos. Never a realistic AI "artisan" presented as a real person |
| **Inauthentic content ("template")** | YouTube Help 1311392 (read): "Generic or repetitive content includes content that looks like it's made with a template"; not allowed to monetise: "AI-generated content made with generic or unoriginal templates giving the impression of mass production" and "Similar or repetitive content with low educational value, commentary, narratives, or minimal variation across videos". **Allowed:** "Same intro and outro for your videos" as long as "the bulk of your content is different"; similar formats when "each video has a distinct storyline, focus, or concept"; substance "materially varied" with "creative, educational, or other value" | This is the biggest *monetisation* risk of a 780-episode catalogue. What keeps it safe: **each long video has its own thesis, its own question, its own data and its own interview-grade research**; the template is the *frame* (intro, card style, source tag), not the story; never publish a "district profile" that is just a filled-in card. Shorts from rows are the highest risk: vary hook, structure and fact type, and put 3 to 5 distinct Short formats in rotation, not one |
| **Photos of GI products** | Wikimedia Commons: per-file licence, credit the creator (`open-source-toolkit.md`) | Log licence per file; avoid share-alike files in thumbnails; no studio-brand product shots |

---

## 6. Production cost per episode

Sources for the numbers: our measured render speeds and tiers are in `compute-and-cadence.md` (lit frames 1.6 s each; template scenes about 16 frames/s; Sarvam ₹53 to ₹480 a month; the plan's budget is ₹0 to ₹6,000). The chips video is the only fully planned episode: **31 to 43 hours** (`STORYBOARD.md` §12), of which 10 to 14 hours are reusable components. **Every hour figure below is my estimate for a one-person-plus-Claude workflow, not a measurement.**

| Item | Chips video (measured plan) | Data-driven zila/GI episode, episodes 1 to 5 | Same, after the pack exists (episode 6+) |
|---|---|---|---|
| Research and fact-check table | 3 to 4 h | 5 to 7 h | 4 to 6 h (the real cost) |
| Script + Hinglish voice + timing | 2 to 3 h | 2 to 3 h | 1.5 to 2 h |
| Map (d3-geo SVG from district polygon) + one chart | part of 10 to 14 h components | 2 to 3 h | 0.5 to 1 h (data in, template out) |
| GI product close-ups (Wikimedia/government, licence log) | n/a | 1 to 2 h | 1 to 1.5 h |
| Characters on lit hero shots (20 to 25% of runtime) | n/a | 3 to 4 h | 2 to 3 h (reuse plates from month 2, per R11) |
| Assemble, preview at 540x960, final render | 9 to 12 h | 3 to 4 h | 2 to 3 h |
| Thumbnail, title, description, sources | 1 to 2 h | 1 to 2 h | 1 h |
| **Long video total** | **31 to 43 h** | **about 17 to 25 h** | **about 12 to 17 h** |
| 7 Shorts + 7 Reels (week) | 5 to 6 h for 5 | not built | **4 to 6 h a week** if all are generated from the same rows: a 45 s Short is 1,350 frames and renders in about 90 s on the template path at 16 frames/s (R11 benchmark), so render time is not the limit; fact-check and review are |

**What can be templated:** the district map card, GI product card, "one number" chart, source tag, end card with three requests, captions, intro/outro, thumbnail base, the Short/Reel layouts, the numeric fact-check sheet. **What stays handmade:** choosing the story (the hard part), the research and the "unknown" list, the script, the hero shots, the maker's story, the legal read on anything religious or border-adjacent, and the final listen to the voice. Realistic planning figure: **one long a week is feasible only after about episode 6 and only if Shorts stay template-only**; before that, expect one long every 10 to 14 days (as `CHANNEL-SKETCH.md` suggested for the first chips run). R11 puts Ishan's own time at about 3.5 h a week at the target cadence.

---

## 7. Shelf structure and the 4-week rotation (response to Ishan's widening)

### 7.1 Shelves: keep eight, open them in stages

| # | Shelf | Role | Risk | Open |
|---|---|---|---|---|
| 1 | **Zila aur Shehar** | the spine: a place told through one product/number/question | map law; low otherwise | day 1 |
| 2 | **Bana Bharat** | how a named craft/food/material is made (option B inside A) | low; trademarks | day 1 |
| 3 | **Bharat ka Hisaab** | one chart, one story from official data; tied to release dates | SEBI-style advice; defamation if politicised | day 1 (one a month at first) |
| 4 | Bharat Kaise Chalta Hai | how PIN codes, UPI, courts, a census, a state work | process only; no parties | after ep 4 (it is the "state operating system") |
| 5 | Vigyan aur Bharat | ISRO/DRDO/scientists, climate and rivers | claims accuracy; cross-links to Brahmand | trigger below |
| 6 | Sanskriti | festivals, languages, music | highest overlap with BNS 196/299 | last but one |
| 7 | Itihas | history on maps with named scholars; no faces of religious figures | defamation of the dead, religion, map; cartoon style is not a shield | after the first Hisaab data episode proves the sourcing |
| 8 | Log (people) | public-record biographies of the deceased | defamation, religion | Shorts only until a lawyer has read the house style |

**Open a shelf when:** the previous shelf has 3 published episodes and (a) its median views are at least the channel median, or (b) comments ask for it. Hold or drop a shelf if three in a row land below half the channel median. (My thresholds, a proposal.)

### 7.2 Four-week rotation, one long video a week

| Week | Shelf | Rule |
|---|---|---|
| 1 | Zila aur Shehar | one district or city told through its best story; GI row as hero |
| 2 | Bana Bharat | a named craft/food/material, process on screen, who makes it |
| 3 | Bharat ka Hisaab | placed on a data-release date (Census, GST, GI register update, a PIB release); one chart |
| 4 | Rotating: Kaise Chalta Hai (month 1) -> Vigyan (month 2) -> Sanskriti (month 3) -> Itihas (month 4); Log from month 5 if cleared | a four-month cycle so each rotating shelf appears three times a year |

### 7.3 Daily Shorts and Reels mapped to the spine (7 formats, rotate so no two days look alike)

| Day | Format | Source row |
|---|---|---|
| Mon | **Aaj ka Zila**: one district, one number, one question | districts |
| Tue | **Is zila ka ek product**: a GI row | GI register |
| Wed | **Ek number**: one chart from the week's Hisaab data | official release |
| Thu | **Kaise bana**: 20 s of the process from the week's Bana Bharat | the long video |
| Fri | **Mera zila**: the winner of the week's comment requests | comments |
| Sat | **Nadi / Shehar / Monument**: a river basin, a city or a UNESCO/ASI site | rivers, UNESCO, ASI |
| Sun | **Teaser** for next week's long video | pipeline |

Variety across seven formats is also the defence against the "template" rule (section 5).

### 7.4 First 12 long episodes (titles in the style that won on this method: a named thing plus a question; Hinglish sketch, to be fact-checked and re-titled; none read in full)

| # | Week | Shelf | Working title | Why this one |
|---|---|---|---|---|
| 1 | 1 | Zila aur Shehar | **Channapatna: ek chhote shehar ke khilone duniya tak kaise pahunche?** | GI register: Channapatna Toys and Dolls, filed 2005; PIB names it |
| 2 | 2 | Bana Bharat | **Kolhapuri chappal: haath se kaise banti hai?** | GI 2009; process is visual |
| 3 | 3 | Hisaab | **India mein kitne zile hain? 640 se 784 ka safar** | the counts in section 1 are a story: Census 2011 640, LGD 784, Wikipedia 802 |
| 4 | 4 | Kaise Chalta Hai | **Ek chhota rajya kaise chalta hai? Goa ka operating system** | the "state OS" example; process, no parties |
| 5 | 1 | Zila aur Shehar (river) | **Godavari: ek nadi, kitne zile?** (check for active disputes first) | river on a district map |
| 6 | 2 | Bana Bharat | **Mithila makhana: pani se plate tak** | GI 2020 |
| 7 | 3 | Hisaab | **Kis rajya ke paas sabse zyada GI tag?** (UP 81, TN 76, Maharashtra 55, PIB Dec 2025) | count, do not rank pride |
| 8 | 4 | Vigyan | **'Monsooned' coffee: baarish se swaad kaise badalta hai?** | GI Mansooned Malabar; science of process |
| 9 | 1 | Zila aur Shehar | **Kullu: shawl ke naksh kaise bante hain?** | GI Kullu Shawl and logo rows |
| 10 | 2 | Bana Bharat | **Mysore silk: cocoon se saree tak** | GI 2004 |
| 11 | 3 | Hisaab | **Census 2027: kya ginega, aur zile ka naksha kyun badlega?** | houselisting 2026 / enumeration 2027 per PIB schedule; process only |
| 12 | 4 | Itihas | **Darjeeling Tea: India ka pehla GI, aur 'pehla' ka matlab** | PIB says first GI |

### 7.5 First 30 Shorts topics (each needs its own fact-check row before filming)

1 How many districts in 2011 vs now. 2 Which state has the most districts (UP 75) and which the fewest (verify). 3 Kolhapuri chappal GI. 4 Channapatna toys. 5 Mithila makhana. 6 Kashmir saffron (zoomed map only). 7 Joha rice of Assam. 8 Araku coffee. 9 Mansooned Malabar coffee. 10 Mysore silk. 11 Bastar Dhokra (lost-wax process only). 12 Kullu shawl. 13 Nicobari canoe (A&N). 14 Banglar rasogolla. 15 Madurkathi mat (West Bengal). 16 Bengal Patachitra. 17 Uppada Jamdani. 18 Kani shawl. 19 Pashmina (GI rows: Kashmir Pashmina, Basohli Pashmina). 20 Darjeeling tea first GI. 21 GI types: why 55% of the register is handicraft (our count; confirm with a full register read). 22 Which three states top GI counts (PIB). 23 Aranmula mirror (PIB names it; craft process). 24 Pochampally ikat (PIB names it). 25 Sarnath as the 45th World Heritage site in India (confirm on UNESCO). 26 One ASI monument and why 3,688 are protected. 27 One river basin, one number. 28 What the Census 2027 houselisting phase is. 29 Largest and smallest district by area (verify from SoI/LGD). 30 "Mera zila": first request pick.

---

## 8. Scorecard (out of 30; 5 is best, so "risk" and "effort" are scored as low = 5)

| Criterion | A-umbrella (spine + shelves) | A-narrow (spine only) | B (how it's made) | C (why anthology) | Basis |
|---|---|---|---|---|---|
| Demand | 4 | 3 | 4 | 4 | A: place-and-product stories median 248K; district-indexed form unproven (3 for narrow); broad adds reach. B and C: proven leaders |
| Endlessness and moat | 5 | 4 | 3 | 2 | A has a dataset and request loop; narrow is 4 to 14 years of Shorts but finite; B unbounded but copyable; C copyable and face-led |
| Money | 3 | 3 | 4 | 4 | Education/science RPM ($10.22 global per `monetisation.md`, India audiences far lower); B/C evergreen and sponsor-safe; A's craft/food sponsors are plausible but unseen; all stage-gated to content-first |
| Risk (5 = low) | 3 | 4 | 5 | 5 | A has map law, BNS 196/299/356, inauthentic-content exposure; umbrella widens the surface |
| Faceless + characters fit | 4 | 5 | 4 | 3 | cartoon pair fits maps and processes; C competes with trusted faces |
| Effort (5 = easy) | 3 | 4 | 2 | 3 | A templates the spine; B researches every idea from scratch; umbrella shelves are hand-made |
| **Total** | **22** | **23** | **22** | **20** | |

**Honest reading.** The totals are inside the noise of a one-point scoring. A-narrow edges the umbrella because it is lower risk and cheaper; B ties on money and safety but has no moat; C is the weakest as a channel. **The scorecard does not pick the umbrella.** The reasons to pick it anyway are Ishan's own tests: he asked for "endless", "innovative" and "anything and everything under it", and only A has a catalogue and a request loop. The evidence supports doing it **staged**: brand = Bharat, content = spine + Bana Bharat + Hisaab for 90 days, then open shelves by trigger. In that plan **B and C are not rivals but parts**: B is the Bana Bharat shelf; C is a Shorts format ("Ek number").

---

## 9. What this means for Ishan

1. **You can have the big name and still start small.** "IV-AI Bharat" can hold anything about India. Evidence says a big-name channel stays one channel only with one voice, one look and one promise; yours are Ishu and IV-AI, the sign-off and the source tag. Publish three kinds of video for 90 days, then add one more kind each time the last one has worked three times.
2. **Tell the story, not the district.** The closest success (Stories That Matter, 156K, median 248K) never says "district profile"; it asks why a city loves one sweet. Our district list is the filing system behind the stories.
3. **Counts are real but not exact.** 784 or 802 districts, 684 or 822 GI products depending on who counts and when. Our edge is saying which and when. That alone is a quality signal, and the "640 to 784" episode turns the disagreement into a video.
4. **The two risks that can actually hurt are the map and the template rule.** India's outline must match Survey of India (up to six months' imprisonment, complaint by the Government) and YouTube will not pay for videos that look made from a template. The fix is the same: every long video has its own question and its own research, and the map stays inside the state until SoI replies.
5. **No faces of gods, gurus or saints, even as cartoons.** The Sikh Gurus case shows animation is not a shield.
6. **The workload is lighter than the chips video but not light:** about 17 to 25 hours for the first five long episodes, 12 to 17 after (my estimates), plus 4 to 6 hours a week of Shorts. Compute is nearly free (R11).

### Decisions for Ishan
1. **Accept A-umbrella, staged** (spine + Bana Bharat + Hisaab for the first 90 days)? Or start A-narrow and widen later?
2. **Send Survey of India a written request** for reproduction terms of the outline and state boundaries? (Recommended; a letter, no cost.)
3. **Approve a paid voice test** with Sarvam Bulbul in Hindi and one regional language (about ₹10 to ₹25 per episode per language at R11's prices)? Not yet approved; nothing was called.
4. **Check the handle** `@ivaibharat` on Instagram and the trade-marks register for "IV-AI" before print.
5. **Approve the first request test:** ask for "mera zila" in Shorts 1 to 10 and treat fewer than about 1 comment per 1,000 views (my threshold) as a signal to drop the loop.
6. **One lawyer read** of the house style (religion, border, defamation) before the Itihas and Sanskriti shelves open.

---

## Gaps (unknown, not assumed)

- Official 2026 district count (LGD page unreadable); GI count reconciliation (684 register rows vs "over 800" PIB vs 822 secondary); the live GI Registry page; UNESCO's own page; CWC's river-basin count.
- Comments, shares, saves or Instagram data for any channel above; follower count for The Indian Origin and India in Pixels on Instagram.
- Whether district-indexed storytelling by a faceless AI cast can reach Stories That Matter's median (no precedent).
- Survey of India commercial terms for the outline and district files; DST 2021 guideline text; ODbL treatment of videos made from geoBoundaries; GI Registry reuse terms; NITI Aayog licence; Census of India terms.
- YouTube's medical-misinformation text (not read); BNS text only through devgan.in, not the Gazette.
- Regional-language dubbing lift for Indian channels (no data); Sarvam accent and name quality (untested).
- Production hours are estimates; no district episode has been built.

## Sources (read or searched 26 Oct 2026)

- PIB backgrounder "GI Tags: Scaling Traditional Wealth into Global Brands", 4 Aug 2026 (PDF): static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc202684942501.pdf
- IP India, "Details of GI Applications Registered as on December 31, 2025": ipindia.gov.in/frontend/pdf/gi/registered/State_wise_Registered_GI_of_India.pdf (counted by me)
- Wikipedia: List of districts in India; List of World Heritage Sites in India; 2027 census of India (search summary)
- geoBoundaries API: www.geoboundaries.org/api/current/gbOpen/IND/ADM2/ (read)
- Telangana Today, 3 Aug 2026 (ASI 3,688); GKToday and CWC summaries (rivers); usthadian.com, Drishti IAS (GI)
- YouTube Help: support.google.com/youtube/answer/1311392 (Generic or repetitive content); /answer/14328491 (altered or synthetic content)
- Sarvam API reference, docs.sarvam.ai (Bulbul languages and models)
- Instagram, "Instagram ranking explained": about.instagram.com/blog/announcements/instagram-ranking-explained
- Criminal Law Amendment Act 1961: bnblegal.com/bareact/criminal-law-amendment-act-1961/; Nyaaya, "Know your map"; Survey of India copyright page: surveyofindia.gov.in/pages/copyright-policy; OSM wiki India/Government_of_India
- BNS s.196, 299, 356: devgan.in/bns/section/196, /299, /356
- Dhruv Rathee takedown: The Week, Tribune, Pioneer, ThePrint, OECD AI incident entry (19 May 2025), SGPC statement
- YouTube multi-language audio: blog.youtube and secondary coverage (Storyboard18, ppc.land, MediaNama, Social Samosa)
- yt-dlp pulls (26 Oct 2026): channel IDs UCZsePUuiiwhEzflqggbUM1g (Stories That Matter), UC3vpdI7klzLSLNgqZEESZ4g (India in Pixels), UCFbkvi0Syfeuhs5XOQLk0jg (Geo Study), UCuRbunP35npaK0h3FzvfkPg (Inside Factory Process), @dhruvrathee
- Repo: `research/niche/topics-2026-10/india-world.md`, `channel2-2026-10/trending-topics.md`, `open-source-toolkit.md`, `compute-and-cadence.md`, `ai-channels-2026-10/monetisation.md`, `productions/channel2/CHANNEL.md`, `CHANNEL-SKETCH.md`, `STORYBOARD.md`
