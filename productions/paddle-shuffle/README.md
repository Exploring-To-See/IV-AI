# Paddle Shuffle explainer reel

A 9:16 rules explainer (about 90 s, two versions) for Paddle Shuffle, Sunday 20 Dec 2026 at Breathe Pickleball, Kolkata (Breathe Pickleball × Kendu Entertainment). Run under `gated-production`.

| Path | What |
|---|---|
| `brief-rulebook-review-edition.pdf` | The brief: player rulebook, organiser review edition. Scripts use pp.1–4 only; p.5 rulings are unconfirmed |
| `brand/` | Logos cut from the poster with real pixels (`paddle-shuffle-logo-poster.png`, `breathe-logo-poster.png`, `kendu-logo-poster.png`); Rubik and Barlow Condensed (OFL). The rulebook's own logo files are not used |
| `assets/` | Made from scratch in the poster's painted style: `gen/` raw HeyGen images, `plates/` 1080×1920 (empty court, three-court aerial, sunset promenade, walk-on and coin-toss keyframes), `sprites/` keyed players and props, `avatars/` face chips |
| `plates/` | `poster-9x16-expanded.png` (Adobe generative expand of the poster to 9:16), 1080×1920 and blurred plates, sky band, skyline strip |
| `references/` | `poster-design-source.png` (the design source, Ishan 2 Dec); contact sheets of Ishan's three reference reels (rallysesh + Dinks & Drinks flat courts; Dinks & Drinks rally-scoring cards; EngineeringBit3s 3D gym) |
| `options/STORYBOARDS.md` | Gate 3 + 4: the first three directions and the shared voiceover (the options page holds the final A Broadcast Board, B Poster Comes Alive, C Animated Film) |
| `options/frames/` | Style-frame sources (`style-a.html`, `style-b.html`, `style-c.html` three.js); `?beat=N` renders a still |
| `options/stills/`, `options/board-style-*.png` | 540×960 stills and one board per direction |
| `build/` | **Board version (Mix A + C, v2):** `src/make.py` builds `index.html` (HyperFrames) from `vo/vo.json` and `src/template.html`; `clips/` HeyGen film shots; `vo/` voice clips. Review files in `build/review/` (540×960 preview, `.srt`, cover); the 1080×1920 master is rebuilt by rendering, not committed |
| `build-drone/` | **Drone version:** one continuous overhead world (`src/make.py` choreography + `src/template.html`), 18 painted top-down players (`assets/topdown/`), 4× upscaled aerial, HeyGen drone-descent opening, same voice. Review files in `build-drone/review/` |

Options page (private artifact): https://claude.ai/artifact/2Hsa3FC5Z1Bx4BiEFHocAv

## Decisions

| Date | Decision | Why | Who |
|---|---|---|---|
| 2 Dec 2026 | Brief = rulebook review edition; scripts use pp.1–4 only, nothing from the p.5 "to confirm" list | No invented or unconfirmed facts | IV-AI |
| 2 Dec 2026 | Three directions from Ishan's three references: A Court Map (recommended), B Rule Cards, C 3D Arena | One per reference style | IV-AI |
| 2 Dec 2026 | The rulebook theme is for the text only; each direction takes its look from its reference reel (frames redone) | Ishan's correction | Ishan |
| 2 Dec 2026 | Design follows the tournament poster (sunset, palms, navy court with lime kitchen, cream outlined type, poster logos) | Ishan sent the poster: "for design use this tournament poster style and logo" | Ishan |
| 2 Dec 2026 | Prize line on hold: poster says ₹15,000 pool, rulebook ₹13,200 cash | Sources disagree; no invented figure | IV-AI, asking Ishan |
| 2 Dec 2026 | Rebuild every asset from scratch: the first frames looked basic. Painted plates, players, props and keyframes generated in the poster's style; directions now A Broadcast Board (recommended), B Poster Comes Alive, C Animated Film | Ishan: "Recreate assets from scratch, looks unprofessional and basic" | Ishan |
| 2 Dec 2026 | Video says ₹15,000 prize pool only, no per-place split | Ishan's answer | Ishan |
| 2 Dec 2026 | Voice: HeyGen AI voice, English, one test line first | Ishan's answer | Ishan |
| 2 Dec 2026 | Build Mix A + C: film shots (hook, walk-on, toss, prize) + broadcast-board scenes for the rules | Ishan's pick | Ishan |
| 2 Dec 2026 | Voice: HeyGen Reyansh (Dynamic & Punchy, en-IN), 13 clips, one per beat | Energetic sports read; test line checked first | IV-AI |
| 2 Dec 2026 | Preview is voice-only: no music until a licensed bed is chosen (music-sourcing rule 3) | HeyGen catalogue licence outside HeyGen not confirmed | IV-AI, asking Ishan |
| 2 Dec 2026 | Polish pass from two skill-led reviews (art direction: impeccable, frontend-design, design-dna, hyperframes-creative, effects-playbook; motion: hyperframes-animation, review-animations, emil-design-eng, motion-design): transitions, no overshoot, sunset backdrop, poster box system, type roles, queue strip, streak and seed recomposed | Ishan: "use all design skills to make it look perfect" | Ishan |
| 2 Dec 2026 | Second version: drone top view, players walk on and off court and through the queue, round tracker Round 1 → Round 2 → Final; same voice and script | Ishan: "drone top view of players moving in and out and different rounds to final" | Ishan |
| 2 Dec 2026 | HyperFrames and paid credits approved for this production | Ishan: "u can use hyperframe and credits if needed" | Ishan |

