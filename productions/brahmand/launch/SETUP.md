# Brahmand: account setup (YouTube + Instagram)

> **Superseded for YouTube (4 Nov 2026):** use `youtube-kit/YOUTUBE-SETUP.md` (name IV-AI Brahmand, handle @IVAIBrahmand, satellite logo, cast Ishu and IV-AI, daily parts). This file is the 26 Oct record (old cast and plan).

For Ishan, on the phone, with a laptop browser only where a step says so. Do it in one sitting the evening before Week 1 of `PLAN-90.md` (Day 0). **Nothing goes public until you say go** (CHANNEL.md section 9).

Written 26 Oct 2026 by the social strategist (team `2026-10-26-brahmand`), adapted from `productions/chai-pe-ai/launch/SETUP.md`. Source of truth for name, promise, pillars and rules: `../CHANNEL.md`. Brand files: `../brand/` (`BRAND.md`). Cast: Tara (the curious one) and Pathik (the one who knows), `../brand/cast/README.md`.

Anything marked **(check in app)** is a platform setting, label or limit that may have been renamed or moved since 26 Oct 2026. If the app looks different, follow the app.

---

## 0. Before you start (10 minutes)

1. **One channel email** for both accounts, not your personal inbox (a new Gmail works). Brand mail goes there later.
2. **Files on the phone.** WhatsApp these to yourself as *documents* (not photos, so they are not compressed):
   - `brand/profile-picture.png` (1080 x 1080, Pathik's head in a Marigold ring)
   - `brand/youtube-banner.png` (2560 x 1440; text sits inside the 1546 x 423 safe area, `brand/youtube-banner-safe-area-guide.png` shows it; do not upload the guide)
   - `brand/youtube-watermark.png` (150 x 150, used from a laptop browser)
   - `brand/templates/carousel-example-cover.png` (to test the Instagram grid crop)
3. **Check the handles first** (not checked yet, CHANNEL.md section 2). Search them in each app. Use the same name on both if you can.

| | First choice | Backup 1 | Backup 2 |
|---|---|---|---|
| YouTube handle | `@BrahmandHindi` | `@Brahmand.Kahani` | `@AntrikshKiKahani` |
| Instagram username | `brahmand.hindi` | `brahmand.kahani` | `antriksh.ki.kahani` |
| Channel name (both) | Brahmand | Antriksh Ki Kahani | Brahmand Explained |

YouTube handles are 3 to 30 characters and may use letters, numbers, underscores, hyphens and periods (YouTube Help 11585688, via search 26 Oct). If the first name is taken on both platforms, stop and pick from the backups in CHANNEL.md section 2 **before** anything with a handle is printed: the banner and the carousel footer show it (`brand/src/build.mjs` rebuilds them).

YouTube lets you change the channel name and the handle **twice within 14 days** (YouTube Help 2657964, read 26 Oct). Get them right on Day 0.

---

## 1. YouTube (about 30 minutes)

### 1.1 Create and verify
1. YouTube app, signed in with the channel email: profile picture, **Create a channel** (check in app). Name `Brahmand`, handle `@BrahmandHindi` (or the backup).
2. **Verify:** phone browser, `youtube.com/verify`, phone number, code (check in app). Without it you cannot upload custom thumbnails, and every episode needs one (`brand/templates/thumbnail.html`).
3. **2-Step Verification** on the channel's Google account now. YPP needs it later (`GROWTH.md` 1).

### 1.2 Picture, banner, description, links
YouTube app, **Your channel**, pencil (**Edit channel**, check in app):
- **Profile picture:** `brand/profile-picture.png`.
- **Banner:** `brand/youtube-banner.png`. Use the preview to check nothing important is cut on phone and TV.
- **Description** (977 characters, under the 1,000 limit; counted with a script on 26 Oct, limit as used in the Chai Pe AI kit, check in app):

```
Brahmand: Brahmand ko samjho, kahani ki tarah.

Space, technology aur AI ki sabse badi baatein, Hindi mein, animated kahaniyon ki tarah. Tara woh sawaal poochti hai jo aap poochna chahte ho. Pathik, ek purana space probe, desi misaalon se samjhata hai, aur jahan science ko abhi nahi pata, wahan seedha yahi bolta hai.

Har Wednesday ek nayi kahani (15 se 20 minute):
- Antariksh: time, planets, Brahmand ka scale, quantum
- Tech andar se: UPI, GPS, battery, satellite calling kaise kaam karte hain
- AI aur kal: AI kaise sochta hai, aage kya badlega
Har mahine ek "Sone se Pehle": lambi, shaant kahani. Shorts mein: ek minute ka Brahmand.

Har fact ka source video ke description mein. Galti dikhe toh comment karo, hum sudhaarenge.

Space in Hindi, universe explained in Hindi, science in Hindi ya technology explained in Hindi dhoondh rahe ho? Sahi jagah aaye ho.

Tara aur Pathik ki awaazein AI (text-to-speech) se banti hain. Research, script aur animation hamari team ki.
```
Why it reads this way: the promise first (CHANNEL.md section 1), the cast in one line each (their sheets), the three pillars as the viewer would search them, the accuracy rule as a public promise, and the search phrases inside a normal sentence (claude-youtube `seo`: keywords early and natural, no keyword dump). The last line is a voluntary, honest note that the voices are synthetic; YouTube does not require it for cartoon characters (section 1.6), but it protects trust and shows the human work.

- **Links:** 1. `Instagram` → `instagram.com/brahmand.hindi`. No other link until something exists that you have approved to be public.
- **Contact email:** the channel email.

### 1.3 YouTube Studio settings (phone or laptop browser at `studio.youtube.com`, "Desktop site" in Chrome's menu)

| Where (Studio, check in app) | Setting | Set to |
|---|---|---|
| Settings, Channel, Basic info | Country | India |
| Settings, Channel, Basic info | **Keywords** | the list below |
| Settings, Channel, Advanced settings | **Audience** | **"No, set this channel as not made for kids"** (CHANNEL.md section 3). Animated characters are one of the signs YouTube reads as child-directed, and "animated content that appeals to everyone" is not made for kids automatically (`research/niche/ai-channels-2026-10/monetisation.md` 1.4). Our scripts, topics and cast are written for adults 16 to 45, so the honest answer is No. Made-for-kids would also switch off comments, end screens, cards, save-to-playlist and memberships |
| Settings, Upload defaults, Basic info | Description template | the per-video template in 1.5 |
| Settings, Upload defaults, Advanced settings | Category | **Science & Technology** (Education also fits; the category is a label, not a pay rate) |
| Settings, Upload defaults, Advanced settings | Video language, title and description language | **Hindi** (if a "Hindi (Latin script)" option exists, use it for titles, check in app) |
| Settings, Upload defaults, Advanced settings | Comments | On, "Hold potentially inappropriate comments for review" |
| Settings, Upload defaults, Advanced settings | Licence | Standard YouTube Licence; embedding on |
| Settings, Upload defaults | Made for kids | No |
| Settings, Community | Blocked words | `whatsapp me`, `earn daily`, `guaranteed return`, `telegram`, `dm for paid`, `crypto signal` (spam phrases only; never block science words like "alien" or "UFO", people ask real questions with them) |
| Customization, Branding | Video watermark | `brand/youtube-watermark.png`, entire video |
| Customization, Layout | Channel trailer (not subscribed) | Ep 01 (Week 1) until a better-retaining episode exists; then the episode with the highest average view duration (`GROWTH.md` scorecard) |
| Customization, Layout | Featured video (subscribers) | the newest episode |
| Content, Playlists | the six playlists in 1.4 | |

**Channel keywords** (paste as one line; Studio quotes multi-word phrases itself, check in app; 377 characters):
```
Brahmand, space in Hindi, universe in Hindi, science in Hindi, antariksh, brahmand kitna bada hai, time travel Hindi, planets in Hindi, solar system Hindi, quantum physics Hindi, Voyager 1 Hindi, how it works Hindi, technology explained Hindi, UPI kaise kaam karta hai, GPS kaise kaam karta hai, AI explained Hindi, ChatGPT kaise kaam karta hai, science animation Hindi, vigyan
```
No competitor names (Kurzgesagt, Getsetfly) in keywords, tags or titles: that is misleading metadata. The topic words follow what wins on Hindi space channels (time 1.31×, named planets 1.23×, quantum and "reality" 1.21×; science-tech.md); NASA and ISRO stay out of the keywords because those titles score 0.79× and 0.68×.

### 1.4 Playlists (by pillar, plus a start-here path)

| # | Playlist name | What goes in | Order |
|---|---|---|---|
| 1 | `Shuru yahan se: Brahmand ki pehli 5 kahaniyan` | The five episodes that hold viewers longest | By average view duration, re-sorted at each monthly scorecard; until Week 5: Ep 01 Time travel, Ep 02 Suraj, Ep 03 Voyager, Ep 04 UPI |
| 2 | `Antariksh: Space aur Universe Hindi mein` | Cosmos episodes (about 60%) | Newest first |
| 3 | `Tech Andar Se: Kaise Kaam Karta Hai (Hindi)` | How-tech-works episodes (about 25%) | Newest first |
| 4 | `AI aur Kal: AI Kaise Sochta Hai, Kya Badlega` | AI and the future (about 15%) | Newest first |
| 5 | `Sone se Pehle: Lambi, Shaant Kahaniyan (Sleep)` | The monthly 45 to 60 minute cuts | Oldest first |
| 6 | `Brahmand Shorts: 1 Minute Mein` | Every Short, so a Short-viewer can binge | Newest first |

Names put the searchable phrase first (claude-youtube `seo`: mobile cuts titles at about 40 to 50 characters). An episode can sit in its pillar playlist and in "Shuru yahan se" at the same time.

### 1.5 Every upload, every time

**Episodes (16:9, 15 to 20 min):**
- Title from the script (its title kit), searchable question first, under 100 characters (YouTube's hard limit; claude-youtube `seo`), no emoji, no `|` pipes. Optional ` (Hindi)` at the end, as small faceless Hindi channels do (Ep 01 script, section 1).
- Thumbnail from `brand/templates/thumbnail.html` (big question in 2 lines, one cosmic visual, one character face). Check it at 168 x 94 before uploading. Never a thumbnail promising something the video does not show.
- Description template (Upload defaults): first two lines = the episode's question and promise; then **chapters starting at 0:00** (at least 3, each at least 10 s, or YouTube ignores them all; claude-youtube `seo`); then **"Sources"**: every link from the script's FACT CHECK; then the image credits (`NASA/JPL-Caltech`, `ESA/...` exactly as each item page asks); then the fixed footer:
  ```
  Tara aur Pathik kaalpanik kirdaar hain; unki awaazein AI (text-to-speech) se. Research, script, fact-check aur animation hamari team ki.
  Galti dikhe toh comment karo, source ke saath. Hum pinned comment mein sudhaarenge.
  #Brahmand #ScienceInHindi #SpaceInHindi
  ```
  (3 hashtags. YouTube shows "up to three hashtags that are considered most engaging" by the title, and if a video has more than 60 hashtags it ignores every one of them: YouTube Help 6390658, read 7 Nov 2026. The earlier "more than 15" here was wrong.)
- **Subtitles:** upload the Hindi (Devanagari) track made from the TTS text, so search can read every word. Burned-in Roman Hinglish captions stay on Shorts only.
- **End screen** (last 20 s): next episode in the same playlist + "Shuru yahan se" playlist + subscribe. Until the next episode is public, the video element is "Best for viewer" (switch it to the next episode the day it goes up). No link element before YPP. Keep the outro's own text, faces and captions out of the right half, where the elements sit. **Cards** where another episode's topic comes up (each script names its card moments): at most 5, none in the last 20 s (card teasers are hidden during the end screen), only to public videos or playlists; a card whose target is not public yet waits in the pack as planned. Ep 01's are in `week-01/pack.json` (`long.end_screen`, `long.cards`), checked by `check-pack.mjs` (YouTube Help 6388789 and 6140493, read 22 Nov 2026).
- **Pinned comment** from the script (a question plus "galti dikhe toh batao").
- **Made for kids:** No.
- **Altered or synthetic content** and AI: see 1.6.

**Shorts (true 9:16, 30 to 60 s):**
- Upload the clean 1080 x 1920 export, never a file downloaded back from Instagram, never 16:9 with bars (vyral `viral-youtube-shorts`: a letterboxed file is classed as long-form and never enters the Shorts feed).
- Title: the hook in 4 to 7 words, keyword first (claude-youtube `shorts`: 20 to 40 characters). Description: one line + source link + `#Shorts #Brahmand` + one topic tag.
- **Related video:** the episode it was cut from (`PLAN-90.md` names it for every Short). The last beat says and shows "Poori kahani: [episode title]", not "subscribe" (vyral: the long-form callout is the CTA that matters; a subscribe ask costs the loop).
- Pinned comment: the source and the episode link.
- Original audio only (no licensed music): no music split on Shorts revenue later, and it suits a small channel (vyral `shorts-monetization`, `shorts-anti-patterns`).

### 1.6 AI disclosure: when to tick "altered or synthetic content"

YouTube asks on every upload (check in app). Rule from YouTube Help 14328491 (read 25 Oct, `monetisation.md` 1.3): disclose when content **seems realistic** and shows a real person saying or doing something they didn't, alters footage of a real place or event, or shows a realistic scene that didn't happen. Animated content and AI help with scripts, captions and thumbnails need no disclosure, and "Disclosing AI content alone won't limit a video's audience or impact its eligibility to earn money."

| What is in the upload | YouTube "altered or synthetic": | India SGI declaration (IT Rules 2026, if asked) | On screen |
|---|---|---|---|
| Ishu (3D toy cartoon) and IV-AI (cartoon satellite probe) with their Sarvam voices (Kokoro as fallback); our motion graphics; NASA/ESA real images | **No** | No (not indistinguishable from real) | Image credits only |
| A flat-vector AI illustration (the script's [AI] tag: "always flat vector, never photoreal") | **No** | No | the word "illustration" on the frame, as the script specifies |
| **Any photorealistic AI render** of a real place, object or event (a realistic "Mars surface", a realistic "Voyager in space") | **Yes** | **Yes** | "AI illustration" chip on every such shot |
| A real person's likeness or voice (an AI Einstein, Hawking or a real scientist speaking) | **Never make it.** Quote them in IV-AI's voice with the source | | |

**Instagram and Facebook "AI info" label (decided 7 Nov 2026, social strategist; Ishan confirms):** **On for every Reel with Ishu's or IV-AI's voice, on Instagram and on the Facebook cross-post.** Meta asks creators to label "photorealistic video or realistic-sounding audio that was digitally created or altered". The video test is No (a 3D toy cartoon is not photorealistic), but the audio test is separate: a natural Sarvam or Kokoro voice is realistic-sounding synthetic speech, and Meta gives no cartoon exemption, so we label rather than guess. Carousels of our own graphics need no label (Meta: "does not apply to images"). Source: researcher, `.iv-ai/teams/2026-10-26-brahmand/agents/researcher/out/platform-rules-2026-11-07.md` rows 4a and 4b (secondary: Meta's own pages did not load; check in app). The per-post ticks for week 1 are in `week-01/PACK.md`.

| Platform | Setting | Set to |
|---|---|---|
| YouTube (Shorts and long) | Altered or synthetic content | No (as the table above) |
| Instagram Reel | AI info label | On |
| Facebook Reel (cross-post) | AI info label | On |
| Any platform asking for India's SGI declaration | Synthetically generated? | No (not indistinguishable from a real person or event) |

Our scripts are written to stay in the first two rows. If an editor adds a photoreal render, the uploader must tick Yes for that video; consistent failure to disclose can lead to removal or YPP suspension (`monetisation.md` 1.3). YouTube may add its own label for AI audio in the description; that is fine.

---

## 2. Instagram (about 20 minutes)

### 2.1 Create, switch to Creator
1. Instagram, account switcher, **Add Instagram account**, **Create new account** (check in app). Username `brahmand.hindi`. New password; two-factor on (2.4).
2. Settings and activity, **Account type and tools**, **Switch to professional account**, **Creator** (Creator accounts get the wider music library; we use original audio anyway). Category: **Science, Technology & Engineering** or **Education**, whichever the app offers; display category on profile: on (check in app).

### 2.2 Edit profile

| Field | What to type |
|---|---|
| Name | `Brahmand \| Science Hindi mein` (29 characters; the name field is searchable and is commonly limited to 30, check in app) |
| Username | `brahmand.hindi` |
| Bio | Option A or B below |
| Links | `Poori kahani YouTube pe` → `youtube.com/@BrahmandHindi` |
| Profile picture | `brand/profile-picture.png` |

**Bio A (recommended, promise first).** 145 characters (146 if the emoji counts as two; the limit is 150, commonly cited, check in app):
```
Brahmand ko samjho, kahani ki tarah 🌌
Tara poochti hai, Pathik batata hai
Space, tech aur AI, Hindi mein, sourced
Nayi kahani har Wed, YouTube pe
```
**Bio B (question first).** 141 characters (142 with the emoji as two):
```
Time travel possible hai? Suraj gayab ho jaye to?
Aise sawaal, sourced jawab, Hindi mein 🌌
Space · Tech · AI
Poori kahani YouTube pe, har Wed
```
Counted with a script on 26 Oct. If the app says too long, delete the emoji first. Why A: line 1 is the channel promise, the only line most visitors read; line 2 introduces the cast, who are the brand; line 3 says the accuracy rule in one word. B leads with the two strongest early topics (Ep 01 and Ep 02) and suits a visitor arriving from a Reel. If the episode day moves (`PLAN-90.md`), change "Wed".

### 2.3 Highlights (4)
Post one story each on Day 0 (a frame from Ep 01 or the pilot Short with a text sticker), then save it as a highlight. Covers: crop `brand/profile-picture.png` or ask the designer for four 1080 x 1920 covers on Night with one Marigold icon each (not built yet; a request in the REPORT).

| Highlight | Day-0 story text |
|---|---|
| Shuru | "Namaste! Main Tara, yeh Pathik. Hum Brahmand ko kahani ki tarah samjhaate hain. Har Wednesday YouTube pe." |
| Antariksh | "Time, planets, Brahmand ka scale. Har Reel yahan." |
| Tech + AI | "UPI, GPS, battery, AI: andar se kaise chalte hain." |
| Sawaal | "Aapka sawaal, agla episode. Question box mein likho." |

### 2.4 Settings (one pass; names may differ, check in app)

| Setting | Set to | Why |
|---|---|---|
| Two-factor authentication | On | |
| Account privacy | Public, **on launch day only** | Reels must reach non-followers; this is the moment it goes public |
| Message controls | Allow message requests from people you don't follow | Comment-to-get DMs (`ENGAGEMENT.md`) |
| Hidden Words | Hide offensive comments; custom words as the YouTube blocked list | Spam, not science words |
| Comments | Everyone | Every post asks a question |
| Sharing and reuse | Reels and posts to stories: On | Story reshares |
| Upload at highest quality | On | |
| Archive stories | On | Highlights come from the archive |
| Notifications | Comments and message requests on; likes off | First-hour replies |
| **"AI creator" account label** (optional, May 2026) | Leave off at launch; your call | Meta says it "will not impact" distribution; its effect on monetisation is unknown (`monetisation.md` 3). The per-post label below already tells viewers |

### 2.5 Every post
- **Reel:** the same clean 9:16 file as the Short. Cover chosen before posting, title in the middle 1080 x 1440 (the grid crops reels to 3:4). Caption from the script + one hashtag set (2.6). **"AI info" label: On for every Reel with Ishu's or IV-AI's voice** (section 1.6, decided 7 Nov 2026). Meta "may require an AI label when content has photorealistic video or realistic-sounding audio" (`monetisation.md` 3); a TTS voice is realistic-sounding synthetic audio, so we label rather than guess. Also share to Facebook: off; if Ishan says yes to Facebook, the Reel goes to the Page as its own upload with the adapted caption in `week-01/PACK.md` (AI info On there too).
- **Carousel:** 1080 x 1350 from `brand/templates/carousel.html` (a source box on every fact slide). Caption ends with the comment keyword (`ENGAGEMENT.md`) and a hashtag set. No AI label needed for our own graphics.
- After posting: pin the first comment (the source link line), then the first-hour routine (`ENGAGEMENT.md` 2).

### 2.6 Hashtags (Instagram allows at most 5 per post or Reel: announced by Instagram on 19 Dec 2025, rolling out gradually; Social Samosa and Metricool, secondary; check in app)
One set per post, on its own line at the end, never two sets. Hashtags label the topic; the caption's words do more for search.

| Pillar | Set (5) |
|---|---|
| Cosmos | `#Brahmand #SpaceInHindi #Antariksh #ScienceInHindi #Universe` |
| How tech works | `#Brahmand #TechInHindi #HowItWorks #ScienceInHindi #TechExplained` |
| AI and the future | `#Brahmand #AIHindi #AIExplained #ScienceInHindi #FutureTech` |
| Sone se Pehle / recap | `#Brahmand #SpaceInHindi #SleepStory #ScienceInHindi #Antariksh` |

A topic tag (`#Voyager1`, `#TimeTravel`, `#UPI`) may replace the last tag. Before first use, search each tag (Tags tab): drop it if the posts under it are off-topic, spam, or Instagram shows a restriction notice. None of these tags was checked for volume or reach.

---

## 3. First nine Instagram posts (by Thu 12 Nov if go = Mon 2 Nov)
Week 1 of `PLAN-90.md` posts four Reels and two carousels, Mon 9 Nov adds the flex Reel, and Thu 12 Nov's Reel and carousel make nine. Covers alternate the template's Night cover with a Marigold-accent cover so the grid reads as one system (BRAND.md section 7 wins if it sets a different rule). Pin three on Thu 12 Nov: the pilot GPS Reel (the channel in one minute), the "Samay ke sach" carousel (saves), and the best-performing Ep 02 Reel. Revisit pins at each Sunday scorecard.

## 4. Launch-day checklist
- [ ] Handles checked on both apps; same name on both; banner and carousel footer rebuilt if a backup handle is used
- [ ] YouTube: verified, 2-Step Verification on, not made for kids, upload defaults, keywords, six playlists, watermark, trailer = Ep 01
- [ ] YouTube: **advanced features on** (Studio, Settings, Channel, Feature eligibility; phone verification, or channel history or ID, check in app). Needed for every Short's **Related video** link (the target must be public or unlisted; YouTube Help 14075157, read 7 Nov 2026) and for Test & Compare
- [ ] Instagram: Creator account, bio A or B, two-factor on, four highlights, Hidden Words
- [ ] **Buffer in hand** (`PLAN-90.md` "Go gate"): Ep 01 and Ep 02 final renders watched end to end; Week 1's four Shorts and two carousels final; Ep 03 script fact-checked
- [ ] You said go
