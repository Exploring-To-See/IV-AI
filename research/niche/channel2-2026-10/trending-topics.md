# Channel 2: the reference account and the five trending topics

Researcher R8, team `2026-10-26-channel2`. Everything was pulled on **26 Oct 2026** unless another date is given. Money, YPP and AI-disclosure rules are in `research/niche/ai-channels-2026-10/monetisation.md` and are reused, not redone. Peer channels already measured in `research/niche/topics-2026-10/india-world.md` (Dhruv Rathee, RealLifeLore, Johnny Harris, AniDoc, Yash Rajput Map and others) are not repeated.

## How this was pulled

- **yt-dlp, metadata only, no login, no cookies.** 35 invocations, 8 to 10 s apart, no 429 and no bot check. Used: 1 `ytsearch15:`; 12 YouTube results-page searches (the "this month" filter, up to 25 results each; 7 gave full lists, 5 returned only 1 to 4 rows because the query was too narrow or too long); 16 channel `/videos` or `/shorts` tab pulls with `--flat-playlist` and `approximate_date` (one failed); 6 single-JSON pulls for subscriber counts and channel text. `HinExp` by handle failed ("no videos tab"), so it was pulled by channel ID. The `ytsearchdate` prefix no longer exists in this yt-dlp (2026.10.23).
- **Views** are YouTube's rounded lifetime counts on 26 Oct. **Dates** are approximate (YouTube's "x ago" text), so cadence is a rough figure. **"Median"** is over the newest N items on the tab, N stated.
- **Instagram** was read only through WebFetch of public post pages. 2 of 9 reel pages loaded (7 returned an empty shell); both profile pages returned HTTP 429. Nothing was downloaded. No follower count for the reference account could be read.
- **Face or faceless** was not checked for the Hindi defence, business and process channels (no thumbnail pass this round); marked "unchecked".
- **Not available:** Google Trends in a readable form for our topics (the daily RSS loads but is entertainment and sport only), Social Blade, HypeAuditor, sponsor links (per-video pages were not pulled), exact upload dates.

---

## 1. The reference account: @theindianorigin91 / The Indian Origin

