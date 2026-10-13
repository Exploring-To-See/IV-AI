# Playbooks: default teams per task type

Start from the closest playbook, then add or drop roles. Waves run in order; roles inside a wave run in parallel. Every playbook ends with its gate.

| Task type | Wave 1 | Wave 2 | Wave 3 | Gate | Notes |
|---|---|---|---|---|---|
| **Reel / short (own content)** | researcher (references), hook-writer | scriptwriter, designer | motion-designer + video-editor (preview 540×960) | creative-qa | Pick a style from `style-library` and a template from `templates/reels/` first |
| **BitSense episode** | fact-checker (fact sheet), hook-writer | scriptwriter (bitsense-scriptwriter) | video-editor (bitsense-episode loop), producer only if HeyGen is approved | creative-qa + fact-checker | `bitsense-episode` and the BitSense CLAUDE.md are P0 |
| **Brand / client reel (Unravel-style)** | researcher, designer (options page) | scriptwriter, hook-writer | producer (test shot after approval), video-editor | creative-qa | `gated-production` gates apply at every step; claims limited to approved copy |
| **Learn from links** (reels, posts, profiles, repos) | researcher (reel-breakdown on every link; repo read) | librarian (file entries with keep/drop), designer (style-library additions) | the role whose skills improve (update its agent/skill file) | — | Instagram without login only; never cookies without asking |
| **Design: poster, deck, cover, UI look** | designer | print-designer or frontend-lead | — | creative-qa (impeccable audit) | Adobe connector only if Ishan wants an Express file |
| **Marketing copy / campaign** | social-strategist, researcher | copywriter, hook-writer | designer (static ads) | creative-qa | product-marketing context doc first |
| **Content plan / series** | social-strategist, researcher | scriptwriter (3 sample scripts), hook-writer | — | — | Output a calendar plus the first 3 briefs |
| **Web app feature** | product-pm (spec) | frontend-lead, backend-lead, ai-algo-lead (as needed) | code-simplifier | qa-release + code review | Superpowers flow inside each role |
| **Audit** | backend-lead, frontend-lead, product-pm, ai-algo-lead (parallel) | — | — | qa-release verifies findings | `codebase-audit` skill; you merge into P0/P1/P2 |
| **Client proposal** | product-pm (scope), growth-pm (pricing) | copywriter (proposal in the Flexon format) | designer (mobile mockups if needed) | — | `client-proposal` skill: 45 days, 4 × 25% |
| **Event print kit** | designer (system) | print-designer (bulk assets) | — | creative-qa (preflight) | `print-pipeline` |
| **Install or vet a skill** | librarian (skill-vetting) | — | — | — | Pin in SKILLS.md; never `npx skills add` |

Sizing: 2–6 roles, ≤ 10 agent runs. One-perspective tasks skip the team.
