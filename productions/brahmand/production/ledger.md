# IV-AI Brahmand: paid-call ledger

Every paid call is recorded here: HeyGen speech and video, and anything else that costs credits or money. Each row gives the date, the tool, its settings, what it was for, the balance before and after, the result, and whether the take was kept.

**Budget:**
- Week 1: about 320 HeyGen credits, approved by Ishan on 8 Nov 2026.
- Plan: 182 credits for first takes, a 273 ceiling with retakes and safety margin, and 300 in the worst case. See `PRODUCTION-PLAN.md`.
- Rule: if spending passes 320 × 1.1, stop and ask.
- Rule: at most 2 takes per shot.

| Date | Tool | Settings | For | Balance before | Balance after | Credits | Result / kept? |
|---|---|---|---|---|---|---|---|
| 9 Nov 2026 | get_current_user | — | Gate 5 test: balance check | 1,096 | — | 0 | Balance 1,096, 31 below the 1,127 seen on 8 Nov; no Brahmand call explains the gap (check other projects) |
| 9 Nov 2026 | create_speech (Manav, ElevenLabs v4, speed 1.1, Devanagari + English, mp3) | Reel 1 draft 5 full text | Gate 5 test: Reel 1 voice | 1,096 | 1,096 | 0 | Not run: the first try was rejected (wav format not accepted); the second got 401 (HeyGen connector token expired). Needs Ishan to reconnect HeyGen |
| 9 Nov 2026 | create_speech (after Ishan reconnected HeyGen) | same Reel 1 text; ElevenLabs v4 and then the saved default | Gate 5 voice | 1,096 | 1,096 | 0 | Still 401 on POST /v3/models/audio/tts only; every other endpoint works. Reported to HeyGen (feedback d3f131e5). Fallback: Ishan voices `production/voice/reel1-tts.txt` in the HeyGen web app |
| 9 Nov 2026 | reference_to_video, take 1 | IV-AI ref asset cdfa9d0a..., 9:16, 5 s, 768p, quality, seed 20261109, prompt: IV-AI beside a GPS satellite over India at night | Gate 5 D1 | 1,096 | 1,091 | 5 | Not kept. IV-AI's likeness is good, but the model fused the GPS satellite into IV-AI as one stacked machine and drew India's outline (the plan avoids borders). Lesson: give the second craft its own reference image, or keep it far apart |
| 9 Nov 2026 | reference_to_video, take 2 | IV-AI ref asset cdfa9d0a..., 9:16, 5 s, 768p, quality, seed 20261110, prompt: two separate craft, GPS satellite far back left, ocean and clouds below, no land outlines | Gate 5 D1 (Reel 1 row 3) | 1,091 | 1,086 | 5 | **Kept.** Likeness holds; the GPS satellite stays separate; IV-AI turns to camera and winks. Measured 1.0 credit/s at 768p. File: production/test-gate5/d1-ivai-gps-take2.mp4 |
| 9 Nov 2026 | HeyGen REST API with Ishan's API key (key kept in session scratch only, then removed; never in git) | POST /v3/voices/speech, Manav, ElevenLabs v4, speed 1.1, Reel 1 text | Gate 5 voice, workaround | API quota 0 (plan credits 1,086) | same | 0 | 402 insufficient_credit: the API bills a separate API-credit pool (remaining_quota 0), not the Pro plan's premium credits. Ishan should rotate the key (it was pasted in chat) |
| 9 Nov 2026 | text_to_video ×6 + reference_to_video ×4 (9:16, 5 s, 768p, quality; seeds 21101-21105, 31101-31105) | Reel 2: 1970s lab, plain-white jet, cabin with clock boxes, IV-AI by the wing, IV-AI loop. Reel 3: Nilgiri hills night, 1940 bench, chai balcony, IV-AI at the atmosphere's edge, IV-AI over Ooty to a tube hall | Reels 2 and 3 | 1,086 | 1,054 | 32 | 9 kept. r3-hills is **not used past 1 s**: the model added a strong aurora, which is not seen from India (misleading). Files: production/clips-w1/ |
| 10 Nov 2026 | HeyGen MCP speech ×5 (create_speech_without_player, Manav, speed 1.1, hi, with timestamps, mp3) | Reel 1 (105.8 s), Reel 2 (102.3 s), Reel 3 (95.7 s), teaser (17.6 s), trailer v2 (25.3 s) | Week 1 voices | 1,054 | 1,049 | 5 | All kept. Speech works again after the 401s of 9 Nov. Cost is about 1 credit a call (346 s of speech for 5 credits). Files: production/voice/out/ (mp3 + word/character timings) |
| 17 Nov 2026 | HeyGen MCP speech ×3 (Manav, instant voice, audio tags, "." sentence ends, mp3) | Reel 1 opening (~35 s) in three script styles: A story-thriller, B wonder-and-you-stakes, C desi-dost IV-AI | Script-voice style test after Ishan found the scripts flat | 1,049 | ~1,046 | ~3 | All kept for Ishan to judge: production/voice/style-test/ (with 0-current-opening.mp3 cut from the old take as the control). `[pause]` did not give a pause of 0.7 s or more on this voice, so beats are better added in the edit |

Earlier spend (before this ledger; from the decisions log):
- 5 Nov: BitSense-template Reel 1, 40 credits.
- 7 Nov: painted `image_to_video`, 15 credits; `reference_to_video` Ishu, 41 credits.
- Voice audition round 4: 10 credits.
- Last balance seen: 1,127 (8 Nov).