### 1.1 Known
| Item | Finding | Source |
|---|---|---|
| Instagram handle | `theindianorigin91`, display name "The Indian Origin". Hashtag it uses on every post: `#TheIndianOrigin`. | WebFetch of the reel page, 26 Oct |
| Instagram followers | **Unknown** (not on the page; profile fetch got HTTP 429) | WebFetch |
| Reel 1 (26 Oct, `De9IA8ghDe3`) | Kolkata–Howrah underwater road tunnel. **21.6K likes, 168 comments.** Audio "Original audio" (= its own voiceover or track, not a licensed sound). Caption ends with a question ("could it become Kolkata's next big infrastructure breakthrough?") then a follow prompt. Key line: "a proposed road-connectivity project, not an operational underwater road tunnel." | WebFetch |
| Reel 2 (about 24 Oct, `De6moenhycm`) | Delhi–Mumbai high-speed rail. **76.8K likes, 704 comments.** Cites the "approved 886 km Delhi–Ahmedabad corridor" connecting to the ongoing Mumbai–Ahmedabad line. Question hook ("Could high-speed rail transform how India's biggest cities connect?"). | WebFetch |
| Comments (reel 1, 15 visible) | Hinglish and English; mostly jokes about delays ("our grandsons will be there at the opening", "first finish the metro"), two political slogans, a few "needed project" comments. Reel 2: one commenter notes "no timeline or budget" and another disputes the deadline (a commenter's claim, not verified). | WebFetch |
| Posting cadence (Instagram) | 9 posts listed 22 to 25 Oct: 5 reels and 4 carousels, i.e. roughly 2 to 3 posts a day. Titles and likes for the other 7 were unreadable. | WebFetch "more reels" list |
| **YouTube channel: exists** | **The Indian Origin, `@TheIndianOrigin91`**, channel ID `UClfNkMg1d58vZao2Qiv7R4A`. **5,420 subscribers.** | yt-dlp, 26 Oct |
| What YouTube says it is | About text: "decodes human biology, preventive health, modern consumer culture, and history through an uncompromising Indian lens". **It does not mention infrastructure.** Infrastructure is the newer lane. | yt-dlp channel description |
| Format | Hindi "map-based explainer" (its own video descriptions: "This Hindi map-based video...", "4K map journey"). Titles are English with Hindi snippets and a `|` subtitle. Median length about 10 min; Shorts under 1 min. Faceless map-led (narration and map visuals not verified; the descriptions say map-based, I did not watch a video). | yt-dlp descriptions |
| Long videos | **36 on the tab**, all dated (approximately) 27 Sep to 26 Oct, so it is a roughly one-month-old public back-catalogue or a re-launch; **why only one month is unknown.** Total views of those 36: 327,959. | yt-dlp |
| Shorts | 29 on the tab, total 1,741,690 views. | yt-dlp |

### 1.2 What its own data says about topics (the useful part)
| Lane | n | Median views | Best |
|---|---|---|---|
| Infrastructure, mega-projects, water (long) | 14 | **7,150** | Raipur logistics hub **107K** (about 6 Oct); Delhi–Raipur–Vizag expressway 41K; Mumbai–Patna expressway 35K; Delhi–Bangalore 37K; Indus–Godavari link 34K |
| Health, food, parenting, history of foods (long) | 22 | **655** | 19K (high-protein diets), 5.4K (parenting) |
| Infrastructure Shorts | 16 | **55,500** | Delhi–Kolkata bullet train 384K; Arunachal Frontier Highway 363K; North–South freight corridor 242K; Great Leh Highway 208K; Delhi–Mumbai bullet train 147K; Indus redirect 99K |
| Food-history Shorts | 9 of the 29 | all under 3K except butter chicken | 6.1K (butter chicken) |

So the account moved from health to infrastructure and the audience answered by roughly 10 times on long-form and 50 times on Shorts. **Caveat:** about half of the winning titles are transport (bullet trains, expressways, freight corridors), the lane Ishan wants to avoid. The non-transport winners are water (Indus–Godavari 34K long, Indus redirect 99K Short, Brahmaputra–Kaveri 68K Short, Ken-Betwa 50K Short), Great Nicobar (2.6K long) and Kalpasar (6.1K long). Unclear whether it is the map style or the transport topic that drives the numbers; the Kalpasar and Nicobar results suggest topic matters more than map.

### 1.3 Unknown (do not assume)
Instagram follower count; whether the YouTube channel is monetised (5,420 subscribers means the 1,000-subscriber step is met; watch hours are unknown); any sponsor or income; who runs it (a separate Delhi snack seller also trades as "The Indian Origin" at theindianorigin.co.in, founded 2023; **no evidence it is the same operator**, do not link them); voice (human, synthetic or AI) and tools; link-in-bio (profile unreadable); whether the Instagram series promise is a numbered series.

### 1.4 Format cues worth copying (from captions and titles only)
1. A question hook that names a place and a mechanism ("Why India needs a Mumbai–Patna Expressway?", "Why Raipur needs a Bullet Train?").
2. "Proposed, not built" is stated in plain words (the Kolkata caption).
3. A rupee or dollar figure in the title ("$10 Billion", "₹40,000 Crore", "$15 Billion").
4. One idea per Short, a longer 8 to 12 minute version on the channel, and Shorts of the same topic ("Why Raipur needs a bullet train?" Short 3.5K and long 4.8K; the Raipur logistics Short 17K and long 107K).
5. The title word "Explained" plus a map word ("Complete Map Explained").

---

## 2. Similar accounts and channels (verified with data, 26 Oct)

| Name | Where | Size | What the data says | Face? |
|---|---|---|---|---|
| **The Graphic Earth** `@TheGraphicEarth` | YouTube, Hindi/Hinglish, India maps and stats | **349K subs**; median **352K** over 30 videos (Oct 2021 to Oct 2026, so about 6 a year) | Top: "Crazy Geographical Borders of India" **3.5M**; "These Indian States Will Break Up In Near Future" 3.3M; "What If East Pakistan Was Still Existed" 3.2M; "Why Gujarat Is Literally Damming The Sea | Kalpasar" 2.1M. Channel About: "Geography, Statistics, Maps, Data, Graphics". | faceless (by description, unchecked) |
| **HinExp** `@HinExpofficial` | YouTube, Hindi, 2D animated business documentaries | **93.8K subs**; median **130K** over 30 videos in 2 months (27 Aug to 26 Oct, about 3 a week); 17.5 min median | Top: "Economics of Owning a Bus Business" **1.9M**; "Renting vs Buying a Home" 998K; "Petrol Pump" 760K; "How DMart Is Dying" 590K. A tracker lists it as joined 20 Apr 2026 (about 6 months old); treat as approximate. | faceless animation (its About) |
| **Process Decoder** `@ProcessDecoder` | YouTube, Hindi, how it's made and engineering | **124K subs**; median **61.5K** over 30 (27 Aug to 25 Oct) | Top: "Saudi Arabia with no river, how does it drink water?" **1.9M**; "How is a pillar built mid-river?" 555K; "Sand to 2nm chip" 551K; "water to the 163rd floor" 534K | unchecked |
| **Lastly** (English; handle not checked) | YouTube, India infrastructure and industry | median 30K over 29 (Nov 2025 to Oct 2026); top 418K ("Why Jaipur is Building India's Largest Quartz Factory"), 270K (Mumbai metro), 266K (Kolkata metro) | | unchecked |
| **Wendover Productions** | YouTube, English, systems and infrastructure | median **1.1M** over newest 20 (Jan to Oct 2026), top 2.2M ("How the Channel Tunnel Works") | | face-light narration (K) |
| **PolyMatter** | YouTube, English, economics and geopolitics | **1.93M subs**; median 208K over 20 (Oct 2025 to Jul 2026), top 589K | | faceless (K) |
| **@inframaps._.india** ("Call me the Inframapper") | Instagram | **about 15K followers** per a search snippet (profile fetch got 429, not confirmed) | Indian infrastructure and statistics | unknown |
| **India in Pixels** (Ashris Choudhury) | Instagram and others | follower count **unknown**; one older profile says 13 million views, undated | Colour-coded political maps of India fed by government survey data (e.g. the vegetarian-by-state map from the SRS Baseline Survey 2014) | faceless graphics |
| Already measured | `india-world.md` | RealLifeLore 7.94M subs, median 1.0M; CaspianReport 1.85M, median 322K; AniDoc 172K subs, median 239K; Yash Rajput Map 49.6K, hits 642K and 622K | | |

Sources: yt-dlp pulls, 26 Oct; HinExp join date from vling.net via search snippet; India in Pixels from the Kontinentalist and Hindustan Times pieces; Inframapper from a search snippet.

---

## 3. The five topics

### How they were chosen
I searched YouTube (results filtered to "this month", 25 results each) in India for 13 topic queries, pulled the channel tabs of the leaders in each lane, and looked for what is **big, recent and held by few specialists**. Lanes tested and **rejected**:
- **Critical minerals and rare earths:** the top result had 28K views and the next 8.8K (query "rare earth minerals india explained", 26 Oct); no leader. A sub-topic of #1, not a lane.
- **"How the Indian economy works" (macro):** only HinExp's business case studies break out (see #2); macro explainers returned under 15K, apart from a 65.6K news-style video.
- **India vs China in numbers:** search returned 2 videos; the best (Atlas of Wealth, 8-minute English, "In 1990 India Was Richer Than China") had 28K in 5 days from a channel whose other videos have under 1K. Too thin.
- **Health and food:** TIO's own test, median 655.
- **Space, AI, religion:** excluded by the brief (Brahmand, the AI channel, religion).
- **Pure transport:** excluded by Ishan; it would rank (TIO's winners), noted in #3.

### Ranking
Scores are my judgement, 1 to 5 each (5 = best: high demand, strong map and animation fit, open gap, higher pay, low risk, low effort), built from the evidence in each section. Order below is the final order and matches the sections that follow.

| Rank | Topic | Demand | Fit | Gap | RPM | Risk | Effort | Total /30 |
|---|---|---|---|---|---|---|---|---|
| **1** | **A. Chips, factories and "how it's made": India's industrial push** | 5 | 4 | 4 | 5 | 5 | 3 | **26** |
| 2 | B. Water, power and mega-projects (non-transport) | 4 | 5 | 4 | 3 | 4 | 4 | 24 |
| 3 | C. Business and money case studies, animated | 5 | 3 | 2 | 4 | 3 | 4 | 21 |
| 4 | D. Borders and "why this map looks like this" | 4 | 5 | 2 | 3 | 1 | 4 | 19 |
| 5 | E. Defence and technology explained | 5 | 3 | 2 | 3 | 2 | 3 | 18 |

The RPM column is a guess about which topic can reach the higher-paying English/global audience; no channel-level RPM was found for any of them.

---

### Topic A (rank 1). Chips, factories and "how it's made": the India industrial push

**What is trending (searches filtered to the past month, 26 Oct):**
| Views | Channel | Title | Date |
|---|---|---|---|
| 774.9K | Baaten Bazar Ki (BBK) | CXMT shakes the semiconductor market? AI war bet (Hindi) | 16 Oct |
| 552K | Process Decoder | रेत से 2nm Chip: How the World's Most Advanced Semiconductor Is Made | 13 Oct |
| 509K | Indilinks News | भारत चुपचाप खड़ा कर रहा Google-YouTube का भी बाप... | 20 Oct |
| 212K | Markets by Zerodha Hindi | Can India Become a Global Semiconductor Hub? | 13 Oct |
| 34K | Upstox | 5 Companies Control 84% of a $115 Billion Market. India's Industrial Gas Story | 27 Sep |
| 17K | Arsh Goyal | India's Chip Dream Runs Through This One Company | 13 Oct |

Beyond chips the "how it's made" lane shows the same pattern: Process Decoder's top four are all "how does this impossible thing get built" (1.9M, 555K, 551K, 534K). The India link: official statements said commercial chip production would begin in 2026 (Minister Vaishnaw, Jan 2026, Times of Oman); a Micron Sanand facility was reported as first to reach production (Feb 2026 report); Tata Dholera is described as a ₹91,000 crore project (sources undated and old; status in Oct 2026 **not verified**). Earlier target dates for the "first made-in-India chip" slipped more than once (Vision IAS, Aug 2025).

**Why it suits us:** faceless, evergreen, animated (sand to wafer to chip is a diagram-and-map story: Taiwan, the Netherlands, Sanand, Dholera, Jagiroad). Global English audience as well as Hindi, which is the best route to the higher RPM (see below). It is the lane where a clean 3D or diagram look matters more than a presenter.

**Who owns it:** news and finance channels (BBK, Zerodha Hindi, Indilinks) own the news angle; **Process Decoder (124K subs, median 61.5K) owns "how it's made" but not "India and chips" in an animated, sourced way.** No faceless map-and-diagram channel with a long series on India's chip push turned up in these searches.

**Gap:** a series that starts with one object ("the chip in your phone") and zooms out to the world map, then to the India map with an honest status per project (announced, building, producing, delayed). The "proposed, not built" habit from TIO transfers directly.

**RPM and sponsors:** AIR Media-Tech 2026 median RPM: **Education & Science $10.22**, Business & Finance $2.01 (300 channels, May 2025 to May 2026, 21 Sep 2026; medium confidence). Which AIR bucket an explainer about chips lands in is unknown. India-only Hindi finance and education RPM is **₹100 to ₹150 per 1,000 views** (upGrowth, Feb 2026; marketing blog, low confidence). Shorts RPM in India is about $0.008 (AIR). Sponsor evidence: none found for these channels; unknown.

**Risk:** low. Company claims (cite sources; avoid investment calls: SEBI, see below); no borders; AI-voice and AI-visual disclosure per `monetisation.md` 1.3. Semis stock-picking videos (e.g. "5 stocks across the value chain") are the SEBI-exposed form and should be avoided.

**Effort:** medium. Needs accurate process diagrams and a fact-check of each fab's status.

**Five sample titles:**
1. रेत से चिप तक: एक फोन की चिप कैसे बनती है? | From sand to 3nm, mapped
2. India's 10 Chip Projects: Which Ones Are Actually Producing? | Status Map
3. Why Does Only One Company Make the Machine That Makes Every Chip? (the supply-chain map)
4. Sanand, Dholera, Jagiroad: Inside India's Chip Map (Proposed vs Built)
5. A ₹91,000 Crore Chip Plant Needs What? Water, Power and 20 Countries (answer is a map)

---

### Topic B (rank 2). Water, power and mega-projects (non-transport)

**What is trending:**
| Views | Channel | Title | Date |
|---|---|---|---|
| 581K | CA Rahul Malodia | India's Power Sector Explained! China Import vs Future Plan | 13 Oct |
| 184K | Azad IAS Academy | India Is Building a THIRD MUMBAI CITY! (Mumbai 3.0) | 29 Sep |
| 150K | Sanskriti PCS | What is Kalpasar Project? | 27 Sep |
| 124K | Inconnect News | The End of Indus Waters Treaty? India's Bold Move Explained | 27 Sep |
| 60K | Anjali Joshi | Great Nicobar Project: Why China Is Worried | 13 Oct |
| 45K | The Graphic Earth | Can India Really Stop Pakistan's Water (32 min) | 26 Oct |
| 34K | The Indian Origin | Indus–Godavari linkage project? | 22 Oct |
| 24K | Anjali Joshi | Why Are Arunachal Locals Protesting Against India's Mega Dam? | 26 Oct |
Also: The Graphic Earth's Kalpasar video has **2.1M** views (date unknown). TIO's water Shorts: Indus redirect 99K, Brahmaputra–Kaveri 68K, Ken-Betwa 50K. The Arunachal dam protests (Siang project, answering a Chinese mega dam) are current news with 5 to 26K videos from news channels on 26 Oct. The Indus Waters Treaty (India suspended it in April 2025; Pakistan raised it at UNGA 2026, October coverage) is a live story.

**Why it suits us:** the most natural fit for the map style we studied: rivers, canals, dams, grids and the Nicobar plan are literally map objects. Not transport. Evergreen plus news hooks.

**Who owns it:** nobody. The 100K+ videos come from exam-prep channels, news channels and a single mapper (Graphic Earth, a handful of videos a year). TIO has 5,420 subscribers.

**Gap:** a series that explains each project in the same shape: what is it, where on a map, what has actually been built, what is still proposed, who objects (local people, states, neighbours), cost.

**RPM and sponsors:** same as A; the Indian Hindi audience dominates, so RPM sits at the India end (₹100 to ₹150 low-confidence) unless an English version is made. News & Politics median RPM is **$2.60** (AIR) if YouTube treats the Indus and dam disputes as news. Sponsors: none found.

**Risk:** **medium.** Survey of India: publishing a map of India that does not conform to Survey of India maps is an offence under the Criminal Law (Amendment) Act 1990 (up to six months, a fine, or both, per the Kashmir Life report on the government's educational-institutions directive); online takedowns were requested of Google in 2023 under IT Act section 79(3)(b), and section 69A is the blocking power (MediaNama, 2023). A 2016 bill proposing up to seven years and ₹100 crore fines was **only proposed; I found no evidence it was enacted**. Rule for the channel: use official Survey of India outlines for any India-wide map, never freehand a boundary, and no J&K or Arunachal depiction that differs. Indus and Brahmaputra stories touch Pakistan and China: keep to sourced facts and avoid taking political sides. Defamation: do not blame named officials.

**Effort:** medium; map assets are cheap (open data), fact-checking is the work.

**Five sample titles:**
1. The Indus Waters Treaty on One Map: What India Can Actually Stop (and What It Can't)
2. Kalpasar: Gujarat's ₹1.33 Lakh Crore Plan to Dam the Sea, Mapped (Proposed, Not Built)
3. Great Nicobar: ₹81,000 Crore, 1,200 km from the Mainland, Why?
4. India's River-Linking Plan: 30 Links, 3 Built, Where Are the Rest?
5. Siang Dam: Why Arunachal Is Protesting a Dam Meant to Answer China's

---

### Topic C (rank 3). Business and money case studies, animated

**What is trending:** HinExp (93.8K subs, 30 videos in 2 months, about 3 a week, median **130K**): "Economics of Owning a Bus Business" **1.9M**, "Renting vs Buying a Home" 998K, "Petrol Pump" 760K (29 Sep search view), "Transport Business" 328K, "How DMart Is Dying" 590K, "Economics of Real Estate" 122K (6 Oct). It is the strongest signal I found of a recent breakout from a faceless 2D animation channel in India.

**Why it suits us:** animation, not maps; no face; infinite supply of businesses (a petrol pump, a gym, a cloud kitchen, a toll plaza). Income can come from the ad category (finance and business audiences) and from brand tie-ins.

**Who owns it:** HinExp owns the "Economics of owning X" form; Dev Explains Business, Scaleup Stories and others sit under 1.1K views on those same searches. HinExp is half a year old, so the lane is still open, but a copy would be a copy.

**Gap:** the same questions asked of the **public infrastructure** and **industry** side (what a toll plaza really earns, what a metro line costs per passenger), which HinExp does not do. That overlaps with #A and #B.

**RPM:** AIR median Business & Finance **$2.01** (lower than Education & Science $10.22); India finance and education ₹100 to ₹150 (upGrowth, low confidence). Sponsor evidence unknown. A tracker listing would show estimated earnings but none was readable.

**Risk:** **medium.** (1) SEBI: on 4 Dec 2025 SEBI barred a finfluencer and ordered impounding of over ₹546 crore (Mondaq, reading of the order); stock-specific instructions and live trade demos can make a creator an unregistered adviser. Rule: educate on business models, never name a stock to buy. (2) Defamation: "How DMart Is Dying" style titles make claims about a named company; source every figure from filings. (3) ASCI influencer rules apply to finance claims (from `monetisation.md`).

**Effort:** medium to high; cost and margin numbers need real sources per episode.

**Five sample titles:**
1. The Economics of a Toll Plaza: Who Really Earns the ₹ on Your FASTag?
2. What Does One Metro Train Cost to Run? A Rupee-by-Rupee Breakdown
3. The Economics of a Cloud Kitchen: Why Most Close in 18 Months (sourced)
4. How a ₹100 Chai Splits: Farmer, Wholesaler, Shop, Government
5. Why India's Cheapest Rail Ticket Loses Money

---

### Topic D (rank 4). Borders and "why this map looks like this"

**What is trending:** The Graphic Earth (349K subs, median 352K): "Crazy Geographical Borders of India" **3.5M**; "These Indian States Will Break Up In Near Future" 3.3M; "What If East Pakistan Was Still Existed" 3.2M. Anjali Joshi (30 videos in 4 weeks, median 75.5K): "China Claims 28 Places in Ladakh | India Hits Back" **875K**, "Aksai Chin Explained" 198K. This month's searches: PoK protest 188K (Azad UPPSC Academy, 6 Oct), Aksai Chin 76K, Wakhan Corridor 20K; and a small channel "Maps That Make No Sense" (2K on its India–Bangladesh enclaves video, 15 Oct) shows the format is nearly empty in this niche.

**Why it suits us:** the most map-native lane.

**Who owns it:** Graphic Earth (few videos a year, huge hits) for the evergreen version; exam-prep and news channels for the news version. The map-curiosity version ("Why does this border zig-zag?") has no steady poster.

**RPM:** same as B; evergreen geography has been used for English audiences (RealLifeLore). Sponsors unknown.

**Risk:** **highest.** The Survey of India law above applies directly to any India map; border claims invite takedown orders (the government blocked 16 Pakistani channels in April 2025; Deccan Chronicle and Intellinews); political speculation (the states-break-up video) is a defamation and public-order risk; and this lane overlaps Bharat Darshan (scored 22/30 in `india-world.md`). Use English first, plain-fact framing, official maps only.

**Effort:** medium.

**Five sample titles:**
1. Why India and Bangladesh Swapped 162 Enclaves in One Night, Mapped
2. The Siliguri Corridor: The 22 km Gap Holding India Together
3. Why Is the Radcliffe Line So Strange? (history on one map)
4. 5 Indian Districts That Touch Three Countries
5. How India Redrew Its State Map: 1956 to 2026

---

### Topic E (rank 5). Defence and technology explained

**What is trending:** the biggest numbers of any lane, held by one or two channels. Defence Squad (2.93M subs, 30 videos in 3 weeks, so about daily, median **97.5K**): "BrahMos: Why Is the World Suddenly Buying India's Missile?" **1.0M**; "ATAGS Explained" 506K; "Top 5 Most Powerful Indian Missiles" 637K. Adda247, 25 Oct: "Can Pakistan Steal India's BrahMos Technology?" 995K. World Affairs by Unacademy, 25 Oct: 527K on the BrahMos/Astra "Indonesia leak" claim. Indilinks: 142K and 126K on hypersonic/drone claims in Oct. Anjali Joshi: PLA explainer 171K (25 Oct).

**Why it suits us:** high demand; weapons-system explainers are classic faceless 3D/diagram content; export story (BrahMos to other countries) has a map.

**Who owns it:** Defence Squad (2.93M) and news-style Hindi channels; the search results include sensational and unverified claims ("Brahmastra", "secret formula"). The gap is **sourced, calm** explainers, but they will lose to the sensational titles for views.

**RPM:** unknown for defence specifically; likely at the news/politics end ($2.60 AIR median) or lower if limited ads apply. Sponsors unknown.

**Risk:** **medium-high.** Government blocking power for defence, sovereignty and public order (IT Act 69A); the Centre advised media in April 2025 against live coverage of operations and troop movements (Intellinews). Claims about leaks and capabilities are often unverified; defamation and misinformation exposure. Not a lane where a first-time channel should compete on speed.

**Effort:** medium to high (weapon facts need credible sources: government releases, manufacturers, PIB).

**Five sample titles:**
1. How a BrahMos Is Built: From Fuel to Flight in 10 Minutes (sourced)
2. India's Defence Exports, Country by Country: A Map of Who Buys What
3. ATAGS vs the World's Artillery: What the Numbers Say
4. Why India Builds Its Own Jet Engines (and Why It Takes 30 Years)
5. The Supply Chain Behind One Indian Drone: Whose Parts Are Inside?

---

## 4. Instagram: what could and could not be verified
- Instagram cannot be scraped; WebFetch loaded 2 of 9 reel pages and both profile pages returned 429. No Instagram trend list for late Oct 2026 was found.
- What exists: TIO's two readable reels (21.6K and 76.8K likes) are both **infrastructure with a question hook**. A search snippet puts @inframaps._.india at about 15K followers. Meta-commissioned research on Reels in India (via t2online) says lifestyle, beauty, fashion, fitness, comedy, sports and travel lead; **it does not single out explainers**, so there is no evidence here that explainers outrank those lanes on Instagram. Vendor roundups that call "educational" a top genre give no method.
- Google Trends (India daily RSS, 26 Oct 2026) listed entertainment, sport and phone launches; **none of the five topics appears**, so search-demand trends do not support any ranking here. The ranking above rests on YouTube view data.

## 5. What this means for Ishan
- **Reference account:** the Instagram account behind the reel is one half of a YouTube channel, **The Indian Origin (5,420 subscribers)**, that was about health and food until roughly 13 Oct and switched to infrastructure. Its own numbers say infrastructure got 10 times the long-form views and 50 times the Shorts views of its health videos. That is a small account with a one-month visible history; it proves a lane, not a business.
- **Use topic A (chips and "how it's made" for India) for the storyboard** for the storyboard: biggest demand with the lowest legal risk (no borders, no politics, no SEBI if we stay away from stock picks), a gap in animated and sourced work, and the only lane where an English version can follow without redoing the research. If you want the heaviest map use and the closest match to the reel, **topic B (water, power and mega-projects)** is the runner-up (24 vs 26) and the storyboard can use its Indus or Kalpasar episode as episode 2.
- **Do not copy HinExp**; ask the same question of a different industry.
- **Map law:** any India outline must be the Survey of India's. This applies to B and D from day one, and to A only when the India fab map is drawn (use an official outline or crop to states).
- **Money:** treat all of these as Hindi-audience first, which pays at the India end (₹100 to ₹150 RPM, low-confidence); the Education & Science median of $10.22 is a global number and not guaranteed for these videos. Shorts earn almost nothing in India ($0.008 RPM) and are for reach only. YPP thresholds rise 1 Feb 2027 (1,000 subscribers plus 8,000 watch hours or 20M Shorts views, per YouTube Help 12843009 in the researcher memory).
- **Overlap to settle:** Brahmand owns cosmos, the AI channel owns AI; chips are neither. Borders (D) overlaps Bharat Darshan.

## 6. Gaps
- Instagram follower count and Reels analytics for the reference account; the reel video itself (pacing, voice, map style) was not seen. Read it in a browser on Ishan's side.
- Why The Indian Origin has only one month of long videos; when it was created; whether it is monetised.
- Face versus faceless for Defence Squad, Process Decoder, Lastly and Anjali Joshi (no thumbnail pass).
- Real RPM for each lane (no data per language); sponsor and brand-deal evidence for any of these channels.
- Upload dates are approximate; "this month" searches mix relevance and views and cannot be treated as a ranking of all videos.
- India chip project status for Oct 2026 was not verified (search returned 2025 to early 2026 articles).
- Whether the survey-of-India map rules have been updated since 2023 (only the 1990 Act and a 2016 draft bill were found); legal review is advisable before publishing any border or J&K map.

## Sources (accessed 26 Oct 2026)
- Instagram reel pages by theindianorigin91 (WebFetch): https://www.instagram.com/reel/De9IA8ghDe3/ and https://www.instagram.com/reel/De6moenhycm/
- YouTube channel The Indian Origin (yt-dlp): https://www.youtube.com/channel/UClfNkMg1d58vZao2Qiv7R4A
- The Graphic Earth: https://www.youtube.com/@TheGraphicEarth · HinExp: https://www.youtube.com/@HinExpofficial · Process Decoder: https://www.youtube.com/@ProcessDecoder · Defence Squad: https://www.youtube.com/@DefenceSquad · Lastly, Anjali Joshi, Baaten Bazar Ki, Atlas of Wealth (yt-dlp tab pulls by channel ID) · Wendover Productions: https://www.youtube.com/@Wendoverproductions · PolyMatter: https://www.youtube.com/@PolyMatter
- HinExp join date (tracker): https://vling.net/en/channel/UCytiKJcsuKFARvAeUABvRBA/channel-info (snippet only)
- Google Trends India daily RSS, 26 Oct 2026: https://trends.google.com/trending/rss?geo=IN
- Survey of India map law: Kashmir Life, "Strict Penalties for Tampering with India's Map": https://kashmirlife.net/strict-penalties-for-tampering-with-indias-map-goi-directs-educational-institutions-354403/ · MediaNama, 2023: https://www.medianama.com/2023/07/223-survey-of-india-google-playstore-app-inaccurate-map-india/ · Maproom Blog on the 2016 draft: https://www.maproomblog.com/2016/05/india-proposes-fines-jail-terms-for-incorrect-maps/
- SEBI finfluencer enforcement: Mondaq, "SEBI's crackdown on finfluencers": https://webiis08.mondaq.com/india/securities/1726258/sebis-crackdown-on-finfluencers-regulations-and-enforcement
- Channel blocking, April 2025: Intellinews: https://www.intellinews.com/india-bans-pakistani-youtube-channels-over-provocative-content-after-kashmir-attack-378542/ · Deccan Chronicle: https://www.deccanchronicle.com/govt-blocks-16-pakistani-youtube-channels
- Chips: Times of Oman, Vaishnaw on 2026 production: https://timesofoman.com/article/167455-india-on-track-to-begin-commercial-semiconductor-chip-production-in-2026-ashwini-vaishnaw · Vision IAS, Aug 2025: https://dce.visionias.in/upsc-daily-news-summary/article/2025-08-16/business-standard/science-and-technology/first-made-in-india-chips-to-hit-market-by-end-of-year-says-pm-modi
- RPM: upGrowth, YouTube CPM India 2026: https://upgrowth.in/youtube-cpm-india-guide-2026/ · AIR Media-Tech niche RPM and Shorts RPM figures via `research/niche/ai-channels-2026-10/monetisation.md`
- India in Pixels: https://kawan.kontinentalist.com/meet-the-community-ashris-choudhury-india-in-pixels-creator/ · Inframapper (snippet): https://www.instagram.com/inframaps._.india/
- Meta Reels India research: https://t2online.in/tech/tech-news/meta-says-reels-is-reshaping-how-india-discovers-content--creators-and-brands/2005464
