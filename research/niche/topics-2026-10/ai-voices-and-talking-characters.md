# AI voices and talking characters for Chai Pe AI (26 Oct 2026)

Ishan's ask (26 Oct): "Try if the characters can talk rather than me, because in the reference I gave there is no human recording." This file covers the free/open text-to-speech (TTS) models that can speak Hindi and Hinglish, the paid options (listed, never called), the ways to make a cartoon character's mouth follow the audio, and the platform rules on AI voices. The working demo is in `productions/chai-pe-ai/demos/talking-characters/` (README there).

How this was checked: Hugging Face model cards and licence files, the Hugging Face API (licence tag and "gated" flag), PyPI metadata, official pricing and docs pages, and a read-only pass over the vetted Wan2GP checkout (commit `2c67e50`, 25 Oct 2026: `README.md`, `docs/MODELS.md`, `defaults/*.json`, `models/TTS/*`). Nothing was run from Wan2GP. Kokoro and Whisper (the speech recogniser used for the listen-check) were installed in a scratch venv and run on CPU. No paid API was called and nothing needed a login.

## 1. Free and open TTS that can do Hindi

"Commercial use" below means the licence lets a monetised channel publish the audio. Licence = the model weights' licence unless noted.

| Model | Hindi? | Licence (weights) | Usable for a monetised channel? | Runs on | Notes |
|---|---|---|---|---|---|
| **Kokoro-82M** (hexgrad) | Yes: 4 voices, `hf_alpha`, `hf_beta` (female), `hm_omega`, `hm_psi` (male) | Apache-2.0, not gated | **Yes** | CPU fine (82M params); Windows via `pip install kokoro` | Its own voice table grades all four Hindi voices **C** (B is the target), trained on "MM minutes" each. Hindi goes through espeak-ng `hi` phonemes, so text must be in **Devanagari**; Roman Hinglish is read as English. Weak on very short lines. **Used for the demo.** |
| **Chatterbox Multilingual** (Resemble AI) | Yes: one of 23 languages, plus a dedicated Hindi finetune (`Chatterbox-Multilingual-hi`) | MIT, not gated | **Yes** | 0.5B; GPU preferred, CPU possible | Zero-shot voice cloning from a short reference and an emotion-exaggeration control. The pip package pulls in Resemble's "Perth" watermarker, which marks the output inaudibly. Also inside Wan2GP. See section 6 for the CPU test. |
| **MOSS-TTS v1.5** (OpenMOSS) | Yes: Hindi is one of its 31 languages | Apache-2.0 | **Yes** | 8B and Local 4B: GPU (inside Wan2GP) | Multi-speaker dialogue (up to 3 cloned voices), pauses and pronunciation control. Best open candidate for a two-character Hindi dialogue on Ishan's PC. |
| **Veena** (Maya Research) | Yes: Hindi + English, code-mixed; 4 voices (`kavya`, `agastya`, `maitri`, `vinaya`) | Apache-2.0, not gated | **Yes** | 3B Llama-based; card's example is CUDA + 4-bit | Built for Hinglish, which is our exact case. Needs an NVIDIA GPU in practice. Not inside Wan2GP. |
| **Indic Parler-TTS** (AI4Bharat) | Yes: 69 speakers over 18 Indian languages + English; card recommends **Rohit** and **Divya** for Hindi | Apache-2.0, **gated** (log in and agree to share your Hugging Face details) | **Yes**, after Ishan accepts the gate | 0.9B; CPU slow, GPU better | Voice is set by a text description (gender, pace, pitch, "very clear audio"). Needs Ishan's Hugging Face login: **ask him**. The card does not mention code-mixing. |
| **IndicF5** (AI4Bharat) | Yes (Indian languages) | MIT, **gated** | **Yes**, after the gate | GPU | Clones the voice of a reference clip, so it needs a clean reference we own the rights to (never a real person who has not agreed). Needs Ishan's login. |
| **OmniVoice** (k2-fsa), in Wan2GP | Yes (Hindi in its language map) | Code Apache-2.0, **weights CC-BY-NC** ("due to constraints from its training data") | **No** (non-commercial) | GPU | Exclude for the channel. |
| **Fish Audio Drama 3**, in Wan2GP | Card lists zh, en, ja; Hindi not listed | Fish Audio Research License: commercial use allowed only while annual revenue is under **USD 500,000** | Licence yes for now, **but no Hindi** | GPU | Multi-speaker dialogue with emotions. Not useful for Hindi today. |
| **MiniMax H3 Voice Clone** (audio-only H3 preset in Wan2GP) | Card: "stable support for 11 languages" (Hindi not among them); "additional languages ... to varying degrees". Wan2GP's dialogue parser accepts `hi` | MiniMax H3 Community Licence: free commercial use under USD 20M yearly revenue, but "prominently display 'MiniMax H3'" on a commercial product's UI and no using outputs to train other models | Probably yes for a channel; the display clause is written for apps, so read it before relying on it | 20B pruned, GPU | Hindi quality unproven. |
| **Qwen3 TTS** (in Wan2GP) | **No** (10 languages: zh, en, ja, ko, de, fr, ru, pt, es, it) | Apache-2.0 | n/a | GPU | English-only use for us. |
| **IndexTTS 2 / 2.5** (in Wan2GP) | **No** (2.5: Chinese, English, Japanese, Spanish, Arabic) | bilibili model licence (separate licence above 100M MAU or RMB 1bn revenue) | n/a | GPU | English-only use for us. |
| **KugelAudio 0 Open** (in Wan2GP) | **No** ("European languages") | MIT | n/a | 7B, GPU | |
| **Piper** `hi_IN` voices | Yes: `pratham`, `priyamvada`, `rohan` (medium) | pratham and priyamvada: dataset **CC-BY-NC-SA 4.0**; rohan: IIT Madras IndicTTS database licence (a PDF; not cleared here) | **No** for pratham/priyamvada; rohan **unclear**, treat as no until the PDF is read | CPU, very fast | Exclude for now. |
| **MMS-TTS Hindi** (Meta, `mms-tts-hin`) | Yes | **CC-BY-NC 4.0** | **No** | CPU | Exclude. |
| **edge-tts** (unofficial wrapper of Microsoft's online voices) | Yes (Microsoft's Hindi neural voices) | The Python wrapper is open, but it calls a Microsoft service without an official licence for this use | **Terms unclear: don't use for a monetised channel** | Online | Listed only because it shows up in every "free Hindi TTS" guide. |

