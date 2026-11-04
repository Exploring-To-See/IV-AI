# Compute, open models and publishing automation for a daily cadence (R11)

Date: 26 Oct 2026. Author: researcher R11, team `2026-10-26-channel2`.
Ishan's asks (26 Oct): ship **1 YouTube video a week, 1 Short a day, 1 Instagram Reel a day, plus Instagram long-form if allowed**; "can you think of 2 ways: more free AI compute via GitHub / open-source AI / cheap models that deliver the same results if not better?"; and "tell me what we can fit under ₹5-6k".

How this was checked: official pages read on 26 Oct 2026 (GitHub Docs, Hugging Face Docs, RunPod, Modal, Lightning, Sarvam, Cloudflare, AWS, Google developer docs, Instagram, HeyGen developer docs), licence files fetched from raw.githubusercontent.com and huggingface.co, and Hugging Face model metadata from its API. Where an official page would not load (Kaggle docs, Colab pricing, Meta Business Help, ManyChat, Namecheap/GoDaddy) it is said so and any number from a blog is labelled "blog". **Exchange rate used: ₹95.1549 per USD, RBI Reference Rate (published by FBIL) at 1:00 pm on 26 Oct 2026, read on rbi.org.in; a cross-check on api.frankfurter.dev gave 95.18.** All ₹ figures are USD times that rate, rounded. No paid call, signup or public post was made. One local benchmark was run (section A.4).

---

## 1. What fits under ₹5-6k a month (the direct answer)

**Short answer.** The cadence fits comfortably inside ₹5-6k, and most of it fits inside ₹0. The reason is arithmetic, not luck: the expensive thing (the lit "elite" frames at 1.6 s each) is only 20 to 25% of an episode, it can be split into independent 15 s plates that render in parallel on free CPU runners, and the voice, the biggest "paid tool" in most channels, costs about ₹55 to ₹500 a month with Sarvam. A rented GPU is the only line that moves the bill, and it buys **generated clips**, not faster lit frames, unless a test proves Chrome can use the rented GPU for WebGL (it is untested, section A.5).

### 1.1 Bill of materials (all prices dated 26 Oct 2026, rate ₹95.1549 per USD)

| Line | What it is | Official price | ₹ per month | Source |
|---|---|---|---|---|
| GitHub Actions, Free plan | 2,000 min/month on private repos, Linux 2 vCPU / 8 GB, 20 concurrent jobs, 6 h per job | $0; overage Linux 2-core $0.006/min | 0 (overage ₹0.57/min) | docs.github.com billing + runners + limits |
| Cloudflare R2 | store finished plates, 10 GB-month free, egress free | $0.015 per GB-month above free | 0 (100 GB would be about ₹143) | developers.cloudflare.com/r2/pricing |
| Modal Starter | "$30 of free compute per month" for GPUs and CPUs; per-second billing | L4 $0.000222/s = $0.80/h, A100 40 GB $2.10/h, H100 $3.95/h | 0 for the first ₹2,855 of use (about 37 L4-hours or 15 L40S-hours) | modal.com/pricing |
| RunPod GPU, community cloud | RTX 4090 $0.34/h, L4 $0.44/h, RTX 3090 $0.22/h; billed per second | | 4090: ₹32/h. 40 h = ₹1,296 | runpod.io/pricing |
| RunPod GPU, secure cloud | RTX 4090 $0.89/h, L4 $0.59/h, L40S $1.09/h | | 4090: ₹85/h. 30 h = ₹2,541 | runpod.io/pricing |
| RunPod storage | network volume $0.07 per GB-month (under 1 TB); a stopped pod's volume disk $0.20 per GB-month; container disk erased when stopped | | 50 GB network volume = ₹333 | docs.runpod.io/pods/pricing |
| Sarvam Bulbul TTS | v4 Flash ₹1.00 and v3 ₹3.00 per 1,000 characters, pay as you go, no monthly fee ("Pro" plan is ₹9,999 a month and not needed) | as stated | about 53,400 characters a month (4 long episodes at about 8,400 characters + 30 Shorts at about 660) = **₹53 on v4 Flash, ₹160 on v3, ₹480 on v3 with 3 takes of everything** (character counts are my estimate: 1,400 words per 10 minutes at about 6 characters a word) | sarvam.ai/api-pricing |
| Domain | one .com | not readable (Cloudflare and Namecheap pages gave no price or 403) | about ₹85 a month if a .com is about ₹1,000 a year (**my assumption, unverified**) | none |
| HeyGen Cloud render (optional) | `hyperframes cloud render`, per minute of output video | Enterprise table: 1080p/30 = 0.1 credit/min, credit = $0.50, so $0.05/min; a search snippet of the self-serve help page says $0.10/min (page body did not load, **unverified**) | 10-min episode = ₹48 to ₹95; one 45 s Short = ₹3.6 to ₹7.1. Works only if our WebGL plates render correctly there (**untested**) and only on API credits, which HeyGen says are separate from the web subscription | developers.heygen.com/docs/enterprise-pricing, help.heygen.com/en/articles/10060327 |
| Comment-to-DM tool (only if wanted) | ManyChat | official pages gave 403; blogs say contact-based plans since 2 Mar 2026 with Pro about $29 a month billed yearly | about ₹2,760 (**blog only**) | blogs, not verified |
| YouTube Data API, Meta Business Suite, YouTube Studio scheduling | publishing automation | no charge found | 0 | section C |

