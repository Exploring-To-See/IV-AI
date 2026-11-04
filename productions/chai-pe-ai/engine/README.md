# Chai Pe AI: production engine

Ishan's reference post (@ai.veerse, De39wVMAQlT, slides 1 to 8 from his screenshots, 25 Oct) describes two creator paths that "both start with one chat":
1. **Faceless cartoon channel:** Wan2GP (free, open-source, runs on your own PC) renders the cartoons; Claude writes every episode and its scene prompt; batches render overnight.
2. **Motion-graphics videos:** Claude builds the whole video from files, no After Effects.

Chai Pe AI runs both, pointed at our topic (teaching AI to everyone) instead of kids' cartoons:

| Path | In Chai Pe AI | Tool | Cost |
|---|---|---|---|
| 1. Cartoon scenes | Botu mini-scenes (6 to 10 s) that open and close each reel, and the cartoon cutaways in the YouTube class | Wan2GP on Ishan's PC, image-to-video from the Botu pose PNGs (`brand/botu/`), prompts written by Claude (`wan2gp/botu-episodes-week1.md`) | Free; needs a capable GPU (below) |
| 2. Motion graphics | The reel body: quiz panels, countdowns, stamps, captions, prompt battles | HyperFrames templates in this repo (`templates/reels/ai-ya-asli/`), rendered in Claude Code | Free |

## What the post claims and what we checked
| Claim on the slides | Status |
|---|---|
| Wan2GP is free and open source | **Partly.** Free to use, outputs may be sold, but since v18 the licence is the *WanGP Community License 2.0*, not MIT (the slide says MIT). Credit WanGP when you directly sell or license an output. You may not resell WanGP itself or offer it as a paid service. Checked in `LICENSE.txt` at commit `2c67e50` (25 Oct 2026). |
| Nearly 10,000 GitHub stars | README says it "has just hit 10,000 GitHub stars" (v17.x notes). |
| Runs on your own PC | Yes: NVIDIA GTX 10XX and newer, AMD RDNA 2 to 4; select models from 6 GB VRAM (README). Without such a GPU it does not run. |
| Makes cartoons with sound, LTX-2.5 | README lists LTX-2/2.3/2.5, Wan 2.1/2.2, Hunyuan Video, Kandinsky 6 (synchronised audio) and more. |
| Queue a batch at night, five a day, no credits | README: generation queue and headless mode (`python wgp.py --process my_queue.zip`). Speed depends on GPU; "five a day" is the creator's number, not tested. |
| One channel made $28K in 28 days; a video crossed 2M views in 2 days | **Unverified creator claims.** No source shown. We do not repeat them in our content. |

## Risks to plan around
- YouTube monetisation rules for mass-produced or repetitive AI content, and the "made for kids" rules, decide whether path 1 earns at all. Read YouTube's current YouTube Partner Program policies before planning income from it. Chai Pe AI keeps each video original: Ishan's voice, a new lesson each time, the cartoon is the garnish.
- Never put real people's faces or voices into Wan2GP outputs without rights.
