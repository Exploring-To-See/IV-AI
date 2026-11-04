# IV-AI Brahmand: the final cast direction (4 Nov 2026)

Ishan sent two reference renders (made with another tool) and their prototype kits, and chose (4 Nov):

| Character | Look | How it is made |
|---|---|---|
| **Ishu** | `reference/ishu-hero.png`: the realistic-looking toy in the green floral shirt, black trousers, white sneakers, kada, watch, chain | **HeyGen talking photo** from this image, lip-synced to our Sarvam voice (Kabir). Test: `../parts/ep01-part1/tests/ishu-heygen-test.mp4` (9.8 s, 1080 x 1350, 4 HeyGen premium credits) |
| **IV-AI** | `reference/ivai-satellite-exact.png` (Ishan, 4 Nov: "use this as reference, exact replica") | **The image itself**, cut out (`ivai/ivai-cutout.png`), its printed face removed and the screen rebuilt as a clean glossy dome (`ivai/ivai-base.png`); the face is drawn live on the screen (expressions, blinks, the 9 lip-sync mouths), the thruster pulses, the satellite floats and tilts on a camera-facing card in the 3D scene (`src/ivai-image.js`, used by the kit). Check: `ivai-reference-vs-ours.jpg`, `ivai-expressions.jpg`, stills in `ivai/stills/`. The 3D rebuild (`../cast-v3/src/ivai2.js`) stays as the fallback for turning shots |

The prototype GLBs from the kits are simple procedural models (their own notes say so) and are not used; the reference PNGs are the art direction. The 3D toy Ishu (`../cast-v3/`) stays in the kit as a fallback and for wide shots if needed.

Cost guide (measured): HeyGen photo video about 4 premium credits per 10 s of speech. Ishu speaks about 25 s in a daily part, so roughly 10 credits a part and 70 a week, inside the Pro plan's monthly credits. Sarvam voices about Rs 1 per part.
