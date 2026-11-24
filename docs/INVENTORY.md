# IV-AI inventory

Everything IV-AI holds on 24 Nov 2026: the 7 kits, their skills, agents and commands, the third-party repos the skills are pinned from, and all 250 library entries. Stars and last push are live from GitHub search on 24 Nov 2026 (★); a few library entries only have the star count from their last library check. Downloads are npm weekly downloads (16 to 22 Nov 2026) of the package the entry runs on; skills themselves have no download counts. Sources: `library/library.json`, `SKILLS.md`, `plugins/`. A searchable page: https://claude.ai/artifact/SUvaCboaTRbAH1cT2XaTdi (private)

## Summary

| What | Count |
|---|---|
| Kits (plugins) | 7 |
| Skills installed | 110 (25 house, 85 third-party) |
| Agents | 27 |
| Commands | 14 |
| Third-party skill source repos (pinned) | 26 |
| Library entries | 250 (149 active, 81 queued, 20 archived) |

## Kits

| Kit | Contents | What it is for |
|---|---|---|
| `team-kit` | 1 skill · 13 agents · 1 command | IV-AI's /team: give it any task and it builds an AI team for it - searches the library, hires the right specialists with the right skills, runs them in parallel, gates… |
| `video-kit` | 25 skills | Short-form video and motion: HyperFrames (8), Remotion (4), watch, HeyGen avatar and video, GSAP, motion-design, Emil Kowalski's motion taste, genjutsu. |
| `design-kit` | 8 skills | Design taste and tokens: impeccable, design-dna, ui-ux-pro-max, Anthropic frontend-design, canvas-design and theme-factory, ascii-to-infographic. |
| `marketing-kit` | 25 skills | Copy, hooks, captions and platform craft: marketingskills, the Instagram agent skills, social-media-skills, Vyral, YouTube and platform-fluency. |
| `dev-kit` | 29 skills · 8 agents · 4 commands | Building software with Claude Code: Superpowers, security-best-practices, skill-creator, codebase-audit, system-design-ladder, Ponytail, 9 of Addy Osmani's agent… |
| `ishan-kit` | 21 skills | Ishan's house skills: BitSense episode, script and research skills, money and Bitcoin educators, skill vetting, gated production, client proposals, the HeyGen playbook,… |
| `iv-ai` | 1 skill · 6 agents · 9 commands | IV-AI's agent team on Ishan's library: Librarian, Scout, Vetter, Composer, Orchestrator, Benchmarker, an MCP server with 8 library tools, and /iv-ai:mission, compose,… |

## Skill source repos (pinned, vetted commits)

