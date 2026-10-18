# IV-AI improvements log

One dated section per improvement run. The nightly **IV-AI self-improvement** task (`ops/self-improve.md`) appends here; the last section's date is where the next run starts looking.

## 2026-10-14 (by hand, in the Master Repo code session)
- **Sources:** link-learn now routes every link Ishan pastes; YouTube is read in full, Instagram and X wait for "learn my links" from the desktop app or a recording. Queued: @willrvail, jason_swet, six Claude phone-feature posts, the DebPMpkNs7p reel.
- **Wiring:** all 103 skills assigned to `/team` roles (27 were unreachable). See `docs/SKILLS-AUDIT.md`.
- **Web app:** impeccable audit and fix pass, 14/20 to 17/20 (`apps/web/audit/2026-10-14.md`).
- **Runner:** mission runner and Production panel; Unravel mission corrected to its real Gate 7 state.
- **Next:** code review of the plugin and MCP server; skill-creator tests for the four new house skills; first Benchmarker run.

## 2026-10-15 (nightly self-improvement run, 04:47 IST)
- **Library sync:** no field conflicts between the web app database and `library/library.json`. The database was missing `origin`, `priority`, `kit`, `repoPaths` and some `updatedAt` values on all 94 items (so the "Found by the Scout" filter could never match); copied them over from the repo. Nothing deleted.
- **Sources found (6, queued for the deep read, `origin: scout`):**
  - Kinocut (github.com/KyaniteLabs/kinocut): local, open-source FFmpeg editing MCP. Video editor: free edit and probe tool beside HyperFrames.
  - OpenMontage (github.com/calesthio/OpenMontage): open agentic video pipeline (Remotion or HyperFrames, Piper TTS, free stock). Reference and a Benchmarker opponent; listed as AGPL-3.0, read only.
  - Pixel2Motion (github.com/nolangz/pixel2motion): logo to animated SVG skill. Motion designer: end cards and logo stings.
  - Roots cosmetic regulatory MCP (github.com/rootsbymenda/roots-mcp-server): free ingredient checks across EU, US, Korea, Japan, ASEAN. First candidate for the cosmetics claims gap; no India CDSCO.
  - Indic Subtitler (github.com/kurianbenoy/Indic-Subtitler): open Indic captions. Candidate for the Bengali captions gap; Bengali support unconfirmed.
  - Epidemic Sound MCP (beta): music search and recut to length. Answers the music licensing gap; downloads need a paid subscription, so Ishan decides.
  - Also seen: Claude Code 2.1.287 to 2.1.299 this month (plugin installs from marketplaces, hooks that block on failure, "Claude Mods"); HyperFrames Studio desktop on Product Hunt (5 Oct, no details yet).