Also listed in Wan2GP but not checked for Hindi: AuK / AuK Flash (speech generation and editing), DramaBox and Scenema (LTX-2-derived dialogue), HeartMula. Check their cards before using them for Hindi.

## 2. Paid options (listed only, never called)

| Service | Hindi | Price (official page, 26 Oct 2026) | Commercial use | Notes |
|---|---|---|---|---|
| **Sarvam Bulbul** | Yes: `hi-IN` among 11 Indian language codes; the `text` field "supports code-mixed text (English and Indic languages)" | Pay as you go, per 1,000 characters: **Bulbul v4 Flash ₹1.00**, **Bulbul v3 ₹3.00**; voice cloning ₹2.00; lower on Pro/Growth/Business tiers | Paid API | "Free credits when you first sign up" (amount not stated). Indian company, built for Indian languages: the strongest paid Hinglish candidate. |
| **ElevenLabs** | Yes: Hindi is listed for its v4, v3, Multilingual v2 and Flash v2.5 models | Free $0 (10k credits, about 10 min); Starter $6/month (30k, about 30 min); Creator $22 (121k); Pro $99 (600k) | **Free plan: no commercial use**, and free output must credit "elevenlabs.io" or "11.ai" in the title even when shared non-commercially. Paid plans include a commercial licence | Affiliate programme already in CHANNEL.md section 8a (up to 22% for 12 months). |
| **HeyGen Voice Turbo** | Not stated on the launch page | **$0 "free through November 30, 2026"**, best effort (429 when capacity is full); then Turbo $4 per 1M characters, HeyGen Voice $15 per 1M (includes professional clones) | Free tier is positioned for "prototypes and testing"; the page points to the Terms of Service | Needs Ishan's HeyGen account and an API key. Library entry `heygen-voice-turbo`. **Ask Ishan** before any call (paid-calls rule), and test Hindi first. |

## 3. Talking characters: making the mouth follow the audio

