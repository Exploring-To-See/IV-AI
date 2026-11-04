# Ishu (ईशु): the curious one with the cheeky eyebrow

![Ishu sheet](sheet.png)

| | |
|---|---|
| **Role** | The viewer's stand-in. He asks the question the viewer is about to ask, guesses (smartly wrong), gets corrected, and says "oh, that changes it" out loud. Co-host of channel 2 with IV-AI; can be reused on Ishan's other channels. |
| **Who he is** | A stylised cartoon of a young Indian man in his late twenties, adult tone: short black hair with a quiff, light stubble, thick expressive eyebrows, a pen behind the right ear, a rust overshirt over a cream tee, indigo jeans, white sneakers. Everyday clothes, no costume, no stereotype props. |
| **Likeness note** | **This is a designed character, not a portrait of Ishan.** No reference photo was supplied, so nothing here copies his face. If Ishan supplies a photo himself, the face (head shape, jaw, hairline, brow weight, skin tone, glasses or not) can be tuned in `src/cast-ishu.mjs` (`face`, `hair`, `brows`) and everything rebuilds. "Ishu" is the family nickname Ishan gave. |
| **Personality** | Friendly, curious, a little cheeky. Quick to be impressed, quick to be sceptical. His eyebrows move first, then his mouth. Never mean, never a clown. |
| **How he speaks** | Hinglish, short lines, a question first. "Ruko, ruko, ek minute." "Matlab yeh pehle se bana hua hai?" "Arre, yeh toh mujhe pata hi nahi tha!" He repeats the number back in plain words so the viewer hears it twice ("Matlab, lagbhag ... ?"). |
| **Catchphrase** | "Ruko, ruko, ek minute!" (before a surprise) and "Yeh bana hua hai ya sirf plan?" (his standing question about any project) |
| **What he never does** | Claims a fact he has not been told by IV-AI or a named source; mocks a place, region, religion or community; talks about politics or religion; poses as an engineer, doctor, lawyer or financial adviser; speaks in Ishan's real voice (no voice clone, ever); appears with a real person's name on screen. |
| **Voice** | **Kokoro `hm_psi`, speed 1.04, then +2 semitones** (ffmpeg `asetrate`, tempo restored) so he sounds younger and brighter. Only four Kokoro Hindi voices exist (`hf_alpha`, `hf_beta`, `hm_omega`, `hm_psi`) and Tara, Pathik, Botu and Dadi use `hf_alpha` and `hm_omega`; `hm_psi` is the one male voice left. Measured median pitch (autocorrelation, 26 Oct 2026): `hm_psi` 129 Hz alone, **149 Hz after the shift**; `hm_omega` (Pathik, Botu) 133 Hz. Fallback: `hm_psi` at 1.0, unshifted. A human should listen: Whisper heard the style-frame line as "नमस्ते मैं इशू". |
| **Poses** | `talk` (right hand open, cheeky right brow), `think` (hand on chin, left arm across, one brow down, one up, eyes up-left), `surprised` (both hands up, brows high, wide eyes), `point` (right arm out to a map, index finger out). |
| **Clothing variation** | **Site visit**: white hard hat with a kesar stripe and a beam-teal badge, hi-vis vest with reflective bands over the cream tee, short tee sleeves. Same head, so the everyday mouth and blink layers fit it unchanged (`cast/ishu/site/`). Use for factory, plant and construction-site episodes. |
| **Rig** | Head group pivots at the neck (board 512, 456). Groups for GSAP: `.rig-head` (tilt 3 to 5 deg toward IV-AI, eyebrows are baked per pose), `.rig-body` (breathe scale 1 to 1.012, origin at the feet), `.rig-arm-l`, `.rig-arm-r`. Mouth anchor at head-local (0, -104). |
| **Colours** | Skin `#A86D48` (shade `#6B3B26`, lit `#D49A6C`), hair `#1B1620`, overshirt `#B4532E`, tee `#EFE6D2`, jeans `#2C3A5E`, sole `#F2792C`; site vest `#FF8F1F`. Illustration tints only, never text. He is lit warm from the key side and rimmed in IV-AI's beam teal on the other. |

## Lines in his voice (samples; any fact in a script still needs its FACT CHECK row)
- "Ruko, ruko, ek minute. Yeh line bani hui hai ya sirf naksha-pe hai?"
- "Matlab sirf dotted line? Yani abhi sirf plan hai."
- "Arre, yeh toh mujhe bhi pata nahi tha. IV-AI, dikhao!"
