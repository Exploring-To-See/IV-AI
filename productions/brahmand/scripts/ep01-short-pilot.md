# Brahmand Short pilot: Einstein ke bina tumhara map bhatak jaata

| | |
|---|---|
| From | Ep 01 "Time travel sach mein possible hai?", beats 5.3–5.4 (GPS), rewritten to stand alone |
| Length | **59.1 s computed** (target 45 to 60 s): 124 Devanagari words ÷ 2.4 words/s = 51.7 s + 11 line gaps × 0.35 s = 3.9 s + holds 3.6 s |
| Format | 1080×1920, 30 fps; render the 540×960 preview first (house rule) |
| Cast | **A** = the curious one (27 words), **B** = the one who knows (97 words). Placeholders until T9's names land; every line belongs to one character, so `make_voices.py` can build one track per character |
| For | T12 to animate with the talking-characters pipeline (`productions/chai-pe-ai/demos/talking-characters/`) |
| Status | Draft 1, 26 Oct 2026. Not voiced, not published. |

## Why this moment
It is the episode's most India-relatable fact (everyone uses a map app), it has one hard number that resolves on screen (45 − 7 = 38), it is fully sourced by one university page (Ohio State, read), and it ends on an honest bridge to the long video instead of a cliffhanger it cannot pay off. Hook formula: H2 "stakes + specific number + your thing" (hook-library), with frame 0 already moving.

## Hook (frame 0 to 2.5 s)
- **Visual:** a phone map (generic, no Google UI or logo) with the blue pin already sliding off the road, red trail, counter "+10 km / din".
- **Spoken (B):** आइंस्टीन की थ्योरी के बिना, तुम्हारा मैप हर दिन लगभग दस किलोमीटर और ग़लत होता जाता।
- **On-screen pill:** EINSTEIN vs MAPS (1 to 3 words; the full line is in the captions, never on a card).

## Beat table

