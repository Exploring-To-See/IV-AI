# IV-AI Brahmand: nightly improvement system

Ishan, 4 Nov 2026: the nightly self-improvement run now works on the IV-AI Brahmand channel. Its job is to make the content better on every platform that earns money, using every skill, workflow and video lesson IV-AI has, learning from other creators and from new Claude and AI features. Library sync and pinned-skill checks stay on as a short tail at the end of each run.

`CHANNEL.md` is the source of truth for the channel. This file explains how the channel gets better each night. Each run is logged in `docs/IMPROVEMENTS.md`, and lessons go in `LEARNINGS.md` next to this file.

## 1. What every run must produce
Each run should leave at least one real upgrade in the channel's files. A plan by itself doesn't count. Examples: a tighter hook on a Part, a sharper title and thumbnail A/B pair, a new effect recipe used in the kit, a fixed fact, a better caption pack, or a faster render step. Every upgrade needs:
- a before/after pair: frames for visuals, the old and new line for words;
- a score against the scorecard in section 3, before and after;
- the skills and lessons it used;
- anything it needs from Ishan, added to section 6 as a multiple-choice question with the recommended option first.

## 2. The desks: who improves what, with which skills
The main session orchestrates. It hires up to three specialists per run with the Agent tool, each given its role file from `plugins/team-kit/agents/` plus this section. Specialists never spawn other specialists. Every role also reads its memory file in `.iv-ai/memory/<role>.md` and `LEARNINGS.md`.

| Desk (role file) | Improves | Skills it loads | Library, templates and lessons |
|---|---|---|---|
| **Researcher / creator study** (`researcher`) | What works now: other creators' titles, hooks, pacing, thumbnails, formats, comments | `creator-study`, `reel-breakdown`, `watch`, `link-learn`, `youtube` (claude-youtube), `ig-viral`, `platform-fluency` | `research/creators/` (getsetfly, kurzgesagt_hi, cosmionspace, sleep_over_it), `research/niche/`, `creator-study-hindi-science-leaders` |
| **Scriptwriter + fact-checker** (`scriptwriter`, `fact-checker`) | Story, analogies, retention beats, cliffhangers between Parts, accuracy | `scripting-and-storyboarding`, `storytelling-and-narrative`, `educational-content-and-how-to`, `youtube`, `bitsense-scriptwriter` (Hinglish voice), `money-educator` (explain-it-simply method), `marketing-psychology` (curiosity, open loops) | `scripts/ep01-parts/FACT-CHECK.md`, `template-dialogue-skit`, `template-history-mini-doc`, `research/creators/brahmand-copy-and-avoid.md` |
| **Hook writer** (`hook-writer`) | First 2 seconds of every Part, Short and Reel; pinned-comment prompts | `viral-hooks`, `hook-library`, `ig-reel`, `viral-short-form`, `viral-youtube-shorts`, `viral-instagram-reels` | Hook library H1 to H10, `launch/ENGAGEMENT.md` prompts |
| **Designer** (`designer`) | Thumbnails (A/B), channel page, carousels, cast stills, end screens | `thumbnail-design`, `design-dna`, `canvas-design`, `theme-factory`, `ascii-to-infographic`, `diagram-design`, `impeccable`, `style-library`, `paint`, `craft-apps` | `launch/youtube-kit/`, `cast-v3/`, `brand/`, editing-styles-15, the asset sources (`asset-nasa-3d-resources`, `asset-esa-webb-hubble`, `asset-poly-haven`, `asset-threejs`, `asset-solar-system-scope`, `asset-kenney-space-kit`, `asset-black-hole-webgl`) |
| **Motion designer** (`motion-designer`) | Scene motion, transitions, three.js stage, camera, text motion (calm ease-out, no bounce on text) | `hyperframes`, `hyperframes-animation`, `hyperframes-keyframes`, `hyperframes-creative`, `gsap-core`, `gsap-timeline`, `gsap-react`, `motion-design`, `animation-vocabulary`, `emil-design-eng`, `effects-playbook`, `_jutsu` and `cast` (genjutsu) | `templates/brahmand-kit/`, `parts/ep01-part1/`, `style-frame/`, `threejs-claude-skill-package` (queued) |
| **Video editor + sound** (`video-editor`) | Cut rhythm, captions (Roman Hinglish, max 3 flashes a second), music bed and SFX, loudness, 9:16 and 16:9 masters from one scene | `hyperframes-cli`, `hyperframes-core`, `hyperframes-audio`, `media-use` (resolve only), `remotion-captions`, `music-sourcing`, `ai-music-and-sound`, `hypit` (reference to workflow; paid models ask first) | `kokoro-tts`, `rhubarb-lip-sync` (queued), `freesound-mcp` (queued), `editing-styles-15`, `cut-video-skill` (queued) |
| **Copywriter** (`copywriter`) | Titles, descriptions, chapters, captions, hashtags, pinned comments, community posts | `copywriting`, `copy-editing`, `ig-caption`, `ig-human`, `viral-captions-and-ctas`, `youtube` (seo) | `launch/youtube-kit/YOUTUBE-SETUP.md`, `scripts/ep01-parts/POSTING.md` |
| **Social strategist** (`social-strategist`) | Calendar, cross-platform packaging, Shorts-to-long bridge, playlists, engagement routine, money ladder | `content-calendar`, `instagram-reels-publishing`, `platform-fluency`, `viral-youtube-shorts`, `behind-the-scenes-and-founder`, `ad-creative` (sponsor decks later), `product-marketing` | `launch/PLAN-90.md`, `launch/GROWTH.md`, `launch/ENGAGEMENT.md`, `launch/SETUP.md`, `youtube-studio-mcp` (queued), `research/niche/ai-channels-2026-10/monetisation.md` |
| **Creative QA** (`creative-qa`) | Gate checks on every upgrade: on-model cast, English-only on-screen text, sources, render determinism, 390 px readability, loudness | `gated-production`, `review-animations` (user-only: ask Ishan), `impeccable` (page and thumbnails), `verification-before-completion` | CHANNEL.md section 9 rules |
| **Scout** (`plugins/iv-ai/agents/scout.md`) | New Claude and AI features, skills, MCP servers and tools that would make one of the desks better | `iv-ai-library`, `skill-vetting`, `master-repo-librarian` | `library/library.json`, `SKILLS.md` |

