# IV-AI cast: Ishu + IV-AI

A proposal for Ishan to approve; nothing here is public. Sheets and voices: `ishu/CHARACTER.md`, `ivai/CHARACTER.md`. The look is the lit style (`../BRAND.md`).

![pair sketch](pair-sketch.png)

## 1. IV-AI: three options on one sheet, then a pick

![options](ivai/options-sheet.png)

| | Option | For | Against |
|---|---|---|---|
| **A (picked)** | **Pin Orb**: a glass orb head over a V of light = the silhouette of a **map pin**; face = eyes, brows, an **I** nose and a **V** mouth in ink on lit glass; arms of light with glowing fingertips; a tilted projection ring | The silhouette says "maps" before anything else. It uses the brand letters in the face itself (I and V), so the character *is* the logo (the pin mark is its face). Ink on lit glass cannot be mistaken for Pathik's glowing line-face on a dark screen. A round head with big eyes and eyebrows gives the most expressive 9-mouth lip-sync and clean blinks. Holds up at 64 px (a teal pin with a ring). All four poses work (hands up, chin, arms up, arm out). | A spherical head limits head turns (it stays front-facing; the cast is drawn to face camera anyway). A glass look needs care to stay readable on a light background (checked on paper). |
| B | **Glyph Sprite**: a capsule head that is the "I" over a chunky V cloak | Literal: the letters are the body | Reads as a letter V with a pill on top; the face is just two dots and a smile (no brows, no personality); arms are not part of a V; it is the closest to a mascot, and the weakest at "draws maps" |
| C | **Dividers**: a map-maker's compass with a hinge-ball head, V legs, a dotted I line between | A lovely, honest map-maker tool; very different from Botu and Pathik | Legs cannot gesture or point; it draws circles, not routes; the face has no brows; it cannot hold a table; reads as a tool, not a companion |

Why A, in one line: it is the only option where the logo, the silhouette (pin), the face (I and V) and the job (a light fingertip that draws maps) are the same drawing.

## 2. What is in this folder

| Path | What |
|---|---|
| `ishu/`, `ivai/` | `CHARACTER.md`, `sheet.png` (poses, mouth set, blink, small-size test, on paper), poses `{talk,think,surprised,point}.svg/.png` (1024 x 1024, transparent, default mouth, eyes open), `face-<pose>.svg/.png`, `layers/<pose>/` |
| `ishu/site/` | Ishu's clothing variation: hard hat + hi-vis vest; poses and bases (the everyday mouth and blink layers fit it) |
| `<who>/layers/<pose>/base` | the pose with no mouth and eyes open (1024 board) |
| `<who>/layers/<pose>/mouth-{X,A,B,C,D,E,F,G,H}` | one mouth shape each, already placed for that pose: stack on `base` with no offset |
| `<who>/layers/<pose>/blink` | closed eyes, stack on top while blinking |
| `ivai/options-sheet.png` | the three IV-AI options |
| `mouth-alignment-sheet.png` | every pose x every mouth, stacked from the PNG layers |
| `pair-sketch.svg/.png` | Ishu and IV-AI at the hologram map table |
| `rig.js`, `rig.json` | everything above as data for HyperFrames (below) |

Counts: 2 characters x 4 poses x (1 base + 1 blink + 9 mouths) = 88 layer PNGs, plus 8 pose PNGs, 8 face crops, 4 site-outfit poses and bases, each as SVG and PNG.

## 3. Mouth set (Rhubarb Lip Sync letters)

| Letter | Shape | Sounds |
|---|---|---|
| X | rest, relaxed | silence |
| A | lips pressed | M, B, P |
| B | slightly open (Ishu: teeth showing) | K, S, T, EE and most consonants |
| C | open | EH, AE |
| D | wide open | AA |
| E | rounded | AO, ER |
| F | puckered | OO, W |
| G | upper teeth on lower lip | F, V |
| H | open, tongue up | L |

IV-AI's nine mouths are all built from the **V**: soft V (X), flat V (A), small open V (B), open V with a tongue (C, D, H), round (E, F), V with a light top bar (G).

**Alignment by construction:** every mouth and blink is drawn inside the head's own transform, so a layer lands exactly where the in-head mouth lands in every pose. `src/build.mjs` checks all **72 combinations** (2 characters x 4 poses x 9 mouths): the separate layer's box is within **0 px** of the in-head mouth, and every shape stays inside the face (Ishu's face ellipse, IV-AI's orb). Result in `../build-report.json`; `mouth-alignment-sheet.png` is the visual proof.

The style frame drives mouths from loudness and brightness of each voice (`style-frame/src/mouth.py`); for phoneme-accurate shapes run Rhubarb (MIT) with `--recognizer phonetic` on each character's wav and use its letters directly.

## 4. Using the rig in HyperFrames

```html
<script src="../../cast/rig.js"></script>
<svg viewBox="0 0 1024 1024" id="ishu"></svg>
<script>
  const P = IVAI_RIG.characters.ishu.poses.talk;
  const svg = document.getElementById('ishu');
  svg.innerHTML = P.base;                                    // has empty .rig-mouth-slot and .rig-blink-slot groups inside the head
  const slot = svg.querySelector('.rig-mouth-slot');
  const setMouth = (L) => { slot.innerHTML = P.mouths[L]; }; // hard switch per frame, hold >= 2 frames, no tween
  const blink = (on) => { svg.querySelector('.rig-blink-slot').innerHTML = on ? P.blink : ''; };
</script>
```

Or, as the style frame does, stack the PNG layers (cheaper to render: the SVGs use blur filters). Groups to animate with GSAP (pivots in `rig.json`): Ishu `.rig-head`, `.rig-body`, `.rig-arm-l/r`; IV-AI `.rig-head`, `.rig-body`, `.rig-ring-back/front`, `.rig-arm-l/r`, `.rig-hand-l/r`. Motion rules: `../BRAND.md` section 7. To change a pose or a face, edit its parameters in `src/cast-ishu.mjs` or `src/cast-ivai.mjs` and rebuild; never redraw by hand.

**Rig caveat:** poses are held drawings (cut between them on beats, as the style frame does); arms are baked into each pose, so a live arm sweep needs a new pose or a split-arm layer (not built).

## 5. The map-table prop

`../brand/props/map-table.png` (transparent, 1000 x 600 box) is a hologram table: slate slab and pedestal, a teal rim, a glowing map plane with a sample coast, river, a city of rising blocks, one built line and one proposed dashed line, and a light cone. `ivai-with-map-table.png` shows IV-AI behind it with its hands on the rim. The map is schematic and not a real place.

## 6. Wan2GP (later, on Ishan's GPU)

Use `<who>/<pose>.png` on an Ink background as the reference still. IV-AI is a non-human face (a glass orb), which talking-head models are not trained on: test one clip first (as for Pathik and Botu). Ishu is a lit 2D human and the better bet for InfiniteTalk or MultiTalk. Nothing here was run on a GPU.
