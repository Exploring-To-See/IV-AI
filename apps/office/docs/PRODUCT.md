# IV-AI Office: the product

19 Nov 2026. Ishan's brief, in his words: "a team of IV-AI agents with my icon … that guide any business in their work. It can be as broad as capabilities of AI agents. Give businesses an AI-native agentic office setup so they can see them work like in an office, chat, give and collect work … leverage harness engineering to make it the best in the world … host this on a server and sell it as a service, or something like the Mailflare system for them."

Prices and the licence model below are **proposals for Ishan to decide**. They are not researched market prices.

## In one line

An office of AI agents that does a business's work end to end: you brief your clone, the desks do it, a separate checker verifies it, and you approve anything that leaves the office. You can watch the whole thing happen on an office floor.

## Who it is for

| Buyer | Why they buy | First use |
|---|---|---|
| Small businesses and founders (cafes, studios, clinics, D2C brands, event organisers) | They need marketing, sales, support and admin done, with no team to brief | Launch plans, posts, proposals, FAQs, hiring kits, pricing sheets |
| Agencies and freelancers | One office per client, white-labelled, with their own house rules | Client deliverables with a QA trail to show clients |
| Ishan's own productions (`productions/README.md`) | Sprint Society, Unravel, Kendu, BitSense, Brahmand: every one needs the same desks | Dogfooding: the first live office runs on his own work |

This is the buyer list from `docs/STRATEGY.md` (13 Oct): "Ishan first, then freelancers and agencies, developer teams, creators and marketers", narrowed to people who run a business rather than people who write code.

## What a customer gets

| | v0.1 (built 19 Nov) | Next |
|---|---|---|
| **The clone** | Ishu (or the owner's own avatar) triages chat vs work, plans up to 6 tasks, routes all mail, writes the cover note | Owner's own photo turned into their clone sprite |
| **The team** | Designed per business by Ishu from the IV-AI library (28 roles, 109 skills, 17 workflows); contractors for new kinds of work; a retrospective after every job that retrains desks, adopts playbooks and proposes hires, promotions and departures from scorecards; alumni rehired with their memory | Desks load the real IV-AI skills through Anthropic's Skills API; tools per desk (web search for research, code execution for data); playbook versions scored and rolled back if worse |
| **Quality gate** | Deterministic hooks, then IV-Check grades each acceptance criterion; 2 attempts, then blocked and escalated | Rubric graders per desk, eval sets from real runs (Benchmarker) |
| **Approvals** | Every outbound action (post, send, publish, paid media) is a card you approve or reject; decisions are logged | Approved actions carried out by connectors (Gmail drafts, Drive, Instagram scheduling, WhatsApp Business) |
| **Memory** | IV-Libra files lessons per desk after each task; desks read their last 8 | Shared office knowledge base; the IV-AI library as a starting brain |
| **Spend control** | Live cost meter, a budget breaker that pauses the office and asks to raise it | Per-request estimates before work starts |
| **The floor** | Live pixel office: walking agents, glowing monitors, mail envelopes, QA lab, the boss's cabin; bots or Ishu clones | Read-only share link so a client can watch their office work |
| **Hosting** | Self-host: one Docker container, data in one folder; demo mode with no key | Office Cloud (we host), then a Cloudflare edition |

## How it differs from what inspired it

| | Munder Difflin | Mailflare | IV-AI Office |
|---|---|---|---|
| What it is | Desktop app (Electron) that wraps coding CLIs (Claude Code, Codex, Gemini and others) as an office of agents on your own machine | Self-hosted Google Workspace alternative (mail, calendar, drive, booking) with AI agents | A hosted or self-hosted office of business agents with a quality harness |
| Who runs it | A developer, at a terminal, with their own subscriptions | A team that wants its own workspace | A business owner, in a browser or on a phone |
| Strength we keep | The office metaphor, the clone boss, mailboxes, a blackboard, escalation only for critical items | The distribution model: one-click self-host or one container, plus a paid hosted cloud | Both of those, plus verification before delivery and approvals before anything leaves |
| Licence | MIT code; its floor tileset is LimeZu's (credit required); Pro is paid ($150 a year after launch, per its README) | AGPL-3.0; Cloud "from $4" per its README | Ishan's (private repo). No code copied from either; sprites drawn in code; Ishu is Ishan's own likeness |

## A company that grows (v0.2, 19 Nov)

Ishan's direction: Ishu should prepare the team for each business from what the IV-AI repo holds, and the company should keep getting better like a real one. That is now the product's core:

1. **Day one:** the owner fills in what they sell and who buys it. Ishu hires a founding team of 3 to 6 from the catalog, each with a mandate and a desk playbook written for this business and the IV-AI skills that fit. A bakery that takes corporate orders gets sales, copy, social and a front desk; a dev shop would get product, frontend, backend and QA release.
2. **Every job:** work goes to the team; if nobody has the skills, a contractor comes in for that job only.
3. **After every job:** a retrospective. Lessons retrain desks (playbook v2, v3…), routines that worked become company playbooks the planner reuses, and Ishu proposes people changes on evidence. The owner approves, or lets Ishu decide.
4. **Over months:** the org chart, every playbook version and every decision with its reason stay in the log, so the owner can see why the company looks the way it does.

This is also the selling point against fixed-agent products: the team fits the business on day one and fits it better each week, and IV-AI's library (Ishan's vetted skills and roles) is the talent pool no competitor has.

