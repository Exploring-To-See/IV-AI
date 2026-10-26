# Tara (तारा): the curious one

![Tara sheet](sheet.png)

| | |
|---|---|
| **Role** | The curious one (CHANNEL.md section 6). She asks what the viewer would ask, gets things wrong in a way people recognise, and reacts. |
| **Who she is** | 27. A software tester in an Indian city who has stargazed from her terrace since college. Binoculars on a strap, a marigold scarf, a messy bun, star studs in her ears. She reads the comments, follows launches, and does not trust a fact until it makes sense to her. |
| **Personality** | Sharp, sceptical, warm, quick to laugh at herself. Her curiosity is a strength, not a joke: her wrong guesses are the smart wrong guesses most people make ("Black hole toh ek bada vacuum cleaner hai na?"). She pushes back when an answer is hand-wavy. |
| **How she speaks** | Everyday Hinglish, short lines, lots of questions. Thinks out loud ("Ruko, ruko..."). Pulls the topic back to her life: rent, traffic, the office, the metro, her mother's phone. Uses English words people actually use ("possible", "signal", "data"), written in Devanagari for the voice. |
| **Catchphrase** | "Ruko. Matlab... sach mein?" (when an idea lands). Second, for recaps: "Toh seedhi baat yeh hai ki..." |
| **What she never does** | Plays dumb or childish; gets a fact wrong after Pathik has corrected it; mocks other people's beliefs; says religion or politics; promises the viewer something the episode doesn't deliver; talks over Pathik's "abhi tak kisi ko nahi pata". |
| **Voice** | **Kokoro `hf_alpha`, speed 1.05.** `hf_alpha` scored the lowest error of the two Hindi female voices in the 26 Oct listen-check (6 to 13% vs 8 to 17% for `hf_beta`, `productions/chai-pe-ai/demos/talking-characters/README.md`). Kulhad Dadi used it at 0.9 to sound mature; Tara runs a touch faster than default to sound younger and quicker. Fallback: `hf_beta` at 1.0. Not yet heard at 1.05: run `tools/check_asr.py` on her first lines and keep 1.0 if the error goes up. |
| **Poses** | `talk` (open palm, explaining back), `think` (hand on chin, eyes up), `surprised` (both hands up, eyes wide, "oh" mouth), `point` (arm out to the right; mirror with `scaleX(-1)` to point left). |
| **Rig** | Head pivots at the neck (board 512, 470). Mouth anchor is 82 px above the neck in head space; blink covers both eyes. Layers per pose in `layers/<pose>/` (base, blink, mouth-X to mouth-H), all on the same 1024 board. |
| **Colours** | Skin `#B97A55` (shade `#9C603F`), hair `#2E2448` with a `#5B4A8C` rim light so it reads on Night, teal hoodie `#2F8F8A`, denim `#3A4A8C`, the scarf and scrunchie in brand Marigold. Illustration tints only (src/tokens.mjs `art`). |

## Lines in her voice (samples, not facts)
- "Ek second. Agar light ko bhi aath minute lagte hain, toh hum Suraj ko 'abhi' dekh hi nahi rahe?"
- "Matlab main jitni tez bhaagoon, mera time utna dheere? Toh gym jaana chahiye."
- "Pathik, tum wahan gaye ho. Kaisa tha?"
