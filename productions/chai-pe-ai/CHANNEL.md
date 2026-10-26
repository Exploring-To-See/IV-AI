# Chai Pe AI: channel bible

Started 25 Oct 2026 from Ishan's ask: "create a content channel for Instagram and YouTube, teaching AI to the mass public in a fun, easy, interactive manner." Reference he sent: instagram.com/p/De39wVMAQlT (@ai.veerse, "Two ways Claude is paying creators right now": a faceless cartoon channel made with Wan2GP + Claude, and motion-graphics videos built by Claude; caption "COMMENT below and i'll share everything!"). Read from Ishan's screenshots of slides 1 to 8; see `research/README.md` and `engine/README.md`.

**v2, 26 Oct 2026:** rebuilt on research (`research/niche/ai-channels-2026-10/`, options page https://claude.ai/artifact/HoTuNQpHFDzknyitCUksue). Ishan's decisions: **Option A + B flagship** (Hinglish phone how-to and free masterclasses, with "AI se video banao" as the first flagship series; a cartoon story episode as a monthly test), **his voice + Botu + a face cameo on long videos**, and **content only for the first 3 months**, monetising from month 4.

This file is the source of truth for the channel. Scripts, designs and templates follow it; change it here first.

## 1. The promise
**"AI seekho, chai ke time mein."** Plain-Hinglish lessons that get a normal person using AI on their phone the same day, with free tools. No jargon, no coding, no hype, no income claims.

Why this lane (research, 25 to 26 Oct): free full courses beat their channel's median views 2.51× in India; "AI se video / cartoon kaise banaye" is the hottest Hindi AI topic (Shorts up to 16M views); phone "kaise kare" channels reach the mass public (Manish4u, 2.78M subs); none of the 21 top AI-teaching channels uses a mascot.

## 2. Name and handles
| | Choice |
|---|---|
| Name | **Chai Pe AI** |
| Instagram | `@chaipe.ai` (backups `@chaipeai`, `@chai.pe.ai`) |
| YouTube | `@ChaiPeAI` (backup `@ChaiPeAIHindi`) |
| Backup names if taken | AI Ka Adda · Robot Ki Class · AI Seekho Na |

Handle availability has **not** been checked (Instagram and YouTube sign-up need Ishan's login). Check both before printing anything.

## 3. Who it is for
Indian phone-first adults, 18 to 55, who have heard of ChatGPT but use AI for nothing yet: parents, shopkeepers, homemakers, college students, small-business owners, office staff. They live on WhatsApp and YouTube, prefer Hindi or Hinglish, and are a little scared of AI (scams, "will it take my job"). Success = they try the trick the same day and send the reel to family.

## 4. Host and voice
- **Ishan's voice leads, Botu co-hosts.** Long videos: Ishan's voice over his phone or laptop screen, a short face cameo (intro and outro, or a corner bubble), and **Botu**, the chai-glass robot, popping in to ask the "bewakoof" question a beginner would ask. Shorts and Instagram: Botu leads, Ishan voices him. 20 of 21 top channels are face-led, so the cameo hedges the unproven mascot.
- Recording: phone mic in a quiet room; no paid TTS or voice cloning without asking.
- **Tone:** a friendly chai-wala bhaiya. Short sentences, one idea per line, everyday Indian examples (sabzi rates, leave applications, school homework, bijli bill, WhatsApp forwards). Light jokes, never mocking the viewer.
- **Language:** Hinglish voice (Roman script in scripts), on-screen text in simple English + Hinglish, burned-in captions always (most people watch muted).

## 5. Series (the recurring formats)
| # | Series | Format | Why (research) | Where |
|---|---|---|---|---|
| F1 | **AI Video Banao** (flagship) | 8 to 20 min tutorials: make AI videos and cartoons free on a phone or PC, using our own Botu episodes as the live example; build-in-public Shorts ("Day 7: Botu ka cartoon") | Hottest Hindi AI topic (1.41× channel median; Shorts 16M, 4.5M, 3.0M) | YouTube long + Shorts + Reels |
| K1 | **Kaise Kare** | 6 to 12 min phone how-tos with search titles ("Gemini se photo edit kaise kare") | The mass-public lane (Manish4u 2.78M subs; "Gemini photo editing kaise kare" 1.3M views) | YouTube long + Shorts cut-downs |
| M1 | **AI Masterclass** (monthly) | 45 to 60 min free full course, phone only, chapters | Free full courses: 2.51× channel median in India | YouTube long |
| S1 | **AI ya Asli?** | Guess-the-AI Short (template `ai-ya-asli`) | Spot-the-AI accounts grow (@jeremyfindsai 504K, 3.4% engagement) | Shorts + Reels + story poll |
| S4 | **Scam Pakdo** | AI scam + the one family rule, sourced | Rare in Hindi (30 titles) yet over 2× median in more than a third | Shorts + Reels, section in long videos |
| S5 | **Bewakoof Sawaal** | A viewer question answered in 40 s | Comments feed the next video | Shorts + Reels |
| C1 | **Carousels** | Quiz, crossword and "save this" cheat sheets with comment-to-get | Carousels out-engage reels on Instagram (Socialinsider, Feb 2026) | Instagram + YT Community |
| T1 | **Botu ki Kahani** (monthly test) | One 8 to 12 min AI-animated story where an everyday character beats a problem with an AI trick | Story channels get huge views (Sabzi Story Tv 23.3M in 28 days) but carry the most policy risk: test only, keep it original | YouTube long |

Shorts mostly come **cut from the long videos**; S2 "Ek Prompt, Ek Kaam" and S3 "Prompt Battle" from v1 live on as Shorts cut-downs of K1 videos.

## 6. Interaction system
- **Comment-to-get:** each S2 and C1 post names one keyword. Replies are sent by hand at first; switch to an automation tool only after Ishan picks one (some are paid: ask first).
- **Story every day:** poll or quiz sticker re-using the day's reel ("AI ya Asli?").
- **Link in bio:** the *Chai Pe AI Playground* page (AI-or-Real quiz + prompt builder), built in this repo (`playground/`).
- **Pinned comment** on every YouTube video with that day's challenge; heart and reply to the first 30 comments within an hour of posting.

## 7. Look
| Token | Value | Use |
|---|---|---|
| Paper | `#FFF4E0` | backgrounds |
| Chai | `#6B4226` | text, Botu's body |
| Masala | `#FF7A1A` | accent, highlights, CTA |
| Ink | `#1E1A17` | headings |
| Sahi (correct / real) | `#21A366` | answers, "Asli" |
| AI (fake / wrong) | `#E5484D` | "AI", warnings |
| Steam | `#FFFFFF` at 80% | Botu's steam, sparkles |

Type: **Baloo 2** (headlines, has Devanagari) and **Inter** (body, captions), both free Google Fonts. Captions: Baloo 2 ExtraBold, white with a 6 px Ink stroke, key word in Masala. Motion: calm ease-out, no bounce on text (house rule); Botu himself may land with one damped bounce.

## 8. Cadence (long videos first: they pay; Shorts grow)
- **YouTube:** 2 long videos a week (Tue F1 or K1, Fri K1 or F1) + 1 masterclass a month (last Sunday) + 1 Botu ki Kahani test a month; 5 Shorts a week, cut from the long videos.
- **Instagram:** the same 5 Shorts as Reels + 2 carousels a week + a daily story poll.
- **Batch:** script Sunday, record Monday, edit Tuesday to Thursday from the templates.
- Title kit from the data: "FREE", "in N minutes", "... kaise kare", the year, one number. No emoji or pipe-stuffing.

## 8a. Money plan (Ishan: content first, monetise from month 4)
- **Months 1 to 3 (to late Jan 2027): content only.** No paid offers. Do set up what costs nothing and helps later: a channel email for sponsors, a public "free resources" link (Playground), comment-to-get by hand.
- **Goal for the window:** YouTube Partner Program entry before **1 Feb 2027**, when the bar for new channels rises from 4,000 to 8,000 watch hours (1,000 subs either way; YouTube Help 12843009). It is a stretch for a new channel, and the reason long videos come first.
- **Month 4 on, in order:** memberships and Super Thanks (500-sub tier), affiliate links for tools we actually use (HeyGen 35% for 3 months, ElevenLabs up to 22% for 12 months; check terms then), AI-tool and Google Gemini sponsors, a paid live workshop behind the masterclass, then the motion-graphics service. Ads are the bonus.
- Never sell or show income claims. Label every sponsor and affiliate.

## 9. Production engine (the reference post's two paths, applied)
- **Path 1, cartoon scenes:** Botu mini-scenes rendered free on Ishan's PC with Wan2GP (image-to-video from the Botu pose PNGs), prompts written by Claude a week at a time, batch rendered overnight. Needs a capable GPU; see `engine/wan2gp/SETUP-WINDOWS.md`.
- **Path 2, motion graphics:** the body of every reel built from HyperFrames templates in Claude Code.
- The post's income figures are unverified creator claims; we never repeat them. See `engine/README.md` for what was checked.

## 10. Rules
- **No invented facts or stats.** Every tool step is checked on a real phone the week it is posted (apps change); every scam claim cites a real source (police, CERT-In, RBI or a named news report) in the caption.
- Free tools first (ChatGPT free tier, Gemini, Meta AI in WhatsApp, Google Lens, Microsoft Copilot). Say "free tier" only after checking.
- Never ask viewers to share OTPs, IDs or personal photos with an AI; never show real people's faces in "AI ya Asli?" without rights (use our own photos or licensed or public-domain ones).
- Health, money and legal topics: general awareness only, "doctor / bank se confirm karo" on screen.
- Nothing goes public (accounts, posts) until Ishan says go.

## 11. Where things live
| What | Path |
|---|---|
| This bible | `productions/chai-pe-ai/CHANNEL.md` |
| Profile setup kit, bios, 90-day plan (v2), 30-day calendar (v1) | `productions/chai-pe-ai/launch/` |
| Scripts | `productions/chai-pe-ai/scripts/` |
| Brand kit (logo, Botu, profile picture, banner, thumbnails, carousel) | `productions/chai-pe-ai/brand/` |
| Templates | `templates/reels/ai-ya-asli/` (Shorts game), `templates/long/kaise-kare/` (long-video tutorial frame, v2) |
| Link-in-bio playground | `productions/chai-pe-ai/playground/` |
| Production engine (Wan2GP cartoons + HyperFrames motion graphics) | `productions/chai-pe-ai/engine/` |
| Research and options | `research/niche/ai-channels-2026-10/`, `productions/chai-pe-ai/research/options/` |
| Team hives | `.iv-ai/teams/2026-10-25-chai-pe-ai/`, `.iv-ai/teams/2026-10-25-ai-channel-research/`, `.iv-ai/teams/2026-10-26-chai-pe-ai-v2/` |