| Repo | ★ Stars | Last push | Licence | Kit | Skills |
|---|---|---|---|---|---|
| [obra/superpowers](https://github.com/obra/superpowers) | 325.4k | 2026-11-03 | MIT | dev-kit | 14 skills: brainstorming, dispatching-parallel-agents, executing-plans, finishing-a-development-branch, receiving-code-review, requesting-code-review … |
| [anthropics/skills](https://github.com/anthropics/skills) | 199.6k | 2026-11-16 |  | design-kit, dev-kit | 4 skills: canvas-design, frontend-design, theme-factory, skill-creator |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 197.7k | 2026-11-22 | MIT | dev-kit | 1 skill: ponytail |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 153.5k | 2026-11-24 | MIT | design-kit | 1 skill: ui-ux-pro-max |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 120.1k | 2026-11-24 | MIT | dev-kit | 9 skills: api-and-interface-design, ci-cd-and-automation, context-engineering, deprecation-and-migration, documentation-and-adrs, interview-me … |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 115.9k | 2026-11-23 | Apache-2.0 | design-kit | 1 skill: impeccable |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 89.2k | 2026-11-24 | Apache-2.0 | video-kit | 8 skills: hyperframes-animation, hyperframes-audio, hyperframes-cli, hyperframes-core, hyperframes-creative, hyperframes-keyframes … |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 71.3k | 2026-11-23 | MIT | design-kit | 1 skill: diagram-design |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 62.3k | 2026-11-24 | MIT | marketing-kit | 5 skills: ad-creative, copy-editing, copywriting, marketing-psychology, product-marketing |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 59.2k | 2026-11-15 | MIT | video-kit | 3 skills: animation-vocabulary, emil-design-eng, review-animations |
| [hypit-ai/hypit](https://github.com/hypit-ai/hypit) | 31.3k | 2026-11-24 | NOASSERTION | video-kit | 1 skill: hypit |
| [openai/skills](https://github.com/openai/skills) | 29.1k | 2026-10-28 |  | dev-kit | 1 skill: security-best-practices |
| [walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering) | 26.0k | 2026-11-24 | MIT | dev-kit | 1 skill: harness-creator |
| [bradautomates/claude-video](https://github.com/bradautomates/claude-video) | 21.7k | 2026-09-25 | MIT | video-kit | 1 skill: watch |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 19.0k | 2026-07-29 | MIT | video-kit | 3 skills: gsap-core, gsap-react, gsap-timeline |
| [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) | 8.7k | 2026-09-13 | MIT | marketing-kit | 4 skills: ig-caption, ig-human, ig-reel, ig-viral |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | 7.9k | 2026-11-23 |  | video-kit | 4 skills: remotion-best-practices, remotion-captions, remotion-docs, remotion-render |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | 3.6k | 2026-11-23 | MIT | video-kit | 1 skill: motion-design |
| [zanwei/design-dna](https://github.com/zanwei/design-dna) | 2.2k | 2026-08-28 | MIT | design-kit | 1 skill: design-dna |
| [AgriciDaniel/claude-youtube](https://github.com/AgriciDaniel/claude-youtube) | 863 | 2026-04-10 | MIT | marketing-kit | 1 skill: youtube |
| [AThevon/genjutsu](https://github.com/AThevon/genjutsu) | 860 | 2026-11-16 | NOASSERTION | video-kit | 2 skills: cast, paint |
| [heygen-com/skills](https://github.com/heygen-com/skills) | 565 | 2026-07-14 | MIT | video-kit | 2 skills: heygen-avatar, heygen-video |
| [social-media-skills/skills](https://github.com/social-media-skills/skills) | 396 | 2026-10-15 | MIT | marketing-kit | 9 skills: ai-music-and-sound, behind-the-scenes-and-founder, content-calendar, educational-content-and-how-to, instagram-reels-publishing, scripting-and-storyboarding … |
| [vyralcontent/content-skills](https://github.com/vyralcontent/content-skills) | 284 | 2026-06-22 | MIT | marketing-kit | 5 skills: viral-captions-and-ctas, viral-hooks, viral-instagram-reels, viral-short-form, viral-youtube-shorts |
| [scrollmark/social-skills](https://github.com/scrollmark/social-skills) | 19 | 2026-11-21 | MIT | marketing-kit | 1 skill: platform-fluency |
| [Exploring-To-See/Sprint-Society](https://github.com/Exploring-To-See/Sprint-Society) | 2 | 2026-09-13 |  | design-kit | 1 skill: ascii-to-infographic |

## Skills

| Skill | Kit | Rank | Source (★) | Use it for |
|---|---|---|---|---|
| `ascii-to-infographic` | design-kit | P4 | Exploring-To-See/Sprint-Society (2) | Use when the user provides an ASCII or Unicode box-drawing diagram and wants a polished, styled PNG infographic — not a pixel-perfect text render |
| `canvas-design` | design-kit | P4 | anthropics/skills (199.6k) | Create beautiful visual art in .png and .pdf documents using design philosophy |
| `design-dna` | design-kit | P2 | zanwei/design-dna (2.2k) | Extract, define, and apply design DNA across three dimensions: design system (tokens), design style (qualitative feel), and visual effects (Canvas,… |
| `diagram-design` | design-kit | P3 | cathrynlavery/diagram-design (71.3k) | Editorial diagrams (architecture, flowchart, sequence, timeline, swimlane, org chart, funnel and about 40 more) as one self-contained HTML + SVG… |
| `frontend-design` | design-kit | P2 | anthropics/skills (199.6k) | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one |
| `impeccable` | design-kit | P3 | pbakaus/impeccable (115.9k) | Use when the user wants to design, redesign, shape, critique, audit, polish, clarify, distill, harden, optimize, adapt, animate, colorize, extract,… |
| `theme-factory` | design-kit | P4 | anthropics/skills (199.6k) | Toolkit for styling artifacts with a theme |
| `ui-ux-pro-max` | design-kit | P3 | nextlevelbuilder/ui-ux-pro-max-skill (153.5k) | UI/UX design intelligence for web, mobile, and desktop |
| `api-and-interface-design` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Guides stable API and interface design |
| `brainstorming` | dev-kit | P1 | obra/superpowers (325.4k) | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything… |
| `ci-cd-and-automation` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Automates CI/CD pipeline setup |
| `codebase-audit` | dev-kit | P0 | house | Ishan's audit prompts turned into a repeatable process for any codebase - builds an audit bundle of the source and pairs it with paste-ready expert… |
| `context-engineering` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Optimizes agent context setup |
| `deprecation-and-migration` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Manages deprecation and migration |
| `dispatching-parallel-agents` | dev-kit | P1 | obra/superpowers (325.4k) | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies |
| `documentation-and-adrs` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Records decisions and documentation |
| `executing-plans` | dev-kit | P1 | obra/superpowers (325.4k) | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no… |
| `finishing-a-development-branch` | dev-kit | P1 | obra/superpowers (325.4k) | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work |
| `harness-creator` | dev-kit | P1 | walkinglabs/learn-harness-engineering (26.0k) | Builds and audits agent harnesses: the five subsystems (instructions, state, verification, scope, lifecycle), multi-agent coordination, memory and… |
| `interview-me` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Extracts what the user actually wants instead of what they think they should want |
| `observability-and-instrumentation` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Instruments code so production behavior is visible and diagnosable |
| `performance-optimization` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Optimizes application performance across frontend, backend, queries, and databases |
| `ponytail` | dev-kit | P2 | DietrichGebert/ponytail (197.7k) | Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read |
| `receiving-code-review` | dev-kit | P1 | obra/superpowers (325.4k) | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable -… |
| `requesting-code-review` | dev-kit | P1 | obra/superpowers (325.4k) | Use when completing tasks, implementing major features, or before merging to verify work meets requirements |
| `security-best-practices` | dev-kit | P2 | openai/skills (29.1k) | Perform language and framework specific security best-practice reviews and suggest improvements |
| `shipping-and-launch` | dev-kit | P2 | addyosmani/agent-skills (120.1k) | Prepares production launches |
| `skill-creator` | dev-kit | P4 | anthropics/skills (199.6k) | Create new skills, modify and improve existing skills, and measure skill performance |
| `subagent-driven-development` | dev-kit | P1 | obra/superpowers (325.4k) | Use when executing implementation plans with independent tasks in the current session |
| `system-design-ladder` | dev-kit | P0 | house | System design taught as a ladder - start with one server and add each component only when a specific bottleneck forces it (load balancer, cache,… |
| `systematic-debugging` | dev-kit | P1 | obra/superpowers (325.4k) | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| `test-driven-development` | dev-kit | P1 | obra/superpowers (325.4k) | Use when implementing any feature or bugfix, before writing implementation code |
| `using-git-worktrees` | dev-kit | P1 | obra/superpowers (325.4k) | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace… |
| `using-superpowers` | dev-kit | P1 | obra/superpowers (325.4k) | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying… |
| `verification-before-completion` | dev-kit | P1 | obra/superpowers (325.4k) | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and… |
| `writing-plans` | dev-kit | P1 | obra/superpowers (325.4k) | Use when you have a spec or requirements for a multi-step task, before touching code |
| `writing-skills` | dev-kit | P1 | obra/superpowers (325.4k) | Use when creating new skills, editing existing skills, or verifying skills work before deployment |
| `bitcoin-educator` | ishan-kit | P0 | house | Accurate, hype-free Bitcoin teaching for BitSense (Arcs 8–9, Ep 71–90, plus seeds planted earlier) |
| `bitsense-episode` | ishan-kit | P0 | house | The BitSense Money 101 episode build loop |
| `bitsense-scriptwriter` | ishan-kit | P0 | house | Writes, reviews and tightens BitSense Money 101 episode pages in the house format (YAML script lines with vo/caption/highlight/pause, scene… |
| `bitsense-template-research` | ishan-kit | P0 | house | The self-improving loop for the BitSense episode template |
| `client-proposal` | ishan-kit | P0 | house | Writes Ishan's (Kendu Entertainment) client proposals for web app, website and platform builds in the Flexon format - scope, technical approach and… |
| `cosmetics-claims-check` | ishan-kit | P0 | house | Gate check for skincare and beauty claims (VO, captions, on-screen text, visuals) against the approved copy, house bans and ASCI's rules; PASS, FIX… |
| `craft-apps` | ishan-kit | P0 | house | How and when to use the open-source Craft apps (Photo, Vector, Film, Effect, Light, Pdf, Design, FigCraft) from a CLI or MCP server, with pinned… |
| `creator-study` | ishan-kit | P0 | house | Studies a creator's whole page (YouTube in full; Instagram and X from Ishan's uploads) and turns their techniques into playbook recipes, hooks,… |
| `effects-playbook` | ishan-kit | P0 | house | The video effects, edits and motion techniques IV-AI has learned from reference creators, each with a HyperFrames/GSAP/ffmpeg rebuild and when to… |
| `gated-production` | ishan-kit | P0 | house | Ishan's rules for any agent-run creative production that costs money or ships to a brand or client - reels, ads, AI video, avatars, voiceover, images |
| `heygen-playbook` | ishan-kit | P0 | house | Ishan's HeyGen playbook - Claude writes, HeyGen produces - with the cost traps, voice and pronunciation fixes, Studio quirks and BitSense learnings |
| `hook-library` | ishan-kit | P0 | house | Ishan's analysed library of short-form hooks and CTAs, taken frame by frame from reels he saved, each with its formula, the three layers (frame 0… |
| `link-learn` | ishan-kit | P0 | house | The entry point for any link Ishan pastes: checks the site allows readers, fetches everything (whole channels), learns what he asks and files it… |
| `master-repo-librarian` | ishan-kit | P0 | house | Searches Ishan's Master Repo library and files new things into it - GitHub links, skills, plugins, MCP servers, connectors, prompts that worked,… |
| `money-educator` | ishan-kit | P0 | house | Accuracy and teaching craft for money, banking, inflation, investing, global money and money-crisis topics aimed at Indian audiences (BitSense Arcs… |
| `music-sourcing` | ishan-kit | P1 | house | Router for music beds and SFX: free and licence-known first, then stock, Indian tracks, generated; no spend without Ishan; a ledger line per cue… |
| `packshot-guide` | ishan-kit | P1 | house | Phone packshot and product B-roll: shot list per SKU, light for glossy jars, real pack pixels wherever the label reads, current pack confirmed, a… |
| `print-pipeline` | ishan-kit | P0 | house | Ishan's code-first print and social collateral pipeline (used for every Monsoon Pickle League asset) - Python with ReportLab, Pillow, OpenCV, pypdf,… |
| `reel-breakdown` | ishan-kit | P0 | house | Breaks any short video (Instagram reel, Short, TikTok, ad, your own render) into evidence - a timestamped 1 fps contact sheet, a 2 fps hook sheet of… |
| `skill-vetting` | ishan-kit | P0 | house | Ishan's method for vetting any third-party Claude skill, plugin or agent repo before it is installed |
| `style-library` | ishan-kit | P0 | house | Ishan's library of short-form video and post styles, each reverse-engineered from a reel he saved - layout, type, colour, captions, motion, audio,… |
| `iv-ai-library` | iv-ai | P0 | house | Search and file the IV-AI library from any session (backs the library MCP server). |
| `ad-creative` | marketing-kit | P2 | coreyhaines31/marketingskills (62.3k) | When the user wants to generate, iterate, or scale ad creative — headlines, descriptions, primary text, or full ad variations — for any paid… |
| `ai-music-and-sound` | marketing-kit | P2 | social-media-skills/skills (396) | The AI music + sound-design skill for social -- original/licensed audio beds and sound design for Reels/TikToks/Shorts/videos |
| `behind-the-scenes-and-founder` | marketing-kit | P2 | social-media-skills/skills (396) | The transparency content type — turn what's actually happening inside the business into founder/personal-brand content that builds trust:… |
| `content-calendar` | marketing-kit | P2 | social-media-skills/skills (396) | Use to build a content calendar — a sustainable, repeatable posting rhythm and recurring structure (which pillars/formats post on which days, on… |
| `copy-editing` | marketing-kit | P2 | coreyhaines31/marketingskills (62.3k) | When the user wants to edit, review, or improve existing marketing copy, or refresh outdated content |
| `copywriting` | marketing-kit | P2 | coreyhaines31/marketingskills (62.3k) | When the user wants to write, rewrite, or improve marketing copy for any page, including homepage, landing pages, pricing pages, feature pages,… |
| `educational-content-and-how-to` | marketing-kit | P2 | social-media-skills/skills (396) | The teach-to-grow content type -- pick a genuinely useful topic, teach ONE thing completely, structure it as a clear lesson, keep it accurate, and… |
| `ig-caption` | marketing-kit | P2 | Jakeschincariol/instagram-agent-skill (8.7k) | Write the Instagram caption - the line that survives the " |
| `ig-human` | marketing-kit | P2 | Jakeschincariol/instagram-agent-skill (8.7k) | Strip the machine fingerprint out of any draft - em dashes, AI slop words, invisible watermark characters - and score it against a five-check… |
| `ig-reel` | marketing-kit | P2 | Jakeschincariol/instagram-agent-skill (8.7k) | Write an Instagram Reel from a raw idea - hook options off 26 formulas, the spoken script, the on-screen text, and a timed beat sheet - in the… |
| `ig-viral` | marketing-kit | P2 | Jakeschincariol/instagram-agent-skill (8.7k) | Go and find the reels that are actually working right now in the user's niche, rank them by how far each beat its own account, name the hook formula… |
| `instagram-reels-publishing` | marketing-kit | P2 | social-media-skills/skills (396) | The Instagram Reels publish-mechanics skill -- distinct from reels-script (the script), instagram-seo (the keyword caption), and… |
| `marketing-psychology` | marketing-kit | P2 | coreyhaines31/marketingskills (62.3k) | When the user wants to apply psychological principles, mental models, or behavioral science to marketing |
| `platform-fluency` | marketing-kit | P2 | scrollmark/social-skills (19) | Use when you need to understand platform-specific conventions, algorithm behavior, content formats, or audience expectations for Instagram, TikTok,… |
| `product-marketing` | marketing-kit | P2 | coreyhaines31/marketingskills (62.3k) | When the user wants to create or update their product marketing context document |
| `scripting-and-storyboarding` | marketing-kit | P2 | social-media-skills/skills (396) | The pre-production system — turn a video idea into a shootable, editable plan: the two-column AV script, the storyboard as a decision document, the… |
| `storytelling-and-narrative` | marketing-kit | P2 | social-media-skills/skills (396) | The narrative-craft layer -- apply story structure (tension, transformation, resolution) to make any social content stick and travel |
| `suno` | marketing-kit | P2 | social-media-skills/skills (396) | The Suno craft skill — generate full songs, brand music, and audio (vocals, lyrics, stems) with the right tier, honest rights, and structure control |
| `thumbnail-design` | marketing-kit | P2 | social-media-skills/skills (396) | Design YouTube video thumbnails that earn the click — mobile-legible, one focal point, honest |
| `viral-captions-and-ctas` | marketing-kit | P2 | vyralcontent/content-skills (284) | Write captions, on-screen text, hashtags, and CTAs for short-form video that earn saves and sends without tripping engagement-bait penalties |
| `viral-hooks` | marketing-kit | P2 | vyralcontent/content-skills (284) | Write and critique viral hooks for short-form video: the opening 1 to 3 seconds that decide whether anything else gets seen |
| `viral-instagram-reels` | marketing-kit | P2 | vyralcontent/content-skills (284) | Plan, write, and diagnose Instagram Reels that earn cold-audience reach |
| `viral-short-form` | marketing-kit | P2 | vyralcontent/content-skills (284) | Brainstorm and write high-retention short-form video and carousel content for TikTok, Reels, and YouTube Shorts |
| `viral-youtube-shorts` | marketing-kit | P2 | vyralcontent/content-skills (284) | Write and diagnose YouTube Shorts that hold attention on the Shorts Feed and route viewers into your long-form |
| `youtube` | marketing-kit | P2 | AgriciDaniel/claude-youtube (863) | The ultimate YouTube creator skill |
| `team-orchestrator` | team-kit | P0 | house | The IV-AI orchestration procedure behind /team (and /council) |
| `animation-vocabulary` | video-kit | P2 | emilkowalski/skills (59.2k) | Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover… |
| `cast` | video-kit | P3 | AThevon/genjutsu (860) | Cast genjutsu on a UI - creative coding for motion, micro-interactions, and wow-factor |
| `emil-design-eng` | video-kit | P2 | emilkowalski/skills (59.2k) | This skill encodes Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel… |
| `gsap-core` | video-kit | P4 | greensock/gsap-skills (19.0k) | Official GSAP skill for the core API — gsap.to(), from(), fromTo(), easing, duration, stagger, defaults, gsap.matchMedia() (responsive,… |
| `gsap-react` | video-kit | P4 | greensock/gsap-skills (19.0k) | Official GSAP skill for React — useGSAP hook, refs, gsap.context(), cleanup |
| `gsap-timeline` | video-kit | P4 | greensock/gsap-skills (19.0k) | Official GSAP skill for timelines — gsap.timeline(), position parameter, nesting, playback |
| `heygen-avatar` | video-kit | P2 | heygen-com/skills (565) | Create a persistent HeyGen avatar — a reusable face + voice identity for the agent, the user, or any named character — powered by HeyGen Avatar V… |
| `heygen-video` | video-kit | P2 | heygen-com/skills (565) | Generate HeyGen presenter videos via the v3 Video Agent pipeline — handles Frame Check (aspect ratio correction), prompt engineering, avatar… |
| `hyperframes` | video-kit | P1 | heygen-com/hyperframes (89.2k) | Mandatory entry point: read this first for any request to make, create, edit, animate, or render a video, animation, or motion graphic, including a… |
| `hyperframes-animation` | video-kit | P1 | heygen-com/hyperframes (89.2k) | All animation knowledge for HyperFrames — atomic motion rules, multi-phase scene blueprints, scene transitions, broader motion-design techniques,… |
| `hyperframes-audio` | video-kit | P1 | heygen-com/hyperframes (89.2k) | Use when audio already placed in a HyperFrames composition needs to be mixed: fade-in/fade-out, crossfade, track gain or volume, volume automation,… |
| `hyperframes-cli` | video-kit | P1 | heygen-com/hyperframes (89.2k) | Use the HyperFrames CLI development loop: init, add, catalog, capture, lint, check, snapshot, compare, grade-compare, preview, play, present, beats,… |
| `hyperframes-core` | video-kit | P1 | heygen-com/hyperframes (89.2k) | The HyperFrames composition contract — build one renderable project |
| `hyperframes-creative` | video-kit | P1 | heygen-com/hyperframes (89.2k) | Non-animation creative direction for HyperFrames videos |
| `hyperframes-keyframes` | video-kit | P1 | heygen-com/hyperframes (89.2k) | Use when a HyperFrames composition needs a punch-in, punch-out, zoom, reframe, Ken Burns treatment, camera move, visual match/whip handoff, or other… |
| `hypit` | video-kit | P2 | hypit-ai/hypit (31.3k) | Clone a reference video into an editable word-anchored workflow (footage, captions, B-roll, effects) or build from a brief; free without generation… |
| `media-use` | video-kit | P1 | heygen-com/hyperframes (89.2k) | Agent Media OS for a HyperFrames project |
| `motion-design` | video-kit | P2 | LottieFiles/motion-design-skill (3.6k) | Applies motion design principles to create emotionally-driven, technically sound animations and transitions |
| `paint` | video-kit | P3 | AThevon/genjutsu (860) | Paint a complete visual universe with genjutsu - art direction brainstorm, design system, implementation, audit |
| `remotion-best-practices` | video-kit | P1 | remotion-dev/skills (7.9k) | Router for all Remotion skills |
| `remotion-captions` | video-kit | P1 | remotion-dev/skills (7.9k) | Transcribing, displaying and animating captions |
| `remotion-docs` | video-kit | P1 | remotion-dev/skills (7.9k) | Search Remotion documentation |
| `remotion-render` | video-kit | P1 | remotion-dev/skills (7.9k) | Export a Remotion video |
| `review-animations` | video-kit | P2 | emilkowalski/skills (59.2k) | Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy |
| `watch` | video-kit | P2 | bradautomates/claude-video (21.7k) | Watch a video (URL or local path) |

## Agents

| Agent | Kit | What it does |
|---|---|---|
| `ai-algo-lead` | dev-kit | AI / Algorithm Engineering Lead for any product with algorithms or LLM features. Use for deterministic engines (scoring, ranking, classification,… |
| `backend-lead` | dev-kit | Backend / Platform Engineering Lead for any app. Use for API work, the database layer and schema, auth and sessions, input validation, payments… |
| `brand-studio` | dev-kit | Brand / Content / Studio Lead for any product. Use for the brand and design system, shareable assets (story cards, before/after views, results… |
| `code-simplifier` | dev-kit | Shrinks a working change to the smallest diff that still fully solves the task (Ponytail rules) before code review. Use after a feature or fix is… |
| `frontend-lead` | dev-kit | Frontend / Design Engineering Lead for any web or mobile-web app. Use for UI components and pages, the design system, motion, accessibility,… |
| `growth-pm` | dev-kit | Growth / Business PM for any product. Use for go-to-market, pricing, beta recruitment, activation funnels, retention loops, unit economics, metrics… |
| `product-pm` | dev-kit | Head of Product for any app or platform. Use to turn the owner's vision into buildable engineering specs, prioritise the roadmap, and sanity-check… |
| `qa-release` | dev-kit | QA / Release Engineer and the mandatory gate before anything is called done, for any project. Use to run typecheck, lint, tests and build, hunt… |
| `benchmarker` | iv-ai | IV-AI Benchmarker - Measures stacks against each other so IV-AI's recommendations rest on evidence. |
| `composer` | iv-ai | IV-AI Composer - Picks the stack for a job and writes the brief an agent or person follows. |
| `librarian` | iv-ai | IV-AI Librarian - Keeps the IV-AI library: finds what fits a task and files new links, prompts, templates and lessons. |
| `orchestrator` | iv-ai | IV-AI Orchestrator - Plans and runs missions for Ishan's productions: stages, gates, team, deliverables, and the record. |
| `scout` | iv-ai | IV-AI Scout - Finds sources for a gap: skills, repos, MCP servers, tools, templates or creators that would let IV-AI do something it cannot do yet. |
| `vetter` | iv-ai | IV-AI Vetter - Judges whether a skill, repo or MCP server is safe and worth installing. |
| `copywriter` | team-kit | IV-AI team specialist - Writes captions, CTAs, ads and publish packs. Hire (via /team) when captions, CTAs, ads or a publish pack are needed. |
| `creative-qa` | team-kit | IV-AI team specialist - The creative gate. Nothing ships without it. Hire (via /team) when any creative deliverable is about to be called done. |
| `designer` | team-kit | IV-AI team specialist - Decides the look: style, tokens, frames. Hire (via /team) when the look, tokens, covers or frames need deciding. |
| `fact-checker` | team-kit | IV-AI team specialist - Makes sure every claim is true. Hire (via /team) when there are numbers, history, money or health claims. |
| `hook-writer` | team-kit | IV-AI team specialist - Owns the first three seconds. Hire (via /team) when the opening needs options. |
| `librarian` | team-kit | IV-AI team specialist - Keeps the IV-AI library. Hire (via /team) when links, prompts or lessons must be filed or the library searched. |
| `motion-designer` | team-kit | IV-AI team specialist - Decides how everything moves. Hire (via /team) when movement and transitions need specifying. |
| `print-designer` | team-kit | IV-AI team specialist - Event print and bulk collateral, in code. Hire (via /team) when print or bulk collateral is needed. |
| `producer` | team-kit | IV-AI team specialist - Runs paid production, under the gates. Hire (via /team) when paid generation (HeyGen, voice) is part of the job. |
| `researcher` | team-kit | IV-AI team specialist - Studies references and links so the team works from evidence, not guesses. Hire (via /team) when reference reels, creators,… |
| `scriptwriter` | team-kit | IV-AI team specialist - Writes scripts, beat sheets and voiceover in Ishan's house voice. Hire (via /team) when a script, VO or beat sheet is needed. |
| `social-strategist` | team-kit | IV-AI team specialist - Chooses platform, format, series and cadence. Hire (via /team) when platform, format, series or cadence need deciding. |
| `video-editor` | team-kit | IV-AI team specialist - Builds and renders the video in code. Hire (via /team) when a video must be built or rendered in code. |

## Commands

| Command | Kit | What it does |
|---|---|---|
| `/audit` | dev-kit | Audit squad for this project - backend, frontend, product sense, user personas, innovation scout - with a dated report |
| `/council` | dev-kit | Run the product and engineering council on this project (orient, plan, parallel specialists, QA gate, one report) |
| `/pm` | dev-kit | AI product manager for this project - orient, recommend what to build next, spec it, build it, report back |
| `/team-review` | dev-kit | Parallel engineering team review of this codebase (algorithm, frontend, backend, product, QA), fixing what they find |
| `/bench` | iv-ai | Benchmark two stacks on the same brief |
| `/compose` | iv-ai | Pick the library stack for a task and write the brief |
| `/file` | iv-ai | File a link, prompt, template or lesson into the IV-AI library |
| `/learn-queue` | iv-ai | Work through every queued Instagram and X link in the desktop app's browser and learn them |
| `/learn` | iv-ai | Learn from any link (YouTube, Instagram, X, GitHub, article) and file it where the team will use it |
| `/mission` | iv-ai | Plan and run a mission for one of Ishan's productions, up to the next gate |
| `/scout` | iv-ai | Find sources for something IV-AI cannot do yet |
| `/study` | iv-ai | Study a creator's whole page and teach the agents their techniques |
| `/vet` | iv-ai | Vet a skill, repo or MCP server before installing it |
| `/team` | team-kit | Build and run an AI team for any task - search the library, hire specialists, run them in parallel, gate, report, learn |

## Library (250 entries)

### claude-setup (28)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [Anthropic official skills](https://github.com/anthropics/skills) | skill | active | 199.6k |  | Writing a new house skill (skill-creator), building an MCP server, or giving Claude Code the document and design skills claude.ai already has. |
| "10 trending GitHub repos for Claude" (@aiagently reel): verdicts | learning | active |  |  | Someone suggests one of these repos: the verdict is already here. |
| Adobe for creativity connector | connector | active |  |  | Delivering a poster, flyer, social graphic or edited image as an Adobe Express document or file. |
| Claude Dispatch (phone to desktop) | guide | active |  |  | Starting work from your phone while away from your computer. |
| [Claude on the phone: post Dd2eNwxIwrd](https://www.instagram.com/p/Dd2eNwxIwrd/) | learning | active |  |  | Once watched: how to run Claude work from the phone. |
| [Claude on the phone: post Deb3ZCdgFjW](https://www.instagram.com/p/Deb3ZCdgFjW/) | learning | active |  |  | Once watched: how to run Claude work from the phone. |
| [Claude on the phone: post DeEpVoFMke9](https://www.instagram.com/p/DeEpVoFMke9/) | learning | active |  |  | Once watched: how to run Claude work from the phone. |
| [Claude on the phone: post DeMb4RLEW0f](https://www.instagram.com/p/DeMb4RLEW0f/) | learning | active |  |  | Once watched: how to run Claude work from the phone. |
| [Claude on the phone: post DeWXikCMDBz](https://www.instagram.com/p/DeWXikCMDBz/) | learning | active |  |  | Once watched: how to run Claude work from the phone. |
| [Claude on the phone: post DeZpCidlCC1](https://www.instagram.com/p/DeZpCidlCC1/) | learning | active |  |  | Once watched: how to run Claude work from the phone. |
| Google Drive connector | connector | active |  |  | An agent needs a document or sheet from your Drive. |
| [link-learn (house skill): learn from any link](https://github.com/Exploring-To-See/IV-AI/tree/main/plugins/ishan-kit/skills/link-learn) | skill | active | 0 |  | Ishan pastes any link (YouTube, Instagram, X, GitHub, article) with or without instructions, or uploads videos he saved from a link. |
| [X post by @0xcodila (292649)](https://x.com/0xcodila/status/2109623431763292649) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @0xmovez (457935)](https://x.com/0xmovez/status/2110735931401457935) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @beamnxw (925217)](https://x.com/beamnxw/status/2108101310515925217) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @bober_smart (133232)](https://x.com/bober_smart/status/2111162023044133232) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @flxrnc (978392)](https://x.com/flxrnc/status/2105311836190978392) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @francescoinweb3 (808880)](https://x.com/francescoinweb3/status/2111393917899808880) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @humzaakhalid (484724)](https://x.com/humzaakhalid/status/2111087395760484724) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @mirku21 (221418)](https://x.com/mirku21/status/2111200540772221418) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [X post by @thegreatest_sv (648758)](https://x.com/thegreatest_sv/status/2111113436314648758) | learning | active |  |  | Once read: file what it teaches (tool, prompt, workflow) and move it to the right bucket. |
| [Onyx (self-hosted AI chat over company knowledge)](https://github.com/onyx-dot-app/onyx) | repo | archived | 33.5k |  | Open-source, self-hosted chat and search across a team's documents and apps (formerly Danswer); a Docker stack. |
| [Claude Code 2.1.314: scheduled cloud tasks load your claude.ai plugins (30 Oct 2026)](https://claude-world.com/articles/claude-code-november-2026-whats-new/) | learning | queued |  |  | Planning what the nightly Brahmand run can rely on without a local install (iv-ai plugin skills in scheduled runs). |
| [Claude Code 2.1.316: CLAUDE_CODE_SUBAGENT_EFFORT sets subagent effort (31 Oct 2026)](https://claude-world.com/articles/claude-code-november-2026-whats-new/#v2-1-316) | learning | queued |  |  | Tuning cost and time of /team runs with many specialists. |
| [Claude Code 2.1.318 and 2.1.319 (first seen 4 and 7 Nov 2026)](https://releasebot.io/updates/anthropic/claude-code) | learning | queued |  |  | Running the nightly team unattended, or long renders inside a subagent. |
| [Claude Code 2.1.321 to 2.1.322 (9 to 10 Nov 2026)](https://www.havoptic.com/releases/claude-code/2026/11) | learning | queued |  |  | Checking what changed in Claude Code since the last nightly run. |
| [Claude Sheets, Whiteboards, Data and interactive connectors (10 Nov 2026)](https://www.itechpost.com/articles/237776/20261111/claude-gets-new-workplace-tools-anthropic-takes-aim-microsoft-office-google-workspace.htm) | learning | queued |  |  | Choosing where the Brahmand calendar, posting tracker, storyboard board or analytics view should live. |
| HeygenFiles and HeygenResource connectors | connector | archived |  |  | Two extra HeyGen connectors on your account, both waiting for reconnection. |

### client-delivery (7)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [PdfCraft (open-source Acrobat stand-in)](https://github.com/storytold/pdfcraft) | mcp | active | 21.6k |  | Assembling, splitting, redacting or checking proposal, pitch and contract PDFs. |
| [DesignCraft (open-source InDesign stand-in, pre-alpha)](https://github.com/storytold/designcraft) | mcp | active | 5.4k |  | Trying layout work for print; print-pipeline stays the default until DesignCraft matures. |
| [Client proposal format (Flexon)](https://claude.ai/artifact/31RHLngP15dkCxJpQnmhju) | workflow | active |  |  | Pitching a new web app or website build (used for Flexon Sports Hub and HouseView). |
| [Gated production workflow (Unravel)](https://github.com/Exploring-To-See/unravel/blob/unravel-reel-01/CLAUDE.md) | workflow | active | 0 |  | Running any paid AI production (video, images, voice) for a brand or client. |
| [IV-AI Office (the IV-AI platform)](https://claude.ai/artifact/6AiV69skttkGw4PsBGxdoK) | template | active |  |  | Giving a business (or one of Ishan productions) an agent team it can brief, watch and collect work from; demoing IV-AI to buyers; or as the base for… |
| [Clipy MCP (screen recordings with agent-readable transcripts)](https://github.com/manovagyanik1/clipy-mcp) | mcp | queued |  |  | Recording a walkthrough of a client build (HouseView console, Flexon views, Sprint Society booking) for a proposal or handover, or reading a… |
| [Tella MCP (record, edit and export screen recordings)](https://www.tella.com/mcp) | mcp | queued |  |  | Walkthrough videos of a client build (Travel portal prototype, HouseView console, Flexon views) or an IV-AI web app demo. |

### design-ui-taste (13)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | skill | active | 153.5k | 24.2k (ui-ux-pro-max-cli) | Picking a palette or font pairing fast, or exploring styles for a new brand or design system. |
| [impeccable](https://github.com/pbakaus/impeccable) | skill | active | 115.9k | 306.1k (impeccable) | Designing, auditing or polishing a web app, landing page, dashboard or video frame. |
| [PhotoCraft (open-source Photoshop stand-in)](https://github.com/storytold/photocraft) | mcp | active | 81.2k |  | Covers, thumbnails, layered stills and PSD files without Photoshop; never for redrawing product labels. |
| [Diagram Design (editorial diagrams skill)](https://github.com/cathrynlavery/diagram-design) | skill | active | 71.3k |  | A diagram for a client proposal or PRD (HouseView, Flexon, Sojourn), an IV-AI architecture page, or a BitSense explainer still. |
| [LightCraft (open-source Lightroom stand-in)](https://github.com/storytold/lightcraft) | mcp | active | 16.4k |  | Developing and exporting event photos or packshot shoots. |
| [VectorCraft (open-source Illustrator stand-in)](https://github.com/storytold/vectorcraft) | mcp | active | 12.0k |  | Logos, icons and vector graphics for events and brands. |
| [FigCraft (open-source Figma stand-in)](https://github.com/storytold/figcraft) | mcp | active | 5.4k |  | Mock-ups and prototypes for client web builds when a Figma file is not required. |
| [design-dna](https://github.com/zanwei/design-dna) | skill | active | 2.2k |  | You have reference screenshots or reels and want their style captured as reusable tokens. |
| [ascii-to-infographic](https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude/skills/ascii-to-infographic) | skill | active | 2 |  | You sketched a flow or architecture in text and want a shareable image. |
| [taste-skill (design-taste-frontend, brandkit)](https://github.com/Leonxlnx/taste-skill) | skill | archived | 120.8k |  | Spotting generic AI-looking web pages. |
| [Hallmark (anti-AI-slop design skill, Together AI)](https://github.com/nutlope/hallmark) | skill | archived | 60.3k |  | Builds pages with 21 themes and a chosen macrostructure, runs 57 slop-test gates, and has audit, redesign and study (design DNA from a screenshot)… |
| [Picsart product-photo-studio skill](https://github.com/PicsArt/gen-ai-skills) | skill | queued | 7 |  | Planning a product shot list or mockup set; only the interview, manifest and verification steps fit Unravel, since the pack must be real pixels. |
| [Canva AI Connector (official Canva MCP)](https://www.canva.com/ai-connector/) | connector | queued |  |  | Posters, social posts and decks that Ishan or a client will keep editing in Canva: Kendu posters, Hashtag Fridays pitch deck, Sprint Society event… |

### dev-workflow (23)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [Superpowers (obra)](https://github.com/obra/superpowers) | skill | active | 325.4k |  | Any software build in Claude Code: planning a feature, debugging, reviewing, or running parallel subagents. |
| [Ponytail (lazy senior dev mode)](https://github.com/DietrichGebert/ponytail) | skill | active | 197.7k |  | A diff looks bloated, or you want the simplest working solution. |
| [Graphify (codebase knowledge graph)](https://github.com/Graphify-Labs/graphify) | skill | active | 152.7k |  | A large or unfamiliar codebase where an agent keeps grepping or re-reading files to answer architecture questions. |
| [Agent Skills (Addy Osmani)](https://github.com/addyosmani/agent-skills) | skill | active | 120.1k |  | API design, observability, performance, CI/CD, launches, ADRs, migrations, or setting up an agent's context. |
| [Learn Harness Engineering (course) + harness-creator skill](https://github.com/walkinglabs/learn-harness-engineering) | skill | active | 26.0k |  | Designing or reviewing any agent system that must finish real work reliably: an agent team, a scheduled loop, a product like IV-AI Office, or a repo… |
| [Munder Difflin agent harness](https://github.com/HarnessMD/munder-difflin) | repo | active | 9.7k |  | Designing multi-agent teams or wanting a desktop "office" view of many agents on your own machine. |
| [Mailflare (self-hosted workspace)](https://github.com/hieunc229/mailflare) | repo | active | 7.5k |  | A business or production needs its own email, calendar and booking on a custom domain without Google Workspace, or you need the reference pattern… |
| [AI audit prompts (algorithm, security, UX, full stack)](https://github.com/Exploring-To-See/Sprint-Society/blob/main/docs/AUDIT-PROMPTS.md) | prompt | active | 2 |  | Getting an outside AI to audit an app before a release. |
| [security-best-practices](https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude/skills/security-best-practices) | skill | active | 2 |  | Before shipping a web app that handles logins, payments or personal data. |
| [Sprint Society agent council](https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude) | agent | active | 2 |  | Running a multi-domain task (audit, feature end to end, milestone) on an app, or as a template for another project's agent team. |
| [Instagram post DeMrKekk7RU (a book, image 6)](https://www.instagram.com/p/DeMrKekk7RU/?img_index=6) | learning | active |  |  | Once read: turn the book into IV-AI agents (one agent per role or method the book teaches), as Ishan asked. |
| [Instagram post DeowISTGn89 (book reference, image 4)](https://www.instagram.com/p/DeowISTGn89/?img_index=4) | learning | active |  |  | Once read: turn the book into IV-AI agents (one agent per role or method the book teaches), as Ishan asked. |
| [IV-AI /team: an AI team for any task](https://github.com/Exploring-To-See/IV-AI/tree/main/plugins/team-kit) | agent | active | 0 |  | Any task that needs more than one specialist: a reel or episode, a feature, a campaign, an audit, a proposal, or learning from links. |
| IV-AI plugin and MCP server | plugin | active |  |  | Any Claude Code session that should use Ishan's library first, run a mission on a production, or vet a skill before installing it. |
| [Skill vetting method (Unravel Gate 1)](https://github.com/Exploring-To-See/unravel/blob/unravel-reel-01/research/skills-shortlist.md) | cheatcode | active | 0 |  | Before installing any skill from GitHub. |
| [Skills registry with priority ladder and pinned sync](https://github.com/Exploring-To-See/Bitsense/blob/claude/content-creation-skills-1txz28/SKILLS.md) | workflow | active | 0 |  | Setting up skills for any new project with more than a handful of skills. |
| [System design ladder](https://github.com/Exploring-To-See/IV-AI/tree/main/plugins/dev-kit/skills/system-design-ladder) | skill | active | 0 |  | Designing or reviewing an app's architecture or scoping infrastructure in a proposal. |
| [Scrapling (adaptive web scraping)](https://github.com/D4Vinci/Scrapling) | repo | archived | 105.4k |  | Python scraping framework with stealth browsers and spiders; ships an agent skill and an MCP server. |
| [Supabase MCP server (official)](https://github.com/supabase/mcp) | mcp | queued | 3.0k |  | Building or debugging a Supabase-backed app: Sprint Society web app, the Turf Slam registration site, tournament platforms. |
| [ml-dl-rl knowledge brain](https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude/skills) | skill | archived | 2 |  | Skill found in the Sprint Society repo. |
| [Sprint Society pdf, slides and spreadsheet skills](https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude/skills) | skill | archived | 2 |  | Skill found in the Sprint Society repo. |
| [OmniRoute](https://github.com/diegosouzapw/OmniRoute) | mcp | archived |  |  | A free gateway that plugs Claude Code into about 150 AI providers and switches models when you hit a limit. |
| [Vercel MCP (official), now deploys code](https://vercel.com/changelog/vercel-mcp-can-now-deploy-code) | mcp | queued |  |  | Shipping a client web build or the Sprint Society app to Vercel from a Claude session. |

### event-sports-tech (14)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [Sprint Society web app](https://github.com/Exploring-To-See/Sprint-Society) | repo | active | 2 |  | Starting any community or membership web app with roles, AI features and a Supabase backend. |
| [Champions League registration and auction](https://github.com/Exploring-To-See/Champions-League-Project) | repo | active | 0 |  | Running a franchise auction or multi-sport registration (1727 CL, PCC, Turf Slam). |
| [Ishan AI Coach (headless running coach)](https://github.com/rg6830303/Ishan-AI-Coach) | library | active | 0 |  | Adding AI coaching or any "numbers from code, words from AI" feature to an app. |
| [Monsoon Pickle League registration and console](https://github.com/rg6830303/Pickleball-Tournament) | repo | active | 0 |  | Building a registration site with UPI payment screenshots, jersey preview and an admin console for any tournament. |
| Python print collateral pipeline (MPL) | workflow | active |  |  | Producing posters, sponsor boards, gates, backdrops, stickers, scoresheets or matchday decks for an event. |
| Turf Slam registration site build brief | prompt | active |  |  | Building a tournament registration page with photo and payment-screenshot uploads, to run in Claude Code or a chat artifact. |
| [CricketStudio MCP (cricket stats)](https://github.com/i-m-arul/cricketstudio-mcp) | mcp | queued | 2 |  | Cricket facts for IPL fantasy work, auction and match-day kits, and stat-led reels where every number needs a source. |
| [Frontend-V1-Test](https://github.com/Exploring-To-See/Frontend-V1-Test) | repo | archived | 0 |  | One of your GitHub repos. |
| [IPL-Fantasy auction PWA](https://github.com/Exploring-To-See/IPL-Fantasy) | repo | archived | 0 |  | Single-file PWA auction from March 2026. |
| [Mirage-x-Kendu-Run-Club repo](https://github.com/Exploring-To-See/Mirage-x-Kendu-Run-Club) | repo | archived | 0 |  | One of your GitHub repos. |
| [Razorpay MCP server (official)](https://razorpay.com/docs/mcp-server) | mcp | queued |  |  | Building or running paid bookings, registrations or ticketing on Razorpay. |
| [sprint-society-ai-coach (Streamlit version)](https://github.com/Exploring-To-See/sprint-society-ai-coach) | repo | archived | 0 |  | Older Streamlit build of the running coach. |
| [Ticket Tailor MCP](https://developers.tickettailor.com/docs/mcp) | mcp | queued |  |  | Ticketing for Hashtag Fridays nights, Sprint Society runs and bootcamps, or a tournament entry list, if Ishan picks a ticketing platform. |
| [WhatsApp Business Tools MCP (official)](https://developers.facebook.com/documentation/mcp#whatsapp-business-tools) | mcp | queued |  |  | Booking confirmations and reminders for Sprint Society runs, tournament updates, and order follow-ups for the Kendu DM tee sales. |

### motion-animation (20)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [three.js: 3D in the browser (MIT), the engine for elite cosmos scenes](https://github.com/mrdoob/three.js) | repo | active | 119.3k | 38.1M (three) | Any Brahmand shot that should look premium: orbiting planets, flying probes, galaxies, scale journeys. |
| [Emil Kowalski skills](https://github.com/emilkowalski/skills) | skill | active | 59.2k |  | Polishing UI or motion, or when you can describe an effect but not name it. |
| [GSAP official skills](https://github.com/greensock/gsap-skills) | skill | active | 19.0k | 8.4M (gsap) | Choreographing text beats, timelines or UI animation in HyperFrames, Remotion or a web app. |
| [NASA 3D Resources: spacecraft, planet and asteroid models and textures](https://github.com/nasa/NASA-3D-Resources) | repo | active | 3.9k |  | Real spacecraft and probes in Brahmand (Voyager, Webb, rovers) as 3D in three.js scenes, or as reference for our own stylised versions. |
| [motion-design (LottieFiles)](https://github.com/LottieFiles/motion-design-skill) | skill | active | 3.6k |  | Deciding how something should move before writing animation code. |
| [Pixel2Motion: logo to animated SVG skill](https://github.com/nolangz/pixel2motion) | skill | active | 2.7k |  | Making an animated logo sting, brand intro or end card from a flat PNG or JPG logo. |
| [genjutsu (cast, paint and the jutsu library)](https://github.com/AThevon/genjutsu) | skill | active | 860 |  | Motion for native apps (Sprint Society iOS/Android), a platform-specific animation stack, or a full site redesign with strong art direction. |
| [oseiskar/black-hole: physically based WebGL black hole (MIT code)](https://github.com/oseiskar/black-hole) | repo | active | 278 |  | Black hole, gravity and time-dilation shots (episode 1 time travel, black-hole episodes). |
| [ESA/Webb and ESA/Hubble images and videos (CC BY 4.0)](https://esawebb.org/copyright/) | library | active |  |  | Real nebulae, galaxies (Andromeda, deep fields) and Webb images as backdrops and payoff shots in Brahmand. |
| [Kenney Space Kit: CC0 low-poly space models](https://kenney.nl/assets/space-kit) | library | active |  |  | Stylised background props (stations, rockets, rocks) in 3D scenes and Shorts. |
| [Open Peeps: hand-drawn modular people (CC0)](https://www.openpeeps.com/) | library | active |  |  | Extra human characters, crowds and reaction cut-ins without drawing each from scratch. |
| [Poly Haven: CC0 HDRIs, textures and 3D models](https://polyhaven.com/) | library | active |  |  | Lighting and materials for three.js scenes (gold foil, metal, rock, studio HDRIs) so Pathik and spacecraft render with real reflections. |
| [Solar System Scope textures: planet surface maps (CC BY 4.0)](https://www.solarsystemscope.com/textures/) | library | active |  |  | Photoreal planets in three.js (sphere + texture + atmosphere shader) for named-planet episodes. |
| [three.js skills (CloudAI-X)](https://github.com/CloudAI-X/threejs-skills) | skill | archived | 4.4k |  | Real 3D moments. |
| [Rhubarb Lip Sync: mouth shapes from a voice track (MIT)](https://github.com/DanielSWolf/rhubarb-lip-sync) | repo | queued | 2.8k |  | Upgrading the talking-characters pipeline from loudness-driven mouths (built, rated 7/10) to proper mouth shapes for 2D characters. |
| [Remotion MCP App (live Remotion player inside the chat)](https://github.com/mcp-use/remotion-mcp-app) | mcp | queued | 66 |  | Previewing a Remotion composition in a chat without a render, for example the Remotion leg of the Unravel end card benchmark or quick motion drafts… |
| [Advids: the cognitive load paradox in explainer animation](https://advids.co/insights/the-cognitive-load-paradox-why-engaging-animation-reduces-comprehension-and-how-to-fix-it) | learning | queued |  |  | Deciding how much text and motion sit on screen while a character explains. |
| [Code2Video Bench (HeyGen HyperFrames benchmark)](https://www.heygen.com/research/introducing-code2video-benchmark) | guide | queued |  |  | Setting up the Benchmarker or creative-qa rubric for HyperFrames reels; comparing two cuts of the same brief. |
| [HyperFrames v0.9.14 release notes (4 Nov 2026)](https://newreleases.io/project/github/heygen-com/hyperframes/release/v0.9.14) | learning | queued |  |  | Deciding whether to move the pinned CLI off 0.8.150, or when a render hangs, a frame stalls on an image, or fonts fail. |
| [Three.js Claude Skill Package (24 skills)](https://github.com/OpenAEC-Foundation/Three.js-Claude-Skill-Package) | skill | queued |  |  | Building or debugging the IV-AI Brahmand three.js renderer (shadows, post-processing, model optimisation for the Ishu and probe characters). |

### social-marketing (46)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [marketingskills (Corey Haines)](https://github.com/coreyhaines31/marketingskills) | skill | active | 62.3k |  | Writing or editing marketing copy, positioning, ads, emails or CTAs for any brand. |
| [instagram-agent-skill (ig-reel, ig-caption, ig-viral, ig-human)](https://github.com/Jakeschincariol/instagram-agent-skill) | skill | active | 8.7k |  | Writing an Instagram reel, caption, carousel or hook, or researching what works in a niche. |
| [claude-youtube](https://github.com/AgriciDaniel/claude-youtube) | skill | active | 863 |  | Publishing or optimising on YouTube: titles, descriptions, scripts, thumbnails, Shorts or a channel audit. |
| [social-media-skills](https://github.com/social-media-skills/skills) | skill | active | 396 |  | Planning content types, storyboards, thumbnails, music beds or a release calendar. |
| [vyral content-skills](https://github.com/vyralcontent/content-skills) | skill | active | 284 |  | YouTube Shorts or TikTok scripts and hooks, or a second opinion on short-form hooks and retention. |
| [platform-fluency (scrollmark)](https://github.com/scrollmark/social-skills) | skill | active | 19 |  | Adapting one piece of content across platforms, or checking a platform's current conventions before writing for it. |
| [Roots cosmetic regulatory MCP](https://github.com/rootsbymenda/roots-mcp-server) | mcp | active | 1 |  | Screening a skincare product's ingredient list for restricted or banned substances before writing claims, captions or scripts. |
| [@ai.veerse carousel: two ways Claude pays creators (Wan2GP cartoons + motion graphics)](https://www.instagram.com/p/De39wVMAQlT/) | learning | active |  |  | Planning a faceless AI channel or a new content channel run by Claude: the two-path system (local open-source video model for cartoon scenes +… |
| cosmetics-claims-check (house skill: ASCI-safe skincare claims gate) | skill | active |  |  | Writing or reviewing skincare, beauty or personal-care copy or cuts for an Indian brand (Unravel first), before a gate or a post. |
| [Creator reference: @dobrafazamusic (Dobrafaza, DJ and producer)](https://www.instagram.com/dobrafazamusic/) | learning | active |  |  | Planning DJ and party content for Hashtag Fridays or Kendu events: what a DJ's top reels show. |
| [Last 30 Days (social research engine)](https://github.com/mvanhorn/last30days-skill) | skill | archived | 73.7k |  | Searches Reddit, X, YouTube, TikTok, Hacker News, Polymarket and GitHub for the last 30 days and scores results by engagement. v3.28.0. |
| [Humanizer (remove AI-writing tells)](https://github.com/blader/humanizer) | skill | archived | 72.9k |  | Rewrites AI-sounding prose (staged contrasts, forced triads, dash overuse, inflated claims, stock words) based on Wikipedia's "Signs of AI writing".… |
| [Claude Ads (ad account audits across 12 platforms)](https://github.com/AgriciDaniel/claude-ads) | plugin | queued | 11.3k |  | A paid campaign has run and Ishan wants to know what is working and what to fix, from an export. |
| [ScrapeCreators social-media-research-skills](https://github.com/ScrapeCreators/social-media-research-skills) | skill | archived | 7.7k |  | Considered during your skill vetting and not adopted. |
| [charlie947 social-media-skills](https://github.com/charlie947/social-media-skills) | skill | archived | 4.8k |  | Considered during your skill vetting and not adopted. |
| [ericosiu ai-marketing-skills](https://github.com/ericosiu/ai-marketing-skills) | skill | archived | 3.9k |  | Considered during your skill vetting and not adopted. |
| [zubair-trabzada ai-marketing-claude](https://github.com/zubair-trabzada/ai-marketing-claude) | skill | archived | 2.9k |  | Considered during your skill vetting and not adopted. |
| [Open Carrusel (local Instagram carousel builder)](https://github.com/hainrixz/open-carrusel) | repo | queued | 533 |  | Making Instagram carousels (BitSense explainers, Kendu tee posts, Sprint Society recaps) as editable HTML slides rather than one-off images. |
| [@theindianorigin91 reel: Kolkata–Howrah underwater road tunnel (map-based infrastructure explainer)](https://www.instagram.com/reel/De9IA8ghDe3/) | learning | queued |  |  | Planning a map-based, faceless explainer channel (infrastructure, geography, mega-projects). Format cues from the caption: a question hook, a map, a… |
| [AIR Media-Tech: YouTube AI content disclosure rules in 2026](https://air.io/en/youtube-hacks/youtube-ai-disclosure-in-2026-label-it-yourself-or-youtube-will) | learning | queued |  |  | A second source on YouTube AI disclosure before a SETUP.md 1.6 change. |
| [ASCI "The Heat Is On" report on summer ad claims (Aug 2026)](https://www.ascionline.in/wp-content/uploads/2026/08/Press-Release-The-Heat-Is-On.pdf) | guide | queued |  |  | Checking skincare or beauty copy (brightening, glow, de-tan, instant results, SPF) for an Indian brand before it is published. |
| [Hoopr Smash (Bollywood and regional music licensing)](https://www.impactonnet.com/more-from-impact/hoopr-launches-smash-indias-first-self-serve-bollywood-music-licensing-platform-10501.html) | guide | queued |  |  | A brand reel or event promo wants a trending Bollywood track used legally in India. |
| [Instagram caps hashtags at 5 per post or Reel](https://www.socialsamosa.com/news-2/instagram-hashtags-five-per-post-10923075) | learning | queued |  |  | Writing any Instagram or Facebook caption. |
| [Instagram recommends Reels up to 3 minutes in Explore and the Reels tab](https://www.socialnewsdesk.com/blog/instagram-now-recommends-longer-reels-in-explore-what-creators-need-to-know/) | learning | queued |  |  | Deciding whether a 104 to 119 s Bhaag Part can go to Instagram as one Reel or needs a 90 s cut. |
| [Instagram Reels insights: View Rate (past 3 s) and Views Over Time](https://www.bolnews.com/technology/instagram-introduces-new-reels-insights-for-creators) | learning | queued |  |  | Reading week-1 Reel analytics to judge a hook: the 3 s View Rate is the Instagram number to compare Part openers on. |
| [Instagram Trial Reels: test with non-followers first](https://creators.instagram.com/blog/instagram-trial-reels) | guide | queued |  |  | A/B testing a Reel cover, hook or caption opener before followers see it. |
| [Instagram's 2026 Reels guide: lengths, timed text, Edits app](https://www.iphoneincanada.ca/2026/09/28/instagram-shares-ultimate-blueprint-for-viral-reels-in-2026/) | learning | queued |  |  | Deciding Reel length and on-screen text timing for an educational Reel. |
| [Kallaway: context lean-in, scroll-stop interjection, contrarian snapback](https://sozai.app/transcript/create-irresistible-hooks-blow-content/index.md) | learning | queued |  |  | Writing or scoring the first 2 to 4 seconds of a Part, Short or Reel. |
| [Made on YouTube 2026: video A/B tests of edits, 3 thumbnails per video, Shopping affiliate in India](https://socialmediatoday.com/news/youtube-presents-new-ai-and-engagement-features-at-made-on-2026/831216) | learning | queued |  |  | Packaging a Part or the long video: when edit A/B tests reach the channel, test two Part openers instead of guessing; carousels in the Shorts feed… |
| [Meta Ads MCP (official)](https://developers.facebook.com/documentation/mcp) | mcp | queued |  |  | Reading and planning paid Instagram and Facebook campaigns for Kendu, Sprint Society and Hashtag Fridays. |
| [oakgen: AI disclosure rules by platform (Meta AI info, YouTube, TikTok)](https://oakgen.ai/blog/ai-influencer-disclosure-rules-by-platform) | guide | queued |  |  | Deciding the AI label on an Instagram or Facebook Reel with AI voices. |
| [Planoly: Instagram's 3:4 vertical profile grid](https://www.planoly.com/blog/guide-to-instagrams-new-vertical-grid) | guide | queued |  |  | Checking a Reel cover or carousel first slide on the profile grid. |
| [PPC Land: re-uploaded Shorts lose reach as YouTube favours original clips (2 Oct 2026)](https://ppc.land/re-uploaded-shorts-lose-reach-as-youtube-favours-original-clips/) | learning | queued |  |  | Before cross-posting the same Part file to several platforms or reusing footage in Shorts. |
| [PPC Land: YouTube custom Shorts thumbnails, no A/B testing (26 Jul 2026)](https://ppc.land/youtube-ends-2-year-wait-for-shorts-thumbnails-but-blocks-a-b-testing/) | guide | queued |  |  | Designing a Short cover that must also work as a grid or search thumbnail. |
| [vidIQ: YouTube Shorts thumbnails, set-up and safe zone](https://vidiq.com/blog/post/youtube-shorts-custom-thumbnails/) | guide | queued |  |  | Placing text and faces on a 9:16 cover or a Short frame clear of the player UI. |
| [YouTube dynamic sponsorship slots and brand links in Shorts](https://www.creatorhandbook.net/youtube-expands-monetization-with-ai-tagging-dynamic-sponsorship-slots-and-brand-links-in-shorts/) | learning | queued |  |  | Designing the Saturday long video's structure for sponsors later: leave one clean, swappable sponsor slot. |
| [YouTube Help: A/B test titles and thumbnails (Test & Compare)](https://support.google.com/youtube/answer/16391400) | guide | queued |  |  | Planning a title or thumbnail test for a long video; deciding how to test a Short (you cannot on YouTube). |
| [YouTube Help: Add end screens to videos](https://support.google.com/youtube/answer/6388789?hl=en) | guide | queued |  |  | Designing the long video's end plate or planning the Shorts-to-long and episode-to-episode chain. |
| [YouTube Help: link a Short to a related video](https://support.google.com/youtube/answer/14075157) | guide | queued |  |  | Setting the Poori kahani bridge from each Part to the long video. |
| [YouTube Help: Shorts monetization policies (10M Shorts views in 90 days for Shorts ad revenue from 1 Feb 2027)](https://support.google.com/youtube/answer/12504220?hl=en) | learning | queued |  |  | Planning the money ladder or deciding how much weight Shorts get against long videos. |
| [YouTube Shorts series: seasons and episodes (Made on YouTube, 23 Sep 2026)](https://blog.youtube/news-and-events/made-on-youtube-creators-shorts-series-tv-features/) | learning | queued |  |  | Packaging a multi-part Shorts story (Bhaag) once the channel is in YPP. |
| [YouTube Shorts: creator-initiated brand partnerships (tag brands, send linking requests)](https://searchengineland.com/youtube-shorts-monetization-new-analytics-features-448117) | learning | queued |  |  | Planning Brahmand's money ladder after YPP: a sponsor route for Shorts that needs 4,000+ subscribers. |
| [YouTube Shorts: dislike removed, 2x speed, mute and clear screen mode](https://ppc.land/youtube-kills-shorts-dislike-button-adds-2x-speed-and-mute-today/) | learning | queued |  |  | Writing a Short's opening or checking what a viewer sees at frame 0: overlays can be hidden by the viewer, so the spoken line must carry the hook on… |
| [YouTube Studio MCP (Data, Analytics and Reporting APIs)](https://github.com/pauling-ai/youtube-studio-mcp) | mcp | queued |  |  | Reading retention, CTR and search terms for the new Chai Pe AI and IV-AI Brahmand channels to pick the next topic or thumbnail, once they have… |
| [YouTube's Shorts tips: Related video link as the bridge (Social Media Today, 19 Jul 2026)](https://socialmediatoday.com/news/youtube-offers-tips-on-working-with-shorts-videos/825096) | learning | queued |  |  | Writing a Part's closing CTA or the long video's cold open. |
| [YouTube: improving AI labels for viewers and creators (27 May 2026)](https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/) | learning | queued |  |  | Deciding the altered-content setting for a Brahmand upload, especially any photoreal AI space plate. |

### video-reel-production (99)

| Entry | Kind | Status | ★ Stars | Downloads/wk | Use when |
|---|---|---|---|---|---|
| [HyperFrames skills (HeyGen)](https://github.com/heygen-com/hyperframes) | skill | active | 89.2k | 1.5M (hyperframes) | Any reel, explainer, promo, captioned clip or motion graphic rendered in code, especially from Claude Code where the hosted connector cannot compose… |
| [Hypit: agent video production and reference-video cloning](https://github.com/hypit-ai/hypit) | skill | active | 31.3k | 12.0k (@hypit/hypit) | Ishan wants a format cloned from a top-performing reel or Short (keep the method, not the material), or a talking-head / A-roll edit with captions… |
| [watch: let Claude watch a video](https://github.com/bradautomates/claude-video) | skill | active | 21.7k |  | You need Claude to study a reference reel, a competitor video or your own render frame by frame, from Claude Code. |
| [FilmCraft (open-source Premiere Pro stand-in)](https://github.com/storytold/filmcraft) | mcp | active | 18.9k |  | A timeline edit is easier as an editor project than as code; check every render frame by frame. |
| [EffectCraft (open-source After Effects stand-in)](https://github.com/storytold/effectcraft) | mcp | active | 9.2k |  | A reel or ad needs an effect, title card, lower third or Lottie that HyperFrames cannot do cleanly; render it with alpha and composite. |
| [Remotion official skills](https://github.com/remotion-dev/skills) | skill | active | 7.9k | 4.5M (remotion) | Working on BitSense episodes or any existing Remotion composition. |
| [DaVinci Resolve MCP (samuelgursky)](https://github.com/samuelgursky/davinci-resolve-mcp) | mcp | active | 4.3k |  | Footage-heavy edits on Ishan's Windows PC: event recaps, Sprint Society runs, talking-head reels, conforming a cut. |
| [Awesome Claude Video Skills](https://github.com/zhuyansen/awesome-claude-video-skills) | guide | active | 2.6k |  | Looking for a video skill you do not have yet, or checking how a candidate compared in their end-to-end test. |
| [HeyGen official skills (avatar, video, translate)](https://github.com/heygen-com/skills) | skill | active | 565 |  | BitSense-style episodes where your avatar presents, or dubbing a finished video. Skip it for product-only reels like Unravel. |
| [Kinocut: local FFmpeg editing MCP](https://github.com/KyaniteLabs/kinocut) | mcp | active | 279 |  | Trimming, captioning, reframing, normalising audio or quality-checking reel footage locally, with no paid cloud editor and no hand-written FFmpeg… |
| [Indic Subtitler: open-source Indic language captions](https://github.com/kurianbenoy/Indic-Subtitler) | repo | active | 96 |  | You need Bengali, Hindi or other Indic captions or .srt files for a reel and want an open model route instead of a paid captioning service. |
| [15 YouTube editing styles to master (cards, frames pending)](https://www.instagram.com/p/DeZn_Q0g8ff/) | learning | active |  |  | Choosing an editing look for a production: LEMMiNO for Unravel's calm motion, Kurzgesagt or Johnny Harris for BitSense, Sam Kolder for Sprint… |
| [BitSense house skills](https://github.com/Exploring-To-See/Bitsense/tree/claude/content-creation-skills-1txz28/.claude/skills) | skill | active | 0 |  | Any BitSense episode, script, fact-check or template review, or as a model for writing house skills for a new series. |
| [BitSense production learnings](https://github.com/Exploring-To-See/Bitsense/blob/claude/content-creation-skills-1txz28/docs/LEARNINGS.md) | learning | active | 0 |  | Before any Remotion, HeyGen or Hinglish voiceover work, so the same mistakes are not repeated. |
| [craft-apps (house skill): open-source Adobe stand-ins](https://github.com/Exploring-To-See/IV-AI/tree/main/plugins/ishan-kit/skills/craft-apps) | skill | active | 0 |  | A task needs image, vector, video, motion, raw photo, PDF, layout or UI work that would otherwise need an Adobe app or a paid API. |
| [Creator profile: jason_swet](https://www.instagram.com/jason_swet) | learning | active |  |  | Once the nightly link learner has looked at his page in Ishan's Chrome, or Ishan uploads screen recordings. |
| Creator study (learn a whole creator page) | workflow | active |  |  | Ishan shares a creator and wants the agents to learn their edits, effects or content format. |
| [Creator to study: @willrvail (Will Vail), effects and edits breakdowns](https://www.instagram.com/reel/Deb-VcJRpxp/) | learning | active |  |  | Study with creator-study once Ishan uploads his reels (Instagram shows cloud sessions a login wall); the results go into effects-playbook. |
| [Creator-study: Hindi science leaders (Kurzgesagt Hindi, GetsetflySCIENCE, Sleep Over It/Cosmion)](https://www.youtube.com/channel/UCIR1LQvYrHOWBpOGq5nFo0Q) | learning | active |  |  | Packaging a Hindi or Hinglish science, space or explainer video (title, thumbnail, length), planning Brahmand episodes or Shorts, or picking which… |
| [Dialogue skit template](https://github.com/Exploring-To-See/IV-AI/tree/main/templates/reels/dialogue-skit) | template | active | 0 |  | A two-character comedy or build-in-public skit. |
| Effects playbook (video techniques) | skill | active |  |  | Choosing effects, transitions, caption styles or edit rhythm for any reel, short, ad or motion graphic. |
| [Epidemic Sound MCP (beta)](https://www.epidemicsound.com/tools/mcp/) | connector | active |  |  | Picking and cutting licensed music or SFX for a reel to a set runtime, once a paid Epidemic Sound subscription is in place. |
| Free asset sources for editors | guide | active |  |  | Before paying for or generating SFX, textures, icons, archive footage or backgrounds. |
| HeyGen cost traps and voice rules | cheatcode | active |  |  | Before any paid HeyGen call or new HeyGen model. |
| HeyGen MCP connector | connector | active |  |  | Putting your face or voice in a video, testing a voiceover, or running HeyGen's Video Agent. |
| [HeyGen playbook: Claude writes, HeyGen produces](https://github.com/Exploring-To-See/Bitsense/blob/claude/content-creation-skills-1txz28/docs/HEYGEN-PLAYBOOK.md) | workflow | active | 0 |  | Planning any HeyGen Video Agent episode or reel where Claude writes and HeyGen renders. |
| [History mini-doc template](https://github.com/Exploring-To-See/IV-AI/tree/main/templates/reels/history-mini-doc) | template | active | 0 |  | A 60-70 s narrated history or origin story. |
| Hook library | skill | active |  |  | Writing or choosing a hook or CTA. |
| HyperFrames by HeyGen connector | connector | active |  |  | Building a shareable HeyGen-hosted motion project from a claude.ai chat. |
| [Instagram carousel post Dd7hF5HFtKr (for Unravel)](https://www.instagram.com/p/Dd7hF5HFtKr/?img_index=6) | learning | active |  |  | Once read: the reference goes into Unravel's brief or decision log (gated production, real product pixels, approved claims only). |
| [Instagram carousel post DeJJIBFEdRL (for Unravel)](https://www.instagram.com/p/DeJJIBFEdRL/) | learning | active |  |  | Once read: the reference goes into Unravel's brief or decision log (gated production, real product pixels, approved claims only). |
| [Instagram carousel post DeMsuI4E3gJ](https://www.instagram.com/p/DeMsuI4E3gJ/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram carousel post DeNDgrXEkw3](https://www.instagram.com/p/DeNDgrXEkw3/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel Dc-sm3ZIF9a](https://www.instagram.com/reel/Dc-sm3ZIF9a/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DcSq-WQR5at](https://www.instagram.com/reel/DcSq-WQR5at/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DdFE-HlRKiB](https://www.instagram.com/reel/DdFE-HlRKiB/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DdkNh9eBsJ6](https://www.instagram.com/reel/DdkNh9eBsJ6/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DdnKNX6MMv6](https://www.instagram.com/reel/DdnKNX6MMv6/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DeghgsivKu7](https://www.instagram.com/reel/DeghgsivKu7/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel Dej2zDWzdaY](https://www.instagram.com/reel/Dej2zDWzdaY/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DejhW40pVh1](https://www.instagram.com/reel/DejhW40pVh1/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel Dekc0F1hFty](https://www.instagram.com/reel/Dekc0F1hFty/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DekcyFNk1JB](https://www.instagram.com/reel/DekcyFNk1JB/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DekY0_Ly6f9](https://www.instagram.com/reel/DekY0_Ly6f9/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DeQ0VOfzz-M](https://www.instagram.com/reel/DeQ0VOfzz-M/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel Det_44sBsPY](https://www.instagram.com/reel/Det_44sBsPY/) | learning | active |  |  | Once read: learn whatever fits the live productions (Unravel Gate 8, BitSense Ep 2, Kendu tee reels, Sprint Society event reels) and file techniques… |
| [Instagram reel DeTeIboBy_y](https://www.instagram.com/reel/DeTeIboBy_y/) | learning | active |  |  | Once read: file the effect, hook, style or tool it shows into the right playbook. |
| [Instagram reel DfZBMq9PShu (sent 19 Nov, no instruction)](https://www.instagram.com/reel/DfZBMq9PShu/) | learning | active |  |  | Once read: learn what helps the IV-AI Brahmand channel (hooks, effects, pacing, packaging) unless Ishan says otherwise. |
| [Kokoro-82M: free open text-to-speech with Hindi voices (CPU)](https://huggingface.co/hexgrad/Kokoro-82M) | repo | active |  |  | Any character or narrator voice where Ishan should not record himself and no paid voice is approved: Shorts, dialogue explainers, drafts and… |
| [Listicle build template](https://github.com/Exploring-To-See/IV-AI/tree/main/templates/reels/listicle-build) | template | active | 0 |  | A save-worthy numbered list reel. |
| music-sourcing (house skill: where a reel's music and SFX come from) | skill | active |  |  | A production needs a music bed or SFX, someone asks whether a song can be used, or the audio mix reaches a gate. |
| [Newsroom kinetic template](https://github.com/Exploring-To-See/IV-AI/tree/main/templates/reels/newsroom-kinetic) | template | active | 0 |  | A fast finance or news explainer (BitSense first choice). |
| [OpenMontage: agentic video production pipelines](https://github.com/calesthio/OpenMontage) | repo | active |  |  | Benchmarking IV-AI’s pipeline against a full open one, or borrowing ideas: approval gates, budget caps, post-render self-review, free stock… |
| packshot-guide (house skill: phone packshots with real pack pixels) | skill | active |  |  | A production needs product stills or footage, a shot list includes the pack, an AI take shows the label, or product shots reach a gate. |
| Reel breakdown | skill | active |  |  | Studying a reference reel or your own render. |
| [Reel reference: asylum_decoded](https://www.instagram.com/reel/DeG7Hy4sKVi/) | learning | active |  |  | Finance and news explainers. |
| [Reel reference: Can We Build This? (dialogue skit)](https://www.instagram.com/reel/DePGWqgThxq/) | learning | active |  |  | A comedy skit or build-in-public moment between two characters. |
| [Reel reference: Ewerton Junior](https://www.instagram.com/reel/DdMbG47xUDK/) | learning | active |  |  | High-energy product or tool reveals. |
| [Reel reference: Hex Creatives (history mini-doc)](https://www.instagram.com/reel/DeTi33ICNIC/) | learning | active |  |  | A history or origin story told in 60-70 s (BitSense money history). |
| [Reel reference: Ibra AI](https://www.instagram.com/reel/DeNSNdCMxWb/) | learning | active |  |  | Tool roundups. |
| [Reel reference: Johannes Forseth](https://www.instagram.com/reel/DbJ0mp1sbGL/) | learning | active |  |  | Personal-brand and Claude workflow content. |
| [Reel reference: Kyle McCarthy](https://www.instagram.com/reel/DdUeIGQJzOM/) | learning | active |  |  | A reference for hooks and the archival collage look. |
| [Reel reference: Let's Design (listicle build)](https://www.instagram.com/reel/Dcv4bXgqYLT/) | learning | active |  |  | A save-worthy "N things" list. |
| [Reel reference: motion graphic video (DebPMpkNs7p)](https://www.instagram.com/reel/DebPMpkNs7p) | learning | active |  |  | Once analysed, as a reference for motion graphic style, timing and easing. |
| [Reel reference: RickTheEngineer](https://www.instagram.com/reel/DdrHAI1MrFb/) | learning | active |  |  | Dev education and mechanism explainers. |
| [Reel reference: slic.media](https://www.instagram.com/p/DeFBWx2E95r/) | learning | active |  |  | Resource carousels and free assets. |
| Style library | skill | active |  |  | Choosing a look for a reel, episode, carousel or ad. |
| [Wan2GP (WanGP): local AI video, image and audio studio for low-VRAM GPUs](https://github.com/deepbeepmeep/Wan2GP) | repo | active |  |  | Free cartoon or b-roll clips without credits when Ishan's own PC has a capable GPU: Chai Pe AI's Botu scenes, Kendu or Sprint Society cutaways. Not… |
| [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | skill | archived | 22.3k |  | Considered during your skill vetting and not adopted. |
| [Adobe Premiere Pro MCP Bridge](https://github.com/hetpatel-11/Adobe_Premiere_Pro_MCP) | mcp | queued | 929 |  | Finishing a reel in Premiere on Ishan's Windows PC, if he edits in Premiere rather than Resolve. |
| [BanglaSpeech2Text: offline Bangla speech to text](https://github.com/shhossain/BanglaSpeech2Text) | repo | queued | 137 |  | You need a quick offline Bengali transcript of a voiceover or interview, for example to check a Bengali script against the recorded take. |
| [Cut Video skill (tighten talking-head recordings)](https://github.com/louisedesadeleer/cut-video) | skill | queued | 122 |  | A long talking-head or podcast recording needs its silences, fillers and retakes removed before the edit. |
| [Descript MCP (official plugin and skills)](https://github.com/descriptinc/descript-mcp) | mcp | queued | 39 |  | Transcript-led edits and captions on talking-head footage (BitSense), or handing a cut to Resolve as a timeline. |
| [Sarvam MCP (official, Indic speech, translation, TTS)](https://github.com/sarvamai/sarvam-mcp) | mcp | queued | 39 |  | Bengali or Hindi captions, translation or a scratch voice are needed and Ishan agrees to a Sarvam key and its per-use cost. |
| [BanglaTTS (offline Bangla text to speech)](https://github.com/shhossain/BanglaTTS) | repo | queued | 31 |  | A free, offline Bengali scratch voice for timing a cut before a real voice is chosen. |
| [ffmpeg-mcp-lite](https://github.com/kevinwatt/ffmpeg-mcp-lite) | mcp | queued | 28 |  | Quick local probes, frame grabs and burned-in captions on a reel without writing ffmpeg commands by hand. |
| [Freesound MCP server (search CC sound effects)](https://github.com/johnkimdw/freesound-mcp-server) | mcp | queued | 11 |  | A reel needs sound effects or ambience and each clip's Creative Commons licence must be known before use. |
| [Tunetank MCP: royalty-free music search](https://github.com/tunetank/tunetank-mcp) | mcp | queued | 8 |  | Picking a music bed or sound effect for a reel and checking its licence before use. |
| [video-subtitler skill (kkoppenhaver/cc-skills): local Whisper captions](https://github.com/kkoppenhaver/cc-skills/tree/main/video-subtitler) | skill | queued | 7 |  | A finished cut needs an .srt file made locally, with no paid transcription. |
| "Two new Claude skills for cinematic AI production": banana-pro-director and cinema-world-builder (source unknown) | learning | queued |  |  | A faceless cartoon or cinematic channel needs one consistent character and world across episodes: a director skill that turns a scene idea into… |
| [auto-editor: open-source silence and dead-air cutter (CLI)](https://pypi.org/project/auto-editor/21.46.2) | repo | queued |  |  | Tightening pauses in a long recording or a long-video voice track before editing by hand. |
| [Bengali Whisper medium (CTranslate2, faster-whisper ready)](https://huggingface.co/SayedShaun/bengali-whisper-medium-ct2) | repo | queued |  |  | You need Bengali captions or an .srt for a reel and want a local, free model with timestamps (faster-whisper segments) instead of a paid captioning… |
| [Gavin Herman: How To Sound Design ANY Video In 15 Minutes (vocal chain, SFX, music)](https://www.youtube.com/watch?v=9jBic4IDfxA) | learning | queued |  |  | Building the Brahmand music and SFX ledger or mixing a Part: the order of the voice chain, where a whoosh lands, how the bed sits under the voice. |
| [HeyGen Voice Turbo (free TTS until 30 Nov 2026)](https://www.heygen.com/blog/heygen-voice-turbo) | learning | queued |  |  | Voice tests and draft voiceovers for BitSense episodes or Unravel before paying for a final voice. |
| [HyperFrames Studio: desktop editor for agent-made HyperFrames videos](https://aitoolly.com/zh/ai-news/article/2026-10-06-hyperframes-studio-desktop-launches-on-product-hunt-as-an-agent-native-video-editing-workspace) | library | queued |  |  | Ishan wants to hand-tweak a Part's timing or text without editing HTML (once a Windows build exists). |
| [Indic Parler-TTS (AI4Bharat): open Indic text to speech](https://huggingface.co/ai4bharat/indic-parler-tts) | repo | queued |  |  | A reel needs a Bengali or Hindi voiceover without a paid voice API. |
| [IndicTrans2 (AI4Bharat English to Indian language translation)](https://huggingface.co/ai4bharat/indictrans2-en-indic-1B) | repo | queued |  |  | Translating approved English captions into Bengali or Hindi, for example Unravel Gate 8 Bengali captions (a translation job, since the voiceover is… |
| [Instagram reel Dey_O80MbTK (reference, sent 26 Oct, no instruction beyond "Reference")](https://www.instagram.com/reel/Dey_O80MbTK/) | learning | queued |  |  | Once read: use as a style, format or pacing reference for channel 2 (Hindi explainers with characters) or for the daily Shorts and Reels; file… |
| [Kapwing MCP (captions, translate, dub)](https://www.kapwing.com/mcp) | mcp | queued |  |  | A finished cut needs burned-in or .srt captions or a dub and Ishan is fine with uploading the footage to Kapwing. |
| [Kurzgesagt: our video process (research, sourcesheet, voice-led animation)](https://kurzgesagt.org/youtube/) | learning | queued |  |  | Planning the Saturday long video or its description: publish a sourcesheet doc per episode, lock the voice before animating. |
| [OpusClip MCP (long video to ranked, captioned clips)](https://mcp.opus.pro/mcp) | mcp | queued |  |  | Cutting shorts out of a long Chai Pe AI or Brahmand episode, or a talk or event recording, when ranking by hook matters more than hand-picked cuts. |
| [Pictures of Skincare Products: 2026 Guide (Acquire Convert)](https://acquireconvert.com/cosmetics-photography/pictures-of-skincare-products/) | guide | queued |  |  | Planning a phone packshot or product B-roll for a skincare or cosmetics client. |
| [product-photography skill (101-skills)](https://github.com/101-skills/skills) | skill | queued |  |  | You are planning product shots (packshot, hero, detail) and want a shot-type and lighting checklist; use the checklist only, since IV-AI keeps real… |
| [Reap MCP (clips, dubbing and captions in many languages)](https://reap.video/mcp) | mcp | queued |  |  | Bengali captions or a dubbed version of a reel, once Ishan approves a paid service; compare against IndicTrans2 and the open Bengali speech models… |
| [Sarvam Bulbul TTS (v3 and v4 Flash, Bengali bn-IN)](https://docs.sarvam.ai/api-reference-docs/text-to-speech/models/bulbul) | connector | queued |  |  | A Bengali or Hindi voiceover is needed (Unravel Bengali cut, BitSense Hinglish voice test) and the free local options are not good enough. |
| [Sarvam Bulbul V4 Flash (TTS, 11 Indian languages)](https://analyticsindiamag.com/ai-news/sarvam-ai-launches-bulbul-v4-flash-for-real-time-speech-in-11-indian-languages) | learning | queued |  |  | Choosing or re-pricing the Hinglish voice for a new Part, or when V3 mispronounces numbers, dates or names. |
| [sarvamai/skills: text-to-speech skill (official)](https://www.skills.sh/sarvamai/skills/text-to-speech) | skill | queued |  |  | Before writing or changing any Sarvam TTS call in the kit, to get v4 speaker IDs and code-mix personas right. |
| [Suno MCP (make songs from a chat)](https://suno.com/mcp) | mcp | queued |  |  | A reel needs an original music bed and Ishan has a paid Suno plan that allows commercial use. |
| [torchaudio MMS forced alignment (multilingual, uroman romanisation)](https://docs.pytorch.org/audio/stable/tutorials/forced_alignment_for_multilingual_data_tutorial.html) | guide | queued |  |  | Checking that caption word times match the spoken Hinglish without a full ASR model, or re-timing words after an edit. |

