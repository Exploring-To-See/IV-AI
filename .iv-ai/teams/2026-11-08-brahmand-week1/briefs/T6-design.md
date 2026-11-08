# T6 (designer): covers, thumbnails and banner, reviewed and rebuilt if better

Inputs: `productions/brahmand/launch/kit-v2/` (`out/` assets, `src/build.cjs`, `plates/`, `README.md`, `sheet-covers.jpg`, `sheet-thumbs.jpg`), `productions/brahmand/brand/BRAND.md` (tokens, fonts), `research/creators/brahmand-copy-and-avoid.md` (thumbnail lane), your memory `.iv-ai/memory/designer.md`.

Do:
1. Load these skills:
   - `plugins/ishan-kit/skills/style-library/SKILL.md` (especially style S11, the thumbnail template)
   - `plugins/marketing-kit/skills/thumbnail-design/SKILL.md` (CLICK)
   - `plugins/design-kit/skills/impeccable/SKILL.md` (critique and audit)
   - `plugins/ishan-kit/skills/effects-playbook/SKILL.md`
2. **Critique.** Score the 9 covers, 3 long-video thumbnails, banner, profile picture and highlight cover against CLICK and impeccable.
   - Mobile legibility: view at 390 px wide for covers and 320 px for thumbnails.
   - One focal point.
   - One Marigold element.
   - Text inside the Instagram 3:4 grid crop (y 240 to 1680 on 1080×1920).
   - The open lane from the creator study: illustrated character, no black-space-with-yellow-words AI look.
3. **Improve.**
   - Copy `src/build.cjs` to `agents/designer/out/build.cjs`, change it, and render into `agents/designer/out/render/`. Run from `productions/brahmand`, with OUT pointed at your folder. Do not write into `launch/kit-v2/out/`.
   - Consider real NASA/ESA imagery from the library (`library/motion-animation/asset-esa-webb-hubble.md`, `asset-nasa-3d-resources.md`) where an AI-photoreal plate looks generic. Only use it if the licence is clear and the credit is written into the image or the README.
   - All text stays English, Roman script.
4. Make a before/after contact sheet: `agents/designer/out/before-after.jpg`.

Deliverables:
- `agents/designer/out/DESIGN-REVIEW.md` (scores, issues, what changed and why)
- `out/build.cjs`
- `out/render/*`
- `out/before-after.jpg`

Accept:
- Every asset is scored.
- Every rendered cover keeps its text inside the 3:4 crop (state how you checked).
- Text is readable at 390 px: attach small-size previews in the contact sheet.
- No paid tools are used.

## Report (end your final message with this block)
```
REPORT
status: done | blocked | failed
deliverables: [paths]
acceptance: [each criterion: pass/fail + evidence]
requests: [{ act, to, subject, body, needs_human }]
lessons: [one-line durable lessons]
skills_used: [names]
```