### 3a. Cartoon / vector route (free, runs anywhere, what the demo uses)
- **Amplitude lip-sync** (built for the demo): measure each character's own voice track per video frame (loudness over 40 ms plus brightness), map it to five mouth drawings (closed, small, mid, wide, round "o"), hold each shape at least 2 frames, then switch shapes on a GSAP timeline in HyperFrames. Frame-accurate, language-independent and instant. It cannot tell "m" from "a" at the same loudness, so it reads as cartoon talk, not as real lip-reading. Good enough for Botu, who has a simple mouth.
- **Rhubarb Lip Sync** (Daniel Wolf, MIT; "the resulting lip sync data belongs to you alone"): a command-line tool that outputs mouth shapes A to H plus X (rest) as JSON or TSV from a wav, with a Windows build on GitHub releases. Its default recogniser only understands English; for Hindi use `--recognizer phonetic` ("language-independent", "usually less precise"). It is the upgrade path from amplitude to phoneme-based shapes, using the same "letter per moment" timeline the demo's composition already plays. It was not run here.
- Two characters talking to each other is easy on this route: each has its own voice track and its own timeline, as in the demo.

### 3b. Generative route on Ishan's PC (Wan2GP, needs an NVIDIA GPU)
Wan2GP's model guide lists these under "Talking characters and longer dialogue" and audio-video models. All take a still image (a Botu pose PNG) plus our speech audio unless noted. Wan2GP says some models run with "about 6 GB of VRAM, but that is not a promise for every model"; these are 13 to 20B-parameter models, so expect long render times per clip on a consumer GPU.

| Model in Wan2GP | Takes our audio? | Two speakers? | Weights licence | Notes |
|---|---|---|---|---|
| **InfiniteTalk** (MeiGen) | Yes: "follow speech audio" | Yes (`infinitetalk_multi`) | Apache-2.0 | Wan 2.1 based, 14B, 480p, "supports very long videos"; syncs "lips, head, body, and expressions". Trained for people: a cup-headed robot is untested. |
| **MultiTalk** (MeiGen) | Yes | Yes ("up to two people have a conversation") | Apache-2.0 | Older version of the above. |
| **LongCat Avatar 1.5** (Meituan) | Yes: "audio-driven avatar" | Yes (`longcat_avatar_multi`, "dual-audio driven") | MIT | 13.6B distilled. |
| **Magi Human** (GAIR) | Yes ("use a driving audio clip"), or makes its own speech | n/a | Apache-2.0 | 15B; "best results ... at 256p", upsampler for more. A talking-head model. |
| **MiniMax H3 Ref2VA / FL2VA** | Yes: Ref2VA "Soundtrack Kept" keeps supplied speech; FL2VA "can follow an uploaded soundtrack" | Ref2VA takes up to 3 audio references | MiniMax H3 Community Licence (see section 1) | 20B pruned / 33B. Strongest all-round option on paper; the display clause needs a read. |
| **Ovi 1.1** | No: generates its own speech with the video (`<S>...<E>` tags) | n/a | Apache-2.0 | Can't use our chosen voice; speech language support not checked. |
| **Kandinsky 6** (Pro 30B, Lite 3B) | No ("no ... supplied-audio ... workflow") | n/a | MIT | Makes its own speech, 5 s clips. |
| **Wan 2.2 Prism Video** | No ("without ... supplied audio") | n/a | not checked | |

For Chai Pe AI this route is a **test, not a pipeline**: render one 5 to 10 s Botu line with InfiniteTalk and one with H3 Ref2VA from the demo's wavs, compare against the HyperFrames cartoon mouth, then decide. Keep Botu's look locked by always starting from the brand PNGs.

## 4. Rules on AI voices

