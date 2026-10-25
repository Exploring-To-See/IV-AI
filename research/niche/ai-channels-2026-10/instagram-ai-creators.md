# Instagram AI creators and carousel pages (India + global)

Researcher R3, team `2026-10-25-ai-channel-research`. All numbers were pulled on **25 Oct 2026** unless a row says otherwise. Instagram itself was **not** read (no scraping, no login). Every figure comes from a third-party stats page, a ranking, an article, or YouTube metadata read with yt-dlp (`--flat-playlist`, no download, 11 channel requests and 6 searches in all).

## How the data was gathered (and which sites refused)

| Source | Result | What it gave |
|---|---|---|
| Scrumball rankings (`scrumball.com/ranking/...`), "Oct. 2026" | Readable | Followers, average views, engagement, and an "Est. Pricing" figure in USD (method not published) for the India AI list and the US AI list |
| Qoruz profile pages (`qoruz.com/<handle>/instagram`), "as of Oct 2026" | Readable for some handles; 404 for others (arvind.techies, youcantoo.ai, aiwithprince_07, abhijayarora_, ai.veerse, amul_india, yourchatgptguide, tech.boy.deepak) | Followers, ER, average likes and comments, average reel views, bio text |
| CreatorDB (`creatordb.app/creatorstats/...`) | Readable for 2 pages, then **HTTP 503 with Retry-After 86400** (rate-limited for a day). Later figures come from its search snippets, marked "snippet" | Followers, growth, posts per week, sponsorship estimates |
| Heepsy rankings | Readable, but the "Artificial Intelligence India" list is mis-tagged (Madhuri Dixit, Shruti Haasan are on top). Not used for AI accounts | — |
| Social Blade | **403 refused** | — |
| StarNgage | **403 refused** | — |
| HypeAuditor profile preview | **403 refused** (its public ManyChat study page was readable) | — |
| Socialveins | **503 refused** | — |
| YouTube via yt-dlp | Worked, no 429 or bot check | Subscriber counts and recent video titles and views |

Third-party numbers are tracker estimates, not Instagram's own figures. Where two trackers disagree, both are shown.

## 1. Shortlist (27 accounts)

ER = engagement rate as the tracker defines it. "Avg views" = average reel views. Monetisation is what bios, linked sites or articles show; a blank means unknown. Format and language are **unknown** where no readable source states them (Instagram could not be opened).

### A. Indian AI-education creators

