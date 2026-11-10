# Brahmand voice text (TTS input)

**Settings for every file:** Manav, ElevenLabs v4, speed 1.1, MP3. The Hindi words are written in Devanagari, the English words in Roman, and numbers are spelled out in English (Ishan, 9 Nov). Captions always come from the Roman scripts, not from these files. Captions are not burned in (Ishan, 10 Nov); each part writes `work/captions.srt` to upload as closed captions.

| File | Post |
|---|---|
| teaser-tts.txt | Teaser, Meet IV-AI |
| trailer-tts.txt | Trailer v2, Welcome to the Brahmand (10 Nov) |
| reel1-tts.txt | Reel 1, draft 5 |
| reel2-tts.txt | Reel 2, draft 3 |
| reel3-tts.txt | Reel 3, draft 3 |

## Takes (10 Nov 2026, HeyGen MCP speech, about 1 credit each)
`out/<name>-manav.mp3` and `out/<name>-words.json` (word and character timings). Reel 1 105.8 s, Reel 2 102.3 s, Reel 3 95.7 s, teaser 17.6 s, trailer v2 25.3 s.
Align with each part's `tools/est_voices.py --voice ... --words ...`. It uses `templates/brahmand-kit/kit/align_voice.py`, which aligns by sentence, so the TTS text and the Roman script must have the same . ? ! sentence breaks.

**HeyGen app fallback**, if speech fails again (the API returned 401 on 9 Nov):
1. Open app.heygen.com, then the AI voice or text-to-speech tool.
2. Choose the voice Manav, ElevenLabs v4, speed 1.1.
3. Paste one file's text and generate.
4. Download the MP3 and upload it to the chat with its name, for example `reel1.mp3`.