**Already paid by Ishan (treated as sunk, as asked).**
- **Claude**: needed; it is the team.
- **HeyGen Pro**: HeyGen's own plan page says Pro is "from $49" a month (about ₹4,663) with 1,000 credits at the starting tier, and that credit-based subscriptions "are separate from API plans" (help.heygen.com/en/articles/15125761, 26 Oct 2026). Nothing in this plan needs the web subscription: HyperFrames is Apache-2.0 and local, voices come from Kokoro or Sarvam, and HeyGen's cloud render bills API credits. So **if Ishan is not making avatar videos with it, HeyGen Pro is the one subscription that is arguably wasted for this cadence, and dropping it after the 5 Nov reset would free roughly the entire ₹5-6k tier** (I cannot see his exact tier; the page says monthly subscribers' unused credits carry over for one extra cycle, so use the 265 credits first). That is his decision; I have not changed anything.
- Hugging Face PRO ($9, ₹856) and ElevenLabs Starter ($6, ₹571) are **not** needed and are not in any tier below.

### 1.2 Three tiers and what the cadence looks like in each

Definitions. **Lit** = the full elite style (rooftop, planets, foil Pathik): measured 1.6 s per 1080p frame on the 4-CPU cloud container. **Template** = DOM/SVG/GSAP scenes (maps, charts, cards, captions): about 16 frames/s at 1080p on the same box. A 10-minute episode is about 18,000 frames; at 20 to 25% lit that is 3,600 to 4,500 lit frames (8 to 10 plates of 15 s). Ishan's hours are my estimates, not measurements.

| | **Tier ₹0** | **Tier about ₹2,000** | **Tier ₹5,000 to ₹6,000** |
|---|---|---|---|
| Spend (itemised) | Actions free minutes, Modal $30 credit, R2 free, Kokoro (CPU) | RunPod community 4090 40 h ₹1,296 + 50 GB network volume ₹333 + Sarvam v3 about ₹160 + domain ₹85 + reserve about ₹126 = **about ₹2,000** | RunPod secure 4090 30 h ₹2,541 + community 4090 40 h ₹1,296 + 100 GB network volume ₹666 + Sarvam v3 with 3 takes ₹481 + HeyGen cloud render trial ₹300 + 2 domains ₹170 = ₹5,454, **reserve ₹546** = **₹6,000** |
| 1 long a week | Lit plates (20%) rendered in parallel on Actions; template parts (80%) on Actions; Kokoro Hindi voice (graded C by its own voice table) or Ishan's voice | same, plus 10 to 15 generated 5 s clips a week from a rented 4090 for hero shots; Sarvam v3 narration | same, plus roughly 30 generated clips a week and a second full pass if a take fails; the GPU can also be used to test hardware WebGL (A.5) |
| 7 Shorts + 7 Reels a week | 100% template, one master file per day, posted to both apps; no lit frames (or one reused 3 to 5 s lit plate as a cold open) | template, plus one lit or generated hero second in about 2 of the 7 | template, plus a lit or generated hero second in about 4 of the 7 |
| Instagram long-form | cut a 2 to 3 minute version of the episode as a Reel (see C.5) | same | same |
| Full-lit share of runtime | 20 to 25% of the episode, **all new in month 1, about half reused from month 2** | 20 to 25% plus clips | 25% plus clips |
| Actions minutes used (my model, section A.4) | about 630 to 1,260 a month all-new (+20% overhead = 760 to 1,500); about 380 to 630 with 50% plate reuse. Inside 2,000 | about the same | about the same; the GPU is not on the render path |
| Ishan's hours a week | about 3.5 (script 45 min, listen to voice 15, preview review 45, final go 20, Shorts review 7 x 5 = 35, topic choice 30, odds 30) | about 3.5 | about 3.5, plus about 1 h in week 1 for the GPU test |
| What you lose | Hindi voice quality (grade C), no generated clips beyond Modal credit, Actions terms are a grey area (see A.1) | little | little |

**Reading the table.** Spending more does not buy more cadence; it buys better voice, generated hero shots and insurance against a free service changing its terms. The cadence is a template-and-reuse problem first and a compute problem second.

### 1.3 Buy a GPU or rent for six months?

Prices from gpuprix.com (an Indian-price aggregator that reads EliteHubs, Vedant Computers and Amazon.in; "last updated 26 Oct 2026"; its MSRP figures are marked "est."):

| Card (new) | Lowest price in India | Note |
|---|---|---|
| RTX 5060 Ti 16 GB | **₹39,707** (MSRP est. ₹36,847; launch $429) | 16 GB VRAM, enough for the Wan2GP "low VRAM" video models |
| RTX 4060 Ti 16 GB | ₹41,499 | |
| RTX 3060 12 GB | ₹50,500 new (a used one is listed at ₹34,999 on Amazon.in) | new price is above the 5060 Ti, so not worth it |
| RTX 5070 | ₹95,969 | 12 GB class, not worth the premium for us |

Break-even against renting (card ₹39,707, excluding electricity, PSU and any case or slot problem):

| Rented card | ₹ per hour | Hours to equal the purchase | Hours per month needed over 6 months |
|---|---|---|---|
| RTX 4090, community | 32.4 | 1,227 | 205 |
| RTX 4090, secure | 84.7 | 469 | 78 |
| L4, secure | 56.1 | 707 | 118 |
| L40S, secure | 103.7 | 383 | 64 |

At the 40 to 70 GPU-hours a month planned above, six months of renting costs ₹7,800 to ₹20,300, so **renting wins for six months**. Buying wins only if Ishan needs more than about 80 hours a month of secure-4090-class time, or if the hardware-WebGL test (A.5) shows a big speed-up that only a local card (Windows, Direct3D) delivers. A 16 GB card costs roughly 7 months of the whole ₹5.5k budget, so it is a decision for month 4 after the data is in. **First step costs ₹0:** ask Ishan to run `nvidia-smi` in PowerShell (already on his to-do list in `productions/README.md`); he may already own a usable card.

---

## A. Free and cheap compute (official numbers)

### A.1 Free tiers

| Service | Verified numbers (26 Oct 2026) | Fit for us |
|---|---|---|
| **GitHub Actions, Free plan, private repo** | 2,000 min/month, 500 MB artifact storage (shared with Packages), 10 GB cache per repo; standard Linux runner = **2 vCPU, 8 GB RAM, 14 GB SSD** on private repos (4 vCPU / 16 GB on public repos, which are free and unlimited); max **6 h per job**; **20 concurrent jobs** on Free (5 for macOS); matrix up to 256 jobs. Overage Linux 2-core $0.006/min, Windows 2-core $0.010, macOS $0.062. Windows costs about 1.67x and macOS about 10.3x Linux (my arithmetic from the rates; the page lists rates, not multipliers). Larger runners "available for organizations and enterprises on GitHub Team and GitHub Enterprise Cloud" and include "GPU-powered runners"; the pages I read give no GPU specs or prices, so a GPU runner is **not available on Free** | **Yes, the core of Way 1.** Plates are independent, so each is its own matrix job. **Terms risk:** GitHub's additional-product terms say that on GitHub-hosted runners Actions must not be used for "any other activity unrelated to the production, testing, deployment, or publication of the software project". Rendering a repo's own HyperFrames compositions is arguably "production" of that project, but it is a grey area and GitHub may restrict Actions for misuse. Keep it modest and ask Ishan to accept the risk. Making a second public repo for 4 vCPU free minutes would also need his explicit yes (nothing public without him) |
| **GitHub Codespaces, Free plan** | 120 core-hours and 15 GB-month storage per month; 2-core $0.18/h, 4-core $0.36/h; smallest machine 2 core / 8 GB, largest 32 core / 128 GB | **No.** Terms: Codespaces "should not be used for ... any other activity unrelated to the development or testing of the software project"; no GPU machine on the pages read |
| **GitHub Models** | retired 30 Jul 2026 (already known) | not an option |
| **Hugging Face Spaces** | CPU Basic = 2 vCPU, 16 GB, free; a free Space sleeps after 48 h idle; creating a new compute (Gradio/Docker) Space needs a paid plan, static Spaces are free. **ZeroGPU**: Free account 5 min of GPU a day, PRO ($9/month) 40 min a day (extensible at $1 per 10 min), Gradio SDK only, backed by half an RTX Pro 6000 (48 GB) | ZeroGPU is for demos; 5 min a day is far too little for plates. Not used |
| **Hugging Face paid GPU Spaces** | T4 $0.40/h, L4 $0.80/h, L40S $1.80/h, A10G $1.00/h, A100 $2.50/h; billed by the minute while Starting/Running | dearer than RunPod |
| **Lightning AI** | Free tier "up to 30 credits" (5 on registration, 25 more if a card is added; expire after 12 months); page cites "80 free GPU hours" on interruptible machines; free CPU studio 4 cores / 16 GB; free studios restart every 4 h; on-demand T4 $0.55/h, L4 $0.79/h, L40S $3.54/h, H100 $5.45/h. The page does not say whether the free tier may be used commercially | a good place to test a GPU once; commercial terms unread |
| **Modal** | Starter: $30 free compute a month, no monthly fee, billed per second (GPU per second: T4 $0.000164, L4 $0.000222, A10 $0.000306, L40S $0.000542, A100-40GB $0.000583, A100-80GB $0.000694, H100 $0.001097; idle containers stay alive 60 s and are billed) | **Best free GPU for generation** (Linux containers, written as Python functions). $30 = ₹2,855 = 37.5 L4-hours or 15.4 L40S-hours. Terms for the free credit not read |
| **Kaggle** | **Official docs would not load (JavaScript pages).** Blog/forum pointers only, not verified: about 30 GPU-hours a week, sessions 9 to 12 h, phone verification needed for GPU/internet | Treat as unknown. Do not plan around it |
| **Google Colab (free)** | FAQ: "Colab does not publish its limits", free notebooks "at most 12 hours", idle timeouts, GPU types "vary over time". Free runtimes without a positive compute-unit balance are barred from "remote control (such as SSH shells or remote desktops)" and from "bypassing the notebook UI to work mainly through a web UI". Pricing page did not load | Poor fit: unattended automation is against the free rules |
| **Oracle Cloud Always Free** | Ampere A1 = 1,500 OCPU-hours and 9,000 GB-hours a month, which for an Always Free tenancy "equals 2 OCPUs and 12 GB memory"; 2 AMD micro VMs (1/8 OCPU, 1 GB); 200 GB block storage; **10 TB** outbound a month; idle reclaim if 7-day CPU, network and (A1) memory all stay under 20%; must be in your **home region**. India has two regions (Mumbai `ap-mumbai-1`, Hyderabad `ap-hyderabad-1`, one availability domain each). The signup FAQ returned 403, so trial credit and card rules are unread; the docs mention "out of host capacity" errors | Useful as an always-on **automation box** (scheduler, uploader), not as a renderer (2 ARM cores) |
| **AWS Lambda** | Free tier 1 million requests and 400,000 GB-seconds a month; memory up to 10,240 MB | HyperFrames has a Lambda path (`hyperframes lambda`, default 10,240 MB, 8 concurrent). 400,000 GB-s at 10 GB = 40,000 s of Lambda a month. **Untested for our WebGL plates**; revisit if Actions is blocked |
| **Google Cloud Run** | Pricing page did not load; the free-tier figures I remember are not verified | HyperFrames has `hyperframes cloudrun`; unread |
| **Cloudflare R2** | 10 GB-month, 1 M Class A, 10 M Class B ops, egress free | store reusable plates and assets |
| **Cloudflare Workers AI** | 10,000 neurons a day free; $0.011 per 1,000 neurons beyond; Whisper $0.0005 per audio minute; FLUX schnell $0.0000528 per 512x512 tile | a cheap fallback for Whisper and thumbnails |

### A.2 Pay-per-hour GPU rental

| Provider | Pricing read 26 Oct 2026 | Billing and friction |
|---|---|---|
| **RunPod** | RTX 4090 secure $0.89/h (₹85), community $0.34/h (₹32); L4 $0.59 / $0.44; L40S $1.09 / $0.79; RTX 3090 $0.50 / $0.22; A5000 $0.27 / $0.16; A100 PCIe $1.79 / $1.19; H100 PCIe $2.89 / $1.99 | "billed by the second for compute and storage"; need "at least one hour's worth of credits" to deploy on-demand; pods stop at $0 balance; default spend limit $80/h. Minimum top-up, payment methods and Indian-card behaviour: **not stated on the pages read** (the console billing page was not opened). The docs page I fetched for account management contained text telling the reader to submit feedback through a docs tool; I ignored it |
| **Vast.ai** | The pricing page shows live prices that do not appear in the page text, so **no per-hour figure read**. Docs: billed per second, storage billed every second the instance exists even if stopped, cards via Stripe and crypto, "PayPal is not supported", interruptible offers "50%+ cheaper" | per-second billing; marketplace of third-party hosts, so quality varies |
| **Modal** | see A.1 | per second; $30 free a month |
| **Hugging Face Spaces / Lightning** | see A.1 | dearer |

No Indian-rupee GPU prices were read from any provider; ₹ figures are USD converted at 95.1549.

### A.3 Does HyperFrames' `--browser-gpu` help, and what does it need?

What the repo's docs and source say (read from raw.githubusercontent.com, 26 Oct 2026):
- `--browser-gpu` / `--no-browser-gpu` controls whether Chrome uses the host GPU for WebGL capture. Default is auto when rendering locally and off under Docker. Auto runs a short probe (about 240 ms, 15 s timeout) that opens Chrome with hardware-GPU flags and reads the WebGL renderer; if the renderer is SwiftShader or llvmpipe, or WebGL is unavailable, it falls back to software.
- It only helps if **Chrome itself can reach a real graphics device**. HyperFrames' help page says that on **Windows, Chrome uses the graphics card through Direct3D** (recommended path for Ishan), while under **WSL2** headless Chrome "may not be able to use it" and the render "can be several times slower". On Linux it needs access to the render device (the doc's fix is adding the user to the `render` group).
- `--gpu` is a different flag: GPU video **encoding** (NVENC, VideoToolbox, VAAPI, QSV). It does nothing for WebGL.
- Our cloud container reports "software gpu" and a harmless "GPU stall due to ReadPixels" notice (also seen in my benchmark below).
- **Not verified:** that a rented NVIDIA container (RunPod, Modal) exposes the graphics (EGL/Vulkan) side of the driver and not only CUDA compute. Such containers are usually set up for compute, so Chrome may fall back to software there even on a 4090. That is why I do not make a rented GPU the plate renderer in the recommendation. A one-hour test settles it (D.1 step 6).

