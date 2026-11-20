# Models: what the team runs on, and what founders can pay for

Researched 20 Nov 2026. Free tiers, model names and prices change every few weeks and many sources disagree, so the code holds **no model versions and no prices**: Claude families resolve at runtime, other models come from `OFFICE_MODEL_<ID>`, and prices come from `OFFICE_PRICE_<KEY>`. Check each provider's own page before launch and whenever a shift or the nightly scout notices a change. The routing lives in `engine/models.mjs`.

## How a job picks its model

1. **Base plan (₹499 a month): free models only.** Order: the founder's own free accounts (Google AI Studio, Z.ai, OpenRouter, Groq), then IV-AI's shared free pool, then a local open model (Ollama) if the server runs one. A founder who connects their own free keys gets more capacity, and IV-AI's cost stays at the server.
2. **Paid models, job by job.** When a job could run better on a paid model and the wallet has credits, Ishu shows the options with a likely and a maximum cost. The founder picks one or stays free. The maximum is held, actual usage plus the 5% agentic fee is charged, and the rest comes back. An auto-approve limit (₹ per job, on a chosen model) and a "free models only" switch are in Office settings.
3. **Own keys.** A founder's own Claude, OpenAI, Kimi or DeepSeek key is used directly and paid to that provider; IV-AI charges nothing on it.
4. The checker (IV-Check) is never weaker than the strongest model that made the work.

## Free options (Base plan)

