# Chai Pe AI: channel bible

Started 25 Oct 2026 from Ishan's ask: "create a content channel for Instagram and YouTube, teaching AI to the mass public in a fun, easy, interactive manner." Reference he sent: instagram.com/p/De39wVMAQlT (@ai.veerse, "Two ways Claude is paying creators right now": a faceless cartoon channel made with Wan2GP + Claude, and motion-graphics videos built by Claude; caption "COMMENT below and i'll share everything!"). Read from Ishan's screenshots of slides 1 to 8; see `research/README.md` and `engine/README.md`.

This file is the source of truth for the channel. Scripts, designs and templates follow it; change it here first.

## 1. The promise
**"AI seekho, chai ke time mein."** One useful AI trick in under a minute, in plain Hinglish, with free tools on your phone. No jargon, no coding, no hype.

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
- **Faceless, mascot-led.** The host is **Botu**, a small round robot whose head is a cutting-chai glass (steam = thinking). Botu runs a chai stall and explains AI to customers. Ishan voices Botu (phone mic, quiet room); no paid TTS without asking.
- **Tone:** a friendly chai-wala bhaiya. Short sentences, one idea per line, everyday Indian examples (sabzi rates, leave applications, school homework, bijli bill, WhatsApp forwards). Light jokes, never mocking the viewer.
- **Language:** Hinglish voice (Roman script in scripts), on-screen text in simple English + Hinglish, burned-in captions always (most people watch muted).

## 5. Series (the recurring formats)
| # | Series | Format | Interactive hook | Where |
|---|---|---|---|---|
| S1 | **AI ya Asli?** | Show two images, voices or texts; one is AI. 3-second countdown, reveal, then the one clue to spot it | "Comment A ya B before the reveal" | Reel + Short + Story poll |
| S2 | **Ek Prompt, Ek Kaam** | One everyday job done with a free AI app in 30 s, screen recording + Botu | "Comment PROMPT and Botu DMs you the exact prompt" | Reel + Short |
| S3 | **Prompt Battle** | Bad prompt vs good prompt, same task, side by side | "Kaunsa jeeta? Comment 1 ya 2" | Reel + Short |
| S4 | **Scam Pakdo** | Spot an AI scam (cloned-voice call, fake video, fake KYC link) and the one family rule that stops it | "Share with the family WhatsApp group" | Reel + Short + long-form |
| S5 | **Bewakoof Sawaal Friday** | A viewer's "dumb" question answered in 40 s ("Kya AI mera phone sun raha hai?") | "Kal ka sawaal comment karo" | Reel + Short |
| C1 | **AI Crossword / Quiz carousel** | 6 to 10 slides: quiz or crossword on AI words, answers on the last slide | "Comment ANSWERS for the sheet" (the @ai.veerse comment-to-get mechanic) | IG carousel + YT Community post |
| L1 | **AI ki Pathshala** (YouTube long-form) | 8 to 12 min weekly class, chapters, one tool start to finish ("ChatGPT pehli baar, phone pe") | Pinned comment homework | YouTube |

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

## 8. Cadence (sustainable for one person)
- Instagram: 5 reels a week (Mon S1, Tue S2, Wed S3, Thu S4, Fri S5) + 2 carousels (Sat C1, Sun recap) + daily story.
- YouTube: the same 5 reels as Shorts + 1 long-form (Sunday).
- Batch: script and voice on Sunday, edit Monday to Wednesday from the templates.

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
| Profile setup kit, bios, 30-day calendar | `productions/chai-pe-ai/launch/` |
| Scripts | `productions/chai-pe-ai/scripts/` |
| Brand kit (logo, Botu, profile picture, banner, thumbnails, carousel) | `productions/chai-pe-ai/brand/` |
| Reel template | `templates/reels/ai-ya-asli/` |
| Link-in-bio playground | `productions/chai-pe-ai/playground/` |
| Production engine (Wan2GP cartoons + HyperFrames motion graphics) | `productions/chai-pe-ai/engine/` |
| Team hive | `.iv-ai/teams/2026-10-25-chai-pe-ai/` |
