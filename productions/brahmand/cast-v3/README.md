# IV-AI Brahmand cast and page v3: for Ishan's approval

27 Oct 2026. Ishan's answers to the week-1 plan PDF: the name is **IV-AI Brahmand**, Ishu is the **3D toy**, modelled on his photos, captions (a), titles in English, Sarvam for voice. **Look first: `APPROVAL-SHEET.png`.** Stills only; no video until Ishan approves. Everything on screen is English. Nothing is public.

| Folder | What |
|---|---|
| `APPROVAL-SHEET.png` | one tall sheet: the decisions, Ishu v3, the renamed page kit, the voice picks, what is left to pick |
| `ishu/ISHU-SHEET.png` | the full Ishu sheet: two rooftop heroes with IV-AI, 6 expressions, the 9 lip-sync mouths + the smile, 6 poses, turnaround (front, 3/4, side, back), upper-body details |
| `ishu/` | the stills on their own (transparent PNGs except the heroes) |
| `page/` | the cast-v2 page kit renamed and re-shot: `logo/` (IV-AI over BRAHMAND), profile picture, banner + safe-area guide, watermark, thumbnails A and B, reel covers + grid, caption style frame, YouTube and Instagram mocks |
| `LIKENESS.md` | which photo features the model carries and where |
| `ref-photos/` | Ishan's photos: local only, gitignored |
| `src/` | `ishu.js` (the three.js model), `stage.html` (the cast-v2 stage with the new Ishu), `page.mjs` (renamed page kit), `sheets.mjs`, `build.mjs`, `test.mjs` / `test2.mjs` (quick looks) |

Build (PowerShell, repo root; Playwright from `productions/brahmand/brand/src` once):
```
node productions/brahmand/cast-v3/src/build.mjs          # everything (about 4 min here)
node productions/brahmand/cast-v3/src/build.mjs ishu     # or: page, sheet
```
IV-AI, the sky, Saturn and the rooftop plate come unchanged from `cast-v2/` and `style-frame/`. cast-v2 stays as the record of the four options.

Still for Ishan: approve Ishu v3 (or say what to change), the voices (`../voice-test/`), thumbnail A or B, check the handles `@IVAIBrahmand` / `@ivai.brahmand`, the calendar.