## Paid-call ledger

| Date | Tool | Shot | Cost | Result |
|---|---|---|---|---|
| 2 Dec 2026 | Adobe Photoshop generative expand | Poster 1122×1402 → 1122×1995 (top 300, bottom 293, seed 2012) | 1 generative call (Adobe credits) | Seamless sky and ground; used as `plates/poster-9x16-expanded.png` |
| 2 Dec 2026 | HeyGen create_image (nano-banana-2, poster as reference) | Empty court plate ×2 | 6 credits | Used `court-empty-b` |
| 2 Dec 2026 | HeyGen create_image | Player sheets ×2 (4 players each) | 6 credits | 8 sprites keyed |
| 2 Dec 2026 | HeyGen create_image | Three-court aerial ×2 | 6 credits | Used `three-courts-b` |
| 2 Dec 2026 | HeyGen create_image | Sunset establishing ×2 | 6 credits | Used `establish-a` |
| 2 Dec 2026 | HeyGen create_image | Props sheet (trophy, medal, coin, paddle) | 3 credits | 4 sprites keyed |
| 2 Dec 2026 | HeyGen create_image | Walk-on keyframe ×2 | 6 credits | Used `key-walkon-b` |
| 2 Dec 2026 | HeyGen create_image | Coin-toss keyframe | 3 credits | Used |

| 2 Dec 2026 | HeyGen create_speech | Test line v01 + 12 voice clips (Reyansh) | in premium total below | All used |
| 2 Dec 2026 | HeyGen image_to_video (1080p) | Walk-on 6 s (test shot), then establishing 7 s, coin toss 5 s, prize 5 s | in premium total below | All four first takes used |
| 2 Dec 2026 | Adobe Photoshop generative expand | Poster to 9:16 | 1 Adobe call | Used on the date beat and end card |

| 2 Dec 2026 | HeyGen create_image | Top-down player sheets ×2 (16 sprites) | 6 web credits | All 16 keyed |
| 2 Dec 2026 | HeyGen image upscale (BytePlus, 4×) | Three-court aerial 768×1376 → 3072×5504 | in premium total below | Used as the drone world |
| 2 Dec 2026 | HeyGen image_to_video (1080p) | Drone descent 7 s | in premium total below | First take used |

After the drone version: 704 premium credits (14 more for the upscale and the drone shot).

HeyGen premium credits: 786 before, 718 after the four film shots and the voice (68 used). Image calls charged 36 web credits on top.

## QA (v2, 2 Dec 2026)

- Length 89.2 s, 1080×1920, 30 fps. `hyperframes lint`: 0 errors (15 structure warnings: monolithic composition, by design).
- Audio master: two-pass measure, +1.34 dB and a true-peak limiter → **-14.0 LUFS, -1.7 dBTP** (target -14, ≤ -1.5).
- Determinism: 5 frames (3.3, 25.6, 47.2, 62.4, 80.0 s) rendered twice, byte-identical.
- Captions burned in (81 chunks, max 2 starts per second) + `.srt` (83 cues, includes the date and end-card lines).
- Music: none. A licensed bed is still open (music-sourcing rule 3); the voice-only mix also lets Instagram's in-app music sit under it.
- Facts on screen: rulebook pp.1–4 and the poster (₹15,000 pool, phone numbers). Nothing from the p.5 unconfirmed rulings.

## QA, drone version (2 Dec 2026)

- 94.0 s, 1080×1920, 30 fps. `hyperframes lint`: 0 errors. Audio -14.0 LUFS, about -1.6 dBTP (same master chain).
- Choreography checked on stills: the group of 18 walks in, 1–12 take courts and 13–18 the queue, court 2's losers to the back and 13/14 on, the toss, the replay (5 + 14 vs 6 + 13), player 1's three wins and exit to Round 2, the seeded Round 2 openers, and the final 18 turning gold.