### A.4 Local benchmark: how much slower is a 2-core runner?

Run on the cloud container on 26 Oct 2026: the black-hole shader plate from `productions/brahmand/style-frame/black-hole`, `--quality draft --workers 1`, variable `res` 0.25 (480x270, 180 frames, 6 s), HyperFrames 0.8.150, `taskset` to 4 CPUs and to 2 CPUs, one run each.

| CPUs | Render time | per frame |
|---|---|---|
| 4 | 1 min 55.3 s | 0.64 s |
| 2 | 2 min 18.7 s | 0.77 s |

**2 cores are about 1.20x slower than 4 for this single-worker shader plate.** One scene, one run, a different CPU model on GitHub's runners, so I use 1.2x as the optimistic case and 2.0x as the pessimistic case. (An earlier attempt was cancelled when its shell exited; the numbers above are from the clean second pair.)

### A.5 Cost and time per asset

Model inputs: lit plate 450 frames x 1.6 s (measured: 11 min 47 s, `productions/brahmand/style-frame/README.md`); template frames at about 16 fps at 1080p (`templates/long/kaise-kare/template.md`: "about 16 frames a second ... 30 s demo in about a minute"); a vertical 1080x1920 Short has the same pixel count as 1080p, so I use the same rate; Actions = measured 1.2x to pessimistic 2.0x of the 4-CPU time. Cells marked "est." are arithmetic from those inputs.

