# YouTube channels that teach AI: India (Hindi/Hinglish) and global English

R1 of the AI-channel research team, pulled 25 to 26 Oct 2026. Question: who wins at teaching AI on YouTube, with what topics, formats and money, and what that means for Chai Pe AI.

## How this was pulled
- **yt-dlp, metadata only, no login and no cookies.** I ran four `ytsearch40:` searches on 25 Oct ("AI tools hindi", "ChatGPT kaise use kare", "AI explained for beginners", "AI tools you need"). Then I pulled flat lists of the `/videos` and `/shorts` tabs for 21 channels (25 Oct, 19:21 to 19:34 UTC, capped at the newest 400 per tab), and the newest 30 long videos per channel with approximate upload dates (26 Oct, 04:18 UTC).
- **View counts are YouTube's rounded display figures** (for example "8.3M"). Each one is a lifetime count on the date pulled.
- **Top-10 lists cover the newest 400 items per tab.** Channels marked `400+` may have older hits that are not counted.
- **Blocked routes:**
  - A per-video pull of descriptions and exact upload dates hit **HTTP 429 and "Sign in to confirm you're not a bot"** on the first request (26 Oct). I stopped that route as the brief says.
  - YouTube's RSS feeds returned 404 on 26 Oct.
  - As a result, Shorts upload cadence, exact upload dates for the top 30, and the links in video descriptions (sponsors, affiliates, Telegram) were **not pulled**.
- **Face, faceless and mascot** come from the channels' own thumbnails (i.ytimg.com, three per channel, viewed 26 Oct).
- **Money** comes from third-party pages WebFetch could read (SponsorRadar, upGrowth, vidIQ), plus what titles say outright (cohorts, bootcamps, apps). All income figures are third-party **estimates**, not creator data.

## 1. Channels, sorted by subscribers

"Long 60d" is the number of long videos uploaded in roughly the last 60 days, from YouTube's "x weeks ago" text; 30 means 30 or more. "Med. long" is the median views of those videos. "Shorts share" is Shorts views as a share of all views in the pulled sample. AI focus: **core** = mostly AI; **part** = AI is one of several topics; **adj** = adjacent (phone how-to, money, motivation) with some AI hits.

