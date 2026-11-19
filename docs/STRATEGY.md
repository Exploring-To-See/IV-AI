# IV-AI: vision and strategy

Collected from Ishan's own answers and decisions (12 and 13 Oct 2026). When a later decision changes one of these, update this file.

## The vision (12 Oct)

A library of cheat codes, workflows, agentic skills, repos, MCPs, connectors and setup guides that Ishan's AI chats and agents use first, so they do his work with the best tools he has found. He feeds it links, prompts, references and lessons; AI finds, extracts and files them into buckets that keep growing; a master README always says what is there and how to use it; and it recommends dropping anything another entry outperforms.

### The ten design answers

| # | Question | Ishan's answer |
|---|---|---|
| 1 | Layout | Chat beside the library |
| 2 | Filing | AI shows a card per entry; Ishan confirms before it is saved |
| 3 | Reading links in full | Scheduled Claude run (chosen over Exa); plus a Read now button |
| 4 | What to keep | Summary plus the key files in full |
| 5 | Buckets | AI decides freely |
| 6 | Pruning | AI says so in chat; Ishan decides |
| 7 | Where the README lives | The Master Repo Claude Project |
| 8 | What the chat does | Answers "what do I have for X", builds agent briefs, edits by command, keeps history |
| 9 | Access | Ishan plus collaborators who can add |
| 10 | Entry fields | Install and setup commands, comparison with alternatives, repo health |

Then (13 Oct): move it to Claude Code as a repo, like his other projects, so Claude can access everything and do more.

## The product (13 Oct)

- **Name:** IV-AI.
- **Buyers:** Ishan first, then freelancers and agencies, developer teams, creators and marketers.
- **Forms:** Claude plugin plus MCP server, hosted web app, curated skill packs, done-for-you service, connectors for any AI marketplace.
- **Agents:** Librarian (files and finds), Scout (finds sources for gaps), Vetter (judges risk before install), Composer (picks the stack and writes the brief), Orchestrator (plans and runs missions), Benchmarker (measures the same brief through two stacks).
- **Licensing:** packs sold as links plus Ishan's notes, install steps and rankings. No third-party code copied into anything sold. The repo stays private (Remotion licence; some sources publish none).
- **Demo:** Unravel Vitamin C night cream, 30 s reel.
- **Deck:** one deck for buyers and investors (https://claude.ai/artifact/TZqCt8uvkJEoJjVt3iGUGh).

## 14 Oct

- One home: this repo plus Claude Code in the Master Repo project. Chats and the web app read from it; nothing important lives only in a chat.
- IV-AI must help produce Ishan's real work (see `productions/README.md`), and its quality is judged by the quality of what it ships and of IV-AI itself.

## 15 Oct: IV-AI's first job is IV-AI

Ishan, in his words: "The first job this IV-AI succeeds at is the successful implementation of IV-AI itself. If it can achieve the capabilities of helping normal people connect to a powerful mediator tool that excels with all the necessary AI agentic team to execute the task. This AI agentic team is built by a collection of skills, MCPs, agents, setups, playbooks, past work and a self-improving AI agentic team that continues to search, research, add and improve its skills based on improvements happening in the AI tech world."

What follows from it:
- **IV-AI is the mediator.** A person brings a task; IV-AI assembles the team (skills, MCP servers, agents, setups, playbooks, past work) and runs it.
- **It improves itself on a schedule,** at times when Ishan's Claude allowance would otherwise go unused (nightly, `ops/self-improve.md`): sync, scout the AI world, check its sources for updates, learn from past productions, fix one weakness, report.
- **Every source is tracked by category and origin:** buckets for what it is, `origin` for who brought it (Ishan, the Scout, or IV-AI itself).

## Sources used in the deck

- BCC Research, AI agents market $8.0B (2025) to $48.3B (2030), 43.3% CAGR: https://www.bccresearch.com/pressroom/ait/ai-agents-market-to-grow-433-annually
- MCP registries compared (mcpmarket.com about 38,000 server pages and 250,000 skill pages; the author runs a competing directory): https://dev.to/skillselion/mcp-registries-in-2026-compared-one-is-canonical-one-is-huge-and-almost-none-can-tell-you-what-147l

## 19 Nov: IV-AI Office, a product for businesses

Ishan, in his words: "Can we make a team of IV-AI agents with my icon? These agents behave like a team of agents that guide any business in their work. It can be as broad as capabilities of AI agents. Idea is to give business an AI native agentic office setup so they can see them work like in a office, chat, give and collect work … leverage harness engineering in it to make it best in the world … host this on a server and sell them as service. Or something like Mailflare system for them."

What follows from it (built as v0.1 in `apps/office/`, details in its `docs/PRODUCT.md`):
- **IV-AI Office** joins the forms in "The product (13 Oct)": a hosted web app and a self-hosted container, aimed at business owners rather than developers.
- **Ishu is the face:** the owner's clone runs the floor; the desks are IV-AI satellite bots (or Ishu clones). A customer's office can use the customer's own avatar.
- **Harness first:** quality comes from the harness in code (separate checker, hooks, scope limits, event log, approvals, budget), not from prompts.
- **Distribution like Mailflare:** one office per container, self-host or our hosted Office Cloud. Prices and the licence model are open decisions for Ishan, to be set after measuring cost per request on live runs.
- **The team is built, not fixed (same day, Ishan):** "Rather than creating agents upfront, how about Ishu the boss using the IV-AI repo and stored data/skill/agents/workflows prepares the team and agents for the business as per their need? And it keeps evolving and getting better like a real company does." So the IV-AI library becomes the product's talent pool: Ishu designs each business's team from it and improves the company after every job (v0.2). Customer builds use a `--public` catalog that keeps the methods and drops the names of Ishan's clients and productions.

## 19 Nov (later): the IV-AI platform and its money

Ishan: Ishu acts as AI CEO, onboards any Indian business (digital or physical, goods or services) by questionnaire rather than assumption, plans the team on Opus at high effort, puts a manager with harness-engineering skills over sub-agents built from the repo, assigns each agent the right model from free to premium, and keeps a self-improving team on the best free model. It runs on his own server, `iv-ai`. Founders pay for their own AI; IV-AI charges the server at cost plus a 5% hosting fee through a top-up wallet. The first office is his own ISHU AI Agentic Team, at ₹10k a month.

Decided from the facts (19 Nov):
- Founders' AI runs on **their own Claude API accounts**, not Claude Pro: consumer subscriptions are not allowed in third-party products (2026). The ₹2,500 minimum is an API budget.
- The **wallet is closed-loop** (pays only IV-AI's server share and fee), which keeps it outside RBI's PPI authorisation; confirm with a CA.
- At 5% alone, covering ₹10,000 a month needs roughly 40 to 80 founders depending on their spend; a monthly minimum fee or a setup fee are the levers (Ishan decides; see `apps/office/docs/PLATFORM.md`).
