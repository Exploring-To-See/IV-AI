# Setting up the iv-ai server (for the student engineer)

Goal: milestone M0 in `PLATFORM.md`. The IV-AI platform runs on Ishan's server, IV-AI's own office (`ishu-ai`) is live with Ishan's Claude API key, and one real job has been delivered and costed. About a day of work.

You need: a Linux VPS (Ubuntu 24.04 LTS, 2 vCPU and 4 GB RAM or more; more RAM if you later run Ollama), a domain or subdomain (e.g. `office.<ishan's domain>`), and SSH access. Nothing here costs money except the server and Ishan's Claude API credits.

## 1. Prepare the server

```bash
sudo apt update && sudo apt -y upgrade
sudo apt -y install git ufw
# Node 22 LTS from NodeSource
curl -fsSL https://deb.nodesource.com/setup_22.x -o /tmp/nodesource.sh   # read it before running
sudo bash /tmp/nodesource.sh && sudo apt -y install nodejs
node --version   # v22.x
# Caddy for HTTPS (automatic certificates): follow https://caddyserver.com/docs/install for Ubuntu
sudo ufw allow OpenSSH && sudo ufw allow 80 && sudo ufw allow 443 && sudo ufw enable
sudo adduser --system --group --home /srv/ivai ivai
```

## 2. Get the code

The IV-AI repo is private. Ishan adds you as a collaborator on GitHub (or creates a read-only deploy key for the server).

```bash
sudo -u ivai git clone https://github.com/Exploring-To-See/IV-AI.git /srv/ivai/IV-AI
cd /srv/ivai/IV-AI/apps/office
sudo -u ivai npm ci --omit=dev --ignore-scripts
sudo -u ivai ./init.sh       # must end with INIT OK (static check + 31 tests) (dev dependencies not needed: tests use node:test)
```

## 3. Settings

Create `/srv/ivai/office.env` (owner `ivai`, mode 600). Never commit it.

```bash
PORT=8787
DATA_DIR=/srv/ivai/data
# Claude prices, $ per million tokens, from Anthropic's pricing page (the server refuses live Claude without them)
OFFICE_PLAN_INR=499        # the Base plan
OFFICE_USD_INR=            # today's rate, for rupee metering of paid jobs
# IV-AI's shared free pool (Base plan): any OpenAI-compatible endpoint with free capacity
OFFICE_POOL_URL=
OFFICE_POOL_KEY=
OFFICE_POOL_MODEL=
# Model names for founders' own free accounts (see docs/MODELS.md)
OFFICE_MODEL_GOOGLE_AI_STUDIO=
OFFICE_MODEL_ZAI=
OFFICE_MODEL_OPENROUTER=
# Paid models on wallet credits: IV-AI's account key plus its price ($ per M tokens), e.g.
OFFICE_CREDIT_ANTHROPIC_KEY=
OFFICE_PRICE_SONNET_IN=
OFFICE_PRICE_SONNET_OUT=
# (all the keys and prices are listed in .env.example)
# Billing
OFFICE_SERVER_COST_INR=    # what the server costs per month (operator view)
OFFICE_FEE_RATE=0.05
OFFICE_GST_RATE=0          # set only after IV-AI is GST-registered (CA)
```

`DATA_DIR` will hold `master-key` (encrypts founders' API keys) and `admin-token`. **Back up `master-key` somewhere safe and private**: without it, stored keys cannot be read.

## 4. Seed IV-AI's own office (server stopped)

Ishan first confirms the `_confirm` items in `productions/ishu-ai/onboarding-answers.json`, then:

```bash
cd /srv/ivai/IV-AI/apps/office
sudo -u ivai env DATA_DIR=/srv/ivai/data node scripts/build-catalog.mjs   # refresh the talent pool from the repo
sudo -u ivai env DATA_DIR=/srv/ivai/data node scripts/tenant.mjs seed-ishu
```

It prints Ishan's owner token **once**. Send it to him privately (not in a group chat).

## 5. Run it as a service

`/etc/systemd/system/ivai.service`:

```ini
[Unit]
Description=IV-AI platform
After=network.target

[Service]
User=ivai
WorkingDirectory=/srv/ivai/IV-AI/apps/office
EnvironmentFile=/srv/ivai/office.env
ExecStart=/usr/bin/node server.mjs
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now ivai
journalctl -u ivai -f
```

Caddy (`/etc/caddy/Caddyfile`), then `sudo systemctl reload caddy`:

```
office.example.com {
  reverse_proxy 127.0.0.1:8787
}
```

## 6. Ishan's first session (on his phone or laptop)

1. Open `https://office.<domain>`, paste the owner token.
2. **Approvals:** read Ishu's blueprint, approve it (or reject and say what to change).
3. **Office → Connections:** sign up at console.anthropic.com, add credits, create an API key, paste it. The chip turns to "Live · Claude connected".
4. **Chat:** give the first job (e.g. "Write the founder onboarding page and open pricing"). Watch the floor. When it is delivered, read the cost in **Log** (tokens and dollars per call).

## 7. Operating it

| Task | How |
|---|---|
| New founder | `node scripts/tenant.mjs create "<business>"` (server stopped), or `POST /api/admin/tenants` with the admin token while it runs |
| See all offices, wallets, fees | `GET /api/admin/tenants` with `Authorization: Bearer <admin token>` |
| Record a payment made by UPI or bank | `node scripts/tenant.mjs credit <office> <inr> "<UTR reference>"` (server stopped) |
| Backups | Nightly copy of `DATA_DIR` (it is small): every office is its `events.jsonl` |
| Update | `git pull && npm ci --omit=dev --ignore-scripts && npm test && sudo systemctl restart ivai`; logs replay and interrupted work resumes |
| Health | `curl https://office.<domain>/api/health` |

## 8. Next milestones for you

M1 Razorpay top-ups (Orders API, webhook signature verification, receipts) → M2 founder sign-up → M3 web search and connectors for desks. Specs and "done when" tests are in `PLATFORM.md`. Use the `harness-creator` skill (dev-kit) to keep this repo agent-friendly, and keep `npm test` green on every change.
