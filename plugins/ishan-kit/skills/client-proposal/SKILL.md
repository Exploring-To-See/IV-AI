---
name: client-proposal
description: Writes Ishan's (Kendu Entertainment) client proposals for web app, website and platform builds in the Flexon format - scope, technical approach and commercials in one document, 45-day delivery, payment in 4 stages of 25%, support limited to a walkthrough and bug fixes in the delivered scope, any modification billed as new work. Use when pitching or quoting a client build, writing a scope of work, SOW, quote or commercial proposal, or answering "how much and how long" for a client.
---

# Client proposal (Flexon format)

Model: *Flexon Sports Hub — Scope, Technical Approach & Commercial Proposal* (Claude Doc, 2026-09-30, https://claude.ai/artifact/31RHLngP15dkCxJpQnmhju). Also used for HouseView. Write it as a Claude Doc (or the doc type the user names) so the client can comment.

## House terms (defaults; change only when Ishan says so)

- **Delivery: 45 days** from project start, live on accounts the client owns.
- **Payment: 4 stages of 25%.** Tie each stage to a visible milestone:
  1. 25% project start and requirement freeze
  2. 25% first apps on staging
  3. 25% remaining apps, payments and integrations on staging
  4. 25% launch, live test, walkthrough and handover
  (Flexon itself was billed 40/30/20/10 on ₹1,00,000. Use 25% ×4 unless Ishan asks for that split.)
- **Support:** a walkthrough session plus bug fixes in the delivered scope. **Any modification or new feature after sign-off is new work, quoted separately.**
- **Ownership:** code, designs and data belong to the client once the final payment is made. Hosting, database, domain, payment gateway and code accounts are opened in the client's name with developer access.
- **Third-party fees** are paid by the client directly at actual cost and are listed in their own table.
- **Prototype first.** Where possible, a clickable prototype exists before signing, so design approval happens in week 1.

## Sequence (Travel and MICE sequence)

proposal → PRD and discovery questions → mobile design approval → build. Do not start building before the mobile design is approved. Questions to the client are multiple choice with a proposed answer.

## Document structure

Use this order and these headings (number them):

0. **Title** "<Project> — Scope, Technical Approach & Commercial Proposal", date, author.
   **Why Kendu Entertainment** — one line on what Kendu specialises in, then 4 bullets: prototype before signing, everything in the brief plus extras for ₹X, built for the real-world conditions of this client, live in 45 days on accounts they own.
1. **Project overview** — one paragraph; a table of the apps/surfaces (App | Who uses it | Logs in with).
2. **At a glance: the brief and this proposal** — table Area | The brief | This proposal. Show where the proposal goes further.
3. **Scope boundary** — Included / Excluded bullet lists. Excluded always lists native apps (unless in scope), out-of-scope features the owner confirmed, and third-party fees.
4.–N. **One section per app or module**, written as what the user sees and can do (tabs, flows, states). Plain words, no jargon.
- **Roles and permissions** — Role | Can do | Cannot do.
- **Technical stack** — Layer | Technology | Purpose. Default stack: Next.js + React + TypeScript, Tailwind, PWA with service worker, Supabase (Postgres, Auth with RLS, Realtime), Razorpay, Vercel, GitHub in the client's account.
- **Deployment, security and quality** — ownership, addresses, security, audit trail, backups, testing (automated layout checks at 360/390/430 px and desktop, plus a real-world test day), handover. End with: "After launch: we fix bugs in the delivered scope. Any modification or new feature after sign-off is treated as new work."
- **Future native app** (if relevant) — not in scope, API built so it can be reused, quoted separately.
- **Development timeline** — start date, launch date (start + 45 days), what week 1 is spent on, the final-week live test.
- **Development cost** — total, then Part | What it covers | Fee (core vs additions).
- **Third-party and recurring costs** — Service | Price | Billing | Notes, with "approximate published prices as of <month year>; check at sign-up".
- **Payment milestones** — Milestone | Share | Amount (4 × 25%).
- **Assumptions, changes and terms** — phase scope, client provides rules/content, design follows the approved prototype, client opens third-party accounts (KYC, WhatsApp verification, SMS DLT), one production deployment, timeline assumes on-time approvals, changes = new work, ownership on final payment, confidentiality, third-party fees.
- **Items to confirm** — Item | Proposed answer. Frame them as settings, "decisions, not rework".
- **Acceptance** — one paragraph, then a signature table (Name | Signature | Date) for both sides.

## Style

- Indian number format (₹1,00,000). Currency always ₹ unless the client is abroad.
- Short sentences, active voice, no hype, no "leverage", no em-dash chains.
- Every price and fee in a table. Every promise testable.
- Never invent third-party prices: check the provider's page or mark "approximate, check at sign-up".

A fill-in skeleton is in `templates/proposal-skeleton.md`.