| Asset | (1) Cloud container, 4 CPU, software WebGL | (2) GitHub Actions, 2 cores | (3) Free Kaggle/Colab GPU | (4) Rented GPU | (5) Ishan's PC GPU |
|---|---|---|---|---|---|
| **15 s lit plate** (450 frames) | **11 min 47 s, measured**; ₹0 | est. **14 to 24 min**; free inside 2,000 min, else ₹8 to ₹14 | unknown: official docs unread, and Chrome probably cannot use the GPU there, so assume software speed (12 to 24 min) with the GPU idle | **unmeasured.** If Chrome reaches the GPU: a few minutes of render plus about 10 min setup per session, ₹8 to ₹21 per 15-minute session (₹32 to ₹85 an hour). If it falls back to software: same as (1) | **unmeasured; GPU model unknown.** Windows + Direct3D is the documented hardware path. Measure with the PowerShell command in D.1 step 6 |
| **45 s Short, template** (1,350 frames) | est. **1.4 min** (1,350 / 16 fps) | est. **1.7 to 2.8 min**; ₹1 to ₹2 if billed | not worth using a GPU | not worth using a GPU | est. about 1.4 min or less |
| **10-min episode, 20 to 25% lit** (3,600 to 4,500 lit frames + 13,500 to 14,400 template frames) | est. **1.9 to 2.2 h** (96 to 120 min lit + 14 to 15 min template) | est. **134 to 268 CPU-minutes** in total. **Wall time about 30 to 45 min** if the 8 to 10 plates run as parallel jobs (20 allowed at once) and the template part is split in 2 to 3 segments. ₹0 inside the free minutes; ₹77 to ₹153 if it were all billed | as above | as above | as above |

The one-line difference to today: a lit plate costs the same 12 to 24 CPU-minutes either way, but on Actions eight of them run **at the same time**, so an episode's lit footage is ready in about 30 minutes of waiting instead of about 2 hours at one desk. That, not a faster chip, is what fixes "timeliness".

Monthly Actions use at the target cadence (4.35 weeks): all-new lit = 632 to 1,252 min; add 20% for setup, install and upload = 760 to 1,502 min. With half of the lit plates reused from month 2 = about 380 to 630 min. All under 2,000. Short-fall plan: if the Free minutes run out, the overage is ₹0.57 a minute (about ₹114 per 200 minutes).

---

## B. Open models that replace paid stages

Licence column = licence text or Hugging Face licence field read on 26 Oct 2026. Quality lines use the Artificial Analysis boards (artificialanalysis.ai, no snapshot date on the pages; newest entries Aug to Oct 2026) or our own tests; Elo gaps are not meaningful when intervals overlap.

