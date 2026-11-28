# FLEXON architecture

Two diagrams, because one would hold more than nine boxes. The first is what runs in the browser. The second is what stands behind the Supabase adapter once it is written. The blue box in each is the seam the rest depends on.

## 1. In the browser

```mermaid
flowchart LR
    nginx["nginx on the VPS<br/>static export, routes.conf,<br/>security-headers.conf"]
    sw["Service worker<br/>sw.js: precache,<br/>offline shells"]
    views["Views<br/>app/ routes and<br/>src/features screens"]
    hooks["Hooks<br/>useApiQuery, useApiMutation,<br/>useRallyQueue, useSession"]
    client["ApiClient<br/>apiSpec + Zod contract<br/>Result&lt;T&gt; for every method"]
    realtime["Realtime<br/>api.realtime.subscribe(channel)"]
    mock["Mock adapter<br/>in-memory store, ticker,<br/>BroadcastChannel between tabs"]
    supa["Supabase adapter<br/>stub today: not_implemented"]
    storage["Storage<br/>IndexedDB on the web,<br/>AsyncStorage on native"]

    nginx -->|"HTML, JS, CSS, fonts"| sw
    sw -->|"cached shell when offline"| views
    views -->|"only through hooks"| hooks
    hooks -->|"typed calls"| client
    client -->|"EXPO_PUBLIC_API_ADAPTER=mock"| mock
    client -->|"EXPO_PUBLIC_API_ADAPTER=supabase"| supa
    client --- realtime
    realtime -->|"typed events patch the cache"| hooks
    hooks -->|"session, rally queue"| storage
    mock -->|"snapshots"| storage
    supa -->|"auth session"| storage

    classDef focal fill:#1F4FD1,stroke:#1F4FD1,color:#FFFFFF
    class client focal
```

**Reading guide.** Read left to right. nginx serves the static export with the same URL rules as `scripts/serve-dist.mjs`, and the service worker keeps a copy of every page, so a view reopens with no signal. Views never touch an adapter, the seed or an engine. They call the three generic hooks, which call `ApiClient`. `ApiClient` is the blue seam: one list of methods (`apiSpec` in `src/api/client.ts`) with Zod input and output schemas and a closed set of error codes, and every method resolves to `Result<T>`. The adapter behind it is picked when the bundle is built. Realtime belongs to the client (`api.realtime`): its typed channel events patch scores and unread counts into the query cache, and make other queries refetch. Storage keeps the session, the referee's offline rally queue and the mock's snapshots. Swapping mock for Supabase changes only the right-hand side.

## 2. Behind the Supabase adapter

```mermaid
flowchart LR
    supa["Supabase adapter<br/>src/api/supabase"]
    auth["Supabase Auth<br/>phone and email codes,<br/>sessions, role claim"]
    rest["PostgREST and RPCs<br/>reads under RLS,<br/>security definer writes"]
    edge["Edge Functions<br/>submit-score, confirm-result,<br/>create-order, razorpay-webhook"]
    db["Postgres<br/>docs/supabase-schema.sql,<br/>match_events, audit_log"]
    rt["Supabase Realtime<br/>private channels,<br/>select by topic"]
    bucket["Storage buckets<br/>tournament-media,<br/>squad-photos, entry-photos"]
    razorpay["Razorpay<br/>orders, Checkout,<br/>refunds"]
    messages["Message providers<br/>WhatsApp, SMS (DLT), email"]

    supa -->|"login"| auth
    supa -->|"reads, RPCs"| rest
    supa -->|"functions.invoke"| edge
    supa -->|"listen only"| rt
    rest --> db
    edge -->|"service role, src/lib engines"| db
    edge -->|"media-upload"| bucket
    edge -->|"create order, refund"| razorpay
    razorpay -.->|"webhook: source of truth"| edge
    edge -->|"outbox sender"| messages
    auth -->|"OTP"| messages
    db -.->|"triggers send events"| rt

    classDef focal fill:#1F4FD1,stroke:#1F4FD1,color:#FFFFFF
    class edge focal
```

**Reading guide.** The adapter reaches Supabase in four ways: Auth for logins, PostgREST for reads and RPCs, Edge Functions for anything that needs a secret, a provider or rules maths, and Realtime, where it only listens. The blue box, the Edge Functions, is where the trust sits. They hold the Razorpay, WhatsApp, SMS and email secrets. They run the same pure engines from `src/lib` (scoring, standings, draw, schedule, lineup window, money), so the score is never worked out twice in two ways. They are the only writers of match events and payments. Razorpay's webhook (dashed, because Razorpay calls in) is the only place an entry becomes paid. Database triggers and the functions send realtime events, and clients never send (SEC-05). The referee's court PIN login is an Edge Function too (`referee-login`). The YouTube embed is not drawn: the browser loads it directly from `youtube-nocookie.com`, beside the score.