| Beat | Time (s) | Who | Devanagari (TTS reads this) | Caption (Roman, *keyword* in accent) | Visual |
|---|---|---|---|---|---|
| S1 Hook: the drifting pin | 0.0–6.7 | **B** | आइंस्टीन की थ्योरी के बिना, तुम्हारा मैप हर दिन लगभग दस किलोमीटर और ग़लत होता जाता। | Einstein ki theory ke bina tumhara *map* har din lagbhag *10 km* aur galat hota jaata. | [MG] Frame 0 is already moving: a phone map (generic, no Google UI or logo) with a blue location pin sliding off the road, a red trail growing; counter "+10 km / din". Title pill top-centre: "EINSTEIN vs MAPS". <br>[CHAR] B, talk pose, lower third; A enters on the cut. |
| | 7.0–7.3 | hold | — | — | hold 0.3 s |
| S2 The doubt | 7.3–10.7 | **A** | मज़ाक? मेरे फ़ोन का आइंस्टीन से क्या लेना-देना? | Mazaak? Mere *phone* ka *Einstein* se kya lena-dena? | [CHAR] A sceptical (arms crossed), holding a phone. |
| | 11.0–11.2 | hold | — | — | hold 0.2 s |
| S3 Time is distance | 11.2–17.9 | **B** | फ़ोन, बीस हज़ार किलोमीटर ऊपर के जीपीएस सैटेलाइट्स की घड़ियों के टाइम से, दूरी निकालता है। | Phone *20,000 km* upar ke *GPS satellites* ki ghadiyon ke time se *doori* nikaalta hai. | [MG] Zoom out from the phone to Earth; GPS orbit rings at "~20,000 km"; one satellite with a tiny atomic-clock icon sends a ring-shaped signal down to the phone. <br>[IMG] Optional: GPS satellite artwork from gps.gov (US Government work; credit "GPS.gov"; verify the page). <br>[CHAR] B point up. |
| | 18.2–18.5 | hold | — | — | hold 0.3 s |
| S4 Two effects | 18.5–18.9 | **A** | तो? | *Toh?* | [MG] Balance scale: left pan "speed → −7 µs/din", right pan "kam gravity → +45 µs/din". Pans drop in sync with the words. <br>[CHAR] A think. |
|   | 19.3–26.4 | **B** | तेज़ स्पीड से, उनकी घड़ी रोज़ लगभग सात माइक्रोसेकंड धीमी। और कम ग्रैविटी से, लगभग पैंतालीस तेज़। | Tez speed se ghadi roz lagbhag *7 µs dheemi*. Kam gravity se lagbhag *45 µs tez*. | (continues) |
| | 26.7–27.1 | hold | — | — | hold 0.4 s |
| S5 The number | 27.1–30.0 | **A** | पैंतालीस माइनस सात, अड़तीस माइक्रोसेकंड। बस इतना? | 45 minus 7: *38 microsecond*. Bas itna? | [MG] "+38 µs / din" stamps in the warm accent (hold). <br>[CHAR] A counting on fingers, then shrugs. |
| | 30.4–31.0 | hold | — | — | hold 0.6 s |
| S6 Why it matters | 31.0–38.1 | **B** | लाइट एक माइक्रोसेकंड में लगभग तीन सौ मीटर चलती है। यानी रोज़, लगभग दस किलोमीटर की ग़लती। | Light *1 µs* mein lagbhag *300 m* chalti hai. Yaani roz lagbhag *10 km* ki galti. | [MG] Ruler: "1 µs ≈ 300 m of light travel", then "≈ 10 km / din" (Ohio State's rounded figure; never show "11.4 km"); the pin drifts again on a 7-day flip "70 km". <br>[CHAR] A surprised. |
| | 38.4–38.9 | hold | — | — | hold 0.5 s |
| S7 The fix | 38.9–41.0 | **A** | तो ठीक कौन करता है? | Toh *theek kaun* karta hai? | [MG] Wrench icon "engineers correct it in advance"; the pin snaps back onto the right lane with a soft click. <br>[CHAR] A relieved; B point. |
|   | 41.3–48.8 | **B** | इंजीनियर, पहले से। घड़ियों में आइंस्टीन का हिसाब जोड़ा जाता है। हर सही मोड़ पर, आइंस्टीन फिर सही। | *Engineer*, pehle se. Ghadiyon mein Einstein ka hisaab joda jaata hai. Har sahi mod pe, *Einstein phir sahi*. | (continues) |
| | 49.2–49.5 | hold | — | — | hold 0.3 s |
| S8 Loop to the episode | 49.5–52.0 | **A** | मतलब टाइम सच में खिंचता है? | Matlab time *sach mein khinchta* hai? | [MG] Card: "Time sach mein khinchta hai. Poori kahani: 'Time Travel Sach Mein Possible Hai?'" + channel wordmark. Last 10 frames return to the drifting pin of frame 0 for the loop. <br>[CHAR] A leans in; B smiles. |
|   | 52.3–57.8 | **B** | हाँ। और इसी में, भविष्य का रास्ता है। पूरी कहानी, लंबे वीडियो में। | Haan. Aur isi mein *future ka raasta* hai. Poori kahani *lambe video* mein. | (continues) |
| | 58.1–59.1 | hold | — | — | hold 1.0 s |

Timing is computed, not measured: once Kokoro voices it, use `audio/timeline.json` from `make_voices.py` and set the composition's `data-duration` to the measured total. At 59 s the cut sits near the 60 s ceiling: if the voiced version runs over 60 s, drop A's "तो?" in S4 and shorten the S8 hold first; if it runs under 45 s, add 0.5 s holds after S5 and S6.

## Voice and captions
- Kokoro Hindi: A and B get the voices T9 picks (from `hf_alpha`, `hf_beta`, `hm_omega`, `hm_psi`). The TTS text is the Devanagari column exactly: numbers already spelled in Hindi words, English words already in Devanagari ("जीपीएस", "माइक्रोसेकंड").
- Watch-words for the listen-check (Whisper CER per line, re-voice any line above 15%): "माइक्रोसेकंड", "पैंतालीस", "अड़तीस", "ग्रैविटी".
- Captions: the Roman column, one caption per line, broken into 2 to 3 chunks on Whisper word times (the demo's method); *keyword* in the accent colour; keep the caption band clear of both faces.
- Loudness: −14 LUFS integrated, true peak −1.5 dBTP, dual-mono stereo (demo lesson); a soft bed under the voices, ambience under every beat so the track never drops to digital silence (BitSense learnings).

## On-screen numbers and their sources (all read 26 Oct 2026)
| On screen | Source | Status |
|---|---|---|
| ~20,000 km (GPS orbit, "about 20,200 km") | https://www.gps.gov/space-segment | read |
| −7 µs/din (speed), +45 µs/din (gravity), +38 µs/din net | https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html | read |
| ≈10 km/din error if uncorrected | same page | read |
| Correction built in (clocks set to tick slower before launch; receivers apply the rest) | same page | read |
| 1 µs ≈ 300 m of light travel | 299,792,458 m/s (https://physics.nist.gov/cgi-bin/cuu/Value?c) × 10⁻⁶ s | our arithmetic |
| 7 din ≈ 70 km | 10 km × 7 | our arithmetic |

Note for the S6 ruler: 38 µs × 300 m = 11.4 km, while Pogge's page rounds the accumulated error to "about 10 kilometers each day". Show "≈ 10 km" (the source's figure), never "11.4 km" as a fact.

## Post copy (draft; T11 owns hashtags and bios)
- **YouTube Shorts title:** Einstein ke bina tumhara map roz 10 km bhatakta | #Shorts
- **Caption:** Aapka phone har din Einstein ki do theories use karta hai. 45 − 7 = 38 microsecond, aur yahi farq 10 km ban jaata. Poori kahani: "Time Travel Sach Mein Possible Hai?" Source: Ohio State University (link in description).
- **Pinned comment:** Aapke phone ka map kabhi galat jagah le gaya hai? Kahan? 👇
- **Disclosure:** cartoon characters with AI voices: no altered-content label needed; no real person or place is shown realistically.
