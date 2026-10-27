# IV-AI Brahmand voice test (Sarvam Bulbul v4 Flash)

27 Oct 2026. Ishan: "Sarvam API key for voice". A small paid test: 8 voices reading one Episode 1 Part 1 line each, then one short dialogue with the two picks. Total sent: **1,115 characters, about Rs 1** (Rs 1 per 1,000 characters, CHANNEL.md section 7).

**Listen:** `samples/` (mp3, -14 LUFS). Start with `dialogue-kabir_hi_conversational-x-anand_hi_documentary.mp3` (18 s).

| | Pick | Runner-up | Also tried |
|---|---|---|---|
| Ishu (curious, warm) | `kabir_hi_conversational`, pace 1.05 | `aditya_hi_conversational` | `rahul_hi_conversational`, `sunny_hi_reels` |
| IV-AI (the one who knows) | `anand_hi_documentary`, pace 0.95 | `ashok_hi_character` | `mahesh_hi_documentary`, `advait_hi_character` |

How we picked: a speech-to-text check (faster-whisper small, Hindi) on each sample. Kabir and Anand came back word for word; Rahul dropped sounds ("gues", "nahi" as "nee"), Mahesh came back with a repeated word, Advait was the least clear. A machine check of clarity only: **Ishan decides by ear** (character, warmth, fit).

Text goes in as Devanagari with English words kept in English (code-mixed); the on-screen captions stay Roman (English letters).

Re-run (PowerShell, repo root; reads `SARVAM_API_KEY` from `.env`, never prints it):
```
python productions/brahmand/voice-test/sarvam_voices.py
python productions/brahmand/voice-test/sarvam_voices.py dialogue kabir_hi_conversational anand_hi_documentary
```
