---
name: system-design-ladder
description: System design taught as a ladder - start with one server and add each component only when a specific bottleneck forces it (load balancer, cache, read replicas, sharding, object storage, CDN, queue and workers, redundancy, observability), with the cost each one brings. Use when designing or reviewing the architecture of an app (Sprint Society, tournament platforms, client builds), scoping infrastructure in a proposal, preparing for a system design interview, or when someone proposes Kafka, Kubernetes, microservices or extra databases.
---

# System design ladder

From RickTheEngineer's "System design 101" (instagram.com/reel/DdrHAI1MrFb, 2026-09-24): nobody designs a system with nine components. You start with one server, and every new piece is added because something broke. The skill is the question: **"What problem forced us to add this?"**

## The ladder (add a rung only when its problem is real)

| # | The problem you can measure | The smallest fix | What it costs you |
|---|---|---|---|
| 0 | — | One backend, one database, one machine. Fine for the first thousands of users | — |
| 1 | One server can't keep up (CPU, latency under load) | Run several app servers behind a **load balancer** (health checks, stateless servers) | Sessions and uploads must not live on one box |
| 2 | Every server hammers the same database with the same reads | A **cache** (Redis) for hot reads: serve a profile requested 10,000 times from memory | Caches go stale: pick TTLs and invalidation on write |
| 3 | Reads keep growing | **Read replicas**: the primary takes writes, replicas take reads | Replica lag: read-your-own-writes needs the primary |
| 4 | One database can't hold it all | **Shard** (partition) by a key, e.g. user id range | Cross-shard queries and joins get hard; rebalancing hurts |
| 5 | Photos and videos bloat the database | **Object storage** (S3, R2, Supabase Storage) with only the URL in the DB | Signed URLs, lifecycle rules |
| 6 | Users far away wait | A **CDN** in front of files (and cacheable pages) | Cache invalidation on change |
| 7 | Users wait on slow work (thumbnails, transcoding, notifications, analytics) | A **queue** plus background **workers**; the request returns fast | Messages can be delivered twice: make jobs idempotent |
| 8 | A server, database or region fails | **Redundancy**: multiple servers, replicated data, health checks, retries with backoff, failover | More moving parts; test the failover |
| 9 | You can't see what's breaking | **Observability**: logs (what happened), metrics (how it behaves), traces (one request across services) | Cost and noise: alert on symptoms users feel |

The goal is not that nothing fails. It is that a failure in one part doesn't take down everything.

## How to use it

1. **Name the bottleneck with a number** (p95 latency, DB CPU, queue depth, error rate) before proposing a component. No number, no new rung.
2. Add the **smallest** component that removes that bottleneck; write one line in the ADR (`documentation-and-adrs`): problem → fix → cost accepted.
3. Re-measure. Repeat as the system grows.
4. In reviews, challenge any component without a forcing problem: "What problem forced us to add this?"

## Anti-patterns

- Kafka, Kubernetes, microservices and ten databases before a real problem (microservices add network failures to every call).
- Caching before indexing: fix the query and indexes first.
- Sharding before replicas and caching are exhausted.
- Queues without idempotent consumers; retries without backoff and jitter.

## Defaults for Ishan's stack (Supabase + Vercel)

Rungs 0–2 and 5–6 come almost free: Supabase Postgres (add indexes and RLS first), Vercel's edge CDN, Supabase Storage for media, Supabase Realtime for live scores. Reach for a queue (rung 7) when uploads or notifications slow requests, e.g. a Supabase queue or a cron worker. Replicas and sharding are rarely needed below six figures of active users.
