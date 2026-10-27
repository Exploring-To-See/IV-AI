> **Rejected by Ishan, 27 Oct 2026: "Change back to what it was. This look's bad."** Ishu stays the v3 3D toy (`../cast-v3/`). Kept here as the record of the anime try; the satellite logo code moved to `../cast-v3/src/page.mjs`.

# IV-AI Brahmand cast and page v4: for Ishan's approval

27 Oct 2026. Ishan's answers to the v3 sheet: IV-AI's voice = Sarvam Anand, calendar Part 1 Sunday to Part 7 Saturday, thumbnails A/B both, **the channel logo is the IV-AI satellite**, and Ishu: **"make it look like a proper anime 3D character, sharp like the IV-AI satellite"**. **Look first: `APPROVAL-SHEET.png`.** Stills only; no video until Ishan approves. Everything on screen is English. Nothing is public.

| Folder | What |
|---|---|
| `APPROVAL-SHEET.png` | the decisions so far, Ishu v4, the satellite logo and page kit, the voices, what is left |
| `ishu/ISHU-SHEET.png` | two rooftop heroes with IV-AI, 6 expressions, the 9 lip-sync mouths + smile, 6 poses, turnaround, upper body |
| `page/` | the page kit with the satellite logo: `logo/mark.png` (the logo), lockups (logo + IV-AI over BRAHMAND + tagline), profile picture (+ 110 and 48 px test), banner + safe-area guide, watermark, thumbnails A and B, reel covers + grid, caption style frame, YouTube and Instagram mocks |
| `src/ishu.js` | the anime model: toon materials (hard bands, anime rim, hair "angel ring"), inverted-hull ink outlines, painted anime eyes, brows, nose shade, mouths and stubble on the face texture, sharp hair locks, about 5.5 heads tall |

What changed from v3 (`../cast-v3/`, the 3D toy): toon shading and outlines instead of soft plastic; painted anime eyes instead of eyeballs; sharp pointed locks; taller, slimmer anime proportions; a smooth stubble tone. The likeness from Ishan's photos (`../cast-v3/LIKENESS.md`) carries over.

Build (PowerShell, repo root):
```
node productions/brahmand/cast-v4/src/build.mjs          # everything (about 4 min here)
node productions/brahmand/cast-v4/src/build.mjs ishu     # or: page, sheet
node productions/brahmand/cast-v4/src/test.mjs <dir>     # quick look: head front, 3/4, full body
```

Still for Ishan: approve Ishu v4 (or name what to change), approve the satellite logo and profile picture, check the handles `@IVAIBrahmand` / `@ivai.brahmand`.
