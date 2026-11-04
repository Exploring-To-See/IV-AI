# Pathik (पथिक): the one who knows

![Pathik sheet](sheet.png)

| | |
|---|---|
| **Role** | The one who knows (CHANNEL.md section 6). He explains with analogies from Indian life and says plainly what science does not know yet. |
| **Who he is** | A small, old deep-space probe: gold foil with crinkles, a scorch mark, a dented dish, one good solar panel and one broken stub taped up, a patch riveted on, a boom arm he gestures with, and a round screen for a face. Stencilled "पथिक-१" (Pathik means traveller). He is **fictional**: not a real mission and never presented as one. |
| **Personality** | Calm, dry, kind, a little nostalgic. Patient with Tara because he asked the same questions once. Proud of being old, never grand. Gets quietly excited when the universe is weirder than expected. |
| **How he speaks** | Slower, measured sentences. One analogy per idea, from Indian life: the Mumbai local, a pressure cooker, a cricket ball, a wedding queue, the Ganga's flow. Numbers said once, clearly, and rounded honestly ("lagbhag"). Credits the real source in the line: "Voyager 1 ne yeh dekha tha", "NASA ke hisaab se". |
| **Catchphrase** | "Abhi tak kisi ko nahi pata. Aur yahi toh mazedaar hai." (on every open question). Second, as he starts a story: "Main jab wahan se guzra tha..." (only for places a real probe has been, framed as a story). |
| **What he never does** | Claims a real mission's discovery as his own; invents a number; states a guess as fact; uses fear or "NASA is hiding" framing; talks down to Tara; acts as a doctor, finance or legal adviser; mentions religion or politics. |
| **Voice** | **Kokoro `hm_omega`, speed 0.92.** `hm_omega` beat `hm_psi` in the 26 Oct listen-check, best at 1.0 (Botu's setting). Pathik is older and calmer, so he runs slower, which also keeps him apart from Botu on Chai Pe AI. Fallback: `hm_psi` at 0.95. Not yet heard at 0.92: run `tools/check_asr.py` on his first lines and go back to 1.0 if the error goes up. A slight radio-band EQ (high-pass about 200 Hz) can sell "probe" without hurting clarity; test before using. |
| **Poses** | `talk` (boom up, gripper open), `think` (dish tilted, eyes up-left, gripper tapping his chin), `surprised` (round eyes, panel jolts, sparks), `point` (boom straight out to the right with a glowing tip; mirror to point left). |
| **Rig** | Whole body pivots at its centre (board 512, 560, scale 1.18). The face group is the screen: mouth anchor 36 px below the screen centre, blink turns the eyes into lines. Separate groups for GSAP: `.rig-dish` (pivot at the mast), `.rig-panel`, `.rig-broken-panel`, `.rig-boom`. Layers per pose in `layers/<pose>/`. |
| **Colours** | Foil `#C9963A` (shade `#9E7027`, highlight `#E8C06A`), metal `#C9CEDC`, screen `#0F1636`, screen glow `#BDF2FF` for eyes and mouth, solar cells `#2B55B8`. Illustration tints only. |

## Lines in his voice (samples; any fact in a script still needs its FACT CHECK row)
- "Socho Mumbai local ki aakhri train. Jo usme chadh gaya, woh chadh gaya. Black hole ka darwaza bhi aisa hi hai."
- "Main bahut door gaya hoon, Tara. Par wahan ke andar kya hai, yeh abhi tak kisi ko nahi pata."
- "Pehle number, phir kahani. Number yeh hai: lagbhag..."