| Option | What the sources say | Caveat |
|---|---|---|
| **Google AI Studio (Gemini, free tier)** | A free tier exists for selected models; limits are per project and are shown in AI Studio, not in the public docs ([Google rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)). Pro previews are not on the free tier ([forum](https://discuss.ai.google.dev/t/rate-limits-error/168810)). | Free-tier inputs may be used to improve Google's products; no sensitive data. |
| **Z.ai GLM Flash** | GLM-4.7-Flash, GLM-4.5-Flash and GLM-4.6V-Flash are free on the API, rate-limited; the newer GLM-5.3-Flash is open-weight (MIT) but paid ([Powerdrill](https://powerdrill.ai/blog/glm-5-3-flash), [Puter](https://developer.puter.com/tutorials/zai-glm-api-pricing/), [freellmapi](https://freellmapi.co/free-glm-api)). | One source reports a non-commercial carve-out for some Flash models: confirm commercial use before launch. |
| **OpenRouter `:free` models** | 20 requests a minute; 50 a day, or 1,000 a day once an account has ever bought 10 credits ([OpenRouter help](https://openrouter.zendesk.com/hc/en-us/articles/39501163636379), [Developers Digest](https://www.developersdigest.tech/rate-limits/openrouter)). | Free variants come and go; data terms are set by each upstream host. |
| **Groq (free tier)** | Fast open models; sources disagree on the current list and limits after mid-2026 deprecations ([wetheflywheel](https://wetheflywheel.com/en/ai-model-access/free-llm-api-tiers-2026/), [ianlpaterson](https://ianlpaterson.com/blog/free-llm-api-2026/)). | Check Groq's own rate-limit page. |
| **IV-AI shared pool** | Whatever free capacity IV-AI holds (`OFFICE_POOL_URL/KEY/MODEL`), shared fairly across founders. | Fair use; the founder's own free accounts come first. |
| **Ollama (self-hosted)** | Any open-weight model the server can run (`OFFICE_MODEL_OLLAMA`). Ollama Cloud also offers free, capped access to open models ([Developers Digest](https://www.developersdigest.tech/models/free-api), [wotai](https://wotai.co/blog/best-free-llm-apis), free-API roundups). | Needs server RAM or GPU; the student server plan does not assume it. |

Not used: **Cerebras** ended its no-card free tier on 21 Jul 2026 ([benchlm](https://benchlm.ai/md/free-tier/cerebras.md), [Apidog](https://apidog.com/blog/cerebras-api-free-tier/)). **Kimi and DeepSeek** have no free API tier (prepaid) ([Developers Digest](https://www.developersdigest.tech/models/free-api), [wotai](https://wotai.co/blog/best-free-llm-apis), free-API roundups). **Google Antigravity** is a free coding app (IDE) with a temporary preview quota, not an API a server can call ([Antigravity plan changes](https://www.antigravity.google/blog/changes-to-antigravity-plans), [The Register](https://www.theregister.com/2026/03/12/users_protest_as_google_antigravity/)): useful to Ishan's engineer for building the platform, not for running founders' teams.

## Paid options (wallet credits per approved job, or the founder's own key)

| Option | Good for | What the sources say |
|---|---|---|
| **Kimi (Moonshot)** | Frontier-class work at a fraction of premium prices; agentic work and code | Kimi K3.1 Pro announced 23 Oct 2026, open weights under a modified MIT licence ([Morph](https://www.morphllm.com/kimi-k3-1), [CloudZero](https://www.cloudzero.com/blog/kimi-api-pricing/)). Moonshot's terms may train on data unless agreed in writing. |
| **GLM (Z.ai, paid)** | Cheap, capable writing, planning and code; MIT open models | GLM-5.3 flagship and GLM-5.3-Flash (Aug 2026) ([Second Talent](https://www.secondtalent.com/resources/every-glm-ai-model-explained-compared/), [Powerdrill](https://powerdrill.ai/blog/glm-5-3-flash)). |
| **DeepSeek** | Lowest-cost reasoning and code | Prepaid API; one source notes its privacy policy says inputs may train its models ([Developers Digest](https://www.developersdigest.tech/models/free-api), [wotai](https://wotai.co/blog/best-free-llm-apis), free-API roundups). |
| **Claude Haiku / Sonnet / Opus** | Haiku: fast routine work. Sonnet: most business writing, planning and code. Opus: strategy and the hardest work, what Ishu uses when the founder approves | Founders' own API key, or IV-AI credits. Consumer Claude plans (Pro, Max) can't power third-party services ([GIGAZINE](https://gigazine.net/gsc_news/en/20260220-anthropic-third-party-block/), [WinBuzzer](https://winbuzzer.com/2026/02/19/anthropic-bans-claude-subscription-oauth-in-third-party-apps-xcxwbn/)). |
| **Claude Fable** | Anthropic's most capable model, for the hardest and longest jobs, when the founder accepts the cost | Highest price key (`OFFICE_PRICE_FABLE`); offered only when the operator sets its price. |
| **OpenAI GPT (flagship)** | An alternative frontier choice | Sources disagree on current names and prices; read the official table ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), [CloudZero](https://www.cloudzero.com/blog/openai-api-pricing/), [Puter](https://developer.puter.com/tutorials/openai-api-pricing/)). |
| **Gemini Pro (paid tier)** | Very long documents; the paid tier keeps data out of training | Google Cloud billing on the founder's or IV-AI's project ([Google pricing](https://ai.google.dev/gemini-api/docs/pricing)). |

## What the founder sees

The spend card in Approvals lists Free models (₹0) and each paid model the operator priced, sorted cheapest first, with its benefit line, likely cost and maximum. Office → "What each model is good for" shows the same benefits and data notes for every model.

## Operator settings (server `.env`)

`OFFICE_POOL_URL`, `OFFICE_POOL_KEY`, `OFFICE_POOL_MODEL` (the shared free pool) · `OFFICE_MODEL_<ID>` (model name per provider, e.g. `OFFICE_MODEL_ZAI`) · `OFFICE_CREDIT_<ID>_KEY` (IV-AI's paid accounts for wallet-billed jobs, e.g. `OFFICE_CREDIT_ANTHROPIC_KEY`) · `OFFICE_PRICE_<KEY>_IN` and `_OUT`, dollars per million tokens (HAIKU, SONNET, OPUS, FABLE, GPT, KIMI, GLM, DEEPSEEK, GEMINI_PRO) · `OFFICE_USD_INR` · `OFFICE_PLAN_INR` (default 499). A paid model without a price is never offered.