- **Inauthentic content** (YouTube channel monetisation policies, Help 1311392, read 25 Oct; summarised in `research/niche/ai-channels-2026-10/monetisation.md` section 1.2): AI is allowed when the "final product must still demonstrate your creative vision and provide educational or entertainment value", for example "using AI to visualize a unique character and narrative you invented". Not monetisable: "generic or unoriginal templates giving the impression of mass production", "characters ... put in the same situation over and over again with the same outcome", and "image slideshows, templated storylines, or scrolling text with minimal or no narrative". Reviews look at the whole channel. **An AI voice is not the problem; a samey script is.** The original script, a real lesson and variety per episode are what keep a TTS-voiced channel monetisable.
- **Disclosure** (Help 14328491; `monetisation.md` section 1.3): creators must tick "AI use: Yes" only for content that "seems realistic" (a real person appearing to say something they didn't, a realistic scene that didn't happen, AI music as the main focus). "Non-realistic content" needs no disclosure; the policy's example is an AI animation in a fully animated video, and "Cloning one's own voice to create voice overs or dubs" is on the no-disclosure list. **A cartoon Botu with a TTS voice is not realistic content.** YouTube may still label "non-music AI-generated audio" in the expanded description on its own, and "Disclosing AI content alone won't limit a video's audience or impact its eligibility to earn money." The "AI ya Asli?" voice rounds are realistic by design and do need the box ticked. India's SGI rules (`monetisation.md`): answer the platform's AI declaration honestly.
- **AI personas:** Botu must never act as a doctor, finance or legal adviser (Help 1311392). This applies whoever voices him.
- **Voices of real people:** never clone a real person's voice (a celebrity, a politician, a relative) without their written consent. Ishan's own voice is fine to clone. Kulhad Dadi and Botu use stock model voices, not anyone's clone.
- **Channel risk, fully AI vs AI voice + original writing.** A channel where everything is synthetic (script, voice, picture) and every episode follows one template is exactly what the July 2025 update targets. A channel with an AI voice on an **original, researched script** written for that episode, recurring invented characters with a real arc, and a human editorial hand (Ishan choosing the topic, checking the fact, cutting the edit) is on the allowed side. That is the line to hold. Ishan's own voice remains the safer default for the long how-to videos (CHANNEL.md section 4); character voices fit Shorts, "Bewakoof Sawaal" and the monthly "Botu ki Kahani".

## 5. What the demo showed (26 Oct, CPU only, no GPU)
- **Kokoro's Hindi works on a 4-core CPU** with no login, and both voices are understandable. A speech recogniser (Whisper small, CPU) heard each line back with a **6 to 13% character error rate**. Most "errors" are near-misses such as "चाँद" heard as "चान्त" and "साढ़े" as "सारे".
- Choosing by recogniser score was useful. For Botu, `hm_omega` at speed 1.0 scored best; for Dadi, `hf_alpha` at 0.9. One word was consistently garbled: "हफ़्ते" (heard as "हाँते"). Rewriting the line to "पंद्रह दिन" fixed it (line error 30% to 13%). **Write Kokoro Hindi scripts with plain, common words, in Devanagari, and test each line.**
- **Honest quality:** clear and usable for a cartoon. It sounds like a careful newsreader rather than a playful character: flat on jokes ("Arre baap re!"), with no real Hinglish (English words have to be spelled in Devanagari). It is fine for Shorts tests, but not yet for a flagship long video.

## 6. Chatterbox Multilingual on CPU (same four lines)
- The base multilingual checkpoint with its default reference voice and `language_id="hi"` took **17 to 35 s per line** (4 to 6 times slower than real time). Two lines were fine (13% error). The other two **said the line and then babbled invented words** (91% and 111% error), which is a known risk of autoregressive TTS. Details are in the demo README.
- So for unattended CPU work, Kokoro wins: it is fast and does not hallucinate. Chatterbox's Hindi finetune (with a reference voice we own) and MOSS-TTS v1.5 are the quality upgrades to test on Ishan's GPU, listening to every take.

