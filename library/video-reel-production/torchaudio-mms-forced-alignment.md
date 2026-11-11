# torchaudio MMS forced alignment (multilingual, uroman romanisation)

| Field | Value |
|---|---|
| id | torchaudio-mms-forced-alignment |
| url | https://docs.pytorch.org/audio/stable/tutorials/forced_alignment_for_multilingual_data_tutorial.html |
| kind | guide |
| bucket | Video and reel production (`video-reel-production`) |
| status | queued |
| summary | PyTorch tutorial: the MMS_FA bundle (wav2vec2 trained on about 23k hours, 1,100+ languages) aligns a known transcript to audio and returns word or character spans with a confidence score; non-Latin text is romanised with uroman first. The page says these APIs were deprecated in torchaudio 2.8 and are removed in 2.9 (TorchCodec takes over decoding). Weights licence not stated on the page. |
| useWhen | Checking that caption word times match the spoken Hinglish without a full ASR model, or re-timing words after an edit. |
| compare | — |
| tags | forced-alignment, captions, sync, hindi, free |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | pasted |
| confidence | low |
| health | — |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-11-11 |
| updatedAt | 2026-11-11 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** In use.

## Captured text

> Video editor + sound desk (Brahmand): the free sync check that rechunk.py --check still lacks (QA 11 Nov). Align voices.json caption words (romanised) to voice-mix.wav and fail a chunk whose words drift more than about 0.15 s. Pin torchaudio below 2.9 or use the separate aligner package; check the MMS weights licence before relying on it.
