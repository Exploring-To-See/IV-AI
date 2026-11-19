# Deploying IV-AI Office

The hosting model is Mailflare's (hieunc229/mailflare, AGPL-3.0; pattern only, no code): **one office per deployment**, self-hosted as a single Docker container, plus a paid hosted cloud that runs many of those containers. One office per container keeps every customer's data, key and budget separate by construction.

## 1. Self-host with Docker (any server)

```powershell
cd apps/office
Copy-Item .env.example .env      # add ANTHROPIC_API_KEY, or leave it empty for the demo engine
docker compose up -d --build
docker compose logs office       # prints the owner token on first start
```

Open `http://<server>:8787`, paste the owner token. Data lives in the `office-data` volume (`/data/events.jsonl` is the whole office; `/data/owner-token` the login).

- **HTTPS:** put Caddy or nginx in front. Caddy: a `Caddyfile` with `office.example.com { reverse_proxy localhost:8787 }`. Server-sent events need no extra settings in Caddy; in nginx turn off proxy buffering for `/api/events`.
- **Backups:** copy `events.jsonl`. Replaying it rebuilds everything.
- **Upgrades:** `git pull` then `docker compose up -d --build`; the log is replayed on start and interrupted work resumes.
- **Status:** the Dockerfile and compose file have not been built yet (the build session had no Docker daemon). The exact files they copy were installed with `npm ci --omit=dev` and run end to end.

## 2. Office Cloud (we host it)

```
            sign-up + billing (control plane)
                       │ creates
          ┌────────────┼─────────────┐
     office-a       office-b       office-c      one container each, own volume,
   (container)    (container)    (container)     own owner token, own budget
          └──── reverse proxy: <name>.office.<domain> ────┘
```

| Part | Plan |
|---|---|
| Provisioning | A small control-plane service that, on sign-up, starts a container from the same image with `DATA_DIR` on its own volume, `OFFICE_TOKEN` generated, `OFFICE_BUDGET_USD` from the plan |
| Routing | Wildcard subdomain to a reverse proxy that maps `<name>` to the container |
| AI keys | Either the customer's own key (saved as that container's secret) or a platform key with per-office metering from the `usage` events |
| Billing | Razorpay (India) and Stripe (abroad); invoice the platform fee plus metered usage |
| Backups | Nightly copy of each `events.jsonl` to object storage |
| Limits | The built-in budget breaker per office; a per-IP rate limit on writes (30 a minute) is already in the server |

Hosts that run one container per customer simply: Fly.io Machines, Railway, Render, or a VPS with Docker and Caddy. Pick on price once the cost per office is measured.

## 3. Cloudflare edition (phase 5, design only)

Mailflare deploys to Cloudflare Workers with D1, R2 and Queues. The equivalent for IV-AI Office:

| Piece | Cloudflare |
|---|---|
| One office | One Durable Object (single-threaded, holds the run loop and the SSE connections) |
| Event log | Durable Object storage, or D1 with one row per event |
| Deliverables | R2 |
| Long model calls | The Durable Object's alarms to resume work, since a Worker request has time limits |
| UI | Static assets on Workers |

The engine is already isomorphic (no Node imports in `engine/`), and the store and provider are injected, so this edition needs a new store and a fetch-based provider, not a rewrite.

## The catalog in every build

`engine/catalog.json` is the talent pool Ishu hires from, built from this repo's kits and library. Rebuild it whenever the kits or library change, and **always with `--public` for anything that leaves the private repo** (a customer image, the Office Cloud): the private build includes library workflows that name Ishan's own clients and productions.

```powershell
node apps/office/scripts/build-catalog.mjs            # private build (Ishan's own office, the private demo)
node apps/office/scripts/build-catalog.mjs --public   # customer builds: roles and skills only
```

## Security checklist before selling

- [x] Owner token required for every API route; constant-time comparison
- [x] Request body capped at 64 KB; per-IP write limit
- [x] Content Security Policy, `nosniff`, `no-referrer`, no framing
- [x] Model output rendered through an escaping Markdown renderer (no raw HTML)
- [x] The Claude provider source is never served to the browser
- [ ] Multiple users per office with roles (owner, staff, read-only client)
- [ ] Token rotation and expiry
- [ ] Audit export of approvals
- [ ] Customer images built with `build-catalog.mjs --public`
- [ ] A security review (`/security-review`) of the server before the first paying customer
