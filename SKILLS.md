# IV-AI Skills Registry

The one file for every skill IV-AI ships: what is installed, in which kit, what each is good at, and which one wins when two disagree. Format from the BitSense registry. 100 skills in 6 kits (plus genjutsu's `_jutsu` sub-skill library and the dev-kit checklists).

- **Install or refresh every third-party skill:** `node scripts/skills-sync.mjs` (PowerShell or bash, from the repo root). Then `claude plugin marketplace update iv-ai` and reinstall the kits.
- **Check for upstream updates:** `node scripts/skills-sync.mjs --check`. **Check installed pins:** `node scripts/skills-sync.mjs --verify`.
- **Add a skill:** vet it (`ishan-kit:skill-vetting`), add a source to the manifest at the bottom with a full commit and a `vetted` block, run the sync, add a row below and a changelog line, and file it in the library (`ishan-kit:master-repo-librarian`).
- House skills (Ishan's own, no manifest entry) are edited in place; the sync never touches them.

Third-party folders carry `.source.json` (repo, pinned commit, licence) and their upstream licence (`LICENSE`, `LICENSE.txt` or `LICENSE.upstream`). The repo stays **private**: the Remotion licence limits company use and two sources publish no licence.

---

## 1. Priority: who wins when skills disagree

| Rank | Layer | Skills | They own |
|---|---|---|---|
| **P0** | **Ishan's rules** | the project's own CLAUDE.md, brief and LEARNINGS, then the house skills (team-kit, ishan-kit, and project house skills such as bitsense-*) | everything; nothing overrides them |
| **P1** | **Engines and process** | HyperFrames (default video engine), Remotion (BitSense), Superpowers (software process) | frame, timing and render mechanics; how software gets built |
| **P2** | **Craft** | motion-design, emil-*, design-dna, frontend-design, the marketing, social and content skills, heygen-*, watch, security-best-practices, Ponytail, the agent-skills set | choreography, tokens, copy, hooks, scripts, platform craft, engineering practice |
| **P3** | **Reviewers** | impeccable, ui-ux-pro-max, cast/paint (genjutsu), review-animations (user-only) | critique against generic output; they never overrule P0–P2 |
| **P4** | **On demand** | GSAP, theme-factory, canvas-design, skill-creator, ascii-to-infographic | only when a task needs them |

**Conflicts already resolved (keep these):**
1. **Bounce.** Impeccable bans bounce; motion-design allows overshoot. Rule: no bounce or overshoot on text, cards or UI; physical objects may land with one damped bounce.
2. **Em dashes.** Captions match the script exactly; write fewer in new scripts (ig-human flags them).
3. **GSAP inside a video engine** never plays in real time: build a paused timeline and seek it per frame (HyperFrames does this natively).
4. **Viral advice vs the brand.** Vyral, Shorts, Reels and hook advice never override education over hype: no bait-and-switch hooks, no invented stats.
5. **Music** never sits under BitSense's Bit of Sense or the tease.
6. **Web-UI skills on a video canvas** (ui-ux-pro-max, frontend-design, genjutsu): take their taste, type and colour; ignore hover, responsive and scrolling advice on a fixed 1080×1920 frame.
7. **Paid generation.** `media-use` may only resolve and search; `heygen-video` never runs "Quick Shot"; nothing paid without Ishan's approval (`gated-production`).
8. **HeyGen CLI.** The `curl | bash` installer the heygen-* skills suggest is banned; use the HeyGen MCP connector.
9. **Watch.** Keep `GEMINI_API_KEY` unset so video analysis stays local.
10. **Process overlap.** Superpowers owns planning, TDD, debugging, code review and git worktrees; the agent-skills set is installed only where it adds something Superpowers lacks.
11. **Ponytail vs completeness.** Ponytail cuts code nobody asked for, never validation at trust boundaries, data-loss handling, security or accessibility.
12. **Orchestration.** `/team` and `/council` orchestrate in the main session; a specialist never spawns or routes other specialists (depth 1).

---

## 2. team-kit (P0: IV-AI's /team)

| Skill | Rank | Source | Licence | Excels at |
|---|---|---|---|---|
| `team-orchestrator` | P0 | house (Ishan) | — | The IV-AI orchestration procedure behind /team (and /council) |

Agents: 13 creative specialists (`researcher`, `scriptwriter`, `hook-writer`, `designer`, `motion-designer`, `video-editor`, `copywriter`, `social-strategist`, `fact-checker`, `producer`, `creative-qa`, `librarian`, `print-designer`). Command: `/team`. Roster of all 21 hireable roles: `plugins/team-kit/skills/team-orchestrator/roster.json`.

## 3. ishan-kit (P0: Ishan's house skills)

| Skill | Rank | Source | Licence | Excels at |
|---|---|---|---|---|
| `bitcoin-educator` | P0 | house (Ishan) | — | Accurate, hype-free Bitcoin teaching for BitSense (Arcs 8–9, Ep 71–90, plus seeds planted earlier) |
| `bitsense-episode` | P0 | house (Ishan) | — | The BitSense Money 101 episode build loop |
| `bitsense-scriptwriter` | P0 | house (Ishan) | — | Writes, reviews and tightens BitSense Money 101 episode pages in the house format (YAML script lines with vo/caption/highlight/pause, scene directions, audio cues, fact s… |
| `bitsense-template-research` | P0 | house (Ishan) | — | The self-improving loop for the BitSense episode template |
| `client-proposal` | P0 | house (Ishan) | — | Writes Ishan's (Kendu Entertainment) client proposals for web app, website and platform builds in the Flexon format - scope, technical approach and commercials in one doc… |
| `craft-apps` | P0 | house (Ishan) | — | How and when to use the open-source Craft apps (Photo, Vector, Film, Effect, Light, Pdf, Design, FigCraft) from a CLI or MCP server, with pinned installs |
| `creator-study` | P0 | house (Ishan) | — | Studies a creator's whole page (YouTube in full; Instagram and X from Ishan's uploads) and turns their techniques into playbook recipes, hooks, styles and templates |
| `effects-playbook` | P0 | house (Ishan) | — | The video effects, edits and motion techniques IV-AI has learned from reference creators, each with a HyperFrames/GSAP/ffmpeg rebuild and when to use it |
| `cosmetics-claims-check` | P0 | house (Ishan) | — | Gate check for skincare and beauty claims (VO, captions, on-screen text, visuals) against the approved copy, house bans and ASCI's rules; PASS, FIX or ASK ISHAN with a proof column |
| `music-sourcing` | P1 | house (Ishan) | — | Router for music beds and SFX: free and licence-known first, then stock, Indian tracks, generated; no spend without Ishan; a ledger line per cue before it enters the cut |
| `packshot-guide` | P1 | house (Ishan) | — | Phone packshot and product B-roll: shot list per SKU, light for glossy jars, real pack pixels wherever the label reads, current pack confirmed, a product-frame gate check |
| `gated-production` | P0 | house (Ishan) | — | Ishan's rules for any agent-run creative production that costs money or ships to a brand or client - reels, ads, AI video, avatars, voiceover, images |
| `heygen-playbook` | P0 | house (Ishan) | — | Ishan's HeyGen playbook - Claude writes, HeyGen produces - with the cost traps, voice and pronunciation fixes, Studio quirks and BitSense learnings |
| `hook-library` | P0 | house (Ishan) | — | Ishan's analysed library of short-form hooks and CTAs, taken frame by frame from reels he saved, each with its formula, the three layers (frame 0 visual, spoken line, on-… |
| `link-learn` | P0 | house (Ishan) | — | The entry point for any link Ishan pastes: checks the site allows readers, fetches everything (whole channels), learns what he asks and files it where the team will use it |
| `master-repo-librarian` | P0 | house (Ishan) | — | Searches Ishan's Master Repo library and files new things into it - GitHub links, skills, plugins, MCP servers, connectors, prompts that worked, setup guides, cheat codes… |
| `money-educator` | P0 | house (Ishan) | — | Accuracy and teaching craft for money, banking, inflation, investing, global money and money-crisis topics aimed at Indian audiences (BitSense Arcs 1–7 and 10) |
| `print-pipeline` | P0 | house (Ishan) | — | Ishan's code-first print and social collateral pipeline (used for every Monsoon Pickle League asset) - Python with ReportLab, Pillow, OpenCV, pypdf, pikepdf and fontTools… |
| `reel-breakdown` | P0 | house (Ishan) | — | Breaks any short video (Instagram reel, Short, TikTok, ad, your own render) into evidence - a timestamped 1 fps contact sheet, a 2 fps hook sheet of the first 12 s, the c… |
| `skill-vetting` | P0 | house (Ishan) | — | Ishan's method for vetting any third-party Claude skill, plugin or agent repo before it is installed |
| `style-library` | P0 | house (Ishan) | — | Ishan's library of short-form video and post styles, each reverse-engineered from a reel he saved - layout, type, colour, captions, motion, audio, the template that build… |

## 4. video-kit

| Skill | Rank | Source | Licence | Excels at |
|---|---|---|---|---|
| `animation-vocabulary` | P2 | emilkowalski/skills@e8a175d | MIT | Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover opens" → Pop in; "the iOS… |
| `cast` | P3 | AThevon/genjutsu@e92bb1b | MIT | Cast genjutsu on a UI - creative coding for motion, micro-interactions, and wow-factor |
| `emil-design-eng` | P2 | emilkowalski/skills@e8a175d | MIT | This skill encodes Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great |
| `gsap-core` | P4 | greensock/gsap-skills@aed9cfd | MIT | Official GSAP skill for the core API — gsap.to(), from(), fromTo(), easing, duration, stagger, defaults, gsap.matchMedia() (responsive, prefers-reduced-motion) |
| `gsap-react` | P4 | greensock/gsap-skills@aed9cfd | MIT | Official GSAP skill for React — useGSAP hook, refs, gsap.context(), cleanup |
| `gsap-timeline` | P4 | greensock/gsap-skills@aed9cfd | MIT | Official GSAP skill for timelines — gsap.timeline(), position parameter, nesting, playback |
| `heygen-avatar` | P2 | heygen-com/skills@1bd5e4d | MIT | Create a persistent HeyGen avatar — a reusable face + voice identity for the agent, the user, or any named character — powered by HeyGen Avatar V technology |
| `heygen-video` | P2 | heygen-com/skills@1bd5e4d | MIT | Generate HeyGen presenter videos via the v3 Video Agent pipeline — handles Frame Check (aspect ratio correction), prompt engineering, avatar resolution, and voice selecti… |
| `hyperframes-animation` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | All animation knowledge for HyperFrames — atomic motion rules, multi-phase scene blueprints, scene transitions, broader motion-design techniques, AND the seven runtime ad… |
| `hyperframes-audio` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | Use when audio already placed in a HyperFrames composition needs to be mixed: fade-in/fade-out, crossfade, track gain or volume, volume automation, ducking, a music bed t… |
| `hyperframes-cli` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | Use the HyperFrames CLI development loop: init, add, catalog, capture, lint, check, snapshot, compare, grade-compare, preview, play, present, beats, keyframes, single or … |
| `hyperframes-core` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | The HyperFrames composition contract — build one renderable project |
| `hyperframes-creative` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | Non-animation creative direction for HyperFrames videos |
| `hypit` | P2 | hypit-ai/hypit@e26d914 | Hypit OSL (mod. Apache-2.0) | Clone a reference video into an editable word-anchored workflow (footage, captions, B-roll, effects) or build from a brief; free without generation models, generated media goes through paid providers (ask first). Needs the `@hypit/hypit` CLI (Node 22.15+). Private builds only |
| `hyperframes-keyframes` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | Use when a HyperFrames composition needs a punch-in, punch-out, zoom, reframe, Ken Burns treatment, camera move, visual match/whip handoff, or other seek-safe 2D/3D keyfr… |
| `hyperframes` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | Mandatory entry point: read this first for any request to make, create, edit, animate, or render a video, animation, or motion graphic, including a promo, explainer, capt… |
| `media-use` | P1 | heygen-com/hyperframes@a9823f7 | Apache-2.0 | Agent Media OS for a HyperFrames project |
| `motion-design` | P2 | LottieFiles/motion-design-skill@f9a8a04 | MIT | Applies motion design principles to create emotionally-driven, technically sound animations and transitions |
| `paint` | P3 | AThevon/genjutsu@e92bb1b | MIT | Paint a complete visual universe with genjutsu - art direction brainstorm, design system, implementation, audit |
| `remotion-best-practices` | P1 | remotion-dev/skills@cf49eff | Remotion License | Router for all Remotion skills |
| `remotion-captions` | P1 | remotion-dev/skills@cf49eff | Remotion License | Transcribing, displaying and animating captions |
| `remotion-docs` | P1 | remotion-dev/skills@cf49eff | Remotion License | Search Remotion documentation |
| `remotion-render` | P1 | remotion-dev/skills@cf49eff | Remotion License | Export a Remotion video |
| `review-animations` | P2 | emilkowalski/skills@e8a175d | MIT | Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy |
| `watch` | P2 | bradautomates/claude-video@03ceb42 | MIT | Watch a video (URL or local path) |

`_jutsu/` is genjutsu's sub-skill library that `cast` and `paint` load from `${CLAUDE_PLUGIN_ROOT}/skills/_jutsu`; it is not a skill itself.

## 5. design-kit

| Skill | Rank | Source | Licence | Excels at |
|---|---|---|---|---|
| `ascii-to-infographic` | P4 | Exploring-To-See/Sprint-Society@119beb4 | No licence published | Use when the user provides an ASCII or Unicode box-drawing diagram and wants a polished, styled PNG infographic — not a pixel-perfect text render |
| `canvas-design` | P4 | anthropics/skills@3337550 | Apache-2.0 | Create beautiful visual art in .png and .pdf documents using design philosophy |
| `diagram-design` | P3 | cathrynlavery/diagram-design@550fd66 | MIT | Editorial diagrams (architecture, flowchart, sequence, timeline, swimlane, org chart, funnel and about 40 more) as one self-contained HTML + SVG file in a brand's colours; PNG/SVG export |
| `design-dna` | P2 | zanwei/design-dna@593e39b | MIT | - Extract, define, and apply design DNA across three dimensions: design system (tokens), design style (qualitative feel), and visual effects (Canvas, WebGL, 3D, particles… |
| `frontend-design` | P2 | anthropics/skills@3337550 | Apache-2.0 | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one |
| `impeccable` | P3 | pbakaus/impeccable@d631a88 | Apache-2.0 | Use when the user wants to design, redesign, shape, critique, audit, polish, clarify, distill, harden, optimize, adapt, animate, colorize, extract, or otherwise improve a… |
| `theme-factory` | P4 | anthropics/skills@3337550 | Apache-2.0 | Toolkit for styling artifacts with a theme |
| `ui-ux-pro-max` | P3 | nextlevelbuilder/ui-ux-pro-max-skill@09170ee | MIT | UI/UX design intelligence for web, mobile, and desktop |

## 6. marketing-kit

| Skill | Rank | Source | Licence | Excels at |
|---|---|---|---|---|
| `ad-creative` | P2 | coreyhaines31/marketingskills@1efedbc | MIT | When the user wants to generate, iterate, or scale ad creative — headlines, descriptions, primary text, or full ad variations — for any paid advertising platform |
| `ai-music-and-sound` | P2 | social-media-skills/skills@6e30eeb | MIT | - The AI music + sound-design skill for social -- original/licensed audio beds and sound design for Reels/TikToks/Shorts/videos |
| `behind-the-scenes-and-founder` | P2 | social-media-skills/skills@6e30eeb | MIT | - The transparency content type — turn what's actually happening inside the business into founder/personal-brand content that builds trust: build-in-public updates, found… |
| `content-calendar` | P2 | social-media-skills/skills@6e30eeb | MIT | - Use to build a content calendar — a sustainable, repeatable posting rhythm and recurring structure (which pillars/formats post on which days, on which platforms), deriv… |
| `copy-editing` | P2 | coreyhaines31/marketingskills@1efedbc | MIT | When the user wants to edit, review, or improve existing marketing copy, or refresh outdated content |
| `copywriting` | P2 | coreyhaines31/marketingskills@1efedbc | MIT | When the user wants to write, rewrite, or improve marketing copy for any page, including homepage, landing pages, pricing pages, feature pages, about pages, or product pa… |
| `educational-content-and-how-to` | P2 | social-media-skills/skills@6e30eeb | MIT | - The teach-to-grow content type -- pick a genuinely useful topic, teach ONE thing completely, structure it as a clear lesson, keep it accurate, and route it to the right… |
| `ig-caption` | P2 | Jakeschincariol/instagram-agent-skill@d03c56b | MIT | - Write the Instagram caption - the line that survives the " |
| `ig-human` | P2 | Jakeschincariol/instagram-agent-skill@d03c56b | MIT | - Strip the machine fingerprint out of any draft - em dashes, AI slop words, invisible watermark characters - and score it against a five-check detection panel before it … |
| `ig-reel` | P2 | Jakeschincariol/instagram-agent-skill@d03c56b | MIT | - Write an Instagram Reel from a raw idea - hook options off 26 formulas, the spoken script, the on-screen text, and a timed beat sheet - in the user's own voice and scor… |
| `ig-viral` | P2 | Jakeschincariol/instagram-agent-skill@d03c56b | MIT | - Go and find the reels that are actually working right now in the user's niche, rank them by how far each beat its own account, name the hook formula each one used, and … |
| `instagram-reels-publishing` | P2 | social-media-skills/skills@6e30eeb | MIT | - The Instagram Reels publish-mechanics skill -- distinct from reels-script (the script), instagram-seo (the keyword caption), and platform-specs-and-validation (cross-pl… |
| `marketing-psychology` | P2 | coreyhaines31/marketingskills@1efedbc | MIT | When the user wants to apply psychological principles, mental models, or behavioral science to marketing |
| `platform-fluency` | P2 | scrollmark/social-skills@2979f25 | MIT | Use when you need to understand platform-specific conventions, algorithm behavior, content formats, or audience expectations for Instagram, TikTok, YouTube, X, or LinkedI… |
| `product-marketing` | P2 | coreyhaines31/marketingskills@1efedbc | MIT | When the user wants to create or update their product marketing context document |
| `scripting-and-storyboarding` | P2 | social-media-skills/skills@6e30eeb | MIT | - The pre-production system — turn a video idea into a shootable, editable plan: the two-column AV script, the storyboard as a decision document, the numbered shot list, … |
| `storytelling-and-narrative` | P2 | social-media-skills/skills@6e30eeb | MIT | - The narrative-craft layer -- apply story structure (tension, transformation, resolution) to make any social content stick and travel |
| `suno` | P2 | social-media-skills/skills@6e30eeb | MIT | - The Suno craft skill — generate full songs, brand music, and audio (vocals, lyrics, stems) with the right tier, honest rights, and structure control |
| `thumbnail-design` | P2 | social-media-skills/skills@6e30eeb | MIT | - Design YouTube video thumbnails that earn the click — mobile-legible, one focal point, honest |
| `viral-captions-and-ctas` | P2 | vyralcontent/content-skills@349e495 | MIT | Write captions, on-screen text, hashtags, and CTAs for short-form video that earn saves and sends without tripping engagement-bait penalties |
| `viral-hooks` | P2 | vyralcontent/content-skills@349e495 | MIT | Write and critique viral hooks for short-form video: the opening 1 to 3 seconds that decide whether anything else gets seen |
| `viral-instagram-reels` | P2 | vyralcontent/content-skills@349e495 | MIT | Plan, write, and diagnose Instagram Reels that earn cold-audience reach |
| `viral-short-form` | P2 | vyralcontent/content-skills@349e495 | MIT | Brainstorm and write high-retention short-form video and carousel content for TikTok, Reels, and YouTube Shorts |
| `viral-youtube-shorts` | P2 | vyralcontent/content-skills@349e495 | MIT | Write and diagnose YouTube Shorts that hold attention on the Shorts Feed and route viewers into your long-form |
| `youtube` | P2 | AgriciDaniel/claude-youtube@84c3fa6 | MIT | The ultimate YouTube creator skill |

## 7. dev-kit

| Skill | Rank | Source | Licence | Excels at |
|---|---|---|---|---|
| `api-and-interface-design` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Guides stable API and interface design |
| `brainstorming` | P1 | obra/superpowers@bb92a77 | MIT | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or ou… |
| `ci-cd-and-automation` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Automates CI/CD pipeline setup |
| `codebase-audit` | P0 | house (Ishan) | — | Ishan's audit prompts turned into a repeatable process for any codebase - builds an audit bundle of the source and pairs it with paste-ready expert prompts for an algorit… |
| `context-engineering` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Optimizes agent context setup |
| `deprecation-and-migration` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Manages deprecation and migration |
| `dispatching-parallel-agents` | P1 | obra/superpowers@bb92a77 | MIT | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies |
| `documentation-and-adrs` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Records decisions and documentation |
| `executing-plans` | P1 | obra/superpowers@bb92a77 | MIT | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available |
| `finishing-a-development-branch` | P1 | obra/superpowers@bb92a77 | MIT | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work |
| `harness-creator` | P1 | walkinglabs/learn-harness-engineering@f7aa3b0 | MIT | Builds and audits agent harnesses: the five subsystems (instructions, state, verification, scope, lifecycle), multi-agent coordination, memory and context patterns. The IV-AI Office manager runs on it |
| `interview-me` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Extracts what the user actually wants instead of what they think they should want |
| `observability-and-instrumentation` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Instruments code so production behavior is visible and diagnosable |
| `performance-optimization` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Optimizes application performance across frontend, backend, queries, and databases |
| `ponytail` | P2 | DietrichGebert/ponytail@2961b52 | MIT | Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read |
| `receiving-code-review` | P1 | obra/superpowers@bb92a77 | MIT | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and … |
| `requesting-code-review` | P1 | obra/superpowers@bb92a77 | MIT | Use when completing tasks, implementing major features, or before merging to verify work meets requirements |
| `security-best-practices` | P2 | openai/skills@5c8f1e2 | Apache-2.0 | Perform language and framework specific security best-practice reviews and suggest improvements |
| `shipping-and-launch` | P2 | addyosmani/agent-skills@1be8e34 | MIT | Prepares production launches |
| `skill-creator` | P4 | anthropics/skills@3337550 | Apache-2.0 | Create new skills, modify and improve existing skills, and measure skill performance |
| `subagent-driven-development` | P1 | obra/superpowers@bb92a77 | MIT | Use when executing implementation plans with independent tasks in the current session |
| `system-design-ladder` | P0 | house (Ishan) | — | System design taught as a ladder - start with one server and add each component only when a specific bottleneck forces it (load balancer, cache, read replicas, sharding, … |
| `systematic-debugging` | P1 | obra/superpowers@bb92a77 | MIT | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| `test-driven-development` | P1 | obra/superpowers@bb92a77 | MIT | Use when implementing any feature or bugfix, before writing implementation code |
| `using-git-worktrees` | P1 | obra/superpowers@bb92a77 | MIT | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tool… |
| `using-superpowers` | P1 | obra/superpowers@bb92a77 | MIT | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions |
| `verification-before-completion` | P1 | obra/superpowers@bb92a77 | MIT | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before makin… |
| `writing-plans` | P1 | obra/superpowers@bb92a77 | MIT | Use when you have a spec or requirements for a multi-step task, before touching code |
| `writing-skills` | P1 | obra/superpowers@bb92a77 | MIT | Use when creating new skills, editing existing skills, or verifying skills work before deployment |

Agents: `product-pm`, `growth-pm`, `frontend-lead`, `backend-lead`, `ai-algo-lead`, `qa-release`, `brand-studio`, `code-simplifier` (the Sprint Society council, generalised). Commands: `/council`, `/team-review`, `/audit`, `/pm`. `references/` holds agent-skills' checklists (definition of done, performance, accessibility, security, observability, testing, orchestration patterns).

## 8. Dropped, not installed, or unvetted

| Candidate | Status | Why |
|---|---|---|
| zubair-trabzada/ai-marketing-claude | Dropped | `curl \| bash` installer, no commits for about 7 months |
| ericosiu/ai-marketing-skills | Dropped | B2B and SEO focus with many paid API keys; marketingskills covers it |
| charlie947/social-media-skills | Dropped | Needs Apify and Gemini keys; LinkedIn-style hooks |
| ScrapeCreators/social-media-research-skills | Dropped | Needs a paid API key; ig-viral covers niche research |
| Leonxlnx/taste-skill (design-taste-frontend) | Dropped | Duplicates impeccable, the primary critic |
| CloudAI-X/threejs-skills | Dropped | No licence; genjutsu's R3F and HyperFrames' Three.js adapter cover it |
| Vincentwei1021/video-shotcraft | Dropped | Remotion shot cards for web products, 47 scripts; hyperframes-keyframes covers camera moves |
| Sprint Society pdf, slides, spreadsheet copies | Dropped | Anthropic's built-in pdf, pptx and xlsx skills do the same |
| Sprint Society ml-dl-rl | Dropped | A domain knowledge base for Sprint Society's ML research, not reusable |
| obra/superpowers `diagnosing-superpowers` | Left out | Reads session transcripts to draft GitHub issues for the upstream repo |
| heygen-com/skills `scripts/update-check.sh`, `heygen-translate` | Left out | Phones home for version checks; translation not needed yet |
| diegosouzapw/OmniRoute | Dropped | A gateway app that sends code and prompts through ~150 third-party free-tier providers |
| Graphify-Labs/graphify | On demand, not installed | Codebase knowledge-graph tool whose extraction calls external LLM APIs; `curl \| sh` install in its docs |
| DietrichGebert/ponytail hooks and other skills | Left out | Always-on prompt hooks; the main `ponytail` skill is enough |
| addyosmani/agent-skills (16 of 25) | Left out | Duplicate Superpowers (TDD, planning, review, debugging, git) or the design kit |
| zhuyansen/awesome-claude-video-skills | Index only | A list, not a skill |
| Sprint Society `/film`, `/video-edit`, `/kendu-ishu` | Not generalised | `/film` makes paid fal.ai calls; the other two are Sprint Society specific |
| nutlope/hallmark | Not installed (reference) | Anti-AI-slop page builder with 21 themes and a design-DNA `study` verb; impeccable (critic), design-dna and design-taste-frontend already cover it. Worth a Benchmarker run against impeccable on a client page |
| blader/humanizer | Not installed (reference) | Removes AI-writing tells, based on Wikipedia's "Signs of AI writing"; ig-human and copy-editing do this job. Its pattern list is a good source when tightening ig-human |
| mvanhorn/last30days-skill | Dropped | Research engine whose X, TikTok and other sources need paid keys (ScrapeCreators, xAI, Perplexity...) and a `curl \| bash` Grok CLI; pulls X content by API, against the house rule. WebSearch and the Scout cover research |
| D4Vinci/Scrapling | Dropped | Built to get past anti-bot protection (its skill says use it when web_fetch fails); the house rule is to respect a site's refusal |
| onyx-dot-app/onyx | Not installed | Self-hosted AI chat over company knowledge (Docker stack); IV-AI's library, MCP server and project docs cover this for one person |

---

## 9. Changelog

| Date | Change |
|---|---|
| 2026-11-19 | Vetted and pinned `harness-creator` (walkinglabs/learn-harness-engineering@f7aa3b0, MIT) into dev-kit for the IV-AI Office manager; translations and the Codex agent file left out. |
| 2026-10-18 | From Ishan's links: pinned `diagram-design` (cathrynlavery/diagram-design@550fd66) into design-kit. Hallmark and Humanizer kept as references, last30days and Scrapling dropped, Onyx not installed (section 8). |
| 2026-10-13 | IV-AI: the Master Repo moved into Exploring-To-See/IV-AI (marketplace `iv-ai`). Added **team-kit** (`/team`, `team-orchestrator`, roster of 21 roles, 13 specialists) modelled on Munder Difflin's hive and agent-skills' orchestration patterns. Council-lead moved from an agent into the orchestrator (subagents can't spawn subagents). |
| 2026-10-13 | Vetted and pinned Ponytail (skill only) and 9 agent-skills; dropped OmniRoute; Graphify on demand. New house skills: `system-design-ladder`, `reel-breakdown`, `hook-library`, `style-library`; new agent `code-simplifier`; new template `newsroom-kinetic`. |
| 2026-10-12 | Registry created. 73 third-party skill folders from 21 sources pinned to the commits vetted in Unravel Gate 1 (2026-10-10) and the BitSense registry (2026-09-28); Superpowers, heygen-com/skills and openai/skills security-best-practices vetted and pinned here. House skills from BitSense, plus skill-vetting, gated-production, client-proposal, heygen-playbook, print-pipeline, master-repo-librarian and codebase-audit. |

---

## 10. Manifest (machine-readable; `scripts/skills-sync.mjs` reads this block)

<!-- skills-manifest:start -->
```json
{
  "sources": [
    {
      "id": "hyperframes",
      "repo": "heygen-com/hyperframes",
      "commit": "a9823f719df9a18e1ed004bede9a138c8a9adfc5",
      "kit": "video-kit",
      "license": "Apache-2.0",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md)",
        "stars": 60100,
        "lastCommit": "2026-10-10"
      },
      "skills": [
        {
          "from": "skills/hyperframes",
          "to": "hyperframes"
        },
        {
          "from": "skills/hyperframes-cli",
          "to": "hyperframes-cli"
        },
        {
          "from": "skills/hyperframes-core",
          "to": "hyperframes-core"
        },
        {
          "from": "skills/hyperframes-animation",
          "to": "hyperframes-animation"
        },
        {
          "from": "skills/hyperframes-keyframes",
          "to": "hyperframes-keyframes"
        },
        {
          "from": "skills/hyperframes-audio",
          "to": "hyperframes-audio"
        },
        {
          "from": "skills/hyperframes-creative",
          "to": "hyperframes-creative"
        },
        {
          "from": "skills/media-use",
          "to": "media-use"
        }
      ]
    },
    {
      "id": "remotion",
      "repo": "remotion-dev/skills",
      "commit": "cf49eff5d4463b33966b6618c83f7295797dd028",
      "kit": "video-kit",
      "license": "Remotion License (free for individuals and companies of up to 3 people)",
      "licenseFile": null,
      "licenseNote": "The remotion-dev/skills repo publishes no LICENSE file. Remotion is under the Remotion License (https://www.remotion.dev/license): free for individuals and companies of up to 3 people; larger companies need a company licence. Keep this repo private.",
      "vetted": {
        "by": "BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": 5000,
        "lastCommit": "2026-10-07"
      },
      "skills": [
        {
          "from": "skills/remotion-best-practices",
          "to": "remotion-best-practices"
        },
        {
          "from": "skills/remotion-captions",
          "to": "remotion-captions"
        },
        {
          "from": "skills/remotion-render",
          "to": "remotion-render"
        },
        {
          "from": "skills/remotion-docs",
          "to": "remotion-docs"
        }
      ]
    },
    {
      "id": "claude-video",
      "repo": "bradautomates/claude-video",
      "commit": "03ceb42f7fa2c4439aca01752118044baabffb8f",
      "kit": "video-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md)",
        "stars": 18300,
        "lastCommit": "2026-09-25",
        "note": "Keep GEMINI_API_KEY unset so it runs locally."
      },
      "skills": [
        {
          "from": "skills/watch",
          "to": "watch"
        }
      ]
    },
    {
      "id": "heygen-skills",
      "repo": "heygen-com/skills",
      "commit": "1bd5e4d33a028dfed3abf504c5e3dd644fb9ea8a",
      "kit": "video-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Master Repo, 2026-10-12 (this file, section 6)",
        "stars": 476,
        "lastCommit": "2026-07-14",
        "note": "scripts/update-check.sh (phones home to raw.githubusercontent.com) left out. The curl | bash CLI install it suggests is banned (P0 rule 9); use the HeyGen MCP connector."
      },
      "skills": [
        {
          "from": "heygen-avatar",
          "to": "heygen-avatar",
          "include": [
            "SKILL.md",
            "references"
          ]
        },
        {
          "from": "heygen-video",
          "to": "heygen-video",
          "include": [
            "SKILL.md",
            "references"
          ]
        }
      ]
    },
    {
      "id": "gsap",
      "repo": "greensock/gsap-skills",
      "commit": "aed9cfd3277740755f6bfc1155c7aa645403b760",
      "kit": "video-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md); gsap-react: BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": 16100,
        "lastCommit": "2026-04-21"
      },
      "skills": [
        {
          "from": "skills/gsap-core",
          "to": "gsap-core"
        },
        {
          "from": "skills/gsap-timeline",
          "to": "gsap-timeline"
        },
        {
          "from": "skills/gsap-react",
          "to": "gsap-react"
        }
      ]
    },
    {
      "id": "lottie-motion",
      "repo": "LottieFiles/motion-design-skill",
      "commit": "f9a8a041b85185ee4881b3471d3415e939aac772",
      "kit": "video-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md)",
        "stars": 131,
        "lastCommit": "2026-05-18"
      },
      "skills": [
        {
          "from": "skills/motion-design",
          "to": "motion-design"
        }
      ]
    },
    {
      "id": "emil",
      "repo": "emilkowalski/skills",
      "commit": "e8a175de22ae1e49370fc144c1f3bb9aeedf988d",
      "kit": "video-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md) (newer than BitSense's d16ebe6; emil-design-eng is byte-identical)",
        "stars": 45000,
        "lastCommit": "2026-10-02"
      },
      "skills": [
        {
          "from": "skills/emil-design-eng",
          "to": "emil-design-eng"
        },
        {
          "from": "skills/animation-vocabulary",
          "to": "animation-vocabulary"
        },
        {
          "from": "skills/review-animations",
          "to": "review-animations"
        }
      ]
    },
    {
      "id": "genjutsu",
      "repo": "AThevon/genjutsu",
      "commit": "e92bb1bdb79eafe7e0f512a01efd92ae5a0bddda",
      "kit": "video-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": null,
        "lastCommit": "2026-10-06",
        "note": "_jutsu is the sub-skill library cast and paint load from ${CLAUDE_PLUGIN_ROOT}/skills/_jutsu; it is not a skill itself."
      },
      "skills": [
        {
          "from": "skills/cast",
          "to": "cast"
        },
        {
          "from": "skills/paint",
          "to": "paint"
        },
        {
          "from": "skills/_jutsu",
          "to": "_jutsu"
        }
      ]
    },
    {
      "id": "impeccable",
      "repo": "pbakaus/impeccable",
      "commit": "d631a8827f99414d2b6daba4ef08b7f8701751d7",
      "kit": "design-kit",
      "license": "Apache-2.0",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md) (newer than BitSense's 9d715cc)",
        "stars": 79400,
        "lastCommit": "2026-10-08"
      },
      "skills": [
        {
          "from": ".claude/skills/impeccable",
          "to": "impeccable"
        }
      ]
    },
    {
      "id": "design-dna",
      "repo": "zanwei/design-dna",
      "commit": "593e39bc9e3652734653bd75544a333d7d43615e",
      "kit": "design-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md)",
        "stars": 1900,
        "lastCommit": "2026-08-28"
      },
      "skills": [
        {
          "from": ".",
          "to": "design-dna",
          "include": [
            "SKILL.md",
            "references",
            "scripts",
            "LICENSE"
          ]
        }
      ]
    },
    {
      "id": "ui-ux-pro-max",
      "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
      "commit": "09170eec67eefd46a7ae85de61b40c194020f997",
      "kit": "design-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": 134500,
        "lastCommit": "2026-10-09"
      },
      "skills": [
        {
          "from": ".claude/skills/ui-ux-pro-max",
          "to": "ui-ux-pro-max"
        }
      ]
    },
    {
      "id": "anthropic",
      "repo": "anthropics/skills",
      "commit": "33375500bcea98d610eb30ce10ac4e59b89c390d",
      "kit": "design-kit",
      "license": "Apache-2.0 (per-skill LICENSE.txt)",
      "licenseFile": null,
      "vetted": {
        "by": "BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": 180300,
        "lastCommit": "2026-10-09"
      },
      "skills": [
        {
          "from": "skills/frontend-design",
          "to": "frontend-design"
        },
        {
          "from": "skills/canvas-design",
          "to": "canvas-design"
        },
        {
          "from": "skills/theme-factory",
          "to": "theme-factory"
        },
        {
          "from": "skills/skill-creator",
          "to": "skill-creator",
          "kit": "dev-kit"
        }
      ]
    },
    {
      "id": "sprint-society",
      "repo": "Exploring-To-See/Sprint-Society",
      "commit": "119beb4e7be4b71c3ce3c89f58a74869181f28f1",
      "kit": "design-kit",
      "license": "No licence published (Ishan's own repo)",
      "licenseFile": null,
      "licenseNote": "Copied from Ishan's own repo Exploring-To-See/Sprint-Society, which publishes no licence. Private use only.",
      "vetted": {
        "by": "Master Repo, 2026-10-12 (this file, section 6)",
        "stars": null,
        "lastCommit": "2026-09-13",
        "note": "render_infographic.py uses local Playwright only; no outbound calls."
      },
      "skills": [
        {
          "from": ".claude/skills/ascii-to-infographic",
          "to": "ascii-to-infographic"
        }
      ]
    },
    {
      "id": "diagram-design",
      "repo": "cathrynlavery/diagram-design",
      "commit": "550fd66edff058bc73056c3416b76d69cfe865ba",
      "kit": "design-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "IV-AI, 2026-10-18 (from Ishan's \"10 GitHub repos for Claude\" screenshot)",
        "stars": null,
        "lastCommit": "2026-10-16",
        "note": "Skill folder only. Static scan clean: no network calls in its scripts (export, extract and self-check run locally), no keys, only Google Fonts links in templates. Its repo-level CI and plugin-build scripts are not copied."
      },
      "skills": [
        {
          "from": "skills/diagram-design",
          "to": "diagram-design"
        }
      ]
    },
    {
      "id": "marketingskills",
      "repo": "coreyhaines31/marketingskills",
      "commit": "1efedbc5148b54b2f0f6c6c9fe0be62e151c7fff",
      "kit": "marketing-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md)",
        "stars": 54100,
        "lastCommit": "2026-10-08"
      },
      "skills": [
        {
          "from": "skills/product-marketing",
          "to": "product-marketing"
        },
        {
          "from": "skills/copywriting",
          "to": "copywriting"
        },
        {
          "from": "skills/copy-editing",
          "to": "copy-editing"
        },
        {
          "from": "skills/marketing-psychology",
          "to": "marketing-psychology"
        },
        {
          "from": "skills/ad-creative",
          "to": "ad-creative"
        }
      ]
    },
    {
      "id": "instagram",
      "repo": "Jakeschincariol/instagram-agent-skill",
      "commit": "d03c56bb598be770c60b201f94237e5d1a4268a6",
      "kit": "marketing-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md)",
        "stars": 828,
        "lastCommit": "2026-09-13"
      },
      "skills": [
        {
          "from": "skills/ig-reel",
          "to": "ig-reel"
        },
        {
          "from": "skills/ig-caption",
          "to": "ig-caption"
        },
        {
          "from": "skills/ig-viral",
          "to": "ig-viral"
        },
        {
          "from": "skills/ig-human",
          "to": "ig-human"
        }
      ]
    },
    {
      "id": "social",
      "repo": "social-media-skills/skills",
      "commit": "6e30eeb2f6736bda8683b6bbaa674af3641d7945",
      "kit": "marketing-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Unravel Gate 1, 2026-10-10 (research/skills-shortlist.md) and BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": 137,
        "lastCommit": "2026-07-19"
      },
      "skills": [
        {
          "from": "skills/instagram-reels-publishing",
          "to": "instagram-reels-publishing"
        },
        {
          "from": "skills/behind-the-scenes-and-founder",
          "to": "behind-the-scenes-and-founder"
        },
        {
          "from": "skills/ai-music-and-sound",
          "to": "ai-music-and-sound"
        },
        {
          "from": "skills/suno",
          "to": "suno"
        },
        {
          "from": "skills/educational-content-and-how-to",
          "to": "educational-content-and-how-to"
        },
        {
          "from": "skills/storytelling-and-narrative",
          "to": "storytelling-and-narrative"
        },
        {
          "from": "skills/scripting-and-storyboarding",
          "to": "scripting-and-storyboarding"
        },
        {
          "from": "skills/thumbnail-design",
          "to": "thumbnail-design"
        },
        {
          "from": "skills/content-calendar",
          "to": "content-calendar"
        }
      ]
    },
    {
      "id": "vyral",
      "repo": "vyralcontent/content-skills",
      "commit": "349e495d97029a3e6303a7510e3f39c73f36d8fe",
      "kit": "marketing-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": null,
        "lastCommit": "2026-06-22"
      },
      "skills": [
        {
          "from": "skills/viral-short-form",
          "to": "viral-short-form"
        },
        {
          "from": "skills/viral-hooks",
          "to": "viral-hooks"
        },
        {
          "from": "skills/viral-instagram-reels",
          "to": "viral-instagram-reels"
        },
        {
          "from": "skills/viral-youtube-shorts",
          "to": "viral-youtube-shorts"
        },
        {
          "from": "skills/viral-captions-and-ctas",
          "to": "viral-captions-and-ctas"
        }
      ]
    },
    {
      "id": "youtube",
      "repo": "AgriciDaniel/claude-youtube",
      "commit": "84c3fa6805200632fadb4fe2795ef265511271c7",
      "kit": "marketing-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": null,
        "lastCommit": "2026-04-10"
      },
      "skills": [
        {
          "from": "skills/claude-youtube",
          "to": "youtube"
        }
      ]
    },
    {
      "id": "scrollmark",
      "repo": "scrollmark/social-skills",
      "commit": "2979f25050d3dd4b5c0f3f89c200f1db5aa19d53",
      "kit": "marketing-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "BitSense registry, 2026-09-28 (SKILLS.md)",
        "stars": null,
        "lastCommit": "2026-09-18"
      },
      "skills": [
        {
          "from": "skills/platform-fluency",
          "to": "platform-fluency"
        }
      ]
    },
    {
      "id": "superpowers",
      "repo": "obra/superpowers",
      "commit": "bb92a77741419a4ab5f06e711a283343f1ada0c3",
      "kit": "dev-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Master Repo, 2026-10-12 (this file, section 6)",
        "stars": 298100,
        "lastCommit": "2026-10-09",
        "note": "diagnosing-superpowers left out (it reads session transcripts to draft GitHub issues for the upstream repo). Scripts are local git helpers; the brainstorm server binds 127.0.0.1."
      },
      "skills": [
        {
          "from": "skills/brainstorming",
          "to": "brainstorming"
        },
        {
          "from": "skills/dispatching-parallel-agents",
          "to": "dispatching-parallel-agents"
        },
        {
          "from": "skills/executing-plans",
          "to": "executing-plans"
        },
        {
          "from": "skills/finishing-a-development-branch",
          "to": "finishing-a-development-branch"
        },
        {
          "from": "skills/receiving-code-review",
          "to": "receiving-code-review"
        },
        {
          "from": "skills/requesting-code-review",
          "to": "requesting-code-review"
        },
        {
          "from": "skills/subagent-driven-development",
          "to": "subagent-driven-development"
        },
        {
          "from": "skills/systematic-debugging",
          "to": "systematic-debugging"
        },
        {
          "from": "skills/test-driven-development",
          "to": "test-driven-development"
        },
        {
          "from": "skills/using-git-worktrees",
          "to": "using-git-worktrees"
        },
        {
          "from": "skills/using-superpowers",
          "to": "using-superpowers"
        },
        {
          "from": "skills/verification-before-completion",
          "to": "verification-before-completion"
        },
        {
          "from": "skills/writing-plans",
          "to": "writing-plans"
        },
        {
          "from": "skills/writing-skills",
          "to": "writing-skills"
        }
      ]
    },
    {
      "id": "openai-skills",
      "repo": "openai/skills",
      "commit": "5c8f1e26803bcfaffeceef1e7accbcf7e388417a",
      "kit": "dev-kit",
      "license": "Apache-2.0",
      "licenseFile": null,
      "vetted": {
        "by": "Master Repo, 2026-10-12 (this file, section 6)",
        "stars": null,
        "lastCommit": "2026-02-02",
        "note": "Byte-identical to the copy in Sprint-Society; that is the last commit touching the skill."
      },
      "skills": [
        {
          "from": "skills/.curated/security-best-practices",
          "to": "security-best-practices"
        }
      ]
    },
    {
      "id": "ponytail",
      "repo": "DietrichGebert/ponytail",
      "commit": "2961b52fc1fe6a5a87c7a959a79512e5c2f3ffe5",
      "kit": "dev-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "IV-AI, 2026-10-13 (from instagram.com/reel/DeNSNdCMxWb)",
        "stars": null,
        "lastCommit": "2026-10-13",
        "note": "Skill only. Its SessionStart/SubagentStart/UserPromptSubmit hooks (local Node scripts writing ~/.config/ponytail) are left out: turn it on with /ponytail. Savings figures are the author's own benchmark on one model."
      },
      "skills": [
        {
          "from": "skills/ponytail",
          "to": "ponytail"
        }
      ]
    },
    {
      "id": "agent-skills",
      "repo": "addyosmani/agent-skills",
      "commit": "1be8e34187e34647bb83adc3a1323b26ae6f6abe",
      "kit": "dev-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "IV-AI, 2026-10-13 (from instagram.com/reel/DeNSNdCMxWb)",
        "stars": null,
        "lastCommit": "2026-10-10",
        "note": "9 of 25 skills: the ones Superpowers does not already cover (one skill per job). Its hooks, commands and agents are left out. references/ ships at the kit root because the skills link ../../references."
      },
      "skills": [
        {
          "from": "skills/interview-me",
          "to": "interview-me"
        },
        {
          "from": "skills/api-and-interface-design",
          "to": "api-and-interface-design"
        },
        {
          "from": "skills/observability-and-instrumentation",
          "to": "observability-and-instrumentation"
        },
        {
          "from": "skills/performance-optimization",
          "to": "performance-optimization"
        },
        {
          "from": "skills/ci-cd-and-automation",
          "to": "ci-cd-and-automation"
        },
        {
          "from": "skills/shipping-and-launch",
          "to": "shipping-and-launch"
        },
        {
          "from": "skills/documentation-and-adrs",
          "to": "documentation-and-adrs"
        },
        {
          "from": "skills/deprecation-and-migration",
          "to": "deprecation-and-migration"
        },
        {
          "from": "skills/context-engineering",
          "to": "context-engineering"
        },
        {
          "from": "references",
          "to": "../references"
        }
      ]
    },
    {
      "id": "hypit",
      "repo": "hypit-ai/hypit",
      "commit": "e26d9142fd8a6f78bf4f3cdb800d6205f4ecca16",
      "kit": "video-kit",
      "license": "Hypit Open Source License (modified Apache-2.0: own-organisation and client work allowed; no SaaS, no commercial redistribution; outputs belong to the user)",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "Master Repo code session 2026-10-25 (read SKILL.md, references/environment, LICENSE; no scripts run; no telemetry or install hooks found)",
        "stars": 25600,
        "lastCommit": "2026-10-23",
        "note": "Do not ship in a paid or public IV-AI build (licence clause 1b)."
      },
      "skills": [
        {
          "from": "skills/hypit",
          "to": "hypit"
        }
      ]
    },
    {
      "id": "learn-harness-engineering",
      "repo": "walkinglabs/learn-harness-engineering",
      "commit": "f7aa3b0c7aec0a682535b37586281394e07476b7",
      "kit": "dev-kit",
      "license": "MIT",
      "licenseFile": "LICENSE",
      "vetted": {
        "by": "IV-AI Office session, 2026-11-19: scripts read, no network calls; run-benchmark only runs its own create-harness in a temp dir; create-harness never overwrites without --force",
        "stars": 25564,
        "lastCommit": "2026-11-15",
        "note": "Translations and the Codex agents/openai.yaml left out. templates/init.sh runs npm install in a target project: review before using it there."
      },
      "skills": [
        {
          "from": "skills/harness-creator",
          "to": "harness-creator",
          "exclude": [
            "SKILL.md.uk",
            "SKILL.md.en",
            "README-UK.md",
            "agents"
          ]
        }
      ]
    }
  ]
}
```
<!-- skills-manifest:end -->
