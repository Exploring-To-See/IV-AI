# Turf Slam Floodlit: assets to render in GPT

The Floodlit page (`site/design-floodlit.html`) already has a slot for each file below. Render them in ChatGPT (image generation), save them with the exact file name, and send them back; they go in `site/assets/gen/`. The page checks for each file on load and uses it if it is there; until then it shows a flat fallback. No code change is needed to switch them on.

Ask for a transparent background where it says so (ChatGPT can do this when asked). Ask for no text, no logos and no people in every image.

| # | File | Replaces | Size and format |
|---|---|---|---|
| 1 | `ball.png` | The flat red ball: progress rings, every delivery, error bullets | 1024×1024, transparent PNG |
| 2 | `bail.png` | The flat bails that fly off on a valid submit | 1024×256, transparent PNG |
| 3 | `willow.webp` | The flat bat blade behind every text field | 2048×256 (any image format is fine; it gets converted) |
| 4 | `grip.webp` | The flat bat handle that holds each field's icon | 512×512 |
| 5 | `turf.webp` | The flat green pitch surface of the form card | 1024×1024, must tile |
| 6 | `bg-desktop.webp` | The background photo on wide screens (optional) | 2560×1440 |
| 7 | `bg-mobile.webp` | The background photo on phones (optional) | 1290×2796 |

## Prompts (paste one at a time)

**1. ball.png**
> A photorealistic red leather cricket ball, seen straight on from the front, the white stitched seam running vertically through the centre. Soft studio light from the top left, fine leather grain, very slight wear. Perfectly circular and filling the frame edge to edge. No shadow, no text, no logo. Transparent background. Square, 1024×1024.

**2. bail.png**
> A single wooden cricket bail, pale varnished ash wood, lying horizontally, seen from the side. Soft even studio light. Tightly cropped to the bail. No shadow, no text. Transparent background. 1024×256.

**3. willow.webp**
> A flat, evenly lit close-up texture of the face of a new English-willow cricket bat: pale cream wood with fine, straight, vertical grain lines. Subtle and calm, with no stickers, logos, text, edges or shadows. Seamless when repeated left to right. Wide strip, 2048×256.

**4. grip.webp**
> A flat, evenly lit top-down texture of a black rubber cricket-bat handle grip with fine raised rings. No logo, no text, no shadows. Seamless and tileable. 512×512.

**5. turf.webp**
> A top-down, seamless, tileable texture of short artificial cricket turf in a deep natural green, with fine blade detail and slight natural irregularity. No lines, no stripes, no shadows, no objects. Evenly lit. 1024×1024.

**6. bg-desktop.webp** (optional: only if you want to replace the current photo)
> A realistic night photograph of a community turf cricket ground under floodlights, 16:9. Elevated view from behind one end, looking down the pitch. Floodlight towers on, a pavilion with warm lights on one side, palm trees and a distant city skyline. The field is empty: no people, no players. No text, no logos, no watermark. Deep navy sky; keep the top third of the frame calm and dark so a logo can sit there. 2560×1440.

**7. bg-mobile.webp** (optional, same scene)
> The same night cricket ground, portrait 9:16, the pitch in the lower half of the frame and the top third calm dark sky for a logo. No people, no text, no logos. 1290×2796.

Note: the original brief said to keep the supplied turf photo and not swap in a generic stadium. Items 6 and 7 are optional; the current photo stays until a new file is added.

## What gets checked when they come back

- Transparent edges are clean (no white halo) on the ball and the bail.
- The ball is a full circle filling the square, so it lines up with the rings.
- Textures repeat without a visible seam.
- Nothing in any image contains text, a logo or a person.
- Files are compressed for the web (WebP, a few hundred KB at most) before they are published.