| # | Channel | Region / title language | Subs | Long vids | Shorts | Long 60d | Med. long (60d) | Med. Short (last 30) | Shorts share | AI focus | On camera | Mascot |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Spreading Gyan `@SpreadingGyanOfficial` | IN, Hindi/Hinglish | 5.89M | 400+ | 30 | 29 | 504K | 527K | 9% | part (YouTube growth + AI video) | face | none |
| 2 | Kevin Stratvert `@KevinStratvert` | Global EN | 4.48M | 400+ | 230 | 30+ | 51K | 33K | 60% | part (tech how-to) | face | none |
| 3 | CoolMitra `@CoolMitra` | IN, Hindi | 3.31M | 400+ | 21 | 9 | 83K | 462K | 16% | adj (motivation/money) | face | none |
| 4 | Manish4u `@Manish4u` | IN, Hinglish | 2.78M | 400+ | none | 30+ | 61K | n/a | 0% | adj (phone how-to) | face in thumbnail, screen recording | none |
| 5 | Ishan Sharma `@IshanSharma7390` | IN, English titles | 2.19M | 400+ | 400+ | 30+ | 96K | 38K | 65% | part (career/money/AI) | face | none |
| 6 | Satish K Videos `@SatishKVideos` | IN, Hindi/English | 2.03M | 400+ | 400+ | 15 | 109K | 51K | 50% | adj (online business) | face | none |
| 7 | Jeff Su `@JeffSu` | Global EN | 1.93M | 198 | not pulled | 5 | 183K | not pulled | n/a | part (productivity + AI) | face | none |
| 8 | Tina Huang `@TinaHuang1` | Global EN | 1.36M | 191 | 127 | 7 | 288K | 21K | 6% | part (learning + AI) | face | none |
| 9 | Ayushman Pandita `@AyushmanPandita` | IN, Hindi (older titles say "Hindi") | 1.04M | 202 | 400+ | 18 | 46K | 23K | 67% | part (money + AI) | face | none |
| 10 | Matt Wolfe `@mreflow` | Global EN | 1.02M | 400+ | 336 | 22 | 136K | 13K | 16% | core (AI news + tools) | face | none |
| 11 | Skillsiya `@Skillsiya` | IN, Hindi | 1.00M | 272 | 3 | 13 | 28K | n/a | 0% | part (skills/courses) | face | none |
| 12 | Vaibhav Sisinty `@vaibhavsisinty` | IN, English titles | 875K | 147 | 400+ | 30+ | 138K | 54K | 61% | core (AI tools + news) | face | none |
| 13 | AI Search `@theAIsearch` | Global EN | 768K | 400+ | 63 | 30+ | 353K | 2.8K | 1% | core (AI news/research) | **faceless** (screen + voice) | none |
| 14 | Futurepedia `@futurepedia_io` | Global EN | 763K | 128 | 104 | 14 | 104K | 2.2K | 33% | core (AI tools) | face | none |
| 15 | Invisible Gyan `@Invisiblegyan_official` | IN, Hindi | 503K | 164 | 19 | 24 | 93K | 33K | 14% | core (AI video making + YouTube) | face | none |
| 16 | The AI Advantage `@aiadvantage` | Global EN | 491K | 340 | 400+ | 22 | 42K | 5.3K | 16% | core | face | none |
| 17 | The iScale `@theiScale` | IN, Hindi/English | 372K | 400+ | 195 | 17 | 10K | 1.4K | 2% | core (AI + data courses) | face | none |
| 18 | Learn AI with Ritika `@LearnAIwithRitika` | IN, Hindi | 355K | 150 | 82 | 15 | 123K | 66K | 62% | core (AI video, PPT, ChatGPT) | face | none |
| 19 | Bharat AI Research Centre `@bharatai2026` | IN, Hindi | 351K | 29 | 31 | 6 | 11K | 7.8K | 37% | core (AI + earning) | face | none |
| 20 | AI Master `@iamAImaster` | Global EN | 341K | 400+ | 115 | 30+ | 14K | 1.3K | 41% | core | face (Shorts use AI characters) | none |
| 21 | Parker Prompts `@parkerprompts` | Global EN | 134K | 85 | none | 28 | 35K | n/a | 0% | core | face | none |

**Not one of the 21 channels uses a mascot or recurring cartoon character to teach.** The closest is AI Master's Shorts: an AI-generated character in the "ChatGPT, Repeat After Me" / "ChatGPT, Show Me X" gag series (11M views on the top one).

## 2. Top 30 AI videos across these channels, by views

Only titles about AI were counted. The biggest non-AI hits on these channels were excluded; examples are under section 3. "Short" = YouTube Short; the duration is shown for long videos. Upload dates were not pulled (bot check, see method).

