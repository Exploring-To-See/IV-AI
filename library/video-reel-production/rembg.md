# rembg: local background removal (MIT code; pick the model by licence)

| Field | Value |
|---|---|
| id | rembg |
| url | https://github.com/danielgatis/rembg |
| kind | repo |
| bucket | Video and reel production (`video-reel-production`) |
| status | active |
| summary | A Python CLI and library that removes image backgrounds locally with ONNX models (u2net family, isnet, sam, BiRefNet family, bria-rmbg), plus optional cloud backends. |
| useWhen | Cutting out product shots (jars, bottles) for a web hero, a fly-to-bag animation, a packshot or a film layer, without a paid service. |
| compare | The Adobe connector's image_remove_background does the same job in the cloud; rembg is local and free once the model is on disk. packshot-guide covers shooting; this covers cut-outs. |
| tags | background-removal, product-photo, cutout, local, licence-trap |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-11-22; stars: 25600; lastCommit: 2026-11-05; license: MIT (code); model weights carry their own licences; pinned: 991927b |
| overlap | — |
| origin | ishan |
| addedBy | — |
| addedAt | 2026-11-22 |
| updatedAt | 2026-11-22 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** The Adobe connector's image_remove_background does the same job in the cloud; rembg is local and free once the model is on disk. packshot-guide covers shooting; this covers cut-outs.

## How to use

Always pass a commercially usable model: rembg i -m birefnet-general in.jpg out.png (BiRefNet, MIT) or -m u2net (smaller, blockier edges). Never rely on the default: the default is bria-rmbg (BRIA RMBG-2.0, CC BY-NC 4.0, commercial use needs a paid agreement). Do not use the withoutbg or atlascloud backends (cloud, keyed, images leave the machine). Check edges at 100 percent before use.

## Install and setup

```
pip install rembg (pin the version; models download on first use to ~/.rembg/models or $REMBG_HOME). Windows PowerShell works the same.
```

## Captured text

> Filed on 22 Nov 2026 from Ishan's screenshots (an Instagram reel and X posts listing design resources), asked for the Unravel Beauty Secrets website v2 and its future brand film. Instagram and X were not opened (they refuse automated readers); everything was checked from the names. README line on bria-rmbg: 'RMBG-2.0 is released under a BRIA license that requires a paid agreement for commercial use.' Hugging Face briaai/RMBG-2.0 confirms CC BY-NC 4.0. Not installed or run while vetting.
