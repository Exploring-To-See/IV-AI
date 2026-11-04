# IV-AI Brahmand voice test (Sarvam Bulbul v4 Flash)

27 Oct 2026. Ishan: "Sarvam API key for voice". A small paid test: 8 voices reading one Episode 1 Part 1 line each, then one short dialogue with the two picks. Total sent: **1,115 characters, about Rs 1** (Rs 1 per 1,000 characters, CHANNEL.md section 7).

**Decided (Ishan, 27 Oct): Ishu = Sarvam `kabir_hi_conversational`, pace 1.05.** IV-AI is still open.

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

## Round 2: HeyGen (ElevenLabs v3 engine), 27 Oct

Ishan: "You may use a better model in the HeyGen connector if you need a better voice." Same two lines, HeyGen's Hindi catalogue voices through the HeyGen connector, engine ElevenLabs `eleven_v3`. **Cost: 4 clips used 4 of the 265 HeyGen Pro premium credits (one per clip; credits reset 5 Nov).**

| | Voice (HeyGen voice id) | Length | Speech-to-text check |
|---|---|---|---|
| Ishu | Sunny Sahil (`84c48528a3ee436c9dcf2c968584d97c`) | 7.2 s | every word |
| Ishu | Aaditya K (`fb16efd4814e4067bb70674943fc73e2`) | 8.4 s | every word, slower, longer pauses |
| IV-AI | Storyteller Satya (`31adb5a5372049579b8755f33193b320`) | 6.6 s | fast; the name "Stephen Hawking" blurred |
| IV-AI | Solemn Sachin (`29a15e4c65c84f4ca12b0bde8825666e`) | 10.9 s | clear but very slow, dramatic pauses |

The speech-to-text check scores clarity only, and here it is about level with Sarvam. **Listen side by side:** `samples/compare-ishu-sarvam-kabir-then-heygen-sunny-then-heygen-aaditya.mp3` and `samples/compare-ivai-sarvam-anand-then-heygen-satya-then-heygen-sachin.mp3` (the same line, three voices, 1.2 s apart).

Trade-off for the series: Sarvam costs about Rs 1 per 1,000 characters (a whole 14-minute week is about Rs 13); HeyGen used one premium credit per clip, so a week of about 300 spoken lines would need more than the 265 monthly credits unless lines are merged per speaker turn. HeyGen also returns word timings with every clip, which drive lip sync directly.