| # | Views | Channel | Format | Title (abridged) | Hook (title or thumbnail text) |
|---|---|---|---|---|---|
| 1 | 32M | Satish K Videos | Short | Learn Advanced Excel with AI \| Ira Skills | Talking head, "Excel + AI". The title names a brand, so it may be a partner promo (unverified) |
| 2 | 16M | Spreading Gyan | Short | Ai video Kaise Banaye … #cartoon | "Make an AI (cartoon) video" |
| 3 | 15M | Ishan Sharma | Short | 5 AI Tools Every Student MUST-TRY | Number + audience ("student") |
| 4 | 12M | Ishan Sharma | Short | BEST AI TOOLS TO USE IN 2025! | "Top AI tools for 2025" |
| 5 | 11M | AI Master | Short | ChatGPT, Repeat After Me | Recurring gag with an AI character |
| 6 | 6.7M | Futurepedia | Short | GPT-4o talking to GPT-4o | Two phones talking to each other: a pure demo |
| 7 | 5.5M | Jeff Su | 10:09 | AI Agents, Clearly Explained | "AI AGENTS" + app logos |
| 8 | 5.4M | The AI Advantage | 2:23 | How To Use ChatGPT … For Beginners | "ChatGPT IN 2 MINS" |
| 9 | 4.7M | Spreading Gyan | Short | Ai Video Kaise Banaye (Full Details) | "Make an AI video" |
| 10 | 4.7M | Kevin Stratvert | Short | Stop Paying for 5 AI Tools | "10 TOOLS = 1 TOOL" |
| 11 | 4.5M | Invisible Gyan | Short | Ai Video Kaise Banaye \| Free Ai Video Generator | An AI clip of a monkey on a bicycle |
| 12 | 3.9M | Jeff Su | 9:18 | Google's AI Course for Beginners (in 10 minutes) | "Intro to AI": a big course compressed |
| 13 | 3.8M | Jeff Su | 8:30 | Master the Perfect ChatGPT Prompt Formula (in 8 min) | "Perfect Prompt = [task] + [context]…" |
| 14 | 3.6M | Jeff Su | 10:12 | 99% of Beginners Don't Know the Basics of AI | "AI BASICS" |
| 15 | 3.2M | Futurepedia | Short | Make AI Writing Sound Actually Human | "Humanizer" |
| 16 | 3.0M | Learn AI with Ritika | Short | AI Se Video Kaise Banaye … FREE | "AI video in 2 mins" |
| 17 | 2.7M | Ishan Sharma | Short | The NEW AI Reel Trend! | Trend + "you monetize?" |
| 18 | 2.4M | Learn AI with Ritika | Short | PowerPoint in 1 min using AI on mobile | "PPT in 1 min using AI" |
| 19 | 2.3M | Tina Huang | 22:00 | How to learn to code FAST using ChatGPT | "ChatGPT teach me" |
| 20 | 2.2M | Tina Huang | 20:17 | Google's 9 Hour Prompt Engineering Course In 20 Minutes | A big course compressed |
| 21 | 2.2M | The AI Advantage | 2:05 | How To Generate INSANE AI Art For Beginners (Midjourney) | "Midjourney IN 2 MINS" |
| 22 | 2.2M | Futurepedia | 22:51 | 23 AI Tools You Won't Believe are Free | Number + "free" |
| 23 | 1.9M | The iScale | 2:52:10 | Artificial Intelligence Full Course (Free) | "Free AI Course, 1M+ views" |
| 24 | 1.9M | Futurepedia | 11:46 | 10 Free AI Animation Tools | "Image to Video" |
| 25 | 1.9M | Ayushman Pandita | 54:21 | Ultimate AI Masterclass For Beginners [Free Course] | "Master AI in 60 mins" |
| 26 | 1.8M | Ayushman Pandita | 31:59 | Full Claude Tutorial for Beginners | "Master Claude in 30 mins" |
| 27 | 1.8M | AI Search | 35:53 | GPT-5 is a freak | "this is wild" (faceless) |
| 28 | 1.7M | Tina Huang | 24:23 | Every Size Local AI In 24 Minutes | "Local AI 32kB to 640GB" |
| 29 | 1.7M | Learn AI with Ritika | 8:17 | How To Create Long AI Videos FREE | "LONG AI VIDEO FREE & UNLIMITED" + AI village scene |
| 30 | 1.7M | AI Search | 37:22 | You don't understand AI until you watch this | "The Secret" + a neural-net drawing |

## 3. Patterns

**Topic performance.** The table measures each title topic against its own channel's median views, which stops the biggest channels from dominating. It covers all long videos pulled: 3,344 India and 2,516 global.