| # | Handle | Followers (source, date) | Reach signals | Niche, positioning (from bio or display name) | Format, language | Hook / CTA mechanic | How they monetise (public evidence) | YouTube (yt-dlp, 25 Oct 2026) |
|---|---|---|---|---|---|---|---|---|
| 1 | @thenawazshaikh (Nawaz Shaikh) | 1.6M (Scrumball, Oct 2026; Qoruz, Oct 2026) | Avg views 650.3K (Scrumball) / 446.4K (Qoruz); ER 1.43%; **avg comments 11K vs avg likes 11.1K** (Qoruz) | "Ai & Business Expert"; Mehsana, Gujarat (Qoruz) | Reels; language unknown | Comments almost equal to likes is the typical signature of "comment KEYWORD and I'll DM you" (our inference, not confirmed) | Unknown on IG. YouTube titles sell an "AI business / money with AI" angle. Scrumball est. US$6.5K–10.5K per post | @buildwithnawaz, **5,130 subs**; titles "The Only 14 Ways To Make Money with AI…", "1 Million Followers in just 100 Days" (claimed) |
| 2 | @tech_spert (Yashdeep Pilania) | 870.2K (Qoruz, Oct 2026); 875.9K (Scrumball, Oct 2026) | Avg views 308.4K (Qoruz) / 661.8K (Scrumball); ER 0.5% | Bio: "Doctor by degree \| Tech creator by passion 📱 Tech \| AI \| Gadgets", with a work email | Reels; 90% tech and gadgets content mix (Qoruz) | Unknown | Brand deals (work email in bio). Scrumball est. US$3.5K–5.7K | @Tech_spert, **23.4K subs**, recent uploads 100–5.5K views. Instagram-first |
| 3 | @arvind.techies (Arvind Kumawat) | 391.5K (Scrumball, Oct 2026) | Avg views 260.6K; ER 4.2% | "Tech & Ai" | Unknown | Unknown | Scrumball est. US$1.6K–2.6K | Not found (search returned an unrelated small channel) |
| 4 | @raajexplains (Raaj Mishra) | 331.4K (Qoruz, Oct 2026); 335.8K (Scrumball) | Avg views 70.2K (Qoruz); ER 0.29% | Bio: "AI & Tech Educator \| Simplifying AI Tools for everyday Indians 🇮🇳 \| AI for Work, Business & Productivity". **Closest positioning to Chai Pe AI** | Unknown | Unknown | Unknown | A "Raaj Mishra" channel @Raajmishra01 (16.3K subs) makes self-help videos; not confirmed to be the same person |
| 5 | @youcantoo.ai (Sourav Mukherjee) | 121.7K (Scrumball, Oct 2026) | **Avg views 715.4K, 5.9× its follower count**; ER 20.5% (highest views in the India AI list) | "Tech Creator" | Unknown | Unknown | Scrumball est. US$491–799 | Not checked |
| 6 | @iraniaitech (Kaizad Irani) | 217K (Qoruz, Oct 2026); 195K (Scrumball) | Avg views 186.9K (Qoruz) / 661.2K (Scrumball); ER 3.22% | Bio: "Gen Ai Wizard"; mentions work with @nikhilkamathcio and @all.things.wtf, building @iraniworks and an AI community | Unknown | Unknown | **Services and community**: the bio names client work, an AI studio (@iraniworks) and a community | Not found |
| 7 | @aiwithprince_07 (Prince Lodhi) | 116.7K (Scrumball, Oct 2026) | Avg views 187.5K; ER 10.4% | AI | Unknown | Unknown | Scrumball est. US$471–766 | Not checked |
| 8 | @ai.jonik (Vijay) | 96.5K (Scrumball, Oct 2026) | Avg views 411.5K (4.3× followers); ER 16.8% | AI | Unknown | Unknown | Scrumball est. US$390–633 | Not checked |
| 9 | @picgpt.prompt (Nishant) | 50.5K (Scrumball, Oct 2026) | Avg views 73.5K; ER 3.9% | AI image prompts (from the name) | Likely prompt-sharing posts (inferred from the name only) | Prompt pages typically gate the prompt behind a comment (not confirmed here) | Scrumball est. US$204–331 | Not checked |
| 10 | @thevarunmayya (Varun Mayya) | 1.3M (Qoruz, Oct 2026) | Avg views 199.6K; ER 0.43% | Bio: founder of @yaas.media and @aeosgroup; "Stay up to date with the absolute latest in tech/AI"; Bengaluru | Reels with face; Indian English (from his YouTube) | Unknown | **Own companies** (a media agency and others) and brand work through a team email | @VarunMayya, **1.18M subs**; recent videos 43K–1.2M views |
| 11 | @vaibhavsisinty (Vaibhav Sisinty) | ~2.17M (CreatorDB snippet, refreshed 27 Sep 2026) | +50K in 30 days (same snippet) | AI tools, workflows, careers; founder of GrowthSchool (Qoruz YouTube bio says "10M+ learners", self-reported) | Reels with face; Indian English | Unknown | **Workshops and courses** (GrowthSchool). A listing shows a workshop at ₹199 against a ₹1,999 list price (unverified). Company page @growthschoolio has 261.7K (Scrumball) | @VaibhavSisinty, **875K subs**; recent videos 16K–172K views |
| 12 | @shivammalik09 (Shivam Malik, "The HELPINGHAND") | 17.8M (Qoruz, Oct 2026); 15.3M (Heepsy, Sep 2026) | Reel views 5.5M (Qoruz); ER 0.92% | Bio: "India's First Influencer Transformed Into Ai", "Top 10 YouTube Shorts Creator", tech, finance, facts | Reels; the AI-avatar claim is self-described and unverified | Unknown | Brand deals (collab email in bio) | Not checked |
| 13 | @yourchatgptguide (Sharma Deepak) | 1,673,201 (CreatorDB, 30 Sep 2026) | **+0.1% in 30 days** (stalling) | ChatGPT tips, prompts, resumes; English; audience nearly half US, then UK and India | English | Bio points to free AI courses on X (funnel off-platform) | CreatorDB benchmark US$20K–47K per post (a tier estimate; "no brand deals logged") | Not found |

### B. Global AI tool, AI-news and faceless carousel pages

