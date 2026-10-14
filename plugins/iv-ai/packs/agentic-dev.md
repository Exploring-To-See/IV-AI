# Agentic Dev Stack

A governed skill set for coding agents: method, registry, vetting and audits.

**For:** Developer teams running Claude Code or other coding agents.

**Licence:** Links to sources plus IV-AI notes, install steps and rankings. No third-party code is copied.

**Track record:** The governance layer: pinned commits, priority ladder and a vetting gate.

## Stack, in the order to use it

### 1. Superpowers (obra)

- Link: https://github.com/obra/superpowers
- What it is: Software development method for coding agents: 15 composable skills covering brainstorming, plans, subagent execution, TDD, debugging, code review, worktrees and verification.
- Use when: Any software build in Claude Code: planning a feature, debugging, reviewing, or running parallel subagents.
- How to use: 1. Install the plugin. 2. Brainstorm the feature, then run writing-plans. 3. Execute with subagent-driven-development or executing-plans. 4. Use systematic-debugging for bugs and verification-before-completion before claiming done.
- Install:

```
/plugin install superpowers@claude-plugins-official
# or
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```

### 2. Skills registry with priority ladder and pinned sync

- Link: https://github.com/Exploring-To-See/Bitsense/blob/claude/content-creation-skills-1txz28/SKILLS.md
- What it is: Your pattern for managing many skills in one repo: SKILLS.md ranks who wins when skills disagree (P0 house rules to P4 on demand), records resolved conflicts, and a manifest drives skills-sync.mjs to install pinned commits.
- Use when: Setting up skills for any new project with more than a handful of skills.
- How to use: Copy SKILLS.md and scripts/skills-sync.mjs, list the sources with pinned commits, run node scripts/skills-sync.mjs, and log changes in the changelog.
- Install:

```
node scripts/skills-sync.mjs        # install or refresh
node scripts/skills-sync.mjs --check  # check upstream updates
```

### 3. Skill vetting method (Unravel Gate 1)

- Link: https://github.com/Exploring-To-See/unravel/blob/unravel-reel-01/research/skills-shortlist.md
- What it is: How you vet third-party skills: shallow-clone, read every SKILL.md, scan scripts for outbound URLs, curl | bash and API keys, record stars, last commit and licence, keep one skill per job, then copy folders from the pinned commit.
- Use when: Before installing any skill from GitHub.
- How to use: Fill the shortlist table (repo, stars, last commit, licence, what it does, overlap or risk, Y/N). Install from pinned commits, not npx skills add, so you get exactly what you reviewed.

### 4. Anthropic official skills

- Link: https://github.com/anthropics/skills
- What it is: Anthropic skills repo: examples (frontend-design, canvas-design, theme-factory, skill-creator, mcp-builder, webapp-testing) plus the docx, pdf, pptx and xlsx skills behind Claude's file features.
- Use when: Writing a new house skill (skill-creator), building an MCP server, or giving Claude Code the document and design skills claude.ai already has.
- How to use: In claude.ai these are built in. In Claude Code, add the marketplace and install document-skills or example-skills, or copy only the folders a project needs. Use template/SKILL.md as the starting point for new skills.
- Install:

```
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
/plugin install example-skills@anthropic-agent-skills
```

### 5. Sprint Society agent council

- Link: https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude
- What it is: Your 8-agent product and engineering council (council-lead "Kendu Prime", product-pm, growth-pm, frontend-lead, backend-lead, ai-algo-lead, brand-studio, qa-release) and 10 slash commands such as /council, /audit, /film and /video-edit.
- Use when: Running a multi-domain task (audit, feature end to end, milestone) on an app, or as a template for another project's agent team.
- How to use: Run /council with the task. council-lead splits the work, runs specialists in parallel, gates on QA and code review, and reports back once.

### 6. AI audit prompts (algorithm, security, UX, full stack)

- Link: https://github.com/Exploring-To-See/Sprint-Society/blob/main/docs/AUDIT-PROMPTS.md
- What it is: Four ready-to-paste audit prompts you use on an audit bundle of the codebase: algorithm and classification, security, frontend and UX, and full-stack review.
- Use when: Getting an outside AI to audit an app before a release.
- How to use: Generate the audit bundle, pick the audit type, paste the prompt with the bundle, then follow up with the listed questions.

### 7. security-best-practices

- Link: https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude/skills/security-best-practices
- What it is: Language and framework security reviews with improvement suggestions. Triggers only when you ask for a security review.
- Use when: Before shipping a web app that handles logins, payments or personal data.
- How to use: Ask for a security review of the repo or a folder.
- Install:

```
/plugin install dev-kit@iv-ai   (pinned openai/skills@5c8f1e2; refresh with node scripts/skills-sync.mjs --only openai-skills)
```