| Stage and paid thing replaced | Open option | Licence verdict for a monetised channel | Quality versus paid, one honest line | Where to run it free |
|---|---|---|---|---|
| **Image** (replaces paid image APIs/subscriptions) | **FLUX.2 klein 4B** | Apache-2.0 (LICENSE.md read): **OK** | AA text-to-image Elo 837, rank 96; top proprietary GPT Image 2.5 = 1222 | Modal credit, a rented 4090 |
| | **Z-Image Turbo** | Apache-2.0: **OK** | Elo 936, rank 72 | same |
| | **Qwen-Image** | Apache-2.0: **OK** | Elo 903, rank 83 (newer Qwen-Image 2.1 is open at 1042) | same |
| | **HiDream-I1-Full** | MIT: **OK** | HiDream-O1-Image Elo 975, rank 63 (the O1 licence was not read) | same |
| | FLUX.1 schnell | Apache-2.0: OK | Elo 740, rank 104: old | |
| | **FLUX.1 dev, FLUX.2 dev, FLUX.2 klein 9B** | non-commercial licence. BFL's text says Outputs may be used "for any purpose (including for commercial purposes)" (s.2d) but also bars using the model "for any commercial or production purposes" (s.4a): **contradictory, treat as not OK** | | |
| | **SD 3.5** | Stability Community Licence: free under **US $1,000,000** annual revenue, must register for commercial use and show "Powered by Stability AI": **OK with conditions** | not on the board read | |
| **Video, image-to-video** | **Wan 2.2** (T2V/I2V 14B, TI2V 5B) | Apache-2.0 (LICENSE.txt read): **OK** | README: the 5B model makes "a 5-second 720P video in under 9 minutes on a single consumer-grade GPU"; the 14B needs 80 GB or the 24 GB offload path. Not on the AA board (Wan 3.0 there is proprietary, Elo 1127) | rented 4090/L40S; Wan2GP on Ishan's PC |
| | **LTX-2.5 (LTX-2.x)** | "LTX-2.x Community License Agreement" (11 Aug 2026): free for entities under **US $10,000,000** annual revenue, paid licence above: **OK with conditions** (gated on Hugging Face) | AA image-to-video Elo 984 (Fast) / 958 (Pro), rank 19 and 21; the top open entry is MiniMax H3 at 1140 | same; Wan2GP README claims "20s of 480p (24fps) video ... about 28s ... on an RTX 5090" |
| | **MiniMax H3** | MiniMax H3 Community Licence (read in `ai-voices-and-talking-characters.md`): free under USD 20M revenue, must "prominently display 'MiniMax H3'" on a commercial product: **OK with conditions, read the display clause** | **#1 on the AA image-to-video board at Elo 1140**, level with proprietary Seedance 2.5 (1138); with-audio ranking | needs a big GPU; inside Wan2GP |
| | **Kandinsky 6** (Lite 3B, Pro 30B) | MIT: **OK** | 5 s clips; not on the AA board read | Wan2GP |
| | **HunyuanVideo / 1.5** | Tencent Hunyuan Community: **excludes the EU, UK and South Korea**, and says do not "use, reproduce, modify, distribute, or display ... Output ... outside the Territory". A YouTube video is shown worldwide: **not OK for us** | not on the board | |
| **Hindi TTS** | **Kokoro-82M** | Apache-2.0: **OK** | our own tests: Whisper heard the lines back with 6 to 13% character error; its voice table grades Hindi voices C ("careful newsreader, flat on jokes") | CPU, free |
| | **Chatterbox Multilingual (+ Hindi finetune)**, **MOSS-TTS v1.5**, **Veena** | MIT / Apache-2.0 / Apache-2.0: **OK** | Chatterbox on CPU: 2 of 4 lines fine, 2 hallucinated words (91 to 111% error); MOSS and Veena are unproven here | GPU (Modal credit, rented 4090) |
| | Indic Parler-TTS, IndicF5 | Apache-2.0 / MIT, **gated** (needs Ishan's Hugging Face login): OK after he accepts | not tested | GPU |
| | OmniVoice, Piper hi_IN, MMS-TTS Hindi | non-commercial: **not OK** | | |
| | **Paid replacement: Sarvam Bulbul** | paid API; **Sarvam's terms for commercial use of output were not read** | vendor benchmark: blind A/B test (about 20,000 votes, more than 500 raters, run by Josh Talks) across 11 languages, Bulbul V3 behind only ElevenLabs v3 alpha at full-band audio; lowest character error on code-mixing in its own tests. Vendor claim: **Ishan must listen** | ₹1 or ₹3 per 1,000 characters |
| **Speech to text** (replaces paid transcription) | **Whisper large-v3-turbo**, faster-whisper, whisper.cpp | MIT: **OK** | our own check: Whisper small on CPU heard Hindi lines with 6 to 13% character error | CPU; Cloudflare Workers AI charges $0.0005 per audio minute |
| **Upscale / interpolate** | **Real-ESRGAN**, **RIFE** (Practical-RIFE) | BSD-3-Clause / MIT (LICENSE files read): **OK** | no benchmark read; use only for generated clips | GPU, or CPU slowly |
| **Talking / lip-sync** | **InfiniteTalk**, **MultiTalk** | Apache-2.0 (Hugging Face licence field): **OK** | trained for people; a robot or cartoon is untested | 14B-class, GPU |
| | **Wav2Lip** | README: results "only be used for research/academic/personal purposes", "any form of commercial use is strictly prohibited" (HD version is a paid product): **not OK** | | |
| | **Rhubarb Lip Sync** | MIT (README of the previous study); not re-read | rule-based mouth shapes, not generative | CPU |
| **LLMs for scripts and research** | Qwen3 / Qwen3.5, gpt-oss-120b, Gemma 4, DeepSeek V3.1 | Apache-2.0 / Apache-2.0 / Apache-2.0 (Hugging Face tags) / MIT: **OK**. Llama 3.3 (own licence) and Gemma 3 (gated "gemma" licence) were not read: skip | Claude already does this; open LLMs matter only for unattended bulk work | Sarvam LLM prices: ₹15 / ₹60 per million tokens in/out for its 105B model |
| **Free LLM APIs** | Gemini API free tier | free tier exists for several Flash and Flash-Lite models and Gemma 4, but **free-tier content is "Used to improve our products"** and paid tier is not; limits only visible in AI Studio | | do not send unpublished scripts through the free tier |
| | OpenRouter free models | 50 requests a day without credits, 1,000 a day with 10 credits purchased; prompts "not logged by default" | | |
| | Groq, Mistral | Groq limits page showed Developer-plan numbers only; Mistral tier page returned 404: **unread** | | |

**Verdict on B.** The open image models are about 180 Elo points below the best proprietary one on the AA board, which does not matter for our map, chart and cosmos look because the DOM and shader scenes do the heavy lifting and images are only textures and thumbnails. Open video is the real gain: **MiniMax H3, LTX-2.5 and Wan 2.2** are usable and licence-clean for a small channel, with one condition each. Open Hindi TTS is the weakest link: Kokoro is free and safe but graded C; **Sarvam at ₹1 to ₹3 per 1,000 characters is so cheap (about ₹53 to ₹480 a month for the whole cadence) that it should be the narration voice for long episodes** if Ishan likes how it sounds, with Kokoro kept for drafts and Shorts.

---

## C. Publishing and scheduling automation

| Item | What the official pages say (26 Oct 2026) |
|---|---|
| **YouTube Data API quota** | Default: "100 search.list calls, 100 videos.insert calls, and 10,000 units per day combined for all other endpoints". `videos.insert` costs 1 unit in its own "Video Uploads" bucket (100 calls a day); `videos.update` and `thumbnails.set` 50 units each, `captions.insert` 400. Revision history: upload cost changed from about 1,600 units to about 100 on 4 Dec 2025; separate buckets from 1 Jun 2026. 14 uploads a week is nowhere near the limit |
| **"Unaudited projects upload privately"** | **The official pages disagree, so test first.** The revision-history entry of **28 Jul 2020** says videos uploaded through `videos.insert` from unverified API projects created after that date are "restricted to private viewing mode" until the project passes an audit. The current `videos.insert` reference page says "Videos uploaded from unverified API projects are not restricted to private viewing mode" and that "Certain uploads might default to private based on creator account settings". I found no revision entry removing the rule (I read the first 200,000 of 240,538 characters). **Action:** upload one test video through the API as `private`, then flip it; if it is locked, request the audit through the "YouTube API Services - Audit and Quota Extension Form" (the quota page names it). Either way the approval gate holds, because the script uploads as private/scheduled and Ishan says go |
| **YouTube Studio scheduling** | Official help (answer 1270709, from a search extract; page body not opened): set visibility to Schedule, choose date, time and time zone; Studio times show in Pacific time; Shorts cannot be Premieres; a strike freezes scheduled videos. Via API: `status.publishAt` with `privacyStatus` private. Max Short length 3 minutes (answer 10059070) |
| **Instagram Graph API content publishing** | Professional accounts (the page does not split Business/Creator). Permissions: `instagram_business_content_publish` (Instagram Login) or `instagram_content_publish` + `pages_read_engagement` (Facebook Login); Standard or Advanced Access. Flow: `POST /<IG_ID>/media` with `media_type=REELS` and a public `video_url` (resumable upload exists), then `POST /<IG_ID>/media_publish`; poll `status_code` about once a minute for up to 5 min. **Rate limit: "100 API-published posts within a 24-hour moving period"** (the carousel section says 50: the page conflicts; check `content_publishing_limit`). **No scheduling parameter**: the app must schedule itself. **Reels duration, size and aspect ratio are not on the pages I could read**, and whether app review is needed for publishing to your own account is not stated there. Treat both as unknown until tested |
| **Meta Business Suite** | Help-centre pages loaded as titles only. Official overview text (search extract) says it schedules posts, stories and reels. The "75 days ahead" figure is from blogs, not Meta |
| **Instagram long-form** | Instagram's Reels page (about.instagram.com/features/reels): "You can record and edit videos up to 20 minutes with Instagram Reels" and "Reels over 3 minutes won't be recommended to new audiences" (the same page also says "multi-clip videos up to 3 minutes" in its feature blurb). The Creators FAQ: "We recommend videos to unconnected audiences that are 3 minutes or less." The Help-centre boost article is reported to cap boosted reels at 90 s. So long-form is **allowed up to 20 min, but only ≤3 min reaches non-followers.** Whether the Graph API accepts the same length: unknown |

**What can be fully automated while keeping the "nothing goes public until Ishan says go" gate.** Everything except the go itself: build, render, upload to YouTube as private with a future `publishAt`, stage the Instagram video on a URL, write title, description, chapters, captions. The only human step is Ishan setting an approved flag (a file in the repo, a GitHub environment approval, or a button). A scheduler (Actions cron or the Oracle always-free box) then calls `videos.update` to set `publishAt`, and for Instagram calls `media_publish` at the right time, only for assets flagged approved. Nothing in this study published anything.

---

## D. Two recommended ways

### D.1 Way 1: a parallel render farm on free CPUs, with the GPU kept for generation

**Concept.** Make the lit style a library of independent 15 s plates, each its own HyperFrames composition. A GitHub Actions workflow takes a list of plate names as a matrix, renders each in its own 2-core job, uploads the MP4 to R2 (or a Release), and a final job assembles the episode from plates and template segments. Plates are rendered once and reused across episodes (rooftop, orbit, Saturn, black hole). Shorts and Reels are template-only and render in one job each.

**What it replaces.** The single-desk render queue (about 2 h per episode of lit footage on the cloud box) and the idea that lit shots must be made fresh each time.

**Time per asset against today.** Lit plate: 12 min today, est. 14 to 24 min on a runner, but 8 to 10 in parallel, so **an episode's lit footage in about 30 to 45 min wall time instead of 96 to 120 min**; Short est. under 3 min.

**Cost.** ₹0 a month inside Actions' free minutes (est. 380 to 1,500 minutes a month of 2,000); R2 free; the GPU line is separate (Way 2). If Actions is restricted: Lambda/Cloud Run paths exist (unread/untested) or pay ₹0.57 a minute.

**Setup (PowerShell on Ishan's side; the repo stays private).**
1. `gh auth status` (GitHub CLI) and confirm the repo is private: `gh repo view --json isPrivate`.
2. Add `.github/workflows/render-plates.yml`: `runs-on: ubuntu-latest`, `strategy.matrix.plate: [rooftop, orbit, ...]`, steps: checkout, cache `~/.npm` and the Chromium download, `DO_NOT_TRACK=1`, `HYPERFRAMES_NO_TELEMETRY=1`, `npx hyperframes@0.8.150 render --quality looks --output out/${{ matrix.plate }}.mp4 plates/${{ matrix.plate }}`, upload to R2 with `wrangler r2 object put`. (I have not written or run this workflow.)
3. Add an `assemble` job that downloads plates and runs the template renders.
4. Add a second job gated on a GitHub **environment** named `publish` with a required reviewer (Ishan), so uploads and scheduling only run after his approval click.
5. Ask Ishan to accept the Actions-terms risk noted in A.1.
6. **GPU test (the unknown that decides whether a faster path exists), about 30 minutes on his PC:** `nvidia-smi` first; then `$env:DO_NOT_TRACK=1; $env:HYPERFRAMES_NO_TELEMETRY=1; npx hyperframes@0.8.150 render --quality looks --browser-gpu --output out/style-frame.mp4 productions/brahmand/style-frame` and read the second summary line ("beginframe capture · hardware/software gpu · capture ..."). Compare with 11 min 47 s. If hardware gives a large speed-up, the plates are rendered on his PC once, uploaded to R2 and reused. For a rented card, repeat on a RunPod pod for one hour (₹32 to ₹85) and read the same line.

**Risks.** Actions terms (grey area); 2-core speed beyond my single benchmark; free minutes used up in a heavy month (cost ₹0.57 a minute); Chrome install and font setup per job (cache it); plates must stay deterministic across machines (use identical pinned versions). Files must not be public: Actions logs on a private repo stay private.

### D.2 Way 2: an open-model stack for the stages we might pay for

| Stage | Free or cheap choice | Replaces | Notes |
|---|---|---|---|
| Narration, Shorts and drafts | Kokoro (CPU, Apache-2.0) | paid TTS | grade C in Hindi |
| Narration, long episodes | **Sarvam Bulbul v4 Flash / v3** | ElevenLabs-class voices | about ₹53 to ₹480 a month for the whole cadence |
| Captions and checks | Whisper large-v3-turbo / faster-whisper (MIT) | paid transcription | CPU, free |
| Hero clips and B-roll | **Wan 2.2 (Apache-2.0), LTX-2.5 (under $10M revenue), MiniMax H3 (display clause)** | stock footage / paid video generators | Modal credit, rented 4090 via Wan2GP (WanGP Community Licence 2.0: free, outputs may be sold, "credit WanGP" when you directly sell an output) |
| Textures, thumbnails | FLUX.2 klein 4B, Z-Image Turbo, Qwen-Image | paid image tools | all Apache-2.0 |
| Upscale / smooth | Real-ESRGAN (BSD-3), RIFE (MIT) | paid upscalers | only for generated clips |
| Lip-sync | none needed: amplitude or Rhubarb mouths on the cast | paid lip-sync | InfiniteTalk (Apache-2.0) as a test only |
| Research, scripts | Claude (already paid) | | open LLMs only for unattended bulk work |

**Time against today.** Each 5 s Wan clip is "under 9 minutes on a single consumer-grade GPU" per its README, so about ₹5 on a community 4090 (9 min x ₹32 an hour) and 40 hours buys at most about 260 clips before retakes and setup (assume 150 usable). Replaces manual stock hunting. **Cost** ₹2,000 to ₹6,000 as in section 1.2; the GPU is the only large line.

**Risks.** Clip quality is unproven for our look (test one hero shot before paying for more); YouTube's inauthentic-content rule still applies, so every episode needs an original script and a different structure; HunyuanVideo's territory clause rules it out; rented-GPU WebGL is untested.

**Challenge to the expected shape.** The evidence does not support "WebGL plates on a rented GPU" yet: a rented container may expose only CUDA, not the graphics stack Chrome needs, and the free CPU farm already fixes timeliness by running plates in parallel. So: Way 1 is CPU-parallel; the rented GPU is for generation (Way 2) and for one measured test.

### D.3 Weekly schedule for 1 long + 7 Shorts + 7 Reels (a week is one episode; a week-before pipeline)

Ishan's hours are my estimates.

| Day | Made (by Claude, mostly unattended) | Templated? | Ishan |
|---|---|---|---|
| Mon | Research and fact-check the episode; pick 7 Short topics from it, each with its own fact and script angle | research template | 30 min: approve topics |
| Tue | Script and narration (Sarvam or Kokoro); caption file via Whisper | script template | 45 min: approve script; 15 min: listen to the voice sample |
| Wed | Dispatch the plate matrix (8 to 10 plates, reuse the rest); generate hero clips on Modal or a rented card if wanted | plates reused/templated | none |
| Thu | Assemble the template segments (maps, charts, cards), previews at 540x960 | yes (the 80%) | 45 min: preview review |
| Fri | Final render, thumbnail, upload as private with `publishAt`; stage the 2 to 3 minute Instagram cut | yes | 20 min: the go |
| Sat | Seven Shorts rendered in one batch from the episode's facts (template, 1 to 3 min each on Actions) | yes | 35 min: 7 x 5 min review |
| Sun | Scheduler sets `publishAt` for the 7 Shorts and the 7 Reels (same files) after the flag; weekly numbers checked | yes | 15 min: fix anything |

Total Ishan: about 3.5 to 4 hours a week. Compute: about 145 to 290 Actions-minutes a week (all-new lit), 0 to 10 GPU-hours a week. The content risk is not compute but sameness: seven template Shorts a week from one pipeline is exactly what YouTube's "mass production" language targets (`monetisation.md`), so vary the structure and give each Short its own fact.

---

## What this means for Ishan

- **You do not need the ₹5-6k to hit the cadence; you need parallel plates and reuse.** The free GitHub Actions minutes cover it on my numbers (about 760 to 1,500 minutes a month of 2,000, less once plates are reused), one measured benchmark shows a 2-core runner is only 1.2x slower than our 4-core box on a shader plate, and eight plates running at once turn a 2-hour render into about 30 to 45 minutes.
- **Two things to decide:** (1) are you comfortable with GitHub's "unrelated to the software project" wording for a render repo (grey area), and (2) do you want to drop HeyGen Pro (about ₹4,663 a month if it is the $49 tier) after 5 Nov if you are not using it, since nothing here needs it.
- **Run these two checks on your PC:** `nvidia-smi`, and the `--browser-gpu` render in D.1 step 6. They decide whether you ever need to buy or rent a GPU for lit frames.
- **Spend only on voice first:** Sarvam costs less than ₹500 a month for everything. Listen to a sample before committing.
- **Do not buy a GPU yet.** At 40 to 70 rented hours a month, six months costs ₹7,800 to ₹20,300 versus ₹39,707 for an RTX 5060 Ti 16 GB.
- **Instagram:** long-form is allowed (up to 20 minutes) but only videos of 3 minutes or less are recommended to people who do not follow you; post a 2 to 3 minute cut as the Reel.
- **Nothing in this study was published, bought or signed up for.**

## Gaps and unknowns (not guessed)

- Kaggle quota and rules, Colab pricing, Meta Business Help (scheduling window, Reels API specs, app review for own account), ManyChat, domain prices, Mistral and Groq free limits, Google Cloud Run prices: official pages did not load.
- HyperFrames Cloud self-serve price: $0.10/min only from a search snippet; Enterprise table says $0.05/min; whether it renders our WebGL scenes and whether Ishan's account can use API credits: unknown.
- Whether Chrome can use a rented NVIDIA container's GPU for WebGL: untested. Speed of a lit plate on any GPU: unmeasured.
- Ishan's GPU model: unknown.
- The 2-core factor is from one scene and one run; template-render scaling on 2 cores was not measured.
- Sarvam's commercial-use terms for generated audio, Hunyuan-style territory clauses in other licences, the HiDream-O1 and Qwen-Image 2.1 licences, and the Modal and Lightning free-credit commercial terms were not read.
- YouTube's private-until-audit rule: the pages conflict (see section C).
- Used GPU prices: only one Amazon.in used listing (RTX 3060, ₹34,999) was visible; no used-market survey.

## Sources (all read 26 Oct 2026 unless stated)

- FX: https://www.rbi.org.in/ (RBI Reference Rate, USD 95.1549 at 1:00 pm, 26 Oct 2026); cross-check https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR
- GitHub: https://docs.github.com/en/actions/reference/runners/github-hosted-runners ; https://docs.github.com/en/actions/reference/limits ; https://docs.github.com/en/billing/managing-billing-for-your-products/about-billing-for-github-actions ; https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-codespaces/about-billing-for-github-codespaces ; https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features
- Hugging Face: https://huggingface.co/docs/hub/spaces-gpus ; https://huggingface.co/docs/hub/spaces-zerogpu ; https://huggingface.co/pricing ; model metadata at https://huggingface.co/api/models/<id>
- Lightning: https://lightning.ai/pricing ; Modal: https://modal.com/pricing ; RunPod: https://www.runpod.io/pricing and https://docs.runpod.io/pods/pricing ; Vast.ai: https://vast.ai/pricing and https://docs.vast.ai/guides/reference/faq/billing
- Colab FAQ: https://research.google.com/colaboratory/faq.html ; Oracle: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm and https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm ; AWS Lambda: https://aws.amazon.com/lambda/pricing/ ; Cloudflare: https://developers.cloudflare.com/r2/pricing/ and https://developers.cloudflare.com/workers-ai/platform/pricing/
- HyperFrames docs and source (raw.githubusercontent.com/heygen-com/hyperframes/main): `docs/help.mdx`, `docs/deploy/cloud.mdx`, `docs/deploy/overview.mdx`, `packages/engine/src/services/browserManager.ts`, `packages/cli/src/browser/gpuPolicy.ts`; local `plugins/video-kit/skills/hyperframes-cli/references/preview-render.md`
- HeyGen: https://developers.heygen.com/docs/enterprise-pricing ; https://help.heygen.com/en/articles/10060327-heygen-api-pricing-explained ; https://help.heygen.com/en/articles/15125761-heygen-credit-based-pricing-plans-subscriptions-explained
- Sarvam: https://www.sarvam.ai/api-pricing ; https://www.sarvam.ai/blogs/bulbul-v3
- Models: licence files https://raw.githubusercontent.com/Lightricks/LTX-2/main/LICENSE-2_x ; https://huggingface.co/tencent/HunyuanVideo/raw/main/LICENSE ; https://huggingface.co/black-forest-labs/FLUX.2-klein-4B/raw/main/LICENSE.md ; https://bfl.ai/legal/non-commercial-license-terms ; https://stability.ai/community-license-agreement ; https://raw.githubusercontent.com/Wan-Video/Wan2.2/main/LICENSE.txt and README.md ; https://raw.githubusercontent.com/deepbeepmeep/Wan2GP/main/LICENSE.txt and README.md ; https://raw.githubusercontent.com/Rudrabha/Wav2Lip/master/README.md ; LICENSE files of xinntao/Real-ESRGAN, hzwer/Practical-RIFE, openai/whisper, SYSTRAN/faster-whisper, ggml-org/whisper.cpp
- Leaderboards: https://artificialanalysis.ai/image/leaderboard/text-to-image ; https://artificialanalysis.ai/video/leaderboard/image-to-video
- LLM free tiers: https://ai.google.dev/gemini-api/docs/pricing ; https://ai.google.dev/gemini-api/docs/rate-limits ; https://console.groq.com/docs/rate-limits ; https://openrouter.ai/docs/faq
- YouTube: https://developers.google.com/youtube/v3/determine_quota_cost ; https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits ; https://developers.google.com/youtube/v3/docs/videos/insert ; https://developers.google.com/youtube/v3/revision_history ; https://support.google.com/youtube/answer/10059070 ; https://support.google.com/youtube/answer/1270709 (search extract)
- Instagram/Meta: https://developers.facebook.com/docs/instagram-platform/content-publishing ; https://about.instagram.com/features/reels ; https://creators.instagram.com/faq?locale=en_US
- GPU prices in India: https://gpuprix.com/india/gpus/geforce-rtx-5060-ti-16gb , .../geforce-rtx-4060-ti-16gb , .../geforce-rtx-3060-12gb , .../geforce-rtx-5070 (aggregator, 26 Oct 2026)
- Local: `productions/brahmand/style-frame/README.md`, `templates/long/kaise-kare/template.md`, `research/niche/channel2-2026-10/open-source-toolkit.md`, `research/niche/topics-2026-10/ai-voices-and-talking-characters.md`, the benchmark in A.4 (scratch outputs deleted).