Entries marked queued haven't had their deep read yet: read the library entry before relying on one. Don't hire a desk that has nothing to do. The rotation in section 4 picks the lead desk, and the scorecard's weakest line picks the support desk.

## 3. Scorecard (score 0 to 2 on each line, before and after every upgrade)

| Asset | Lines |
|---|---|
| **Bhaag (daily Part, 90 to 120 s, Short and Reel)** | Hook lands in 2 s with picture and words together · one payoff · cliffhanger into tomorrow · captions readable at 390 px and in sync · cast on-model and lip-synced · every claim in FACT-CHECK with a source · "Poori kahani" bridge to the long video · loudness at −14 LUFS, true peak at most −1.5 dBTP |
| **Saturday long video (12 to 14 min)** | Cold open earns the click in 30 s · chapters re-timed, not concatenated · chapter titles in English · sources in the description · end screen and cards to the next episode and "Shuru yahan se" |
| **Title and thumbnail** | Confident statement in English, searchable words in the first ~40 characters · what wins in the niche (time, named planets, reality first; NASA and ISRO inside the story) · thumbnail readable at phone size (Shorts shelf 3:2, Instagram grid 3:4, Shorts player) · HINDI tag in Roman letters (27 Oct English-only rule) · A and B differ in one idea |
| **Carousel and community post** | Save-worthy fact sheet · comment-to-get keyword · English on-screen text · sources |
| **Platform package** | Right spec and safe zone per platform · caption and hashtags per platform · AI disclosure decided (SETUP 1.6) · "not made for kids" |
| **Pipeline** | One command rebuilds the asset · same frame renders twice identically · a preview at 540×960 exists before any final |

Keep a running table of scores per asset in section 5. Nightly upgrades go after the lowest line first.

## 4. Rotation (lead desk by weekday, IST)
| Night | Lead desk | Typical upgrade |
|---|---|---|
| Mon | Researcher | One creator or video-lesson study turned into techniques (titles, hooks, effects), filed in LEARNINGS and the playbooks |
| Tue | Scriptwriter + hook writer | The next unshot Part's hook, payoff and cliffhanger tightened; facts rechecked |
| Wed | Motion designer | One scene or transition upgraded in the kit, with before/after frames |
| Thu | Video editor + sound | Captions, cut rhythm or the music and SFX ledger improved on the next render |
| Fri | Designer + copywriter | Title and thumbnail A/B set for the next Part or episode; description and chapters |
| Sat | Social strategist | Platform packages for the week (YouTube long, Shorts, Reels, carousels, and any new money platform the researcher verified); engagement prompts |
| Sun | Creative QA + scout | Score the week's assets, choose next week's weakest lines, and decide what the new Claude and AI features change |

Every night, whatever the lead desk: the scout spends a short pass on new Claude and AI features and creator techniques (at most 5 new sources), and one video lesson or creator post gets studied when one is waiting.

