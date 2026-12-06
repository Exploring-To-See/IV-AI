# Productions

Ishan's live work, so IV-AI knows what it is producing for. One row per production: where its files live, the last known stage, and the next deliverable IV-AI could run as a mission. Update a row when its stage changes. "Last known" comes from the dated source in brackets; confirm before acting on it.

## Content and brand

| Production | Lives in | Last known stage | Next deliverable for IV-AI |
|---|---|---|---|
| **Unravel Beauty Secrets**: "The Orange Hour", Brighten & Renew Vitamin C night cream reel (15 s) | Repo `Exploring-To-See/Unravel`, branch `unravel-reel-01` (brief, gates, ledger, decision log, QA reports). Web app mission `unravel-vitc-night-cream-30s`, run by the mission runner | Gate 7: rough cut v2 (540×960, 15.1 s, −14.3 LUFS) and QA report ready; one fail left, the AI-drawn label at 3.6 to 5.2 s. 65 HeyGen credits used, none since 12 Oct (14 Oct). Two reference posts Ishan sent "for Unravel" on 17 Oct wait in the learn queue (`ig-Dd7hF5HFtKr` image 6, `ig-DeJJIBFEdRL`) | Ishan's Gate 7 answers (approve v2, label fix, Gate 3 picks, end card), then Gate 8: 1080×1920 master, label tracked with real pixels, captions and `.srt`, cover, caption and hashtags. No paid calls needed |
| **BitSense Money 101**, Season 1 (101 Hinglish shorts) | Repo `Exploring-To-See/Bitsense`, branch `claude/content-creation-skills-1txz28` (house skills, LEARNINGS, HeyGen playbook). Artifacts "Introduction to BitSense", "Ep 2 Script Draft", "Ep 3 Script Draft" | Ep 1 v6 template built; Ep 2 and Ep 3 scripts drafted (10 to 12 Oct) | Ep 2 through the HeyGen playbook: voice test, hook batch, storyboard, Video Agent prompt. The newsroom-kinetic template is the chosen BitSense look |
| **IV-AI Brahmand** (renamed 27 Oct; new channel, YouTube + Instagram): a Hindi Kurzgesagt about the cosmos only, two AI-voiced talking characters (Ishu, a 3D-toy likeness of Ishan, and IV-AI the probe), no human recording | This repo, `productions/brahmand/` (CHANNEL.md), approval sheet `cast-v3/APPROVAL-SHEET.png` (anime try in `cast-v4/`, rejected), plan `plan-pdf/IV-AI-Brahmand-Week1-Plan.pdf`, voices `voice-test/` | 27 Oct: Ishan named it IV-AI Brahmand, chose the 3D-toy Ishu (rebuilt from his 7 photos as `cast-v3/`), captions (a), English titles, Sarvam voices (8 tested for about Rs 1; picks Kabir for Ishu, Anand for IV-AI). Week-1 storyboard and posting kit ready (`scripts/ep01-parts/`). Nothing public | 27 Oct, later: voices decided (Sarvam Kabir for Ishu, Sarvam Anand for IV-AI), calendar Sunday to Saturday, thumbnails A/B, logo = the IV-AI satellite; the anime restyle (`cast-v4/`) was rejected, Ishu stays the v3 3D toy. Ishan: approve Ishu and the satellite logo, check @IVAIBrahmand / @ivai.brahmand. No video production until he approves |
| **Chai Pe AI** (new channel, YouTube + Instagram): Hinglish AI how-to for everyday Indians, flagship series "AI Video Banao", Ishan's voice + Botu co-host + face cameo | This repo, `productions/chai-pe-ai/` (CHANNEL.md v2, launch kit, scripts, brand kit, engine), `research/niche/ai-channels-2026-10/`, options page https://claude.ai/artifact/HoTuNQpHFDzknyitCUksue, Playground https://claude.ai/artifact/SUTSGYc3KT6xGb67GwutE9 (both private) | v2 decided 26 Oct on research: A + B flagship, voice + Botu + cameo, content only for 3 months (monetise from month 4; goal YPP before 1 Feb 2027). 90-day plan, week-1 long scripts and long-video template in progress. Nothing public | Ishan: check handles, create accounts, GPU check (`nvidia-smi`), record week 1 (two long videos). IV-AI edits them on the `kaise-kare` template |
| **Kendu Entertainment** brand (@kendu.entertainment) | Memory; posters in earlier chats | "YOU KENDU IT" posters; Buy 1 Give 1 tee with SOKO, 100 pieces via Instagram DM (27 Sep) | Reels and posts for the tee campaign from the reel templates |
| **Hashtag Fridays** party IP (name open: Desi House, Desi Warehouse, Bolly Rot, Ufff) | Memory | Pitching an 8-event alternate-Friday run at Hashtag, Kolkata, with Reverb; budget under ₹2L per event (31 Aug) | The 2 to 3 page pitch deck, then the DJ desk, backdrop and lighting concept |

## Products

