# Wan2GP (WanGP): local AI video, image and audio studio for low-VRAM GPUs

| Field | Value |
|---|---|
| id | repo-wan2gp |
| url | https://github.com/deepbeepmeep/Wan2GP |
| kind | repo |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | Open-source app by DeepBeepMeep that runs video models (Wan 2.1/2.2, LTX-2/2.3/2.5, Hunyuan Video, Kandinsky 6 with synced audio, MiniMax H3 and more), image, speech and music models on your own PC through a local web UI, with a generation queue and headless batch mode. v18.21 on 21 Oct 2026; select models need only 6 GB VRAM; NVIDIA GTX 10XX and newer, AMD RDNA 2 to 4. |
| useWhen | Free cartoon or b-roll clips without credits when Ishan's own PC has a capable GPU: Chai Pe AI's Botu scenes, Kendu or Sprint Society cutaways. Not for cloud sessions (no GPU). |
| compare | The only free, local video-generation route in the library; HeyGen and other model APIs are paid (ask first). HyperFrames and the Craft apps make motion graphics, not generated footage. |
| tags | video-generation, local, open-source, ltx, wan, low-vram, chai-pe-ai |
| priority | 1 |
| kit | — |
| repoPaths | `productions/chai-pe-ai/engine/wan2gp/SETUP-WINDOWS.md` |
| basis | read-repo |
| confidence | high |
| health | stars: about 10,000 (README, Oct 2026); lastCommit: 2026-10-25; license: WanGP Community License 2.0 (not MIT): free use incl. commercial outputs, credit WanGP when directly selling outputs, no reselling or hosted paid access to WanGP itself; pinned: 2c67e50c8ed2c7074b4060bf6d6372af593a55ec |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-10-25 |
| updatedAt | 2026-10-25 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** The only free, local video-generation route in the library; HeyGen and other model APIs are paid (ask first). HyperFrames and the Craft apps make motion graphics, not generated footage.

## How to use

Follow productions/chai-pe-ai/engine/wan2gp/SETUP-WINDOWS.md: check the GPU with nvidia-smi, clone at the pinned commit, conda env per docs/INSTALLATION.md, python wgp.py, image-to-video from a character PNG to stay on-model, Save Queue and run overnight with python wgp.py --process <queue>.zip.

## Install and setup

```
Windows, Anaconda PowerShell: git clone https://github.com/deepbeepmeep/Wan2GP.git; git checkout 2c67e50c8ed2c7074b4060bf6d6372af593a55ec; conda create -n wan2gp python=3.11.14; then the PyTorch and requirements lines from docs/INSTALLATION.md for your card.
```

## Captured text

> Vetted 25 Oct 2026 by reading README.md, LICENSE.txt and docs/INSTALLATION.md at the pinned commit; no scripts were run. Found via Ishan's @ai.veerse reference (ig-De39wVMAQlT), whose slide calls it MIT: outdated. Optional DLSS 5 components ship closed-source binaries; skip them. Civitai LoRA downloads need an API key.
