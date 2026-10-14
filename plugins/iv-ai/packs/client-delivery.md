# Client Delivery Stack

Scope, propose, gate and ship client builds the same way every time.

**For:** Freelancers and small agencies selling web apps and creative work.

**Licence:** Links to sources plus IV-AI notes, install steps and rankings. No third-party code is copied.

**Track record:** Used for Flexon Sports Hub and HouseView proposals.

## Stack, in the order to use it

### 1. Client proposal format (Flexon)

- Link: https://claude.ai/artifact/31RHLngP15dkCxJpQnmhju
- What it is: Your standard client pitch: scope, technical approach and commercials in one proposal, 45-day delivery, payment in 4 stages of 25% (Flexon itself was billed 40/30/20/10), support limited to walkthrough and bug fixes, and any modification billed as new work.
- Use when: Pitching a new web app or website build (used for Flexon Sports Hub and HouseView).
- How to use: Start from the Flexon proposal artifact. Then send a PRD and discovery questions, get mobile design approval, and only then build (the Travel and MICE sequence).

### 2. Gated production workflow (Unravel)

- Link: https://github.com/Exploring-To-See/unravel/blob/unravel-reel-01/CLAUDE.md
- What it is: Your rules for agent-run creative production: approval gates, no paid generation before approval, cheapest preview first, credit ledger, real product pixels, claims limits, mobile-first review, decision log, and render-twice QA.
- Use when: Running any paid AI production (video, images, voice) for a brand or client.
- How to use: Copy CLAUDE.md into the new project, adjust the brand rules, and keep production/ledger.md and production/decisions.md.

### 3. Superpowers (obra)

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

### 4. AI audit prompts (algorithm, security, UX, full stack)

- Link: https://github.com/Exploring-To-See/Sprint-Society/blob/main/docs/AUDIT-PROMPTS.md
- What it is: Four ready-to-paste audit prompts you use on an audit bundle of the codebase: algorithm and classification, security, frontend and UX, and full-stack review.
- Use when: Getting an outside AI to audit an app before a release.
- How to use: Generate the audit bundle, pick the audit type, paste the prompt with the bundle, then follow up with the listed questions.

### 5. security-best-practices

- Link: https://github.com/Exploring-To-See/Sprint-Society/tree/main/.claude/skills/security-best-practices
- What it is: Language and framework security reviews with improvement suggestions. Triggers only when you ask for a security review.
- Use when: Before shipping a web app that handles logins, payments or personal data.
- How to use: Ask for a security review of the repo or a folder.
- Install:

```
/plugin install dev-kit@iv-ai   (pinned openai/skills@5c8f1e2; refresh with node scripts/skills-sync.mjs --only openai-skills)
```

### 6. impeccable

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