| Production | Lives in | Last known stage | Next deliverable for IV-AI |
|---|---|---|---|
| **Nightwatch** (nightwatch.in placeholder): India nightlife guide. Club nights, DJ sets, festivals and artist tours from ticket sites, venue and promoter Instagram; search, follow, book. Phase 2: featured listings, brand marketing, first-party tickets and tables, premium | This repo, `main` (merged 4 Dec, PR #1), `apps/nightwatch/` (Next.js frontend, `BACKEND.md` for the engineer), `research/nightwatch/`. Design preview https://claude.ai/artifact/DWrVbsq9o3eN9mTvdktLp2 (private). Earlier Kolkata v3 lives in ChatGPT Sites (handover zip, 25 Nov) | 4 Dec: phase-1 frontend merged to main on sample data (14 views, 8 cities, OTP sign-in, alerts, tours grid, SEO, share images, llms.txt). Ishan's picks: poster-led after-dark look, 8 metros + Goa, all nightlife music, phone OTP + WhatsApp, B2B hooks only, Next.js | 5 Dec: rebrand built by Claude in code (ChatGPT not needed): logo L1 Beams (live Watcher eye that blinks, follows, winks on Follow, spins on Book, sleeps on sold-out), Midnight #0E1430, Signal orange, ticket-stub Book, outline Follow, dashed tags; logo files in `apps/nightwatch/public/brand/`, source in `apps/nightwatch/brand/`. 6 Dec: rebuilt every view on Direction A's structure after Ishan said the rebrand was only skin-deep: swipe poster deck on Tonight, 4 tabs (Tonight, Explore, Search, Following), short Book sheet, plain lists. Merged 6 Dec (PR #3) and live at https://nightwatch-rouge.vercel.app, checked at 360 and 1440 px. Later 6 Dec (PR #4, live): Ishan found the Midnight rebrand felt AI-made, so back to the original black poster look (black, violet, gradient posters) on A's placements: Explore is wide + square poster tiles, event and artist views follow the brand book, no dashed tags or ticket notches. Later 6 Dec (PR #5): Tonight fits one screen, Explore filters one line, Search lab of 3 directions at `/lab`; Search is now the Atlas (India at night from space, fly in to parties) with Radar's clock as a time filter. Engineer builds the backend from `BACKEND.md` |

## Client builds

| Production | Lives in | Last known stage | Next deliverable for IV-AI |
|---|---|---|---|
| **HouseView** (houseview.in): website redesign, listings admin console, scraping lead generator | Artifacts "HouseView Console", "HouseView Pune" | Proposal in the Flexon format: 45 days, 4 × 25%, "quiet luxury monograph" direction (12 Oct) | Proposal and PRD pack; then build with `dev-kit` and `design-kit` |
| **Flexon Sports Hub**: pickleball tournament platform (one web app, three views) | Artifacts: proposal, public view, admin and referee view, team owner view | Proposal sent: ₹80k core + ₹20k additions, 45 days, 4 × 25%, no DUPR integration (30 Sep to 1 Oct) | Build plan once approved, starting from `champions-league-repo` and `pickleball-tournament-repo` |
| **Travel and MICE portal** (Sojourn) | Artifacts: proposal, PRD and discovery, mobile design concept, clickable prototype, walkthrough | Mobile design approval stage (22 to 23 Sep) | Build once the mobile design is approved |

## Events and sports

| Production | Lives in | Last known stage | Next deliverable for IV-AI |
|---|---|---|---|
| **Sprint Society Season 1** (Run · Rave · Repeat) with Mirage, Stadel. | Artifacts: run club proposal, execution plan, season page, bootcamp proposal | 10-run season Oct to Dec; Kendu takes 25% of net; booking prototype planned for Vercel, Razorpay later; bootcamps Nov to Jan at ₹500 to 1,000 (3 Oct) | Booking web app from `sprint-society-repo`; event reels from the templates |
| **Sprint Society** web app (AI run club) | Repo `Exploring-To-See/Sprint-Society`; coach library `rg6830303/Ishan-AI-Coach` | V1 on Vercel and Supabase; redesign onto the `ss-base` system in progress (FABLE-BRIEF) | Finish the redesign with `/council` |
| **Turf Slam**: Madora × Mavericks | Artifact "Turf Slam – Madora X Mavericks Retentions" | Retentions published (9 Oct) | Auction and match-day kit from `champions-league-repo` and `print-pipeline` |
| **1727 Champions League 2.0** auction | Repo `Exploring-To-See/Champions-League-Project` | Auction platform with admin, owner and big-screen consoles (28 Aug) | Reuse for the next auction |
| **Thirty Three Showdown** (Breathe Pickleball × Pickle Buddies) | Memory | Schedule and scoreboard sheet (3 Oct) | Scoreboard and schedule from the MPL stack |

## Done (kept for reuse)

| Production | What to reuse |
|---|---|
| Monsoon Pickle League S1 (23 Aug) | `pickleball-tournament-repo`, `print-pipeline`, mplstats scoreboard |
| Twin Strings at Hashtag (25 Sep) | Event promo assets |
