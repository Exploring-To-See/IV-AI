# Kokoro-82M: free open text-to-speech with Hindi voices (CPU)

| Field | Value |
|---|---|
| id | kokoro-tts |
| url | https://huggingface.co/hexgrad/Kokoro-82M |
| kind | repo |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Apache-2.0, ungated 82M-parameter TTS that runs on a laptop CPU. Four Hindi voices (hf_alpha, hf_beta, hm_omega, hm_psi) plus English. Used on 26 Oct 2026 for the Chai Pe AI talking-characters demo: two characters, 17.8 s, made on 4 CPUs with no GPU, no login and no paid call. Honest rating 6/10: fine for Shorts, not yet for flagship long videos. |
| useWhen | Any character or narrator voice where Ishan should not record himself and no paid voice is approved: Shorts, dialogue explainers, drafts and animatics. |
| compare | Only free, commercial-safe Hindi voice proven in the repo. Paid upgrades: Sarvam Bulbul, ElevenLabs, HeyGen (ask first). GPU upgrades in Wan2GP (Chatterbox Hindi finetune, MOSS-TTS, Veena) are untested. |
| tags | tts, hindi, voice, free, cpu, talking-characters |
| priority | 1 |
| kit | — |
| repoPaths | `productions/chai-pe-ai/demos/talking-characters/`, `research/niche/topics-2026-10/ai-voices-and-talking-characters.md` |
| basis | used |
| confidence | high |
| health | license: Apache-2.0 |
| overlap | — |
| origin | built |
| addedBy | — |
| addedAt | 2026-10-26 |
| updatedAt | 2026-10-26 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Only free, commercial-safe Hindi voice proven in the repo. Paid upgrades: Sarvam Bulbul, ElevenLabs, HeyGen (ask first). GPU upgrades in Wan2GP (Chatterbox Hindi finetune, MOSS-TTS, Veena) are untested.

## How to use

Write the TTS text in Devanagari (Roman Hinglish is read as English) and keep Roman captions as a separate field. Pick the voice and speed per character by Whisper error rate; rewrite words the recogniser mishears. Master dual-mono stereo to -14 LUFS. Full recipe: productions/chai-pe-ai/demos/talking-characters/README.md.

## Install and setup

```
python -m venv .venv; .venv\Scripts\Activate.ps1; pip install kokoro soundfile (plus espeak-ng for Hindi phonemes). Weights download from Hugging Face on first run, no login.
```

## Captured text

> Ishan, 26 Oct: "try if the characters can talk rather than me". Chatterbox Multilingual on CPU was 4 to 6x slower than real time and invented words on 2 of 4 lines; Kokoro did not.
