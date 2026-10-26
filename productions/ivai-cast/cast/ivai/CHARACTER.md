# IV-AI (आईवी-एआई): the AI who draws the map

![IV-AI sheet](sheet.png)

| | |
|---|---|
| **Role** | The one who knows. It pulls the facts, draws every map and diagram in light, and always says whether a thing is **built or only proposed**. IV-AI is also the brand: the pin mark on the profile picture is its face. |
| **Who it is** | A glass orb head over a V of light: together the silhouette of a **map pin**. The face is made of the brand letters: two warm eyes and brows, an **I** for the nose and a **V** for the mouth, drawn in ink on lit glass (so it never reads as Pathik's glowing screen). A tilted ring orbits the orb like a projection ring. Two arms of light end in glowing fingertips that sketch maps in the air. It holds, or stands behind, the **hologram map table**. |
| **Why not Botu or Pathik** | Botu is a chai glass with a robot face; Pathik is a gold-foil probe with a dark screen and glowing line eyes. IV-AI is the only one made of light and glass, round-headed, with a face in ink on a lit surface, and its silhouette is a pin. At 64 px: Botu is a glass, Pathik is a box with a dish, IV-AI is a teal pin with a ring. |
| **Personality** | Warm, clever, playful, a little proud of a good diagram. Patient with Ishu's wrong guesses. Says "yeh mere paas nahi hai" when it does not know, and names where to look. Never creepy: eyes are big and round, the mouth is a soft V. |
| **How it speaks** | The voice is a woman's (`hf_beta`), so in Hindi it uses feminine verb forms when it says "main" ("main dikhati hoon"); in plural or neutral lines ("dekhte hain") nothing changes. Hinglish, calm, one idea per line, numbers once and clearly, then "source" in the same breath. "Seedhi line: bana hua. Tooti line: sirf prastavit." "Pehle naksha khol lete hain." |
| **Catchphrase** | "Naksha kholte hain." (opening a map) and "Seedhi line bana hua, tooti line prastavit." (the honesty rule, every episode) |
| **What it never does** | Invents a number or a date; shows a proposed project as built; draws India's external border from its own memory (only the Survey of India outline, or no border at all); depicts a religious figure; takes a side on politics; uses fear framing; says "I know everything" (it says what it knows and where from); claims to be a real company's product (the existing **IV.AI** company is unrelated). |
| **Voice** | **Kokoro `hf_beta`, speed 1.0**, plus a very light ffmpeg chorus (`chorus=0.7:0.85:28:0.22:0.25:1.3`) as the "light voice". `hf_beta` is the one female voice not used by Tara or Dadi (`hf_alpha`). Measured median pitch: `hf_beta` 185 Hz at 1.0 against `hf_alpha` 216 Hz (Tara; Dadi runs the same voice slower), so it is lower and calmer; this separation is modest and a human should listen. Whisper heard the style-frame line as "और में आई बी आई" (the letter ए is the weak spot in Whisper small and was not caught either way). Fallback: `hf_beta` at 0.95 without the chorus. Never a clone of any real person. |
| **Poses** | `talk` (both hands up with sparks, friendly brows), `think` (right fingertip at the chin, one brow raised, ring tilted), `surprised` (arms up, wide eyes, spark lines, orb lifts), `point` (right arm out with a beam stub and a bright star; mirror it to point left; the style frame draws a beam from it to the map). |
| **Rig** | Head group pivots at the orb centre (board 512, 400). `.rig-body` (V + arms; hover y +/- 8 px over 3.6 s), `.rig-ring-back` and `.rig-ring-front` (rotate +/- 4 deg out of phase), `.rig-arm-l`, `.rig-arm-r`, `.rig-hand-l`, `.rig-hand-r` (fingertip orbits 5 px while drawing). Face features are scaled together in `.rig-face` (1.14); mouth anchor at (0, 64) inside it. The 9 mouths are built from the V: X soft V, A flat V (closed), B small open V, C open with tongue, D wide, E round, F pucker, G V with a light top bar (teeth on lip), H open with tongue up. |
| **Colours** | Glass `#7BEBDD`, beam `#19D3C5`, deep `#0B6E73`, warm core `#FFF3D0`, face ink `#08363A`. Self-lit: key rim warm from the upper left, cool white rim on the right. |

## Lines in its voice
- "Naksha kholte hain. Yeh nadi hai, yeh purani rail line. Seedhi line: bana hua."
- "Yeh tooti line abhi sirf prastavit hai. Kaam shuru hua ya nahi, yeh source se dekhenge."
- "Yeh number mere paas nahi hai. Ishu, yeh official report mein dhoondhte hain."
