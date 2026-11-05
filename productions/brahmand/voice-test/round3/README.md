# Voice test round 3 (5 Nov 2026): a young storyteller Ishu and a fun robot IV-AI

Ishan, 4 Nov: Ishu's voice (Sarvam Kabir) is "very bad"; IV-AI (Sarvam Anand) "sounds like a granddad", make it fun "like Doraemon". Research: `research/voices/brahmand-voices-2026-11/REPORT.md`.

Every sample is the **same six lines**: the opening exchange of Week 1 Reel 1 (v3), IV-AI and Ishu taking turns. IV-AI's voice is processed by `templates/brahmand-kit/tools/robot_voice.sh` (clean chain: formant-shifted pitch, 7 ms comb, faint buzz).

| File | Ishu | IV-AI | Cost per minute (about) |
|---|---|---|---|
| `A-...` **recommended** | ElevenLabs v4 "Sunny Sahil" (via HeyGen) | Sarvam `ashok_hi_character` + robot `clean0` | Ishu 1 HeyGen credit per take; IV-AI Rs 1.7 |
| `B-...` | ElevenLabs v4 "Viraj" (via HeyGen) | Sarvam ashok + robot | same |
| `C-...` cheapest | Sarvam `aditya_hi_conversational` | Sarvam ashok + robot | Rs 1.7 each |
| `D-...` | Sarvam `shubh_hi_stories_mixed` | Sarvam ashok + robot | Rs 1.7 each |
| `E-...` | Sarvam `sunny_hi_reels` | Sarvam ashok + robot | Rs 1.7 each |
| `F-...` | Sunny Sahil | ElevenLabs v4 "Rick" + robot `clean4` | 1 credit each |
| `G-...` | Sunny Sahil | Sarvam `anand` + robot `clean4` (old voice, made young and robotic) | |

Cost of this round: Sarvam 614 characters (about Rs 1.2); HeyGen 3 credits (one take per voice: all three lines in one call, split by the word timings).
Rebuild: `python productions/brahmand/voice-test/round3_sarvam.py` then `bash productions/brahmand/voice-test/round3_assemble.sh` (the HeyGen takes are in `round3/raw/`, kept local).