## 5. Scores (kept by the nightly run)
| Date | Asset | Before | After | Upgrade | Desk |
|---|---|---|---|---|---|
| 6 Nov 2026 | Ep 01 Part 1: title and cover (Short + Reel) | 3/10 (statement 1, time first 1, phone size 1: title cut on the Shorts shelf, HINDI tag 0, A/B 0) | 10/10 | Cover A/B (mystery vs topic named) inside one safe box for the Shorts shelf, IG grid and Shorts player; new Short title with "time travel" at character 13; Instagram Trial Reels A/B plan (`parts/ep01-part1/cover/`, `TITLES.md`, `POSTING.md`) | Designer + copywriter, QA pass with notes |
| 6 Nov 2026 | Ep 01 long video: titles and thumbnails | 7/10 est. (statement 1, time first 2, phone size 2, HINDI 2, A/B 0: B's black-hole promise is not in the 13:41 cut) | 8/10 | Test & Compare trio of titles, pairing plan; thumbnail B flagged for a rebuild (question below) | Copywriter, QA |
| 7 Nov 2026 | Ep 01 week-1 platform package (Parts 1 to 7 + long video, YouTube Shorts, Instagram Reel, Facebook cross-post, YouTube long) | 5/8 (spec and safe zone 1: only Part 1 had a cover box; captions and hashtags 1: no Facebook copy, never checked against Instagram's 5-tag cap; AI disclosure 1: SETUP 1.6 named the retired cast, no Meta decision; not for kids 2) | 8/8 (Instagram and Facebook safe-zone values are secondary, not verified) | `launch/week-01/pack.json` + generated `PACK.md` (one command: `node productions/brahmand/launch/week-01/check-pack.mjs --write`; the checker fails on tag caps, length limits, Devanagari, missing disclosure fields and drift from POSTING.md); SETUP.md 1.5, 1.6, 2.5, 2.6 fixed; Part 7 copy fixed in the template ("tonight at 7 pm", it posts at 09:00 before the long video) | Social strategist (lead), researcher, creative QA (PASS WITH NOTES) |

## 6. Waiting for Ishan
Each item is a multiple-choice question with the recommended option first. Nothing here blocks the nightly run; the run goes on with other work.

| Since | Question | Options |
|---|---|---|
| 6 Nov | Run the Part 1 cover A/B as two Instagram Trial Reels (`parts/ep01-part1/cover/TITLES.md`)? | (a) Yes, both trials once the professional account and @ivai.brahmand are confirmed (recommended) · (b) post cover B only · (c) no test |
| 6 Nov | Which cover does the YouTube Short carry as its last frame (Shorts can't be A/B tested; see `cover/surfaces-check.png`)? | (a) A, "The party nobody came to" (recommended: matches the Short's title and hook) · (b) B, "A party for time travellers" |
| 6 Nov | Long-video thumbnail B promises a black hole, but that section (F42) moved to bonus Short B1 | (a) Rebuild B as gravity: "TIME RUNS SLOWER HERE", chip "NEAR HEAVY THINGS", Earth or planet plate, Ishu unmirrored (recommended) · (b) keep B for bonus Short B1 only · (c) put the Interstellar section back in the long cut |
| 6 Nov | Long title 2 wording | (a) "...Your Phone's Map Depends on It \| Hindi" (recommended, per F28 to F31) · (b) keep "...Your Phone Depends on It" |
| 6 Nov | Ishu is cut at the waist on Part covers (hard edge near y 1666) | (a) Leave it until a full-body cast render exists (recommended) · (b) move Ishu down, face leaves the 3:2 band · (c) bottom gradient |
| 7 Nov | Meta "AI info" label on Instagram and Facebook Reels (Meta's rule covers realistic-sounding audio; our TTS voices have no cartoon exemption) | (a) On for every Reel with Ishu's or IV-AI's voice (recommended) · (b) only if Meta prompts · (c) never |
| 7 Nov | Facebook Reels | (a) Native upload to a Facebook Page with the adapted caption in `launch/week-01/PACK.md`, AI info On, no income planned (recommended: Facebook earning is invite-only and India is not confirmed) · (b) Instagram's "Share to Facebook" toggle · (c) skip Facebook for now |
| 7 Nov | Related video before the long video is public | (a) Part 1 none, Parts 2 to 7 point to Part 1, all switch to the long video Saturday evening (recommended) · (b) upload the long video unlisted on Sunday and link it from day one · (c) none until Saturday |
| 7 Nov | Instagram handle: SETUP.md says `brahmand.hindi`, CHANNEL.md says `@ivai.brahmand` | (a) `@ivai.brahmand`, and a later run rewrites SETUP's Instagram sections and its retired-cast bios (recommended) · (b) `brahmand.hindi` · (c) another name you check first |
| 7 Nov | Instagram Reel length (Parts run about 108 to 119 s; some accounts still cap Reels at 90 s) | (a) Check the length selector in the app before Part 1; post as is if it allows 3 min (recommended) · (b) upload through Meta Business Suite or Edits if capped · (c) cut 90 s Reel versions |
| 7 Nov | Posting hours | (a) 19:00 IST daily, Part 7 at 09:00 Saturday, long video 19:00 Saturday, re-set from analytics after week 2 (recommended) · (b) another hour you choose |
| 7 Nov | Instagram and Facebook money: please open Professional Dashboard, Monetisation (and the Facebook Page's) and tell us what shows | (a) Note which of Gifts, Subscriptions, Stars, Content Monetization appear and their bars (recommended) · (b) skip until the account has followers |

## 7. Platforms that earn money
YouTube (long videos and Shorts) and Instagram (Reels and carousels) are the channel's platforms (CHANNEL.md section 5). YouTube's Partner Program rules are in `launch/GROWTH.md` section 1. Other platforms are added only after the researcher reads their current monetisation rules for creators in India from the platform's own help pages and writes the source here. Until then, they're candidates for cross-posting the same files, never assumed income.

| Platform | Format | Earns through | Verified (date, source) |
|---|---|---|---|
| YouTube | Long video, Shorts | Partner Program (ads, Shorts pool, memberships later) | GROWTH.md, YouTube Help read 25 to 26 Oct 2026 |
| Instagram | Reels, carousels | Brand deals first: branded content, partnership ads, Creator Marketplace (available in India, press Feb 2024). Gifts and Subscriptions exist but their bars are not verified from Meta. No Reels ad-revenue share for India | Secondary, 7 Nov 2026 (`.iv-ai/teams/2026-10-26-brahmand/agents/researcher/out/platform-rules-2026-11-07.md`); Ishan checks Professional Dashboard |
| Facebook | Reels (cross-post) | Content Monetization is invite-only with no published country list (India not confirmed); Stars lists India (secondary). Plan no Facebook income: reach only | Secondary, 7 Nov 2026 (same file) |
| Others (Snapchat Spotlight, Moj, ShareChat, Josh) | Shorts cross-post | To verify | Not yet |

**Packaging rules verified (6 Nov 2026):** YouTube Test & Compare tests up to 3 titles and/or thumbnails by watch time share, desktop Studio, advanced features on, not for Shorts or made-for-kids videos (support.google.com/youtube/answer/16391400). Custom Shorts thumbnails rolled out from 25 Jul 2026, Partner Program channels first, and render at roughly 3:2 on the shelf and in search (PPC Land 26 Jul 2026, Relevant Audience 31 Jul 2026); before YPP the cover goes in as the Short's last frame. Instagram's profile grid shows 3:4 (Planoly, Jan 2025). Instagram Trial Reels show to non-followers first, metrics after about 24 h, optional auto-share within 72 h (creators.instagram.com, 10 Dec 2024).

**Verified 7 Nov 2026 (YouTube Help, read in the run):** Shorts run up to 3:00; a Short over 1:00 with any Content ID claim is blocked worldwide (15424877). Up to 3 hashtags show by the title; more than 60 and all are ignored (6390658). Related video needs advanced features and a public or unlisted target (14075157). **Secondary (two dated sources):** Instagram allows 5 hashtags per post or Reel (Instagram @creators, reported by Social Samosa 19 Dec 2025, Metricool 21 Jan 2026). Meta's "AI info" label is required for photorealistic video or realistic-sounding audio (oakgen.ai, updated 4 Nov 2026). Facebook Reels have no length limit since June 2025. YouTube's Shorts series (seasons and episodes, sequential playback) began rolling out 23 Sep 2026, to Partner Program creators per TechCrunch (blog.youtube): Ep 01's seven Parts become Season 1 once the channel is in YPP; before that, a playlist in Part order.

## 8. Rules the nightly run never bends
- CHANNEL.md section 9 (accuracy first, no sensationalism, original work, disclosure) and the English-only on-screen text rule.
- No paid calls in the nightly run (Sarvam, HeyGen, ElevenLabs, image or video models): lines that need a new voice are marked "needs revoicing" for Ishan. Nothing goes public, and no posting.
- Instagram and X are never downloaded. YouTube is read with `yt-dlp` without login; a 429, a bot check or a login wall means stop and report.
- Other creators' work teaches method only. Never reuse their footage, audio, characters or scripts (`creator-study`: keep the method, not the material).
- Ishan's photos stay local and are never committed. India's national outline is never drawn.