| # | Handle | Followers (source, date) | Reach and cadence | Niche | Format | Monetisation (public evidence) | YouTube |
|---|---|---|---|---|---|---|---|
| 14 | @evolving.ai | ~4.8M (CreatorDB snippet, refreshed 3 Oct 2026) | +31K in 30 days | Netherlands-based AI news and AI-generated content media brand | Faceless media page | Media brand (sponsorship; amounts unknown) | Unknown |
| 15 | @chatgptricks | 2,740,240 (CreatorDB, 30 Sep 2026) | **~22 posts a week**; +35K in 30 days; ER 0.9% | US AI news and tutorials (ChatGPT launches, AI video tools) | Faceless media page | Media and news account (sponsorship; amounts unknown) | None listed |
| 16 | @theaipage | ~579K (CreatorDB snippet, 29 Sep 2026) | 7.7 posts a week; **−2K in 30 days**; ER 0.9% | Daily AI news for non-technical professionals; audience 18–34, skews female (CreatorDB) | Faceless page | CreatorDB estimate US$8.7K–20K per post (estimate) | Unknown |
| 17 | @godofprompt | 351.1K (Qoruz, Oct 2026) | Avg reel views 6.6K; ER 0.13%; avg comments 159 vs likes 288 (high comment share) | Bio: "Sharing AI Prompts, Tips & Tricks… AI Agents, Automations"; partnerships via @godofprompt_partner | Faceless prompt and tips page | **Digital products**: prompt bundles on its own site, US$37 to US$150 one-time (the company's own blog); newsletter on beehiiv | Unknown |
| 18 | @theaisurfer (The AI Surfer) | 610.8K (Scrumball US, Oct 2026) | Avg views 20K; ER 0.4% | AI tools | Unknown | Unknown | Not checked |
| 19 | @ninjaaitools (Brad Gaines) | 436.2K (Scrumball US, Oct 2026) | Avg views 6.7K; ER 0.2% | "AI│Websites│Tools" | Unknown | Unknown | Not checked |
| 20 | @sabrina_ramonov (Sabrina Ramonov) | 1.1M (Scrumball US, Oct 2026) | Avg views 34.5K; ER 0.5% | AI for beginners, one-person AI business | Reels with face, English | **Own SaaS** (founder of Blotato; plans listed at US$29, US$97 and US$499 a month), a Substack newsletter; a podcast recap says she films about 21 pieces a week in one batch day | @sabrina_ramonov, **437K subs**; titles like "AI for Beginners in 2026" |
| 21 | @handlytech (Ayham Joukhadar) | Bio says "Trusted by 1.5M followers" (self-stated, via Apify list, data 31 Mar 2026) | Unknown | AI tutorials and tool reviews | Unknown | Unknown | Not checked |
| 22 | @jeremyfindsai (Jeremy Carrasco) | 504K (Scrumball US, Oct 2026) | Avg views 99.7K; **ER 3.4%** (high for this list) | AI video literacy: teaches people to spot AI-made videos (NPR, Dec 2025; CineD) | Explainer reels with face | Runs a company, Riddance (podcast listing) | Not checked |

### C. AI-character, AI-story and virtual-influencer accounts (the nearest to a mascot-led channel)

| # | Handle | Followers (source, date) | What it is | Format, mechanic | Monetisation | Outcome / risk |
|---|---|---|---|---|---|---|
| 23 | @yangmunus (Yang Mun) | 2.5M+ (Columbia News Service, 24 Mar 2026); 2.6M (VirtualHumans.org) | An AI-generated Buddhist-monk character, launched about Oct 2025 by marketer Shalev Hani | ~90-second reels of the monk giving calm advice, often ending with a prompt to comment or buy (Columbia News Service) | **Digital products**: a US$49.99 30-day "healing journey", e-books, subscriptions; the creator sells a course on AI characters. Creator **claims** US$300K+ since launch and a US$325K buyout offer (claimed, unverified) | Ethics backlash for passing as a real teacher; many commenters seem not to know it is AI. YouTube @Yangmunv2: **159K subs** but recent videos only 363–1,000 views |
| 24 | AI.cinema021 ("Fruit Love Island") | ~3.1M–3.3M reported in Mar 2026 (Gigazine, NBC via reports); mainly a **TikTok** series | An AI-generated reality-show parody with fruit characters; 19–21 episodes | Daily episodic cliff-hangers; WSJ reportedly said each of the first 21 episodes reached 10M TikTok views (via Gizmodo) | Creator says "all my videos banned I make no money" (claimed) | **Account deleted** after mass reports and removals (Gizmodo, 29 Mar 2026). Copycats took over |
| 25 | @lilmiquela | 2,261,877 (CreatorDB snippet, 26 Aug 2026), −9K in 30 days | The original virtual influencer | Lifestyle character | Brand campaigns (historically) | Slowly declining |
| 26 | @naina_avtr (Naina, India) | 341.5K (Qoruz, Oct 2026) | Indian virtual influencer by AVTR Meta Labs; "Actor, Influencer, Fashionista" | Fashion and lifestyle character | Awards in bio; brand work historically | **ER 0.03%, avg 94 likes, avg reel views 6.7K**: a big follower count with almost no live audience |
| 27 | @kyraonig (Kyra, India) | ~242K IG + ~99K YouTube (CreatorDB snippet, 23 Aug 2026) | Indian virtual influencer by FUTR Studios (since 2022); pitched on Shark Tank India | Modelling and campaign character | CreatorDB estimate US$4.8K–12K per post (estimate) | +2.3% in 30 days |

**@ai.veerse** (the reference account): followers **unknown**. Qoruz returned 404, CreatorDB was rate-limited, and web search found no third-party page. Read it on Ishan's side in a browser if the number matters.

**Mascot accounts** (Duolingo's owl, Amul): no readable follower data (Qoruz 404 for Amul; the Brand24 piece on Duolingo, updated 14 Jan 2026, gives no Instagram count). Duolingo's "unhinged mascot" approach is documented mainly on TikTok. In the Scrumball India AI top 99 we found **no mascot-led AI explainer**, judging by display names only.

## 2. Patterns

### What each kind of account grows on
- **Indian AI educators are face-led, mostly male "tech hacks" or "money with AI" reels.** The top of the Scrumball India AI list is personal brands ("Tech & Ai", "Ai & Business Expert"). The only explicit "AI for everyday Indians" positioning we found is @raajexplains (331.4K, Qoruz).
- **Views beat followers in India.** Small accounts reach far more people than they have followers: @youcantoo.ai has 121.7K followers and 715.4K average views; @ai.jonik has 96.5K followers and 411.5K; @iraniaitech has 195K and 661.2K (Scrumball, Oct 2026). Reels reach is not capped by follower count, so a new account can compete early.
- **Generic English AI-news pages are big but flat.** @theaipage lost 2K in 30 days, @yourchatgptguide grew +0.1%, @chatgptricks +1.3% (CreatorDB, Sep 2026). They win on volume (~22 posts a week for @chatgptricks), which a one-person channel cannot match.
- **Faceless prompt and tips pages earn through products, not reach.** @godofprompt has 351.1K followers but 6.6K average reel views (Qoruz), and its income is prompt bundles at US$37–150.
- **AI characters grow fastest and fall hardest.** Yang Mun reached 2.5M in about five months on useful-sounding advice plus a product; Fruit Love Island reached ~3M in nine days and was deleted within weeks; Naina has 341.5K followers but 0.03% ER. **A character works when it delivers something useful each post and the AI is disclosed.**
- **"Spot the AI" literacy content performs.** @jeremyfindsai has 504K followers and 3.4% ER, the highest ER among the large US AI accounts listed, plus NPR coverage. This backs the "AI ya Asli?" and "Scam Pakdo" series.
- **Carousels vs reels (brand accounts, 67.5M posts, Socialinsider, Feb 2026):** carousels had the highest average engagement (0.55% in 2025 vs reels 0.52%, images 0.37%) and more views per post at every account size (100K–1M accounts: carousels 35,370 vs reels 16,035), and the most saves. Caveat: business accounts, not creators.
- **The YouTube gap.** Indian Instagram-first AI creators have small YouTube channels: @tech_spert has 870K on IG but 23.4K subs; Nawaz Shaikh has 1.6M on IG but 5,130 subs. Only the founders (Varun Mayya 1.18M, Vaibhav Sisinty 875K) built both.

### Monetisation stack seen
1. **Brand deals**: a work or collab email in the bio (@tech_spert, @shivammalik09, @thevarunmayya).
2. **Own products**: workshops and courses (GrowthSchool), prompt bundles (God of Prompt US$37–150), a healing programme (Yang Mun US$49.99), SaaS (Sabrina Ramonov's Blotato). On Indian storefronts such as SuperProfile, sellers also list "AI reels bundles" (for example a "Legend of Hanuman reels bundle"; the URL slugs show 1000 and 200, currency not confirmed).
3. **Services and agency work**: Kaizad Irani (@iraniworks, client work), Varun Mayya (yaas.media).
4. **Newsletters and communities**: Sabrina Ramonov (Substack), God of Prompt (beehiiv), Kaizad Irani (an "AI community").
5. **Affiliate**: Flipkart Group joined Meta's affiliate programme on 9 Jun 2026 (Facebook first, Instagram next). Myntra's Instagram affiliate programme later reported 1M+ sign-ups within a month (Fonearena).
6. **No direct Instagram pay in India**: Lilach Bullock (2026) says there is no standing pay-per-view or Reels ad revenue share in India; the Reels Play bonus ran in 2022 and wound down. This is a blog drawing on the author's consulting, not Meta. YouTube Partner ad revenue is the only platform payout in our stack.

### Comment-to-DM automation tools ("comment X and I'll DM you")
The mechanic: the caption names a keyword, and a tool on Meta's official API auto-DMs the link to everyone who comments it. In HypeAuditor's ManyChat study (6,000 US creators; vendor-produced and correlational), DM-automation users grew 30–140% faster year on year and got 40–150% more comments per post. Its only AI example is an AI-tools creator with 78K followers running "comment → DM → free guide" at 5.9% ER.

| Tool | Free tier | Paid | Notes, source |
|---|---|---|---|
| ManyChat | 25 active contacts a month, 2 channels, 4 live automations (SuperProfile comparison, checked 13 Oct 2026). Another review says 1,000 contacts, so **the two sources conflict** | Essential from US$14/mo, Pro from US$29/mo (annual billing); InstantDM's page quotes Pro US$29 for 2,500 contacts and Business US$69 for 7,500. Price depends on billing country | Official Meta Business Partner. Paid in practice |
| LinkDM | **US$0, up to 1,000 DMs a month, 1 account** (getkanal review, 11 Oct 2026) | Pro US$19/mo, Platinum+ US$99/mo | Some features are off on the free plan (per third parties) |
| InstantDM | — | US$9.99/mo flat per account (its own blog, Jul 2026) | Vendor source |
| SuperProfile Auto-DM (Indian) | Comment-to-DM on posts and reels, one keyword per automation, no DM cap beyond Meta's limits (its own blog) | Not stated | Vendor source; uses Meta's official login |
| Repli | 20 messages a day | Pro ₹499/mo (INR billing) | Its own page |
| Inro, ReplyRush | Not read | Not read | Named in comparisons |
| n8n / Make (DIY on the Graph API) | Make 1,000 credits a month; n8n self-hosted | n8n hosted from €20/mo | Needs your own Meta app |

All paid options need Ishan's yes first (house rule).

### Brand-deal rates for Indian creators by tier
There is **no published tier table with a disclosed method**. The closest:

| Tier | Kofluence 2025 report preview (survey of 1,000+ creators, marketers and strategists; 27 Jun 2025) | Dazzlerr (16 Jun 2026; "estimated benchmarks", no method given) |
|---|---|---|
| Nano 1K–10K | ₹500–₹5K per reel | Reel ₹500–₹5,000 |
| Micro 10K–100K | ₹2.5K–₹80K per campaign | Reel ₹5,000–₹25,000 |
| Mid 100K–500K | — | Reel ₹25,000–₹1,00,000 |
| Macro 500K–1M | — | Reel ₹1,00,000–₹3,00,000 |
| Mega 1M+ | more than ₹2 lakh per collaboration | Reel ₹3,00,000+ |

Other data points:
- Kofluence: more than half of marketers say 10K–100K creators give the best ROI; 52% of spend goes to micro creators.
- Lilach Bullock's pricing rule of thumb (unverified): average views × ₹0.10–₹1 per view, plus 20–30% for usage rights.
- Scrumball's per-account US$ estimates, method not published: @raajexplains-sized accounts run roughly US$1K–2.6K, @tech_spert US$3.5K–5.7K, @thenawazshaikh US$6.5K–10.5K.
- Upgrowth's 2026 rate card (nano ₹2,000–8,000; micro ₹8,000–80,000 per deliverable) was seen only in a search snippet and not read in full.

Treat all of these as ranges, not quotes.

## What this means for Ishan
- **The "AI for everyday Indians" lane exists but is thin.** The only account we found with that exact promise is @raajexplains (331.4K, face-led). No mascot-led Hindi or Hinglish AI explainer showed up in the India AI rankings, so Botu is a real gap. Keep the mass-market family audience; don't drift into "tech hacks" or "earn crores with AI", which most Indian AI accounts already do.
- **Don't lead with "make money with AI".** It is the most crowded Indian framing (Nawaz Shaikh, the GrowthSchool funnel) and it clashes with our "no hype" promise. Lead with trust: "AI ya Asli?" and "Scam Pakdo" have global proof (@jeremyfindsai: 504K followers, 3.4% ER).
- **A new account can get reach on day one.** Indian AI reels routinely reach 4–6× their follower count (@youcantoo.ai 121.7K followers, 715.4K average views). Judge early posts by views and saves, not followers.
- **Botu has to be useful in every post, and labelled as AI.** Yang Mun shows a character plus useful advice plus a product can reach 2.5M. Naina (0.03% ER) shows a pretty character alone gets dead followers. Fruit Love Island (deleted) and the Yang Mun backlash show the cost of hiding the AI or riding someone else's IP. Botu is original and openly a cartoon, which is the safe side.
- **Keep carousels in the plan.** In Socialinsider's brand data, carousels lead on engagement (0.55%), views and saves. Two a week (C1 and the Sunday recap) is right; a "SAVE THIS" ending fits.
- **Start comment-to-DM free.** LinkDM's free plan (1,000 DMs a month) or SuperProfile's free auto-DM cover launch. ManyChat's free tier is tiny (25 contacts by the latest check), so pick a paid tool only when Ishan says yes.
- **Plan income off-platform, because Instagram pays nothing direct in India.** The order: (1) YouTube Shorts and long-form ad revenue, (2) brand deals from the micro tier (₹5K–25K a reel per Dazzlerr; Kofluence says marketers rate 10K–100K creators best for ROI), (3) a cheap own product (a Hinglish prompt pack or a ₹199–₹999 "AI for family" workshop), (4) Flipkart and Myntra affiliate through Meta for phone and gadget picks.
- **Win on YouTube where Indian IG creators are weak.** Instagram-first Indian AI creators have small YouTube channels (23.4K, 5.1K subs). Cross-posting every reel as a Short and adding the weekly long-form (L1) is a gap, and it is where the ad money is.
- **Don't copy the English AI-news page model.** Those pages plateau (@theaipage −2K in 30 days) and need ~20 posts a week. Five reels plus two carousels a week in Hinglish is the sustainable version.
- **Still to do on Ishan's side:** read @ai.veerse's follower count and the bios and link-in-bio pages of the top 5 Indian accounts in a browser. Bios, CTA keywords and link pages are where the monetisation detail lives, and our automated route cannot see them.

## Sources (all accessed 25 Oct 2026)
- Scrumball, Top AI Instagram influencers in India (Oct 2026): https://www.scrumball.com/ranking/top-ai-influencers-on-instagram-in-india and by views: https://www.scrumball.com/ranking/top-ai-influencers-on-instagram-in-india/by-views
- Scrumball, Top AI Instagram influencers in the United States (Oct 2026): https://www.scrumball.com/ranking/top-ai-influencers-on-instagram-in-united-states
- Scrumball, Top AI Instagram influencers, global (Oct 2026): https://www.scrumball.com/ranking/top-ai-influencers-on-instagram
- Qoruz profiles (Oct 2026): https://qoruz.com/thenawazshaikh/instagram · https://qoruz.com/tech_spert/instagram · https://qoruz.com/raajexplains/instagram · https://qoruz.com/iraniaitech/instagram · https://qoruz.com/thevarunmayya/instagram · https://qoruz.com/shivammalik09/instagram · https://qoruz.com/godofprompt/instagram · https://qoruz.com/naina_avtr/instagram · https://qoruz.com/vaibhavsisinty/instagram
- CreatorDB: https://creatordb.app/creatorstats/chatgptricks/ · https://creatordb.app/creatorstats/yourchatgptguide/ · snippets for https://creatordb.app/creatorstats/evolvingai/ · https://creatordb.app/creatorstats/theaipage/ · https://creatordb.app/creatorstats/vaibhavsisinty/ · https://creatordb.app/creatorstats/lilmiquela/ · https://creatordb.app/creatorstats/kyraonig/
- Heepsy rankings (mis-tagged; context only): https://www.heepsy.com/top-instagram/artificial-intelligence/india · https://www.heepsy.com/top-instagram/tech/india
- Apify, Top 100+ AI influencers on Instagram (16 Apr 2026; data 31 Mar 2026): https://blog.apify.com/top-ai-instagram-influencers/
- YouTube channel metadata via yt-dlp (25 Oct 2026): @VarunMayya, @Tech_spert, @buildwithnawaz, @sabrina_ramonov, @Raajmishra01, @Yangmunv2, @VaibhavSisinty
- Columbia News Service on Yang Mun (24 Mar 2026): https://columbianewsservice.com/2026/03/24/millions-found-comfort-in-a-buddhist-monk-but-he-was-never-real/
- VirtualHumans.org on Yang Mun: https://virtualhumans.org/article/who-is-yang-mun-the-ai-generated-wellness-guru-with-2-6m-followers
- InstantDM faceless-page guide (29 Jul 2026; vendor): https://instantdm.com/blog/faceless-instagram-automation-2026
- Gizmodo on Fruit Love Island (29 Mar 2026): https://gizmodo.com/whatever-just-happened-with-fruit-love-island-nobody-won-2000739498 · Gigazine: https://wbgsv0a.gigazine.net/gsc_news/en/20260330-fruit-love-island-ai-movie
- NPR on Jeremy Carrasco: https://www.npr.org/transcripts/nx-s1-5640108 · CineD: https://www.cined.com/he-spots-every-ai-fake-why-filmmakers-already-have-the-edge-with-jeremy-carrasco-focus-check-ep105/
- SheThePeople on Naina and Kyra: https://www.shethepeople.tv/lifestyle/indian-ai-generated-influencers-naina-kyra-4739622
- Sabrina Ramonov podcast (My Wife Quit Her Job, ep. 631): https://mywifequitherjob.com/episode631/ · Blotato on Trustpilot: https://jp.trustpilot.com/review/blotato.com
- God of Prompt pricing (company blog): https://godofprompt.ai/blog/god-of-prompt-vs-promptbase-money-savings/
- Vaibhav Sisinty workshop listing (unverified): https://www.digitalnest.in/?p=260900
- HypeAuditor × ManyChat DM-automation study: https://hypeauditor.com/manychat/
- SuperProfile, best Instagram DM automation tools (13–14 Oct 2026; vendor): https://superprofile.bio/blog/best-instagram-dm-automation-tools-for-creators-and-brands
- getkanal, LinkDM review (11 Oct 2026): https://getkanal.com/blog/linkdm-review-pricing-alternatives
- Repli pricing: https://repli-in.lovable.app/instagram-dm-automation
- Boei, best Instagram chatbots 2026: https://boei.help/blog/best-instagram-chatbot/
- SuperProfile "AI reels bundle" storefronts: https://superprofile.bio/vp/complete-your-order--1000--the-legend-of-hanuman-reels-bundle
- Kofluence 2025 report preview (27 Jun 2025): https://www.kofluence.com/2025-influencer-marketing-report-sneak-peek/
- Dazzlerr, influencer rates India 2026 (16 Jun 2026): https://www.dazzlerr.com/influencer-rates-india-2026/
- Upgrowth 2026 rate card (snippet only): https://upgrowth.in/influencer-marketing-pricing-india-2026/
- Lilach Bullock, Instagram pay per 1,000 views in India (2026): https://www.lilachbullock.com/instagram-pay-per-1000-views-india/
- Socialinsider, 2026 Instagram organic benchmarks (20 Feb 2026): https://socialinsider.io/social-media-benchmarks/instagram
- Flipkart Group × Meta affiliate (9 Jun 2026): https://stories.flipkart.com/announcement/flipkart-group-launches-meta-affiliate-partnerships-to-power-india-s-creator-commerce-revolution · Myntra 1M sign-ups: https://www.fonearena.com/blog/495062/myntra-instagram-affiliate-programme-1-million-sign-ups.html/amp
- Brand24 on Duolingo (updated 14 Jan 2026): https://brand24.com/blog/duolingo-social-media-strategy/
