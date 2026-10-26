# India and world niches: Geopolitics, World news explainers, Know Your Bharat

Researcher R6, team `2026-10-26-niche-research`. Everything was pulled on **26 Oct 2026** unless another date is given. Question: should the channel own geopolitics, world-news explainers or "Know Your Bharat" (India facts, history, places, how India works), and what would each cost and risk?

Money and policy basics (RPM tables, YPP thresholds from 1 Feb 2027, the inauthentic-content policy, AI disclosure, India's SGI labelling rule) are in `research/niche/ai-channels-2026-10/monetisation.md` and are **reused, not redone**. This file adds what is specific to news, war, history and India.

## How this was pulled

- **yt-dlp, metadata only, no login, no cookies.** 26 Oct, 09:33 to about 10:15 UTC. 36 yt-dlp invocations in all, spaced 9 s apart:
  - 7 `ytsearch30:` searches: "geopolitics hindi explained", "world news explained hindi", "history of india animated hindi", "indian states explained", "geopolitics explained". The search "india facts hindi documentary" **failed with HTTP 403** and was not retried.
  - Flat pulls of the newest 30 items on the `/videos` tab of 19 channels, and on the `/shorts` tab of 6 of them. The flat pulls used yt-dlp's `approximate_date` option.
  - One small pull of 3 video IDs each for 3 channels, to look at their thumbnails.
  - There was no 429 or bot check. `@MohakMangal` returned 404 (wrong handle), so Mohak Mangal is **not in the data**.
- **How to read the numbers:**
  - Views are YouTube's rounded lifetime counts on 26 Oct.
  - "Median long" is the median over the newest 30 long videos (fewer where the channel has fewer).
  - Upload dates come from YouTube's "x months ago" text, so they are **approximate**. Anything 12 months old or older shows as "≥1 year". Cadence is therefore given as a rough figure.
  - **Shorts share** is the views of the newest 30 Shorts divided by the views of the newest 30 Shorts plus the newest 30 long videos. It is a sample ratio, not the channel's real split. It was pulled for only 6 channels.
- **Face, faceless or animated:**
  - **(T)** = checked from 3 thumbnails each on i.ytimg.com, 26 Oct.
  - **(title)** = the channel's own titles say "2D Animation", "Map Animation" or "AI Animation".
  - **(K)** = the channel's long-known format. Not re-checked this round.
- **Not pulled:** per-video pages, so there are no descriptions, sponsor links or exact dates (yesterday a per-video pull triggered a bot check). Social Blade was not used. Income figures from the web are marked **claimed** or **estimate**.

---

## 1. Demand data: all channels pulled

| Channel | Niche fit | Lang | Subs | Median long (newest 30) | Median length | Cadence (approx.) | Shorts share (sample) | Face / faceless |
|---|---|---|---|---|---|---|---|---|
| Dhruv Rathee `@dhruvrathee` | geo + world + Bharat + politics | Hindi | 33.3M | **12.5M** | 22 min | ~1.4 a week (30 in ~5 months) | 46% (median Short 11M) | face + animation (K) |
| StudyIQ IAS `@StudyIQEducationLtd` | world news daily + history | Hindi/Hinglish | 20.6M | 280K | 14 min | **~35 a week** (30 in 6 days) | 24% (median Short 14K) | face, teachers (K) |
| FactTechz `@FactTechz` | facts show (Bharat + world) | Hindi | 21.6M | 671K | 16 min | newest 30 long all "≥1 year" old, so long-form has slowed or stopped | not pulled | face (T) |
| Nitish Rajput `@NitishRajput` | geo + spy/ops + history | Hindi | 8.66M | **9.65M** | 41 min | ~15 in the last ~11 months | not pulled | face (K) |
| Gaurav Thakur `@GauravThakur-GSF` | geo + "why" explainers | Hindi | 7.4M | **2.35M** | 26 min | ~16 in the last ~11 months | 22% (14 Shorts on the tab) | face (K, reported as presenter) |
| Abhi and Niyu `@AbhiandNiyu` | world news + geo + Bharat | Hindi/English | 6.67M | 868K | 18 min | ~2.3 a week | 17% (median Short 190K) | face (K) |
| Apni Pathshala (Ankit Avasthi) `@ApniPathshalacivilservices` | world news daily | Hindi | 1.04M | 50K | 14 min | ~15 a week | not pulled | face (K, "by Ankit Avasthi Sir" in every title) |
| Think School Hindi `@ThinkSchool_Hindi` | business + geo case studies | Hindi | 676K | 212K | 14 min | ~0.8 a week | not pulled | face (K) |
| World Affairs Insights `@WorldAffairsInsights` | world news / geo | Hindi | 588K | 113K | 23 min | ~3 a week | not pulled | face (T) |
| Ab JeeTenge `@abjeetenge` | world + India politics news | Hindi | 306K | 79K | 21 min | ~7 a week | not pulled | face (T) |
| AniDoc `@anidoc28` | Bharat: spy, ops, underworld | Hindi | 172K | **239K** | 19 min | ~1 a week | 0% (no Shorts tab) | **faceless 2D animation** (title) |
| Advanced Indian Mind `@Advanced_Indian_Mind` | Bharat: history/GK exam one-shots | Hindi | 136K | 32K | 85 min | ~0.4 a week | not pulled | **faceless AI animation** (title) |
| Yash Rajput Map `@Yashrajput_Mapping` | Bharat: history on maps | Hindi | 49.6K | 4.4K (hits: 642K, 622K) | 8 min | ~1 a month | not pulled | **faceless map animation** (title) |
| DocoHidden `@DocoHidden` | Bharat: military history | Hindi | 11.7K | 3.9K (one hit: 1.6M) | 17 min | ~2 a month | not pulled | **faceless 2D animation** (title) |
| Johnny Harris `@johnnyharris` | geo + world explainers | English | 8.0M | **3.6M** | 42 min | ~0.4 a week | not pulled | face + maps (K) |
| RealLifeLore `@RealLifeLore` | geo on maps | English | 7.94M | 1.0M | 32 min | ~0.8 a week | not pulled | **faceless maps** (K) |
| Geography Now `@GeographyNow` | countries / regions | English | 3.93M | 197K | 19 min | ~0.4 a week | not pulled | face (K) |
| CaspianReport `@CaspianReport` | geo analysis | English | 1.85M | 322K | 16 min | ~0.7 a week | not pulled | **faceless narration over maps and footage** (K) |

**What the table says:**
- **The biggest Hindi channels here are all face-led.** Every Hindi channel above 500K subscribers in the pull shows a presenter (Dhruv, Nitish, Gaurav, Abhi and Niyu, StudyIQ, FactTechz, World Affairs Insights, Ab JeeTenge).
- **The faceless Hindi channels are small but have proven hits.** AniDoc has 172K subscribers and a 239K median, with a 3.7M top video. DocoHidden has 11.7K subscribers and one 1.6M video. Yash Rajput Map has 49.6K subscribers and two videos above 600K.
- **In English the faceless map format is proven at scale:** RealLifeLore (7.94M subscribers, 1.0M median) and CaspianReport (1.85M).
- **Daily news means lower medians at higher volume.** StudyIQ's newest 30 long videos came out in 6 days, at a 280K median. Apni Pathshala posts about 15 a week at a 50K median. The slow "why" explainers do far better per video: Gaurav Thakur's 2.35M median and Nitish Rajput's 9.65M come from roughly 1 to 1.5 videos a month.

Search-only signals (lifetime views, upload date not pulled):
- StudyIQ, "Complete Ancient Indian History in 5 hours through Animation": 10.8M.
- Parcham Classes, "MAP OF INDIA": 15.3M.
- Dhruv Rathee, "Why is South India more Developed than North India?": 12.9M.
- Gaurav Thakur, "Every Indian State's history explained in 10 Minutes": 7.2M.
- Geography Now, "Geography Now! India": 5.8M.
- The Analyst (English, faceless), "Every Government Form Explained in 12 Minutes": 5.0M.
- RealLifeLore, "Why Most Indians Live Above This Line": 3.6M.
- AniDoc, "Kaise Bharat Hafiz Saeed Ke Ghar Ghusa | 2D Animation": 3.4M.

**"Hindi" in a geopolitics search mostly returns UPSC coaching:** StudyIQ took 11 of the 30 results (10 on its main channel, 1 on StudyIQ IAS हिंदी) for "geopolitics hindi explained". Hindi geopolitics demand is tied to exam prep as well as general curiosity.

---

## 2. Scorecard: GEOPOLITICS (evergreen "why" explainers about countries, borders, power, with an India angle)

**Demand.** Very high. Long-form medians in the millions for the three Hindi leaders who do it as slow explainers: Dhruv Rathee 12.5M (mixed topics), Nitish Rajput 9.65M, Gaurav Thakur 2.35M. English: Johnny Harris 3.6M, RealLifeLore 1.0M. Mid-tier Hindi: Think School Hindi 212K. Shorts matter less: Gaurav has only 14 Shorts on his tab, and Abhi and Niyu's Shorts sample is 17% of views.

**Proof videos** (views on 26 Oct; dates approximate):
| Views | Length | Channel | Title | When |
|---|---|---|---|---|
| 26M | 28:28 | Dhruv Rathee | How Japan Became a SUPERPOWER? \| World's Greatest Comeback | ~Sep 2026 |
| 14M | 33:25 | Nitish Rajput | Untold Story of Major Mohit Sharma | ~Sep 2026 |
| 11M | 39:58 | Nitish Rajput | Israeli Spy Who Almost Became Syria's President | ~Oct 2026 |
| 7.8M | 3:06:18 | Johnny Harris | The Modern Middle East, Explained | ~Mar 2026 |
| 6.4M | 39:31 | Johnny Harris | The REAL reason the US can't beat Iran | ~Jul 2026 |
| 4.1M | 20:19 | Gaurav Thakur | Why India Is Building a ₹1.5 Lakh Crore Megaproject in the Middle of a Desert | ~Jun 2026 |
| 3.6M | 38:51 | RealLifeLore | Why The Taliban Are Begging The US To Come Back | ~Sep 2026 |
| 2.1M | 15:14 | Abhi and Niyu | BRICS 2026 explained in Hindi | ~Sep 2026 |
| 1.8M | 16:43 | Think School Hindi | How ISRAEL Became One of the Most POWERFUL Nations in the World? | ~Mar 2026 |

**What travels:**
- "Why / How [country] [surprising verb]" titles.
- India as the protagonist ("India's Silent Move Against Pakistan" 3.4M; "Why India Owns a Secret Island Near Africa?" 4.1M).
- 15 to 40 minute runtimes.
- Spy and military-operation stories (Nitish's whole top 12 is 11M to 19M, e.g. "India-Pakistan Partition Explained" 19M).

**Money:**
- **AIR Media-Tech's News & Politics median RPM is $2.60** (P25–P75 $1.79–3.62; CPM $4.51), against **$10.22 for Education & Science**. AIR's sample was 300 channels from May 2025 to May 2026, but only 3 of them are News & Politics, so AIR itself marks that figure directional (page updated 1 Jul 2026). AIR's explanation: "Many advertisers exclude news and political content by default."
- Evergreen geopolitics framed as education (history of a border, geography of a strait) is plausibly treated more like Education, but **no dataset was found that splits geopolitics out.**
- For an Indian audience the base rate is low: India long-form CPM is **$0.74** against $14.67 in the US (AIR, Jun 2025, in monetisation.md).
- Other income the leaders show:
  - StudyIQ is a course funnel. Adda247 bought it in Dec 2021 for about $20M (YourStory, Inc42). FY24 revenue was **₹76.7 crore** (Inc42, citing Tofler).
  - Apni Pathshala is civil-services coaching (the channel name).
  - Dhruv Rathee runs courses and AI Fiesta. Figures such as "₹26 crore ARR" come only from net-worth blogs with no primary source: **claimed, unverified**.
- Nitish Rajput's "$42K/month" is a vidIQ **model estimate**, not disclosed income.
- **Sponsors were not seen** because description pages were not pulled.

**Policy and legal risk:**
- **YouTube advertiser-friendly guidelines** (Help 6162278, read in full 26 Oct):
  - "Non-graphic educational coverage or discussion of war and/or conflict" **can earn ad revenue**.
  - "Raw footage of armed conflict without injuries" and "dead bodies with obvious injury … in educational or documentary settings (such as a history learning channel)" get **limited ads**.
  - "Footage of war with graphic depictions of injury, death, or suffering in any context" gets **no ad earnings**.
  - **Sensitive events** (conflict, terrorism, disasters, mass violence) are covered "even if the content contains no graphic imagery". Content that "profits from or exploits a sensitive event" earns nothing, and so does "using keywords related to a sensitive event to attempt to drive additional traffic". YouTube "may prevent monetization of any content related to a sensitive event", while news, documentary and discussion may still earn.
  - The page carries a standing notice from 23 Mar 2022: content that "exploits, dismisses, or condones the war in Ukraine" is not monetisable.
  - "Incendiary and demeaning" content (shaming, "malicious personal attacks, slander, and defamation") gets limited or no ads.
- **India: defence coverage.**
  - MIB's advisory of **26 Apr 2025** (after Pahalgam) told media and social-media users not to carry live or "sources-based" coverage of defence operations or troop movements. It cites Cable TV Networks Rule 6(1)(p).
  - The Defence Ministry repeated this to "digital platforms and individuals" on **9 May 2025**.
  - A lawyer quoted by MediaNama doubts that the rule reaches digital creators, but advises compliance.
- **India: Section 69A blocking.**
  - MIB had 78 YouTube news channels blocked in 2021–22 (Lok Sabha reply, via exchange4media).
  - The 4PM News channel was blocked whole under 69A in Mar 2026. The Delhi HC restored it on **5 May 2026**, with 26 videos kept blocked (MediaNama).
- **India: maps.** The Criminal Law Amendment Act 1961, s.2(2) (added 1990), makes publishing an India map that does not match Survey of India maps punishable with **up to 6 months' prison or a fine**. Cognisance is on a government complaint only. Every Kashmir, Aksai Chin or Arunachal map we draw must follow the Survey of India boundary.
- **India: defamation.**
  - A Delhi court summoned Dhruv Rathee in a ₹20 lakh suit by a BJP spokesperson (19 Jul 2024; Bar and Bench, LiveLaw).
  - Eduquity Technologies reportedly filed a ₹2.5 crore case against Nitish Rajput over an exam-vendor video (Free Press Journal, 3 Sep 2026).
- **IT Rules (see the box under World news).**
- **AI personas.** Monetisation policy bars "AI-generated personas … presenting as a human expert providing advice … on … politics" (monetisation.md). Botu narrating geopolitics as an "expert" is a risk, and a cartoon mascot also undercuts credibility here. **Botu does not fit this niche;** Ishan's own voice does.

**Faceless/animation fit: strong.** Maps, arrows, timelines and data are exactly what HyperFrames motion graphics do well. English proves it at scale: RealLifeLore and CaspianReport. Hindi proves it at small scale: AniDoc and Yash Rajput Map. Realistic AI "footage" of real wars or strikes needs YouTube's altered-content disclosure ("alters footage of a real event", "realistic scene that didn't happen"), and India's SGI labelling applies too. Keep visuals clearly illustrated or map-based.

**Gap:**
- **No large Hindi faceless map-explainer channel turned up** in this pull. The Hindi leaders are presenter-led, often partisan or sensational (Ab JeeTenge's thumbnails use lines like "डोभाल गुंडा है"), and long (median 21 to 41 minutes).
- The opening is a calm, non-partisan, map-first Hinglish channel: "RealLifeLore for Indians". It would explain the world through India's interests, in 10 to 15 minutes, with no party politics.
- **Caveat:** one Hindi search failed (403), and Mohak Mangal was not pulled.

**Evergreen vs news-chasing: mixed.** Event-pegged titles get the spikes ("How Pakistan Actually WON The War" 4.4M; "India's K*LLER War Strategy…" 6.6M, both Gaurav, ≥1 year old). The "why" explainers keep earning: "Why is there NO Bridge between Europe and Africa?" has 12M, ≥1 year old. One script per 1 to 2 weeks is the leaders' pace.

**Scores (1–5):**
- **Demand 5.** Multi-million medians in Hindi.
- **Money 2.** News & Politics RPM ($2.60, directional) and India CPM are both low, and advertisers exclude news by default. English would be better.
- **Risk 2.** Sensitive-events and war ad limits, MIB defence advisories, 69A blocking, map law, defamation, and the pending IT Rules draft.
- **Faceless fit 4.** Maps are the format, though the Hindi leaders win partly on face and trust.
- **Gap 3.** No Hindi faceless map leader was found, but the topic is crowded.
- **Effort 2.** Research-heavy, fact-checked, 12 to 20 minute scripts with custom maps.

**5 starter titles:**
1. Siliguri Corridor: India ki sabse patli nas, aur China isko kyun dekhta hai | Map Explained
2. Malacca Strait: China ki sabse badi kamzori aur India ka Andaman card
3. Bhutan itna chhota hai, phir bhi India ke liye itna zaroori kyun?
4. Russia India ko tel sasta kyun bechta hai? | Map + Paisa (cross-link to BitSense)
5. Why India Has 6 Neighbours That Are Never Quiet | 12-minute map tour

---

## 3. Scorecard: WORLD NEWS EXPLAINERS (context on this week's world events, not breaking news)

**Demand.** High volume, low median per video.
- StudyIQ (Ankit Agrawal's daily world segments): 280K median at ~35 videos a week.
- Apni Pathshala: 50K median at ~15 a week.
- Ab JeeTenge: 79K at ~7 a week.
- World Affairs Insights: 113K at ~3 a week.
- Abhi and Niyu: 868K at ~2.3 a week.
- Dhruv Rathee's news pieces run 8M to 21M, but that is his brand.
- English: Johnny Harris 3.6M, RealLifeLore 1.0M, CaspianReport 322K, all at 0.4 to 0.8 videos a week.
- The search "world news explained hindi" returned mostly anime and movie recaps and TV newsrooms (BBC Hindi, Lallantop). The term "explained" is dominated by entertainment recaps, so this is not a clean niche keyword.

**Proof videos:**
| Views | Length | Channel | Title | When |
|---|---|---|---|---|
| 9.4M | 15:50 | Dhruv Rathee | Iran War is Out of CONTROL \| Trump gives Final Warning | before ~May 2026 (date not pulled) |
| 9.4M | 13:49 | Dhruv Rathee | Hantavirus is Coming.. \| Reality of GHOST Cruise Ship | before ~May 2026 (date not pulled) |
| 6.2M | 45:27 | Johnny Harris | Why the US is deporting so many people | ~Nov 2025 |
| 2.3M | 30:11 | RealLifeLore | Why The Nepal Flood Was WAY Scarier Than You Think | ~Sep 2026 |
| 2.1M | 18:07 | Abhi and Niyu | Elon Musk Starlink controversy explained in Hindi | ~Oct 2026 |
| 746K | 13:24 | StudyIQ | Massive Cyberattack: What is PHP2Shell? | ~23 Oct 2026 |
| 735K | 10:31 | StudyIQ | Attack on Saudi: 'Davos in the Desert' summit Cancelled | ~20 Oct 2026 |
| 837K | 17:33 | CaspianReport | Why America keeps losing wars | ~Sep 2026 |
| 330K | 28:00 | Apni Pathshala | Internet Shutdown Alert? US Advisory Sparks Worldwide Concerns | ~23 Oct 2026 |

**Money:**
- Same News & Politics RPM evidence as geopolitics ($2.60 median, directional; advertisers exclude news by default). Daily news also leans hardest into "sensitive events".
- The money in Hindi world news is **coaching**: StudyIQ (₹76.7 crore FY24 revenue) and Apni Pathshala sell UPSC courses. Their daily news is a free funnel, which we don't have.
- A calculator site estimates News & Politics RPM at $1.00–2.60, and puts an Indian viewer's view at ~20% of a US viewer's (ytgrowth.io, **low confidence**).

**Policy and legal risk: highest of the three.**
- Everything in the geopolitics box applies, plus the following.
- **YouTube's news surfaces won't carry us.** "Top news" and "Breaking news" shelves favour "authoritative" sources. The signals include channel quality and links to sites in Google News (YouTube Help 9057101). A small explainer channel won't be surfaced there for news queries.
- **IT Rules 2021, Part III** (news publishers):
  - Today, "publisher of news and current affairs content" **excludes "any individual or user who is not transmitting content in the course of systematic business, professional or commercial activity"** (Rule 2(1)(t)). A monetised, regular, branded channel is arguably systematic commercial activity. No court ruling was found on where that line sits.
  - A publisher must tell MIB its details (Rule 18), follow the Code of Ethics, and sit under the 3-tier grievance system. The Bombay HC stayed Rule 9(1) and 9(3) in 2021, and the Madras HC upheld that stay (MediaNama).
  - "News and current affairs content" means "newly received or noteworthy content, including analysis, especially about recent events primarily of socio-political, economic or cultural nature" (Rule 2(1)(m)). **Our explainers would fit that definition.**
- **Draft IT (Second Amendment) Rules 2026:**
  - Published by MeitY on **30 Mar 2026**, with comments due 14 Apr. The draft extends the Code of Ethics and MIB blocking (Rules 14 to 16) to "news and current affairs content hosted by non-publisher users", which means ordinary creators.
  - MeitY's Secretary said on 7 Apr 2026 that there is no clear line ("this has become a grey area").
  - **Status after April 2026: unknown.** No report of notification or withdrawal was found as of 26 Oct 2026.
  - If it is notified, a world-news channel is squarely in scope. A Bharat or history channel mostly isn't.
- **Speed vs accuracy.** Daily explainers raise the chance of a factual error on a live event, and YouTube's misinformation policies and the "sensitive event" rules both bite then.

**Faceless/animation fit: medium-low.** Daily motion graphics within 24 hours of an event is heavy for a one-person studio. Realistic AI depictions of real events need disclosure. Faceless daily news also has a trust deficit: every Hindi daily news channel in the pull is presenter-led.

**Gap: small.** The space is held by high-cadence teams (StudyIQ ~35 a week, Apni Pathshala ~15 a week) and TV newsrooms. The only realistic angle is a weekly "Duniya is hafte, 5 maps mein" roundup. That is a format, not a niche.

**Evergreen vs news-chasing: almost all news.** StudyIQ's top news videos sit at 400K to 750K within days, and none of them is the kind of title that keeps earning.

**Scores (1–5):**
- **Demand 4.** Large, but split across high-volume incumbents.
- **Money 2.** News & Politics RPM, and the real money is coaching we don't sell.
- **Risk 1.** Squarely in scope of the IT Rules draft, sensitive events and defence advisories.
- **Faceless fit 2.**
- **Gap 2.**
- **Effort 1.** Daily cadence to compete.

**5 starter titles** (if used at all, as a weekly slot):
1. Duniya is hafte: 5 maps mein (weekly)
2. Red Sea mein hamla hota hai to tumhara petrol mehenga kyun hota hai?
3. America ka tariff, tumhare phone ka price: kya rishta hai?
4. Is desh ka election 8 minute mein, Indians ke liye
5. France mein log sadak par kyun hain? | 10 minute context

---

## 4. Scorecard: KNOW YOUR BHARAT (India's places, history, states, how India works)

**Demand: high, and much of it is evergreen.**
- **Dhruv Rathee:** his India history and places videos are among his biggest. Bhangarh 23M, Kuldhara 15M, Kedarnath 2013 17M, "The Indian King Who INVADED Malaysia" 8.8M.
- **FactTechz:** 21.6M subscribers, 671K median long, but its newest long video is ≥1 year old.
- **Gaurav Thakur:** "Every Indian State's history explained in 10 Minutes", 7.2M.
- **StudyIQ:** animated history one-shots (10.8M for ancient India), plus "Jaat & Gurjar History Explained" at 542K in its first week.
- **Faceless 2D-animation Hindi channels** are getting million-view hits with small subscriber bases (AniDoc, DocoHidden, Yash Rajput Map, Advanced Indian Mind; see the demand table).
- **English:** Geography Now's India 7-sisters video has 1.7M, and RealLifeLore's "Why Most Indians Live Above This Line" has 3.6M.

**Proof videos:**
| Views | Length | Channel | Title | When |
|---|---|---|---|---|
| 23M | 24:36 | Dhruv Rathee | India's Most HAUNTED Fort \| Reality of Bhangarh | ~Jun 2026 |
| 15M | 23:29 | Dhruv Rathee | India's GHOST Village \| How 80,000 People Vanished in Kuldhara? | ~Jun 2026 |
| 8.8M | 26:18 | Dhruv Rathee | The Indian King Who INVADED Malaysia | ~Aug 2026 |
| 8.2M | 24:07 | Dhruv Rathee | The Plane Crash That Changed India's Future \| Mystery of Homi Bhabha | ~Jul 2026 |
| 3.7M | 15:14 | AniDoc (faceless, 172K subs) | Dhurandhar ke Bade Sahab ki Asli Kahani \| Dawood Ibrahim \| 2D Animation | ~Mar 2026 |
| 2.2M | 18:20 | Abhi and Niyu | Mystery of Indus Valley Civilization explained | ~Oct 2026 |
| 1.6M | 16:10 | DocoHidden (faceless, 11.7K subs) | Operation Jackpot 1971 (2D Animation): 45 जहाज एक रात में डुबो दिए | ~Feb 2026 |
| 642K | 9:35 | Yash Rajput Map (faceless, 49.6K subs) | How the Marathas Brought Down The Mughal Empire | ~Jul 2026 |
| 1.7M | 20:06 | Geography Now (English) | Nobody talks about this part of India (the 7 sisters) | ≥1 year |

**What travels:**
- Mystery and "reality of" places.
- India's hidden firsts ("Indian king invaded Malaysia").
- Military and spy operations told as stories (AniDoc, DocoHidden, Nitish Rajput).
- Map animation of empires.
- "Every state in 10 minutes".
- Exam one-shots (StudyIQ, Advanced Indian Mind) are a separate, exam-driven audience.

**Money:**
- History, geography and civics explainers are closer to **Education** (AIR median RPM $10.22, the highest AIR tracks) than to News & Politics ($2.60). Still, an Indian Hindi audience sits on India's low base CPM ($0.74 long-form, AIR Jun 2025), and vidIQ's India Education RPM range is ₹100–300 (low confidence; both from monetisation.md).
- Evergreen views compound, so back-catalogue income is higher than in news.
- **Other money:**
  - Travel, tourism and heritage brands are natural fits. **No sponsor reads were verified** (descriptions not pulled).
  - State governments pay creators. The **Uttar Pradesh Digital Media Policy 2024** (cabinet-approved 27 Aug 2024) pays YouTube creators up to **₹8 / 7 / 6 / 4 lakh a month** by follower tier for government-scheme content. The same policy carries penalties for "anti-national" content (The Wire, MediaNama, Aug 2024). That is income, but it costs independence and credibility.
  - The Union Tourism Ministry has **no formal creator empanelment**. A Rajya Sabha reply via Storyboard18 said it does not monitor influencers and engages them informally. Jharkhand has a *draft* "Tourism Influencer Engagement Guideline 2025".
  - A history or GK course is possible later; StudyIQ shows the exam crossover.

**Policy and legal risk: medium, and concentrated in three places.**
1. **Religion and community history.**
   - Dhruv Rathee **took down** "The Sikh Warrior Who Terrified the Mughals" on 19 May 2025, after the Akal Takht and SGPC objected to its AI depiction of Sikh Gurus. The SGPC's 2003 resolution against depicting the Gurus was extended to animation in 2019 (ThePrint, The Week, Tribune).
   - **Our AI-visual pipeline must never depict Sikh Gurus, and needs a rule for any revered religious figure.**
   - Caste and community histories ("Jaat & Gurjar"), Mughal-era framing ("How Muslim Invaders Changed India's Map", Yash Rajput) and Partition sit close to "hurting religious sentiments" complaints (BNS s.299, formerly IPC 295A), and to YouTube's "hateful & derogatory" and "incendiary" ad rules.
2. **Maps.** The same Survey of India rule as geopolitics: up to 6 months in prison or a fine for a non-conforming India map.
3. **Spy and military-operation stories** (the hottest faceless sub-genre):
   - They are fine as history.
   - Live or recent operations fall under MIB's 2025 defence advisory.
   - Graphic depictions limit ads.
   - Named living people (Dawood, Doval) raise defamation exposure.

The IT Rules news draft mostly does **not** reach evergreen history and civics. "How India works" pieces on elections or courts could edge into "current affairs" if they are pegged to an ongoing event.

**Faceless/animation fit: best of the three.**
- Maps, 2D illustration, timelines and AI-illustrated historical scenes are already working faceless in Hindi (AniDoc, DocoHidden, Yash Rajput Map, Advanced Indian Mind).
- Historical scenes are "unrealistic or animated content" when stylised, so they need no AI disclosure. Photoreal "recreations" of real events would need it.
- **Watch YouTube's inauthentic-content rule:** "image slideshows … with minimal or no narrative" are not monetisable. Each video needs a real script and voice, not a stack of AI stills.
- **Botu fits here better than anywhere else** as a curious guide ("Botu ko India samjhao"). Keep the tone adult, so the channel doesn't read as made-for-kids: animated characters are one of YouTube's MFK signals (monetisation.md §1.4).

**Gap: clear.**
- No Hindi channel in the pull does **"how India works"**: railways, PIN codes, elections logistics, GST flow, why states are shaped the way they are. None does it **state by state on maps** with a consistent character either.
- The faceless channels that exist are narrow (spy and underworld, exam one-shots, empires) and low-cadence. Their medians are tiny except AniDoc's.
- Dhruv shows that the "mystery place" format sells at 15M to 23M, but nobody owns it faceless.
- English has Geography Now and RealLifeLore. **Hindi has no "Geography Now for India"** in this sample.

**Evergreen vs news-chasing: mostly evergreen.** By our own topic tagging of Dhruv Rathee's newest 30 long videos, the 14 evergreen ones (history, places, science, society) hold **47% of the views (≈187M of 398M)**. The rest are news and politics. His evergreen India pieces sit at 8M to 23M. Know-Your-Bharat episodes can be researched once and keep earning.

**Scores (1–5):**
- **Demand 4.** Proven multi-million hits. The evergreen search demand is real (StudyIQ history 10.8M, the state-history video 7.2M).
- **Money 3.** Education-like and evergreen, with tourism and brand fits, but India's base CPM is low.
- **Risk 3.** Religion, caste and maps need firm house rules. There is little news-regulation exposure.
- **Faceless fit 5.**
- **Gap 4.** Hindi "how India works" and state-by-state map explainers are open.
- **Effort 3.** Research once; maps and templates are reusable across 36 states and UTs.

**5 starter titles:**
1. Har Indian state ka naam kahan se aaya? | Map Animation
2. PIN code ke 6 number tumhare ghar tak chitthi kaise pahunchate hain? | How India Works
3. Indian Railways roz itne logon ko kaise chalati hai? | How India Works
4. India ke Northeast ko "7 sisters" kyun kehte hain? Map se samjho
5. Election ke din EVM tumhare booth tak kaise pahunchti hai?

---

## 5. Comparison

| | Geopolitics | World news explainers | Know Your Bharat |
|---|---|---|---|
| Hindi leaders (median long) | Dhruv 12.5M · Nitish 9.65M · Gaurav 2.35M · Think School Hindi 212K | StudyIQ 280K (35 a week) · Abhi and Niyu 868K · World Affairs Insights 113K · Apni Pathshala 50K | Dhruv's India episodes 8–23M · FactTechz 671K · AniDoc 239K (faceless) |
| Faceless proof | English at scale (RealLifeLore 7.94M subs, CaspianReport 1.85M); Hindi small | none in Hindi | Hindi small but real (AniDoc, DocoHidden, Yash Rajput Map) |
| Money | News & Politics RPM $2.60 (directional) | same, plus the money is in coaching | closer to Education ($10.22 median) but on India's CPM; evergreen back catalogue |
| Main risks | war/sensitive-event ad limits, MIB defence advisories, 69A, maps, defamation | all of those, plus the IT Rules draft aimed at news creators | religion/caste depictions (SGPC precedent), maps |
| Evergreen share | mixed | almost none | mostly evergreen (47% of Dhruv's recent views from evergreen topics) |
| Botu fit | no (politics expert-persona risk, tone) | no | yes, as a guide, adult tone |
| **Demand** | 5 | 4 | 4 |
| **Money** | 2 | 2 | 3 |
| **Risk (5 = low)** | 2 | 1 | 3 |
| **Faceless fit** | 4 | 2 | 5 |
| **Gap** | 3 | 2 | 4 |
| **Effort (5 = light)** | 2 | 1 | 3 |
| **Total /30** | **18** | **12** | **22** |

---

## What this means for Ishan

1. **Take Know Your Bharat as the core, and treat geopolitics as India's place in the world told on maps.** That gives one channel: "Bharat ko map se samjho". About 3 of every 4 videos would explain India (states, places, how things work, history told carefully). About 1 in 4 would explain the neighbourhood and the world from India's side (the Siliguri Corridor, the Malacca Strait, Bhutan). Both are evergreen, map-first, and suited to HyperFrames plus AI illustration plus Ishan's voice.
2. **Skip daily world news.** It scores lowest on risk, effort and gap. It is held by coaching companies posting 15 to 35 videos a week. The IT Rules draft of 30 Mar 2026 (status unknown) is aimed at exactly that kind of creator. At most, run a weekly "5 maps" roundup later.
3. **The opening is "faceless" in Hindi.** Every big Hindi channel in this space is presenter-led. Faceless Hindi channels are small but break out (DocoHidden: 11.7K subscribers, one 1.6M video). English has proven the map format (RealLifeLore 7.94M). Nobody in the Hindi sample owns a calm, non-partisan, map-first slot.
4. **House rules before video 1:**
   - Survey of India boundaries on every India map.
   - No depiction of Sikh Gurus, and a written rule for revered figures of any faith.
   - No party politics.
   - No live or recent military operations.
   - No graphic war imagery.
   - Name sources on screen.
   - Tick YouTube's altered-content box for any photoreal AI recreation.
5. **Money is modest in Hindi either way.** Plan the English version (or dubs) of the evergreen India explainers for higher-CPM viewers. Geography Now's India video got 1.7M and RealLifeLore's 3.6M, so global viewers want India explained. Geo-economics episodes (oil, rupee, gold) can cross-link to BitSense without giving financial advice.
6. **Botu:** keep him out of geopolitics. In Bharat episodes use him lightly, as a guide, with adult tone and topics.

---

## Sources

**yt-dlp data** (26 Oct 2026, metadata only): raw pulls kept in the session scratchpad (`yt/c_<handle>_<tab>.txt`, `yt/s1–s7.txt`), not committed. Channels: youtube.com/@dhruvrathee, @StudyIQEducationLtd, @FactTechz, @NitishRajput, @GauravThakur-GSF, @AbhiandNiyu, @ApniPathshalacivilservices, @ThinkSchool_Hindi, @WorldAffairsInsights, @abjeetenge, @anidoc28, @Advanced_Indian_Mind, @Yashrajput_Mapping, @DocoHidden, @johnnyharris, @RealLifeLore, @GeographyNow, @CaspianReport.

**YouTube policy**
- Advertiser-friendly content guidelines (war & conflict, sensitive events, incendiary): https://support.google.com/youtube/answer/6162278 (read in full 26 Oct 2026)
- Guideline update log (Sensitive Events clarification, Jan 2024): https://support.google.com/youtube/answer/9725604
- News features / Top news shelf signals: https://support.google.com/youtube/answer/9057101
- Monetisation, AI disclosure, MFK: see `research/niche/ai-channels-2026-10/monetisation.md`

**Money**
- AIR Media-Tech, RPM by niche 2026 (News & Politics $2.60, n=3; Education $10.22) [updated 1 Jul 2026]: https://air.io/en/air-data-findings/which-youtube-niche-makes-the-most-money-in-2026-ranked-by-real-rpm-and-cpm
- AIR Media-Tech, Shorts RPM by niche [updated 17 Sep 2026]: https://air.io/en/air-data-findings/what-is-youtube-shorts-rpm-in-your-niche-in-2026
- ytgrowth.io, News earnings India (calculator, low confidence): https://ytgrowth.io/youtube-earnings/news/india
- YourStory, Adda247 acquires StudyIQ for $20M [Dec 2021]: https://yourstory.com/2021/12/adda247-acquires-upsc-test-prep-platform-studyiq-for-20million/amp
- Inc42, StudyIQ FY24 revenue ₹76.7 crore / co-founder steps down: https://inc42.com/buzz/adda24-owned-studyiqs-cofounder-gaurav-garg-steps-down
- vidIQ, Nitish Rajput estimate (model): https://vidiq.com/youtube-stats/channel/@nitishrajput/
- Net-worth blog on Dhruv Rathee (claimed, unverified): https://networths.it.com/dhruv-rathee-net-worth/
- UP Digital Media Policy 2024: https://www.medianama.com/2024/08/223-up-govt-to-pay-influencers-for-promoting-govt-schemes/ · https://m.thewire.in/article/government/up-media-policy-explained-govt-can-withhold-payment-if-influencer-projects-scheme-with-ill-intent
- Storyboard18, Tourism Ministry on influencers: https://www.storyboard18.com/brand-makers/tourism-ministry-flags-influencer-misinformation-risks-rules-out-direct-monitoring-88497.htm
- Jharkhand draft influencer guideline 2025: https://tourism.jharkhand.gov.in/cms/Application/uploadDocuments/news/News20250410_222245.pdf

**India law and regulation**
- IT Rules 2021 text (Rules 2(1)(m), 2(1)(t), 8, 18): https://legitquest.com/act/information-technology-intermediary-guidelines-and-digital-media-ethics-code-rules-2021/893E
- MediaNama, draft IT Rules 2026 explained [31 Mar 2026]: https://www.medianama.com/2026/03/223-draft-it-rules-explained-news-post-social-media-fall-under-mibs-oversight-heres-what-means/
- Business Standard, independent news creators under MIB [30 Mar 2026]: https://www.business-standard.com/amp/industry/news/govt-proposes-to-bring-independent-news-creators-under-mib-purview-126033001188_1.html
- NewsGram, MeitY Secretary on ordinary users [8 Apr 2026]: https://www.newsgram.com/india/2026/04/08/draft-it-rules-2026-social-media-users-mib-regulation
- IFF first read on the draft [30 Mar 2026]: https://internetfreedom.in/sound-the-alarm-iffs-first-read-on-meitys-draft-it-rules-second-amendment-2026/
- MIB advisory on defence coverage [26 Apr 2025]: https://www.mib.gov.in/sites/default/files/2025-04/advisory-to-all-media-channels-dated-26.04.2025-1.pdf · MediaNama on scope: https://www.medianama.com/2025/04/223-mib-live-reporting-defence-operations-media-digital-platforms/
- Defence Ministry repeat [9 May 2025]: https://www.storyboard18.com/amp/how-it-works/defence-ministry-urges-media-to-refrain-from-live-reporting-of-security-operations-65171.htm
- 4PM channel restored by Delhi HC [5 May 2026]: https://www.medianama.com/2026/05/223-delhi-high-court-restores-4pm-youtube-channel-orders-temporary-block-objectionable-videos/
- 78 YouTube news channels blocked 2021–22: https://www.exchange4media.com/digital-news/mib-blocked-78-youtube-based-news-channels-in-21-22-anurag-thakur-121434.html
- Criminal Law Amendment Act 1961, s.2 (maps): https://bnblegal.com/bareact/criminal-law-amendment-act-1961/
- Dhruv Rathee defamation summons [Jul 2024]: https://www.barandbench.com/news/delhi-court-summons-dhruv-rathee-defamation-case-bjp-leader
- Nitish Rajput ₹2.5 crore case [3 Sep 2026]: https://www.freepressjournal.in/entertainment/who-is-nitish-rajput-controversial-youtuber-reportedly-participating-in-salman-khans-bigg-boss-20
- Dhruv Rathee takes down AI Sikh history video [19 May 2025]: https://theprint.in/india/youtuber-dhruv-rathee-takes-down-video-after-backlash-over-ai-depiction-of-sikh-guru/2632301/ · https://www.theweek.in/wire-updates/national/2025/05/19/del100-pb-sgpc-ld-dhruv-rathee.html

**Channel background**
- Gaurav Thakur subscribers (CreatorDB, Sep 2026): https://creatordb.app/creatorstats/gauravthakur-gsf/
