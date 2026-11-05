# Voice test round 4 (5 Nov 2026): one narrator for the faceless explainer

Ishan, 5 Nov: the faceless explainer look (no talking faces), an ElevenLabs narrator audition, music and SFX on every Reel. Round 3's two-character pairs are retired with the v5 scripts (one narrator).

Every file reads **the same 25 s**: the opening of Reel 1 v5 (`scripts/ep01-parts/v5-dense/`, lines 1 to 4), Devanagari text, one `[excited]` tag before "par ek tarah ka time travel". Engine: ElevenLabs `eleven_v4` through the HeyGen connector, default speed. Files are loudness-matched to -16 LUFS so none sounds better just by being louder.

| File | Voice (HeyGen id) | Length |
|---|---|---|
| `1-sunny-sahil.mp3` | Sunny Sahil `84c48528a3ee436c9dcf2c968584d97c` (the sample's Ishu) | 25.2 s |
| `2-arjun.mp3` | Arjun `9e02bd3d74bb48a6bbfe468177e1857b` | 25.4 s |
| `3-rick.mp3` | Rick `a0e7208a7d9941e7a988b364b4e871b9` | 25.1 s |
| `4-storyteller-satya.mp3` | Storyteller Satya `31adb5a5372049579b8755f33193b320` | 23.1 s (the quickest) |
| `5-manav.mp3` | Manav `ab2e33a9785247eca6af6b68e9c41251` | 24.8 s |
| `6-anika-mehra-female.mp3` | Anika Mehra `6255f703bfd94afe810f06d3186a9353` (female, for range) | 26.4 s |

Clarity: a speech-to-text pass heard every take's words (the recogniser writes some English words in Devanagari or Roman, so compare by ear, not by its spelling). The tag was not read aloud in any take.

Cost: **10 HeyGen credits** for the 6 takes (233 → 223; a 25 s take costs 1 to 2 credits, more than the 1 credit a short line cost earlier). Raw takes in `raw/` (local only).
