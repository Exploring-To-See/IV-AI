# Reel Production Stack

From brief to rendered reel with free previews and gated paid calls.

**For:** Creators, brand studios and agencies making short-form video.

**Licence:** Links to sources plus IV-AI notes, install steps and rankings. No third-party code is copied.

**Track record:** Used to plan the Unravel night cream reel; the reel itself is still in production.

## Stack, in the order to use it

### 1. Gated production workflow (Unravel)

- Link: https://github.com/Exploring-To-See/unravel/blob/unravel-reel-01/CLAUDE.md
- What it is: Your rules for agent-run creative production: approval gates, no paid generation before approval, cheapest preview first, credit ledger, real product pixels, claims limits, mobile-first review, decision log, and render-twice QA.
- Use when: Running any paid AI production (video, images, voice) for a brand or client.
- How to use: Copy CLAUDE.md into the new project, adjust the brand rules, and keep production/ledger.md and production/decisions.md.

### 2. HyperFrames skills (HeyGen)

- Link: https://github.com/heygen-com/hyperframes
- What it is: Official HeyGen skills for HyperFrames, an HTML-to-MP4 video framework: a router, core, cli, animation, keyframes, audio, creative, media-use, registry and studio, plus 11 workflow skills (21 in all).
- Use when: Any reel, explainer, promo, captioned clip or motion graphic rendered in code, especially from Claude Code where the hosted connector cannot compose or render.
- How to use: Start with /hyperframes; it picks a workflow and installs it on demand. Lint, preview and render with the hyperframes CLI. Use media-use only to resolve or search assets until a paid generation is approved.
- Install:

```
# Claude Code plugin
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
# standalone core set (agents, non-interactive)
npx hyperframes skills update
# interactive picker
npx skills add heygen-com/hyperframes
# needs Node >= 22; your pin: commit a9823f7
```

### 3. GSAP official skills

- Link: https://github.com/greensock/gsap-skills
- What it is: Official GreenSock skills: gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-react, gsap-frameworks, gsap-utils and gsap-performance. All GSAP plugins are now free.
- Use when: Choreographing text beats, timelines or UI animation in HyperFrames, Remotion or a web app.
- How to use: Install the set. Use gsap-core and gsap-timeline for sequencing, gsap-react in React. Inside a video engine, build a paused timeline and seek it per frame.
- Install:

```
npx skills add https://github.com/greensock/gsap-skills
# your pin: commit aed9cfd
```

### 4. motion-design (LottieFiles)

- Link: https://github.com/LottieFiles/motion-design-skill
- What it is: Motion principles for agents: an 8-step checklist, personality archetypes, easing and duration tables, Disney principles for UI, choreography, emotion mapping, ready patterns and a quality checklist.
- Use when: Deciding how something should move before writing animation code.
- How to use: Use it for the why and the timing; let gsap-skills or the engine skill handle the API. Note it allows overshoot, which conflicts with your no-bounce rule for text.
- Install:

```
npx skills add LottieFiles/motion-design-skill
# your pin: commit f9a8a04
```

### 5. design-dna

- Link: https://github.com/zanwei/design-dna
- What it is: Extracts a visual identity from reference images or URLs into a JSON "Design DNA" (tokens, qualitative style, visual effects), then generates new designs from that profile.
- Use when: You have reference screenshots or reels and want their style captured as reusable tokens.
- How to use: 1. Install it. 2. Give it reference frames or URLs and save the JSON profile in the project. 3. Ask it, or other design skills, to build from that profile.
- Install:

```
npx skills add zanwei/design-dna -a claude-code -g -y
# helper scripts: npm install --prefix ./scripts
# your pin: commit 593e39b
```

### 6. instagram-agent-skill (ig-reel, ig-caption, ig-viral, ig-human)

- Link: https://github.com/Jakeschincariol/instagram-agent-skill
- What it is: 13 Instagram skills: reel scripts from 26 scored hook formulas, captions, carousels, stories, DMs, replies, profile audit, weekly plan, viral-reel research and a humanizer that strips AI tells.
- Use when: Writing an Instagram reel, caption, carousel or hook, or researching what works in a niche.
- How to use: Copy the ig-* skills, then run /ig-reel, /ig-caption or /ig-plan. ig-human runs on drafts automatically. ig-viral needs reel data, which cloud sandboxes cannot fetch from Instagram. Nothing posts without you.
- Install:

```
git clone https://github.com/Jakeschincariol/instagram-agent-skill.git
cp -r instagram-agent-skill/skills/ig-* ~/.claude/skills/
# or: /plugin marketplace add Jakeschincariol/instagram-agent-skill
#     /plugin install instagram-agent
# your pin: commit d03c56b
```

### 7. watch: let Claude watch a video

- Link: https://github.com/bradautomates/claude-video
- What it is: Skill that turns a video URL or local file into timestamped frames (ffmpeg) and a transcript (captions first, then local WhisperX or Groq/OpenAI), so the agent can answer questions about it.
- Use when: You need Claude to study a reference reel, a competitor video or your own render frame by frame, from Claude Code.
- How to use: 1. Install in Claude Code (not Chat or Cowork). 2. First run asks the engine; pick local and leave GEMINI_API_KEY, GROQ_API_KEY and OPENAI_API_KEY unset to keep media local. 3. Run /watch on a URL or file; for Instagram, download first.
- Install:

```
# inside Claude Code
/plugin marketplace add bradautomates/claude-video
/plugin install watch@claude-video
# other agents
npx skills add bradautomates/claude-video -g --skill watch
# needs ffmpeg and yt-dlp; first run: python3 scripts/setup.py --json
# your pin: commit 03ceb42
```

### 8. HeyGen cost traps and voice rules

- What it is: Seedance cinematic avatar cost 177 premium credits for one 7 s 1080p clip. Run a voice test first, pitch-check every line, and keep ambience under every beat.
- Use when: Before any paid HeyGen call or new HeyGen model.
- How to use: - Check the price of every new model before the first call - Run create_speech on the full script first (about 4 credits) to check pace and length - Re-voice any line more than 4 semitones off its neighbours - Join only the presenter lines into one audio file so one transparent cutout render serves every beat

### 9. HeyGen MCP connector

- What it is: Custom connector at https://mcp.heygen.com/mcp/v1/ holding your avatar looks, voices, create_speech, create_video_from_avatar, Video Agent and the audio catalog.
- Use when: Putting your face or voice in a video, testing a voiceover, or running HeyGen's Video Agent.
- How to use: Run a create_speech voice test before any video render. Check the price of every new model before the first call, and log every paid call in a ledger.
- Install:

```
Connected in claude.ai Settings, Connectors (custom connector URL https://mcp.heygen.com/mcp/v1/).
```

### 10. impeccable

- Link: https://github.com/pbakaus/impeccable
- What it is: Design guidance for agents: one skill with 24 commands (init, audit, critique, polish, typeset, layout, bolder, quieter and more), live browser iteration and 59 detector rules for AI-looking UI.
- Use when: Designing, auditing or polishing a web app, landing page, dashboard or video frame.
- How to use: 1. Run npx impeccable install in the project. 2. Run /impeccable init to write PRODUCT.md. 3. Run /impeccable audit, then the specific command (typeset, layout, polish). It bans bounce easing, which matches your text rule.
- Install:

```
npx impeccable install
# then in Claude Code: /impeccable init
# or: /plugin marketplace add pbakaus/impeccable
# your pin: commit d631a88
```