| Topic in title | India: median × channel median | India: share ≥2× | Global: median × | Global: share ≥2× |
|---|---|---|---|---|
| Full course / masterclass / "from scratch" | **2.51×** (n=118) | 57% | **1.84×** (n=29) | 45% |
| "N AI tools" / free tools list | 1.44× | 46% | 1.22× | 26% |
| AI video / cartoon / animation making | **1.41×** (n=186) | 40% | 0.99× | 25% |
| Money / earn / side hustle | 1.22× | 36% | 0.98× | 31% |
| Named assistant (ChatGPT, Claude, Gemini) | 1.13× | 31% | 1.27× | 33% |
| Single-task how-to ("kaise", "how to") | 1.12× | 31% | 1.33× | 38% |
| Jobs / career / skills | 0.95× | 30% | 0.90× | 25% |
| News / new model / launch | 0.81× | 16% | 1.00× | 12% |
| Comparison / vs / which | 0.81× | 29% | 1.12× | 29% |
| Scam / safety / privacy | 0.67× (n=30) | 37% | 1.02× | 19% |

- **India rewards three things:**
  - long free courses and masterclasses;
  - "make AI videos / cartoons" tutorials, the single hottest AI topic in Hindi (#2, #9, #11, #16 and #29 above; Invisible Gyan's two cartoon-making videos have 3.3M views each);
  - tool lists.
- **News underperforms in India** (0.81×) but is a format in its own right globally: AI Search's recent long videos have a median of 353K views.
- **Scam content is rare** (30 titles in India), so its median is noisy. More than a third of those titles still reached at least twice their channel's median.
- **Hot right now (Oct 2026): "will YouTube demonetise AI channels?"**
  - Ritika's "AI Channels Demonetized? YouTube's 5 Rules" has 123K views (about 19 Oct).
  - Invisible Gyan's "YouTube पर AI Channels बंद?" has 74K views (about 25 Oct).
  - This is the July 2025 "inauthentic content" update (mass-produced, repetitive videos are not monetised) still rippling through.

**Title formulas.** Measured the same way: titles with the feature against titles without it, each relative to its own channel's median.
- **"FREE"** lifts views to 1.68× against 0.94× without in India, and 1.26× against 0.98× globally. It appears in about 10% of titles.
- **"in N minutes"** lifts views to 1.67× (India) and 1.74× (global), but only 2 to 3% of titles use it. Examples: "Master Claude in 30 mins" and "Google's 9 Hour Course In 20 Minutes".
- **"kaise …"** gets 1.23× against 0.93× in India.
- **A year in the title** gets 1.32× against 0.95× in India.
- **"99% of people"** gets 2.06× globally (rare).
- **Emoji do not help** (0.82× India, 0.77× global), and neither does stuffing keywords between "|" pipes (0.95× India).
- **Thumbnails:** a big face, two to four words in heavy type and one app logo. Hindi channels add a rupee figure (₹30K to ₹50K a month, ₹2.5 lakh a month) or "FREE".

**Lengths.**
- Long videos: India median 11.2 minutes (middle half 7.2 to 18.7); global median 16.1 minutes (10.3 to 24.7).
- The 8 to 10 minute explainer is Jeff Su's whole game: four of the top 14 videos, at 3.6M to 5.5M each.
- 1 to 3 hour free courses work in India (#23 and #25, and The iScale's library).

**Shorts versus long.**
- Shorts carry 60 to 67% of views for Ishan Sharma, Ayushman Pandita, Ritika, Vaibhav Sisinty and Kevin Stratvert.
- The core Hindi AI channels with big long-video medians (Spreading Gyan, Invisible Gyan) are long-led: Shorts are 9% and 14% of their views.
- English AI-news channels barely use Shorts (AI Search 1%, Matt Wolfe 16%).

**Face versus faceless.** 20 of 21 channels are face-led. The exception, AI Search, is faceless and has the highest recent median among English channels (353K). Faceless works when the visuals are the show.

**Cadence.**
- Most Hindi AI channels post 15 to 30 long videos in 60 days, which is 2 to 4 a week: Spreading Gyan 29, Invisible Gyan 24, Ritika 15.
- Jeff Su posts 5 in 60 days and still gets a 183K median.
- Bharat AI Research Centre posts 6 in 60 days and gets 11K.

**Who the Indian winners really are.**
- Most big Indian "AI" channels are broader money, career or skills channels that added AI. Ayushman Pandita's top long videos are a crime-case video and a teen-money video (8.3M each). Satish K Videos is mainly business stories. CoolMitra is motivation.
- The pure-AI Hindi channels sit at 350K to 500K subscribers (Ritika, Invisible Gyan, iScale, Bharat AI).
- Manish4u (2.78M) shows where the "normal people" audience lives: 4 to 6 minute Hindi phone how-tos (Gmail, UPI PIN, IRCTC, "Google Gemini photo editing kaise kare", 1.3M).

**How they make money (what is visible).**
- **Sponsors.** These are third-party estimates from SponsorRadar, which deduces sponsors from the videos; the channels have not confirmed them.
  - Ayushman Pandita: 12 brands across 14 videos, including OpenArt, TopView AI, Coursera, Hostinger, IBM and Axis Max Life; estimated $3.0K to $6.0K per video (page updated 17 Oct 2026).
  - Jeff Su: HubSpot ×4, Coursera ×2, Notion, Dropbox, Granola, Gamma and Wispr Flow; estimated $5.2K to $10K (13 Oct 2026).
  - Futurepedia: Spotter Studio ×4, Hostinger ×4, Make ×2, Invideo and Nvidia; estimated $1.4K to $2.9K (19 Oct 2026).
  - AI tools and hosting are the sponsor category that pays for this niche.
- **Own courses and cohorts** (from the creators' own titles):
  - The iScale: "Live Cohort Course" videos and "free in our App".
  - Bharat AI Research Centre: "Offline AI Bootcamp 2.0 … 13 राज्यों से Hisar", "AI - Money Making Module | Full Batch Free", "Free Prompt Book".
  - Vaibhav Sisinty: founder and CEO of GrowthSchool, which runs paid AI workshops (cxotoday press release; Trustpilot summaries).
  - Ayushman Pandita: a course on upskills.club, according to a clipping-campaign listing.
- **Telegram:** Satish K Videos lists a Telegram channel and a business email (summary of the channel description via search).
- **Ad revenue context.** These are upGrowth estimates (Sep 2026, method not stated), not YouTube data.
  - India long-form RPM: education ₹80 to ₹120, tech ₹80 to ₹120 per 1,000 views.
  - Shorts RPM: ₹5 to ₹30.
  - Lenostube's India average, as cited by upGrowth: CPM $0.83, RPM $0.46.
  - vidIQ: most Shorts earn $0.03 to $0.10 per 1,000 views.
  - So one long Hindi view earns several times a Short view.
- **Description links** (affiliate links, WhatsApp/Telegram groups, memberships): **unknown**. The per-video pull was bot-checked.

## What this means for Ishan
- **Long-form pays and Shorts grow.** The rupees are in 8 to 12 minute Hindi how-tos (RPM about ₹80 to ₹120 per 1,000, estimated) and in what they sell: cohorts, bootcamps, prompt books and sponsors. Shorts earn ₹5 to ₹30 per 1,000. CHANNEL.md's plan of 5 Shorts and 1 long video a week is upside down for money. Move toward 2 long videos a week plus Shorts cut from them.
- **The hottest Hindi AI topic is "AI se video / cartoon kaise banaye".** It scores 1.41× channel median, and several Shorts passed 3M (16M for Spreading Gyan). Ishan's path-1 cartoon engine is itself the content: film the making of Botu episodes as tutorials.
- **Free full courses are India's best format** (2.51× channel median; 57% of them pass 2×). Plan one "AI Masterclass for beginners, phone only, Hindi" (45 to 60 minutes) as the channel's cornerstone, then a paid cohort or prompt-book funnel behind it.
- **The mass-public lane is Manish4u's** (2.78M subscribers): 4 to 6 minute "X kaise kare" phone tasks. Pair the S2 "Ek Prompt, Ek Kaam" idea with search-style titles such as "Gemini se photo edit kaise kare", not only a series brand.
- **Title kit:** "FREE", "in N minutes", "kaise …", the year, one number. Skip emoji and pipe-stuffing.
- **A mascot is untested here.** None of the 21 channels uses one, and 20 of 21 are face-led. Botu is a differentiator, not proven demand. AI Search shows faceless works when the visuals carry the show. Hedge with Ishan's voice, and consider a face cameo on long videos.
- **Scam and safety content is rare** (30 Hindi titles) and still reaches 2× in more than a third of cases. "Scam Pakdo" has little competition; test it, but don't plan the channel around it.
- **Make it clear the work is original.** The AI-demonetisation scare is current: YouTube's July 2025 update says mass-produced, repetitive content is not monetised. Script, voice and teaching should be Ishan's own, not template slideshows.
- **Sponsors to pitch at 50K+ subscribers:** AI tools and hosting (OpenArt, TopView AI, Hostinger, Invideo, Gamma, Coursera all appear above).
- **Cadence to match:** the Hindi AI leaders post 2 to 4 long videos a week, but Jeff Su shows 5 strong explainers in 60 days can beat volume.

## Sources
- yt-dlp searches (`ytsearch40:`, 4 queries) and channel `/videos` and `/shorts` flat lists for the 21 channels listed (pulled 25 Oct 2026 19:21 to 19:34 UTC); newest 30 long videos per channel with approximate dates (26 Oct 2026 04:18 UTC). Channel URLs: youtube.com/channel/<id> or /@handle as in table 1.
- Thumbnails: i.ytimg.com/vi/<id>/mqdefault.jpg for the top long video, top Short and newest long video per channel, plus the top 30 (26 Oct 2026).
- SponsorRadar (estimates, sponsor detections deduced, not confirmed): sponsorradar.com/channels/ayushmanpandita (updated 17 Oct 2026), /jeffsu (13 Oct 2026), /futurepedia-io (19 Oct 2026). Read 26 Oct 2026.
- upGrowth, "YouTube CPM India guide 2026", upgrowth.in/youtube-cpm-india-guide-2026/ (published 5 Feb 2026, rates labelled Sep 2026; cites Lenostube April 2026). Read 26 Oct 2026.
- vidIQ, "YouTube Shorts Monetization in 2026", vidiq.com/blog/post/youtube-shorts-monetization/ (via search summary, 26 Oct 2026).
- YouTube inauthentic-content update, 15 July 2025: gulfnews.com/technology/youtube-updates-monetisation-policies-ai-and-repetitive-content-ban-begins-july-15-1.500192660 ; theweek.in/news/sci-tech/2025/07/10/youtube-rolls-out-new-rules-to-curb-ai-content-who-is-affected-and-who-is-safe.amp.html (via search, 25 Oct 2026).
- Vaibhav Sisinty and GrowthSchool: cxotoday.com/press-release/growthschool-integrates-no-code-ai-and-chatgpt-in-its-courses-sets-new-standards-for-ed-tech-in-india/ ; kimola.com Trustpilot summary (via search, 25 Oct 2026).
- Satish K Videos profile: bhopal.wordcamp.org/2023/speaker/satish-kushwaha/ (via search, 26 Oct 2026).
- Ayushman Pandita course listing: contentrewards.com/discover/1ef36217-d862-48df-9ec3-2df4a520ba40 (via search, 25 Oct 2026).
