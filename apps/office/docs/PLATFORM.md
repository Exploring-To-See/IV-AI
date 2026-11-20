# IV-AI platform plan

19 Nov 2026. The plan for selling IV-AI agent teams to Indian businesses from Ishan's own server, `iv-ai`, and for running IV-AI's own team on it first. Written for Ishan and for the student engineer who will set it up with him. What is built is marked **built**; everything else is a plan with an owner and a test.

## Ishan's brief

> Ishu chats and onboards the business and acts as AI CEO. It uses Opus at high effort to plan the team it needs and sets it up, not by assuming but by onboarding via questionnaires… The team has a manager with harness engineering skills and creates sub-agents with the best repo skills, workflows and systems we have… assigns appropriate models from Antigravity to open-source models… also an IV-AI self-improving team that analyses the team and improves it forever using the best free model. The founder's minimum is a ₹2.5k Claude plan… It runs on my server, iv-ai… I charge the cost of Claude and the server as an open charge, then a 5% hosting fee through a top-up wallet… The first team on the platform is my own: the ISHU AI Agentic Team. I will spend ₹10k a month: ₹2.5k AI, ₹2.5k to 5k server, ₹2.5k misc.

## Two facts that change the brief

1. **A founder's Claude Pro subscription cannot run their team on our server.** Since early 2026 Anthropic's rules say consumer-plan logins (Free, Pro, Max) must not be used in other products, and third-party services should use API keys ([GIGAZINE, 20 Feb 2026](https://gigazine.net/gsc_news/en/20260220-anthropic-third-party-block/); [WinBuzzer, 19 Feb 2026](https://winbuzzer.com/2026/02/19/anthropic-bans-claude-subscription-oauth-in-third-party-apps-xcxwbn/)). So the **"₹2,500 Claude plan" is the founder's own Claude API account with a ₹2,500 monthly budget**, which they create and top up themselves in the Anthropic Console. A Pro subscription (about ₹2,000 a month on annual billing or ₹2,399 monthly in India, per [Business Today](https://www.businesstoday.in/technology/news/story/anthropic-introduces-india-pricing-for-claude-ai-plans-pricing-starts-at-542742-2026-07-14) and [Outlook Business](https://www.outlookbusiness.com/deeptech/claude-pro-now-costs-2000-in-india-as-anthropic-localises-subscription-pricing)) stays optional, for the founder's own chatting. Check Anthropic's current terms before launch. **Since 20 Nov 2026 there is no Claude minimum:** the ₹499 Base plan runs on free models, and Claude is one of the paid choices per approved job (see The money).
2. **The wallet must stay closed-loop.** RBI treats prepaid credits that can only be spent on the issuer's own services, with no cash-out, as "closed system" instruments that need no RBI authorisation ([RBI PPI FAQs](https://rbi.org.in/scripts/FS_FAQs.aspx?Id=126); [Master Directions on PPIs](https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156)). So the IV-AI wallet pays only IV-AI's own charges (server share and fee), never Anthropic or anyone else on a founder's behalf. Confirm the current wording with a CA before taking money.

## How it works (built)

```
 Founder ──chat──► Ishu (AI CEO, Claude Opus, high effort)
                     │  onboarding interview → blueprint → founder approves
                     ▼
               IV-Manager (harness engineer: harness-creator skill)
                     │  plans each request, briefs desks, keeps the harness
        ┌────────────┼──────────────┬──────────────┐
     desks hired from the IV-AI library (any department) + contractors per job
        └──── work ──► IV-Check (verifies every piece) ──► Inbox / Approvals
   IV-Libra files lessons · IV-Kaizen (best free model) reviews the team after every job
```

| Piece | What it does | Where |
|---|---|---|
| **Onboarding** | Ishu asks 20 questions in 5 sections (business, registrations and money, what you need, your way of working, budget) with tappable options. Nothing is hired until the founder approves the blueprint; rejecting it starts a redraw | `engine/onboarding.mjs`, `harness.mjs` (`start`, `answer`, `finishOnboarding`) |
| **Departments** | Management, finance, tax and compliance (GST, TDS, filings prepared for a CA), marketing, content, sales, operations, sourcing (real people, vendors and suppliers, shortlisted with sources, contacted only on approval), support, people, legal, tech, data | `DEPARTMENTS` in `onboarding.mjs`; roles in `engine/catalog.json` (31 roles: 21 from the `/team` roster + 10 business roles) |
| **The founder's way** | Their values and "never" rules become house rules every desk reads first | `profileFrom()` |
| **Chain of command** | Founder ↔ Ishu ↔ IV-Manager ↔ desks. Desks' questions go up the same chain in one batch | `harness.mjs` (`plan`, `runTask`) |
| **Living brief** | After onboarding, every chat with Ishu is a conversation between equals: Ishu replies, discusses options when the founder is thinking aloud, starts work when asked, and files targets (with a metric and date), facts and decisions into the brief. When a gap matters (90-day target, best customer, pricing, channels, the founder's time, cash), Ishu asks one question, never two in a row. Every plan reads the brief. Brief tab: targets (met or dropped), decisions, what Ishu knows | `engine/brief.mjs`, `harness.mjs` (`say`, `recordBrief`, `addTarget`), `prompts.mjs` (`converse`) |
| **Model routing** | Free-first by default: the founder's own free accounts (Gemini, GLM Flash, OpenRouter, Groq), then IV-AI's shared pool, then Ollama. Paid models (Claude Haiku, Sonnet, Opus, Fable; GPT; Gemini Pro; Kimi; GLM; DeepSeek) run on the founder's own key or on wallet credits for a job they approved. The checker is never weaker than the work it checks. Media: Kokoro, Whisper, IndicTrans2, HyperFrames, Craft apps. Details and sources: `docs/MODELS.md` | `engine/models.mjs` |
| **Self-improvement** | IV-Kaizen runs the retrospective after every job on the best free model connected: retrains desks (versioned playbooks), adopts playbooks, proposes hires and departures from scorecards | `retro()` in `harness.mjs` |
| **Platform** | Many founders in one process; each founder's token opens only their office; their API keys stored encrypted (AES-256-GCM); operator admin routes | `platform.mjs`, `server.mjs`, `scripts/tenant.mjs` |
| **Billing** | ₹499 Base plan prepaid from the wallet every 30 days; paid models only on jobs the founder approves (hold the maximum, charge actual usage plus the 5% agentic fee, release the rest); founders' own keys bypass the wallet; new work stops when the wallet is empty | `engine/billing.mjs`, `engine/harness.mjs` (spendGate), `platform.mjs` |

"Antigravity" is Google's agent IDE, used by people writing code; agents on the platform reach Google's models through the Gemini API (Google AI Studio), which the routing table includes. The student can use Antigravity to work on this repo.

## The money (v2, Ishan 20 Nov 2026)

> ₹499 iv-ai monthly AI agentic team, a base plan that runs on the best 3 to 5 free AI models, so my cost is only the server. Premium for Claude, GPT or other LLMs: a founder tops up, say ₹500, and it is deducted on actuals after the founder approves each task he agrees to spend on, plus a 5% agentic fee.

**Per founder per month (built: `PLANS`, `estimateJob`, `chargeForCall`, `monthlyBill` in `engine/billing.mjs`):**

| Line | Who is paid | Amount |
|---|---|---|
| **Base plan** | IV-AI wallet, prepaid every 30 days | ₹499 (`OFFICE_PLAN_INR`). Ishu, the leadership desks, up to 15 desks, the living brief and the dashboard, on free models |
| Free models | Nobody | ₹0: the founder's own free accounts first, then IV-AI's shared pool (`docs/MODELS.md`) |
| **Paid models, per approved job** | IV-AI wallet credits | actual usage at the provider's price, converted at `OFFICE_USD_INR` |
| **Agentic fee** | IV-AI wallet | 5% of each paid job's actual usage |
| Founder's own keys (optional) | The provider, directly | whatever the founder uses; IV-AI adds nothing |
| GST on IV-AI's charges | Government, via IV-AI | only once IV-AI is GST-registered (CA decides) |

**How a paid job is charged:** Ishu plans the job, then shows Free (₹0) and each paid model the operator priced, with a likely and a maximum cost. Nothing paid runs until the founder picks one (or the job fits their auto-approve limit). The maximum is held from the wallet, each call is metered as it runs and charged with the fee, the job switches to free models if it reaches the maximum, and the unused hold returns when the job is delivered. A founder with ₹500 of credits who never approves a paid job spends only the ₹499 plan.

**What it earns** (from `foundersToCover`): 21 founders on the Base plan cover Ishan's ₹10,000 a month (₹10,000 ÷ ₹499 = 20.04), before any fee income. Fee income on paid jobs and the server share per founder (`serverShare`) are measured on IV-AI's own office first.

**Ishan's own office** (`ishu-ai`) is internal: not charged the plan. Ishan's ₹10,000 a month (proposal): the server ₹2,500 to ₹5,000, ₹2,500 kept for paid models on jobs he approves, the rest on domain, email, Razorpay setup and marketing tests. Raise marketing only from fee income. IV-AI's own team also works in nightly Claude Code shifts on Ishan's plan (`ops/ishu-ai-shift.md`), which costs the platform nothing.

**The wallet is closed-loop** (RBI closed-system PPI: credits usable only for IV-AI's own services; confirm with the CA): it pays the plan, paid model usage IV-AI buys on the founder's behalf for approved jobs, the fee and GST. It never pays third parties for the founder.

## Claude costs (for the operator's settings)

Anthropic's list prices as cached on 3 Nov 2026, per million tokens: Opus $4 in / $20 out, Sonnet $2 / $10, Haiku $0.10 / $0.50. Set them in `OFFICE_PRICE_*` from the live pricing page; the server refuses live Claude mode without them, so the budget breaker always works. Convert with `OFFICE_USD_INR` set to the day's rate. Measure the real cost per request on IV-AI's own office first (every model call is metered in the log) before promising founders anything.

## Rules the platform lives by

- **Founders own their accounts, keys and data.** They sign up and pay providers themselves; IV-AI stores keys encrypted and never shows them again.
- **Nothing leaves without a yes:** posting, sending, paying, filing, contacting people, paid media. Team changes after founding need the founder too, unless they choose "Let Ishu decide"; the founding blueprint always needs their yes.
- **No invented facts:** desks mark unknowns `[NEED: …]`; hooks flag unsourced numbers; IV-Check fails invented prices, tax rates, due dates, laws and people. Tax and legal work are drafts for the founder's CA or lawyer.
- **Customer builds use the `--public` catalog** (no names of Ishan's clients or shows).
- To check with a CA and a lawyer before taking money: the closed-loop wallet, GST registration and invoicing for IV-AI's fee, terms and refund policy for unused wallet credit, and privacy duties under India's Digital Personal Data Protection Act and its rules.

## Milestones

| # | Milestone | Owner | Done when |
|---|---|---|---|
| M0 | **Server up, IV-AI's own office live** (`SETUP-STUDENT.md`) | Student, Ishan | `iv-ai` serves HTTPS; `ishu-ai` seeded; Ishan approved the blueprint; his Claude key connected; one real job delivered and its cost read from the log |
| M1 | **Wallet top-ups with Razorpay** | Student | Orders API + webhook signature check credit the wallet; receipts; test mode end to end; then live after Razorpay KYC |
| M2 | **Founder sign-up** | Student | A sign-up page creates an office and shows the token once (today the operator creates offices); email or phone verification |
| M3 | **Real reach for desks** | Student + IV-Manager | Sourcing desk with web search (Claude's server tool, paid per search, behind the budget); Gmail drafts, Google Drive and WhatsApp Business behind approvals |
| M4 | **Media models run, not just routed** | Student | Kokoro voice and IndicTrans2 on the server; image and video through connected accounts, each behind approval |
| M5 | **First 10 founders** | Ishan + IV-AI's own team | 10 paying offices; cost per request and first-time QA pass rate measured; prices set from data |
| M6 | **Kaizen ratchet** | IV-Kaizen + student | Playbook versions scored against each other; a retraining that lowers first-time passes is rolled back |

## Decisions for Ishan

1. Base plan price: ₹499 as briefed, or ₹499 with a first month free for the first 21 founders?
2. IV-AI's shared free pool: which accounts back it (recommended: Google AI Studio plus Z.ai GLM Flash under IV-AI's name, after confirming commercial use)?
3. Which paid models to offer at launch (recommended: Claude Haiku, Sonnet and Opus, plus Kimi; Fable and GPT once real job costs are measured)?
4. Server: which provider and plan within ₹2,500 to ₹5,000 a month (an Indian region for latency and data residency)?
5. Entity and GST for IV-AI (a CA call; needed before Razorpay live and invoices).
