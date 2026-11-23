# Lesson: consented AI likeness of a founder for a site's model shots (HeyGen image models)

| Field | Value |
|---|---|
| id | lesson-consented-ai-likeness |
| url | — |
| kind | learning |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Tested 23 Nov 2026 for Unravel: with two reference photos of a consenting founder, the GPT image model in HeyGen create_image kept identity far better than Nano Banana (low-res, loose likeness) or MiniMax 4K (sharp but aged and oily skin). GPT output is about 1088x1920, so upscale 2x with create_image_upscale for scroll-zoom heroes; close-ups made with the chosen full frame as reference stay consistent. |
| useWhen | A site or reel needs realistic model or lifestyle frames before the real shoot, and the person has agreed to an AI likeness. |
| compare | Real shoot (plan with a shot list) always replaces it. |
| tags | ai-image, likeness, consent, heygen, unravel |
| priority | 2 |
| kit | video-kit |
| repoPaths | — |
| basis | used |
| confidence | high |
| health | — |
| overlap | — |
| origin | claude |
| addedBy | claude |
| addedAt | 2026-11-23 |
| updatedAt | 2026-11-23 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Real shoot (plan with a shot list) always replaces it.

## How to use

Ask first (paid call; consent of the person). Upload refs with create_asset_upload, PUT, complete. Generate the full frame (GPT image model, 9:16), pick, upload it, upscale 2x, then close-ups and scenes with it as reference. Prompt: keep identity, natural skin texture (not airbrushed, not oily), wardrobe and light consistent; never draw packs or labels (real pack pixels only). Label every image AI-generated on the page and plan the real shoot to replace it. Keep the reference photos out of the repo. Costs: about 2 credits per image, 4 for the 4K model.

## Install and setup

```
HeyGen MCP connector.
```