## What this means for Ishan
- **Yes, the characters can talk without you, for free.** The demo (`productions/chai-pe-ai/demos/talking-characters/demo-540x960.mp4`) has Botu and a new character, Kulhad Dadi, in a 17.8 s Hinglish exchange with their own voices, mouths moving in sync and burned-in captions. It was made with no GPU, no login and no paid call.
- **Free stack now:** write the script → **Kokoro** (Apache-2.0) speaks it in Devanagari, Hindi voices graded C → `make_voices.py` timeline → amplitude mouths → HyperFrames → -14 LUFS. Quality: **6/10 voice, 7/10 mouth, 8/10 picture.** Good enough to test "Bewakoof Sawaal" Shorts with characters.
- **Free upgrade on your PC (GPU):** test **Chatterbox Hindi** (MIT) and **MOSS-TTS v1.5** (Apache-2.0, multi-speaker) inside Wan2GP, and **Veena** (Apache-2.0, Hinglish-native) for the most natural Hinglish. Optionally try **Indic Parler-TTS** (needs your Hugging Face login to accept its gate). Then try **InfiniteTalk** or **H3 Ref2VA** for a fully animated talking Botu, as a test clip only.
- **Paid upgrade, only if the free ones fall short:** **Sarvam Bulbul v4 Flash** (₹1 per 1,000 characters, made for Indian languages and code-mixing) is the first to try. ElevenLabs Starter ($6/month) is the first paid plan with a commercial licence; its free plan cannot be used on a monetised channel. **HeyGen Voice Turbo is $0 until 30 Nov 2026** but needs your account and a yes from you.
- **Rules to keep:** the original script is what makes it monetisable, not who speaks it. No "AI use" tick is needed for cartoon characters with TTS voices, but it is needed for realistic AI voices in "AI ya Asli?". Never clone a real person's voice. Botu never gives money, health or legal advice.
- **Keep your voice for the long how-tos** (the bible's plan). Use character voices for Shorts, Bewakoof Sawaal and the monthly story episode, and let the views decide.

## Sources (pulled 26 Oct 2026 unless noted)
- Kokoro-82M model card and voice table: https://huggingface.co/hexgrad/Kokoro-82M , https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md ; PyPI `kokoro` 0.9.4 and `misaki` 0.9.4 (Apache-2.0), `espeakng-loader` 0.2.4 (ships Windows wheels)
- Chatterbox: https://huggingface.co/ResembleAI/chatterbox , Hindi finetune https://huggingface.co/ResembleAI/Chatterbox-Multilingual-hi ; PyPI `chatterbox-tts` 0.1.7 (MIT; depends on `resemble-perth`)
- MOSS-TTS v1.5: https://huggingface.co/OpenMOSS-Team/MOSS-TTS-v1.5
- Veena: https://huggingface.co/maya-research/Veena
- Indic Parler-TTS: https://huggingface.co/ai4bharat/indic-parler-tts ; IndicF5: https://huggingface.co/ai4bharat/IndicF5 (Hugging Face API: both `gated: auto`)
- OmniVoice: https://huggingface.co/k2-fsa/OmniVoice ; Fish Audio Drama 3 and its licence: https://huggingface.co/fishaudio/drama-3 ; MiniMax H3 and its licence: https://huggingface.co/MiniMaxAI/MiniMax-H3 ; IndexTTS 2.5: https://huggingface.co/IndexTeam/IndexTTS-2.5 ; KugelAudio: https://huggingface.co/kugelaudio/kugelaudio-0-open ; Qwen3 TTS: https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice
- Piper Hindi voices and model cards: https://huggingface.co/rhasspy/piper-voices/tree/main/hi/hi_IN ; MMS-TTS Hindi: https://huggingface.co/facebook/mms-tts-hin
- InfiniteTalk: https://huggingface.co/MeiGen-AI/InfiniteTalk ; MultiTalk: https://huggingface.co/MeiGen-AI/MeiGen-MultiTalk ; LongCat Avatar 1.5: https://huggingface.co/meituan-longcat/LongCat-Video-Avatar-1.5 ; Magi Human: https://huggingface.co/GAIR/daVinci-MagiHuman ; Kandinsky 6 Lite: https://huggingface.co/kandinskylab/Kandinsky-6.0-Lite-distill-5s-Diffusers ; Ovi: https://huggingface.co/chetwinlow1/Ovi
- Wan2GP (read-only, commit `2c67e50`): `README.md`, `docs/MODELS.md`, `defaults/*.json`, `models/TTS/*_handler.py`, `models/minimax_h3/dialogue.py`
- Rhubarb Lip Sync README and licence: https://github.com/DanielSWolf/rhubarb-lip-sync
- Sarvam API pricing: https://www.sarvam.ai/api-pricing ; Bulbul TTS API reference: https://docs.sarvam.ai/api-reference-docs/text-to-speech/convert
- ElevenLabs pricing: https://elevenlabs.io/pricing ; models and languages: https://elevenlabs.io/docs/overview/models ; publishing and commercial use: https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform
- HeyGen Voice Turbo: https://www.heygen.com/blog/heygen-voice-turbo
- YouTube: Disclosing use of GenAI content https://support.google.com/youtube/answer/14328491 ; channel monetisation policies https://support.google.com/youtube/answer/1311392 (both read 25 Oct; see `research/niche/ai-channels-2026-10/monetisation.md`)
- The fact in the demo: NASA Scientific Visualization Studio, "100 Lunar Days": https://svs.gsfc.nasa.gov/12739/ (a lunar day is "708.7 hours (29.53 Earth days)")