- **Pinned-source updates:** 12 sources had newer commits. Branch `improve/2026-10-15` moves 10 pins after a read-only diff and scan of the pinned folders (all clean): hyperframes (media-use transcript-cut and TTS fixes), remotion (best-practices docs reorganised, captions and whisper-webgpu pages), impeccable, ui-ux-pro-max, social-media-skills, agent-skills; emil, anthropic, scrollmark and openai-skills had no change in the pinned folders. **Held:** genjutsu v4 (large rewrite that adds browser screenshot and build workflows; needs a full skill-vetting pass) and marketingskills 2.11.30 (useful contrast hooks, but ad-creative now carries a referral link to the maintainer's product).
- **Lessons added (from Unravel Gate 7, `production/qa/gate7/README.md` and `production/decisions.md`):** four lines in `gated-production` QA: extra gain-and-limiter pass when `loudnorm` falls short; a gate's QA report ships with its output; commit every generated intermediate or a script that rebuilds it; end AI apply shots before the product smears. `dist/gated-production.zip` rebuilt. BitSense had no commits since the last run. Sprint Society and Champions League repos were not reachable from this run.
- **Improvement:** code review of `plugins/iv-ai/mcp/server.mjs` and `scripts/*.mjs` (codebase-audit, security-best-practices). Fixed: `vet_folder` followed symlinks (a planted link could pull a file from outside the folder into the report, and a link to a folder crashed the scan); it now reports links without following them, redacts credential-like strings in its findings, and records unreadable files instead of failing. Tool `limit` values are clamped (a non-number returned nothing). `library.mjs check` rejects ids that are not one safe path segment (ids from the web app become file names). The public plugin build now hides private repos case-insensitively. Plugin 1.1.1. Smoke test: initialize, 8 tools, vet_folder on a test folder with links, a secret and an install hook.
- **Note:** the pin-update commit on the branch carries a co-author trailer naming the model; history is not rewritten, and the main commit leaves it out per house rules.
- **Next:** Ishan's yes on `improve/2026-10-15` ("merge improvements"); a full vetting pass on genjutsu v4; the same review of the web app code; `skill-creator` eval pass on the four new house skills; the deep read of tonight's 6 queued sources.

## 2026-10-15 (by hand, after the nightly run)
- **Sources:** the eight Craft apps from github.com/storytold (open-source, MIT or Apache-2.0 stand-ins for Photoshop, Illustrator, Premiere Pro, After Effects, Lightroom, Acrobat, InDesign and Figma), filed as nine library entries with origin "ishan" (Ishan pointed to them).
- **Tools:** pinned and sha256-checked in `tools/craft/versions.json`; `tools/craft/install.sh` installs them in cloud sessions. All eight installed and answered tools/list; EffectCraft rendered frames and H.264, PdfCraft combined PDFs.
- **Wiring:** new `ishan-kit:craft-apps` skill; seven `/team` roles carry it. HyperFrames stays the reel default; the real-product-pixels rule still applies.
- **Nightly run:** now checks Craft releases (bumps go on the `improve/<date>` branch) and never adds a co-author trailer to commits.
- **Next:** first real Craft use on a production (a Lottie or named-effect element for a reel, or a PdfCraft proposal pack for HouseView), with the output checked like any other.

## 2026-10-17 (nightly self-improvement run)
- **Library sync:** the deep read had finished the 6 sources queued on 15 Oct (Kinocut, OpenMontage, Pixel2Motion, Roots, Indic Subtitler, Epidemic Sound); the database copies were newer, so their read fields (status active, summary, install, licence) were copied into `library/library.json`. No other field differences. Nothing deleted.
- **Sources found (5, queued for the deep read, `origin: scout`):**
  - Indic Parler-TTS (huggingface.co/ai4bharat/indic-parler-tts): AI4Bharat TTS for 22 Indian languages incl. Bengali, Apache-2.0, gated weights. Bengali voice gap.
  - Tunetank MCP (github.com/tunetank/tunetank-mcp): royalty-free music and SFX search, no downloads; free for non-commercial use. Music licensing gap, free alternative to Epidemic Sound.
  - Razorpay MCP (razorpay.com/docs/mcp-server): official, 35+ payment tools. Sprint Society bookings, tournament fees; test mode only.
  - Vercel MCP deploy (vercel.com/changelog/vercel-mcp-can-now-deploy-code): official MCP can now deploy. Sprint Society and client builds; each deploy waits for Ishan.
  - video-subtitler skill (github.com/kkoppenhaver/cc-skills): local Whisper `.srt`. Unravel Gate 8 captions; English, sentence cues, licence unstated.
  - Also seen: Claude Code 2.1.301 and 2.1.302 (15 and 16 Oct: unattended retries, auto-mode controls). Bytedance `byted-las-video-edit` skipped (paid cloud).
- **Pinned-source updates:** branch `improve/2026-10-17`, cut from today's main, **supersedes `improve/2026-10-15`** (that branch predates the Craft work and can be left unmerged). 11 pins moved to upstream HEAD after a read-only diff and scan of the pinned folders (all clean): hyperframes 8e4ce74 (inspect real pixels, ffmpeg beat tracking, nested-clip and shader lint, pinned installs stay pinned), remotion 1441a11 (template restructure, colour correction and LUT), impeccable 08d5b47 (4.6.0: desktop-app audits, native critique, launcher staging fix), ponytail f7bfbb9 (`off` level), plus the 15 Oct moves for emil, ui-ux-pro-max, anthropic, social, scrollmark, openai-skills, agent-skills. Still held: genjutsu v4, marketingskills. Craft: vectorcraft v0.12.0 is out (pinned 0.11.0); its release notes could not be read from this run, so it was not taken.
- **Lessons added:** none. Unravel and BitSense had no commits since 15 Oct; Sprint Society and Champions League were not reachable from this run.
- **Improvement:** code review of the web app (`apps/web/iv-ai.html`, identical to the live page) with codebase-audit and security-best-practices: no critical or high issues. Two low fixes (Vetter count escaped, owner check inside Read now) are on `improve/2026-10-17`, since republishing the page waits for Ishan. Open question: whether link viewers can write the web app database (`apps/web/audit/2026-10-17-code.md`). Builds and MCP smoke test (8 tools) passed.
- **Next:** Ishan's yes on `improve/2026-10-17` and a republish of the web app; decide the database write rules; vectorcraft 0.12.0 release notes; `skill-creator` eval pass on the four new house skills; deep read of tonight's 5 sources.

## 2026-10-18 (by hand, Ishan's links)
- **Sources:** 27 links and a profile screenshot from 16 to 18 Oct. Instagram and X refused direct reads and this chat was not linked to Ishan's computer, so 26 links and the profile are queued for "learn my links" (`learn.state: waiting`). Read from his screenshots instead: the "10 repos for Claude" list, the "15 editing styles" list and @dobrafazamusic's Reels tab.
- **Repos vetted (read only):** Diagram Design pinned into design-kit (5 roles carry it). Hallmark and Humanizer kept as references (overlap impeccable and ig-human). Last 30 Days dropped (paid keys, X by API), Scrapling dropped (built to get past anti-bot protection), Onyx not installed. REA left out, as on 15 Oct.
- **Styles:** cards for 13 of 15 editing styles in `research/styles/README.md`; channel indexes saved for 7. YouTube returned 429 on the first sample downloads, so sampling stopped (the `en.*` subtitle pattern pulled every translated track; next time use `--sub-langs en`).
- **Tools:** DaVinci Resolve MCP vetted and pinned for Ishan's Windows PC (`tools/resolve/README.md`); it needs Resolve Studio, or free 21.0.x through its bridge, and cannot run in cloud sessions.
- **Next:** "learn my links" from the desktop app (27 waiting plus 9 older); sample the editing styles; Ishan's Resolve edition decides whether the MCP is usable.