## Offers (proposal)

1. **Self-host:** the Docker image and a setup guide. The customer brings their own Claude API key and pays Anthropic directly. Price model for Ishan to pick: free (lead magnet for the cloud), a one-time licence, or a yearly licence with updates.
2. **Office Cloud:** we host one office per business. A platform fee plus AI usage. Usage either comes from the customer's own key or from ours with a margin, metered per request by the office's own meter. **Set prices only after measuring:** the first 10 live requests give the real cost per request from the log (`usage` events).
3. **Done-for-you setup:** the IV-AI team writes the house rules, tunes the desks for the business, connects its tools and reviews the first week of work. One-time fee plus an optional monthly "office manager" retainer.
4. **Agency white-label:** many offices under one agency login, their brand on the floor.

Cost per request is `plan + (make + check) × tasks × attempts + deliver` model calls. The meter prices them at the per-token prices the operator sets (`OFFICE_PRICE_IN` and `OFFICE_PRICE_OUT`, from Anthropic's pricing page for the configured model).

## Rules the product has to live with

- **API, not subscriptions.** Munder Difflin can use a developer's own Claude subscription because it runs that person's CLI on their own machine. A hosted office runs on our servers, so it calls Claude through the API under a commercial agreement. Check Anthropic's current commercial terms before launch.
- **No invented facts.** Desks must mark missing numbers `[NEED: …]`; the hooks flag unsourced statistics and IV-Check fails invented ones. This is Ishan's standing rule and the product's promise.
- **Nothing leaves without a yes.** Posting, sending, publishing, paying, deleting and paid media generation are approvals, never autonomous actions.
- **Licences.** Dependencies: `@anthropic-ai/sdk` (Apache-2.0) and `zod` (MIT). No third-party art. The IV-AI repo stays private; the office app could be split into its own repo when it is sold.
- **Legal and health desks** write drafts for a professional to review and say so.

## Roadmap

| Phase | What | Done when |
|---|---|---|
| 1. Built (19 Nov) | Engine, demo engine, server, Docker files, the floor, the demo artifact | Tests and browser smoke pass |
| 2. First live office | Ishan's key, one of his productions as the business (Sprint Society bootcamp launch is a good first brief) | 10 real requests, cost per request and QA pass rate measured; Benchmarker: the office vs one plain chat on the same brief |
| 3. Hands | MCP connectors behind approvals; Skills API so desks load IV-AI kit skills; web search and code execution for the desks that need them | An approved post is scheduled for real |
| 4. Office Cloud | Sign-up, billing (Razorpay for India, Stripe abroad), one container per office, backups, an admin view | A paying customer that is not Ishan |
| 5. Cloudflare edition | One Durable Object per office, D1 and R2 (see `DEPLOY.md`) | One-click deploy button, like Mailflare's |
