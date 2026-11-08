# IV-AI Brahmand: channel bible

> **8 Nov 2026: Ishu is removed; IV-AI, the satellite, is the only hero ("IV-AI's log", true space stories told in the first person).** The cast, format and production sections below are history. The current plan is `scripts/SERIES-BIBLE-v2.md`; the pilot script is `scripts/ep01-parts/v6-ivai-log/REEL1.md`.

Started 26 Oct 2026. Ishan found the first plan (Chai Pe AI, AI phone how-to) too basic and asked for bigger topics. Nine niches were scored on one card (`research/niche/topics-2026-10/`, page https://claude.ai/artifact/58zv4e1tAcYfvjBL34QRsE). **Ishan's decisions (26 Oct):** build **Brahmand** now and **Bharat Darshan** as the second channel later; a **new cast** of talking characters (no human recording); **free AI voices** for Shorts now and a **Sarvam Bulbul** test for long videos (paid, approved as a test; needs his API key). Money: the "content first for 3 months" decision made for Chai Pe AI carries over unless Ishan says otherwise.

**Gate A answers (26 Oct):** episode 1 approved ("Time Travel Sach Mein Possible Hai?"); money stays content-first for 3 months; **Brahmand is cosmos only** ("never-ending cosmos and universe": space exploration such as SpaceX and ISRO missions, galaxies such as Andromeda, black holes, exoplanets, time and relativity, the future of space travel); **AI topics go to a separate new AI channel**; the first cast (Tara + Pathik, flat vector) was judged **too basic**: the look must be made elite before animation.

**27 Oct (Ishan):** cast is now **Ishu** (curious, a man, cartoon based on Ishan's photo) and **IV-AI** (the space probe from the style frame, who knows); Tara and the name Pathik are retired. **All on-screen text is English** (Roman script), even when the speech is Hindi + English. Gate: no further videos until Ishan confirms the character designs and the channel page design.

**27 Oct, later (Ishan):** the name is **IV-AI Brahmand** ("the next channel will be IV-AI something", so every channel carries the IV-AI name). **Ishu is the 3D toy**, rebuilt as a likeness from Ishan's seven photos (`cast-v3/`, photos kept local, never committed). **Captions: (a)** the spoken Hinglish in English letters, word for word. **Titles: English.** **Voice: Sarvam** (8 Bulbul v4 Flash voices tested; picks Ishu = `kabir_hi_conversational`, IV-AI = `anand_hi_documentary`, Ishan confirms by ear; `voice-test/`).

**27 Oct, answers to the v3 sheet (Ishan):** IV-AI's voice = Sarvam Anand; calendar = Part 1 on Sunday to Part 7 on Saturday, long video Saturday evening; thumbnails = A/B test both; **the channel logo is the IV-AI satellite icon** (profile picture, lockup, watermark); **Ishu v3 not approved yet: "make it look like a proper anime 3D character, sharp like the IV-AI satellite"** (tried as toon-shaded anime 3D in `cast-v4/`; **Ishan rejected it: "Change back to what it was, this look's bad". Ishu stays the v3 3D toy**; the satellite logo is in the v3 page kit).

**27 Oct, approvals (Ishan):** **Ishu approved as the 3D toy**, with a likeness pass ("not the exact face, some resemblance: hairstyle, face cut, eye cut, smile"): oval face tapering to a rounded chin, smaller almond eyes, a diagonal fringe from the part, lighter arched brows (`cast-v3/`). **Logo approved: the IV-AI satellite.** **YouTube handle @IVAIBrahmand is available** (Ishan checked); Instagram `@ivai.brahmand` not yet confirmed. **"Let's start":** Part 1 production begins (`parts/ep01-part1/`).

**4 Nov (Ishan):** Ishu should look like the single hero render he sent (realistic-looking toy, green shirt): made as a **HeyGen talking photo** lip-synced to the Sarvam voice (test done, 4 credits for 10 s). **IV-AI rebuilt in 3D** to match his gold satellite render (`cast-v3/src/ivai2.js`). See `cast-final/README.md`. YouTube setup kit: `launch/youtube-kit/`.

**4 to 5 Nov (Ishan's feedback, our proposal, waiting for his pick):** the Sarvam Kabir and Anand voices are replaced; proposed **Ishu = ElevenLabs v4 "Sunny Sahil" via HeyGen, IV-AI = Sarvam `ashok_hi_character` + `robot_voice.sh clean0` at tempo 1.12** (test A in `voice-test/round3/`). Ishu moves naturally: HeyGen motion clips from the hero render (`cast-final/motion-library/`), lip-synced once per Reel. IV-AI = his satellite render with a live face. Reels are 60 to 90 s (Reel 1 v3: 84 s); the Saturday long video is 15 to 20 min (`scripts/SERIES-PLAN.md`). Package for Ishan: `launch/WEEK1-PACKAGE.md`.

**5 Nov (Ishan):** Reels stay **60 to 90 s** but must be dense and crisp: no filler dialogue, a new fact in every line, one narrator (`scripts/ep01-parts/v5-dense/`, waiting for his approval; a 30 s cut, `v4-30s/`, was the wrong reading). The HeyGen lip-sync Ishu was rejected as fake; the visual style and the voice are open again.

**5 Nov (Ishan): the look is a faceless explainer** (no talking faces, IV-AI as the mascot only), one ElevenLabs narrator (audition in `voice-test/round4/`), music and SFX on every Reel. Style test: `parts/ep01-reel1-v5-test/`.

**5 Nov (Ishan), production standard:** BitSense quality. Reels are built on BitSense's Remotion template (`shorts/`): cinematic HeyGen clips (hands and objects, no AI faces, no text), real NASA and public-domain photos, kinetic captions and impact words, IV-AI's satellite as the sticker host (its screen-face talks, no lips), narrator **Manav** (ElevenLabs eleven_v4 via HeyGen), HeyGen catalogue music and SFX. About 40 HeyGen credits per Reel.

**7 Nov (Ishan), the look:** back to the **26 Oct style frame** (painted lit rooftop + three.js/shader cosmos, one continuous camera, grain), with **Ishu painted like Tara** (reacting, never lip-synced) and **IV-AI's satellite narrating in Manav's voice**, its screen-face talking. Replaces the BitSense-template version (`shorts/`, kept as an option). Reel 1: `parts/ep01-reel1-v7/`.

This file is the source of truth for the channel. Change it here first.

## 1. The promise
**"Brahmand ko samjho, kahani ki tarah."** The universe, the technology around you and where AI is taking us, explained in Hindi as animated stories told by two characters, accurate and sourced, 15 to 20 minutes, so a curious adult finishes the video and tells someone else.

Why this lane (research, 26 Oct): cosmos scored highest of nine (24/30); Education & Science is the best-paying ad category (median $10.22 per 1,000 views, global, AIR Media-Tech 2026); the two big Hindi space channels are host-led over stock clips (Getsetfly SCIENCE 9.86M subs, Antriksh TV 5.38M) and the faceless tail is fading AI slideshows, so **there is no Hindi Kurzgesagt**.

## 2. Name and handles
| | Choice |
|---|---|
| Name | **IV-AI Brahmand** (wordmark: IV-AI in marigold over BRAHMAND; `cast-v3/page/logo/`) |
| YouTube | `@IVAIBrahmand` (available, Ishan checked 27 Oct) |
| Instagram | `@ivai.brahmand` (unchecked) |
| Family rule | every channel is "IV-AI <name>": the IV-AI word sits over the channel name in marigold |

Handles have **not** been checked; Ishan checks before anything is printed.

## 3. Who it is for
Curious Hindi-speaking adults, 16 to 45: students, young professionals, people who watch Dhruv Rathee, Getsetfly or Kurzgesagt's English videos with subtitles. Not made for kids: set every upload "not made for kids" and keep tone, topics and characters adult (kids' videos earn a median $0.33 per 1,000 and lose comments).

## 4. Scope: the cosmos, nothing else
| Thread | Examples |
|---|---|
| **The universe** | Andromeda and the Milky Way collision, black holes, neutron stars, dark matter and dark energy, the Big Bang, the scale of everything |
| **Our neighbourhood** | the Sun, named planets and moons, asteroids and comets, "a day on every planet" |
| **Time and physics of space** | time dilation, relativity, wormholes, "what if" thought experiments |
| **Exploration** | SpaceX Starship and reusable rockets, ISRO (Chandrayaan, Aditya-L1, Gaganyaan), NASA Artemis, Voyager, the James Webb telescope, Mars missions |
| **Life and the future** | exoplanets, the search for life, living on Mars, the far future of the universe |

What wins on Hindi space channels (1,035 videos): time topics 1.31×, named planets 1.23×, quantum and "reality" 1.21× the channel median; NASA or ISRO in the title 0.79× and 0.68× (use them inside the story, not as the hook); videos under 10 minutes 0.48×. Creator study (26 Oct): confident statement titles beat questions on the small faceless channels; add a small "हिंदी" tag to thumbnails; no Hindi channel puts characters on an illustrated thumbnail.

"How tech works" leaves Brahmand except where it is space technology (rockets, satellites, GPS clocks, telescopes). AI and the future of AI go to the new AI channel.

## 5. Formats
| Format | Length | Cadence |
|---|---|---|
| **Main episode**: one big question, told as a story by the two characters, motion graphics and AI-made cosmic visuals, chapters | 15 to 20 min | 1 a week to start (craft over volume) |
| **Shorts**: one surprising fact or moment cut from the episode, characters talking | 30 to 60 s | 4 to 5 a week |
| **"Sone se pehle"** long cut: calm narration over the episode's visuals | 45 to 60 min | 1 a month, re-using assets |
| Instagram | Reels = the Shorts; carousels = "save this" fact sheets with comment-to-get | 4 to 5 Reels + 2 carousels a week |

## 6. Cast (new; designed by the team, Ishan approves)
Two characters who talk, voiced by AI, no human recording:
- **The curious one** asks what the viewer would ask, gets things wrong in a relatable way, and reacts.
- **The one who knows** explains with analogies from Indian life, admits what science does not know yet.
Adult, warm, a little funny; not childish. Flat vector style that animates well in HyperFrames and can be rendered on-model by Wan2GP from fixed PNGs. Each character gets a fixed voice (voice id, speed) and a mouth set for lip sync.

## 7. Voice
- **Ishu's voice (Ishan, 27 Oct: "Ishu Sarvam"): Sarvam Bulbul v4 Flash `kabir_hi_conversational`, pace 1.05.** Fixed for every part and the long video.
- **IV-AI's voice (Ishan, 27 Oct): Sarvam Bulbul v4 Flash `anand_hi_documentary`, pace 0.95.** Samples and scripts in `voice-test/`. Kokoro stays the free fallback.
- **Shorts and drafts (before 27 Oct):** Kokoro (free, Apache-2.0, Hindi voices, runs on CPU; rated 6/10 on 26 Oct). TTS text in Devanagari, captions in Roman Hinglish. Recipe: `productions/chai-pe-ai/demos/talking-characters/README.md`.
- **Long episodes:** test Sarvam Bulbul v4 Flash (₹1 per 1,000 characters; about ₹13 for a 15-minute script, our arithmetic). Needs `SARVAM_API_KEY` in the cloud environment settings (Ishan adds it; never pasted in chat).
- **Later, free on Ishan's PC:** stronger open voices and true lip-synced characters in Wan2GP (Chatterbox Hindi, MOSS-TTS, Veena; InfiniteTalk, MultiTalk) if his GPU can run them.
- Never clone a real person's voice.

## 8. Look
Defined by the brand kit in `brand/` (to be built): deep-space base with one warm accent, a Devanagari-capable display face, motion that is calm and precise. Visuals: our own motion graphics first (scale bars, orbits, timelines, diagrams), NASA/ESA public imagery with credit where the licence allows, AI-made cosmic scenes only as support.

## 9. Rules
- **Accuracy first.** Every claim has a source in the script's FACT CHECK (NASA, ESA, ISRO, peer-reviewed papers, university pages). Say "scientists don't know yet" when that is true.
- **No sensationalism** ("NASA is hiding aliens" framing drifts toward YouTube's borderline-content line).
- **Original work.** Our scripts, our characters, our motion graphics; never AI-image slideshows (YouTube's July 2025 inauthentic-content rule).
- **Disclosure:** photorealistic AI renders of real places or events get YouTube's altered-content label and India's 2026 synthetic-content label; cartoons with AI voices do not need it.
- Religion, politics and AI are out of scope for Brahmand (Bharat Darshan and the new AI channel have their own rules).
- Nothing goes public until Ishan says go. No paid calls beyond the approved Sarvam test.

## 10. Money
Content first for 3 months (carried over from Chai Pe AI; confirm with Ishan). Goal: YouTube Partner Program eligibility and application by about 1 Jan 2027, before the 1 Feb 2027 rise in the bar for new channels (`productions/chai-pe-ai/launch/GROWTH.md` explains the arithmetic). After that: ads (best-paying category), sponsors (Getsetfly's include Scaler, Odoo, Quillbot; estimates in the research), memberships, and a shop or books later.

## 11. What carries over from Chai Pe AI
Motion templates (`templates/reels/ai-ya-asli/`, `templates/long/kaise-kare/` patterns and its segment assembler), the talking-characters pipeline (Kokoro voices, mouth timeline), the Wan2GP engine notes, the research, and the growth arithmetic. Botu and Kulhad Dadi stay with Chai Pe AI.

## 12. Where things live
| What | Path |
|---|---|
| This bible | `productions/brahmand/CHANNEL.md` |
| Cast and brand kit | `productions/brahmand/brand/` |
| Scripts | `productions/brahmand/scripts/` |
| Plan and setup | `productions/brahmand/launch/` |
| Pilot | `productions/brahmand/pilot/` |
| Research | `research/niche/topics-2026-10/`, `research/niche/ai-channels-2026-10/` |
| Team hive | `.iv-ai/teams/2026-10-26-brahmand/` |
