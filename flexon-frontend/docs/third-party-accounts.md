# Third-party accounts Flexon must open and own

Proposal §14: "All accounts in Flexon's name". Proposal §20: "Flexon opens third-party accounts and KYC". Every account below belongs to Flexon Ventures, on a Flexon email address that more than one person at Flexon can reach. The engineer is invited as a member or developer and never holds the only login. Costs are given **only as the proposal states them in §18** ("Paid by Flexon (approx., Sept 2026)"). Where §18 is silent, this file says so and gives no figure.

Environment variable names marked *proposed* are suggestions from `README.md`. Today the code reads only `EXPO_PUBLIC_API_ADAPTER`, `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`.

## Summary

| # | Account | Needed for | Cost (proposal §18) | Feeds |
|---|---|---|---|---|
| 1 | Domain registrar | The one domain of the web app (L-01) | "Registrar price, yearly" | DNS, nginx `server_name`, certificates, Supabase Auth URLs, email sending domain |
| 2 | Hostinger VPS | Serving the static export with nginx (L-03) | Not in §18 (it lists "Supabase, Vercel: plan based, monthly"; L-03 and C-01 replaced Vercel with a Hostinger VPS) | SSH deploy user, nginx, Let's Encrypt |
| 3 | GitHub | The code, in Flexon's account (§13); CI | Not in §18 | Repository, CI secrets, deploy key |
| 4 | Supabase | Database with RLS, Auth, Realtime, Storage, Edge Functions (L-06, §13) | "Plan based, monthly" | `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_KEY`, Edge Function secrets, the CSP placeholder |
| 5 | Razorpay | Entry and team fees, GST invoices, refunds (L-14) | "2% + GST per payment" | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (proposed), `settings.payments` |
| 6 | Email sending | Organiser and player login codes; receipts, invoices, confirmations | "Email codes: Free tier" | Supabase Auth SMTP settings; `EMAIL_API_KEY`, `EMAIL_FROM` (proposed) |
| 7 | WhatsApp Business API provider, with Meta business verification | Player and owner login codes; receipts, invites, court PINs (C-22) | "WhatsApp codes: About ₹0.12 each; Meta verification" | Supabase Auth phone provider or Send SMS hook; `WHATSAPP_*` (proposed); `settings.login_codes` |
| 8 | SMS provider, with DLT registration | Player login codes by SMS (off by default, C-21) | "SMS codes: ₹0.15 to ₹0.25 each; DLT registration" | Supabase Auth phone provider or Send SMS hook; `SMS_*` (proposed) |
| 9 | YouTube channel with live streaming | One live stream per court beside the score (C-38) | "YouTube live: Free; venue kit at cost" | `courts.stream_url` (Setup, Streams); CSP `frame-src` |
| 10 | Google Fonts | Big Shoulders Display and Instrument Sans (L-02) | No account | Nothing at run time: the fonts are bundled |
| 11 | Let's Encrypt | HTTPS certificates | Not in §18 (Let's Encrypt charges nothing) | nginx `ssl_certificate` |
| 12 | Web push keys (VAPID) | Browser notifications for follows (proposal §4, §13) | No account | `EXPO_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (proposed) |

Later, not now: Apple Developer and Google Play Console accounts, for the iOS and Android builds that L-02 expects after Phase 1 (proposal §15 excludes native builds from this work).

Not needed: DUPR (no integration, L-08), any map or analytics service (none in the code), any QR service (the QR code is drawn on the device by the `toqr` package), and WhatsApp share links (`wa.me` links open the person's own WhatsApp and need no account).

## 1. Domain registrar

- **Why.** FLEXON is one web app on one domain, with one login surface and one install (L-01). The proposal names `/admin` and `/owner` "on one domain" (§14).
- **Set up.** Register the domain in Flexon's name, turn on auto-renew and registrar lock, and add a second admin contact at Flexon. Records:
  - A (and AAAA) for the root and `www`, pointing to the VPS.
  - For the email sender (6): the SPF, DKIM and DMARC records the email provider gives.
  - Any TXT records Meta (7) or Razorpay (5) ask for to verify the domain.
- **Owner.** Flexon. The engineer needs DNS edit access during set-up only.
- **Cost.** §18: "Registrar price, yearly".
- **Feeds.** `server_name` and the certbot domains in the nginx block (`README.md`). Supabase Auth "Site URL" and redirect URLs. The email "from" domain. The website field of the Razorpay and Meta applications.

## 2. Hostinger VPS

- **Why.** L-03: the web ships as a static export served by nginx on a Hostinger VPS. No Node server runs.
- **Set up.** Choose a VPS plan with Ubuntu or Debian LTS, in the data-centre region closest to Kolkata that Hostinger offers. Then:
  - Make a non-root `deploy` user with SSH keys only, and turn off password SSH login.
  - Allow ports 22, 80 and 443 in the firewall.
  - Install nginx and certbot, and turn on automatic security updates.
  - Follow `README.md`, "Deploy to a Hostinger VPS with nginx".
- **Owner.** Flexon (the billing account and the panel login). The engineer gets SSH access for the `deploy` user.
- **Cost.** Not in §18. It lists "Supabase, Vercel: plan based, monthly", and Vercel was replaced by this VPS (C-01).
- **Feeds.** The server address in DNS. The `deploy@host` target of the upload step. `/var/www/flexon/releases/` and the `current` symlink.

## 3. GitHub

- **Why.** §13: "GitHub in Flexon's account". §20: code and data are Flexon's after the final payment.
- **Set up.**
  - Create an organisation (or an account) owned by Flexon, with a private repository for this folder.
  - Turn on branch protection for the main branch and two-factor authentication for every member.
  - Add Actions secrets for CI: `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_KEY`, and the SSH deploy key for the VPS.
  - Add `EXPO_PUBLIC_API_ADAPTER=supabase` as a plain variable on the production job.
- **Owner.** Flexon. The engineer is a member with write access.
- **Cost.** Not in §18.
- **Feeds.** CI builds (`npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build:web`) and the deploy to the VPS.

## 4. Supabase

- **Why.** L-06 and §13: Postgres with row-level security, phone and email codes, Realtime and Edge Functions (including the Razorpay webhook). Storage holds the photos (D-25).
- **Set up.**
  - Create an organisation owned by Flexon, and a project in the region closest to the venue that Supabase offers.
  - Make a second project for staging. The security review runs the role-matrix suite there (SEC-26).
  - Database: apply the schema (start from `docs/supabase-schema.sql`) and turn on RLS on every table.
  - Daily backups: §14 asks for them. Check what the chosen plan includes, and try one restore.
  - Auth:
    - Site URL: the domain.
    - Email OTP, sent through Flexon's own SMTP (6).
    - Phone OTP through the WhatsApp (7) and SMS (8) providers, or the Send SMS hook.
    - Access tokens of 1 hour with refresh rotation (SEC-11).
    - A Custom Access Token hook for the acting role (D-C14).
  - Storage: the three buckets of the schema file.
  - Edge Functions: the functions named in `src/api/supabase/**`, with their secrets set by `supabase secrets set`.
  - Realtime: private channels, with the `realtime.messages` policies of the schema file.
- **Owner.** Flexon (the organisation owner and billing). The engineer is a developer member. Nobody shares the service-role key outside Edge Functions.
- **Cost.** §18: "Supabase, Vercel: Plan based, monthly".
- **Feeds.**
  - `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (the publishable key only) at build time.
  - The Supabase project URL placeholder in `dist/.nginx/security-headers.conf` (CSP `connect-src` and `img-src`).
  - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` inside Edge Functions (Supabase provides them).

## 5. Razorpay

- **Why.** L-14: the Razorpay flow (UPI, card, net banking), GST invoices and refunds. It covers entry fees, and team fees with receipts (L-13). The webhook, in an Edge Function, is the source of truth (L-06, state machine 5).
- **Set up.**
  - Open a business account in Flexon Ventures' name and complete **KYC**: business documents, PAN, and the bank account for settlements.
  - Give the **GSTIN** for GST invoices. The web app prints "To be added" until it is set (`GstInvoice.supplier.gstin`, `settings.supplier` in the schema).
  - Use test mode until the go-live checklist is done, then live mode. `PaymentsSetup.mode` is `test` or `live`.
  - Generate API keys (key id and key secret) for each mode.
  - Add a webhook to `https://<project>.supabase.co/functions/v1/razorpay-webhook` with its own **webhook secret**, subscribed to the payment, order and refund events the function handles.
  - Check Razorpay's current list of hosts for Checkout against the CSP in `security-headers.conf` (SEC-09).
- **Owner.** Flexon. KYC and settlements are Flexon's legal responsibility. The engineer gets a dashboard role that can see the test-mode keys and set up webhooks.
- **Cost.** §18: "Razorpay: 2% + GST per payment". The build's fee estimate follows it: 2% of the amount, then 18% GST on that fee (D-E09, `settings.payments`: `feeBasisPoints` 200, `feeGstBasisPoints` 1800).
- **Feeds.** `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` as Edge Function secrets (proposed names). The key id also reaches the browser for Checkout, as `EXPO_PUBLIC_RAZORPAY_KEY_ID` or in the order answer (open question). `settings.payments` (`accountName`, `mode`, `isConnected`), shown in Setup, Payments.

## 6. Email sending

- **Why.** Organisers log in by work email code, and players may log in by email code (L-11). Receipts, GST invoices and entry confirmations go by email (proposal §4; `PaymentsSetup.invoiceChannels`; C-22).
- **Set up.** No source names a provider. Pick one that offers SMTP for Supabase Auth and an API for the outbox sender. Then:
  - Verify the sending domain (SPF, DKIM, DMARC at the registrar).
  - Choose a from address, such as an address at the FLEXON domain.
  - In Supabase Auth, set custom SMTP so email codes do not depend on Supabase's own sender, and edit the OTP email template.
  - Add the templates for receipts, invoices and confirmations.
- **Owner.** Flexon.
- **Cost.** §18: "Email codes: Free tier". Check that the free tier covers receipts and invoices too, and not only codes.
- **Feeds.** The SMTP settings in the Supabase Auth dashboard. `EMAIL_API_KEY` and `EMAIL_FROM` as Edge Function secrets (proposed). The `email` row of `settings.login_codes` (cost 0, no requirement).

## 7. WhatsApp Business API provider and Meta business verification

- **Why.** Players may log in by WhatsApp code, and team owners always do (L-11, C-21). WhatsApp also carries the transactional messages of C-22: receipt and invoice, entry confirmation, partner link, owner invite, squad invite and the court PIN. Alerts never go by WhatsApp: schedule, score and follow alerts are in-site and browser only (proposal §3, C-22).
- **Set up.**
  - Create a Meta Business account in Flexon Ventures' name and complete **Meta business verification** (§18 names it).
  - Register a WhatsApp Business phone number, either directly with Meta's WhatsApp Cloud API or through a business solution provider. No source picks one. If Supabase Auth's built-in WhatsApp channel is used, the provider must be one Supabase Auth supports. Otherwise send through the Send SMS hook or the `request-code` Edge Function.
  - Get message templates approved: an authentication template for the 6-digit code, and utility templates for each `MessageKind` in `src/contract/alert.ts` (`receipt`, `invoice`, `entry_confirmation`, `entry_received`, `partner_link`, `owner_invite`, `player_invite`, `refund`, `court_pin`).
- **Owner.** Flexon (the Meta Business account, the number and the provider account).
- **Cost.** §18: "WhatsApp codes: About ₹0.12 each; Meta verification". The seed shows this as 12 paise per code (`settings.login_codes`). §18 gives no price for the other WhatsApp messages.
- **Feeds.** The Supabase Auth phone settings or Send SMS hook. `WHATSAPP_API_TOKEN` and `WHATSAPP_SENDER_ID` as Edge Function secrets (proposed; the exact names depend on the provider). The `whatsapp` row of `settings.login_codes` (`requirement: meta_business_verification`).

## 8. SMS provider with DLT registration (India)

- **Why.** Players may log in by SMS code when the organiser switches SMS on. It is off by default, and at least one channel stays on (C-21). Owners and organisers never use SMS.
- **Set up.**
  - Complete **DLT registration** (§18 names it), which is required for commercial SMS in India. Register Flexon Ventures as the principal entity, register a sender ID (header), and get each message template approved. Template ids go with every send.
  - Then open an account with an SMS provider that sends DLT-registered traffic. No source names one. If the provider is not one of Supabase Auth's phone providers, send through the Send SMS hook.
- **Owner.** Flexon (the DLT entity registration and the provider account).
- **Cost.** §18: "SMS codes: ₹0.15 to ₹0.25 each; DLT registration". The seed uses 15 to 25 paise per code.
- **Feeds.** The Supabase Auth phone settings or Send SMS hook. `SMS_API_KEY`, `SMS_SENDER_ID` and `SMS_DLT_ENTITY_ID`, plus a template id per message, as Edge Function secrets (proposed). The `sms` row of `settings.login_codes` (`requirement: dlt_registration`).

## 9. YouTube channel with live streaming, per court

- **Why.** Proposal §2 and §3: YouTube streams of the courts, beside the live score. Nothing is drawn over the video (C-38). The match centre embeds the court's stream (`src/features/play/match/model.ts` turns the court's link into a `youtube-nocookie.com` embed).
- **Set up.**
  - Create a YouTube channel owned by Flexon's Google account, verify it, and turn on live streaming. YouTube can take a while to allow live streaming on a new channel, so do this well before the event.
  - Set up one live stream (stream key) per court in YouTube Studio, with embedding allowed.
  - Paste each court's link in Setup, Streams (`setup.updateStreams`). Only YouTube links are taken (`StreamUrlSchema`).
  - The venue kit (camera and encoder per court) is Flexon's.
- **Owner.** Flexon (the Google account and the channel). Referees and venue staff never need the channel login: the stream keys go into the venue kit.
- **Cost.** §18: "YouTube live: Free; venue kit at cost".
- **Feeds.** `courts.stream_url`, shown publicly through `courts_public`. The CSP `frame-src` (`https://www.youtube-nocookie.com`) in `security-headers.conf`.

## 10. Google Fonts (no account)

- **Why.** The type is Big Shoulders Display and Instrument Sans (L-02, D-17).
- **Set up.** Nothing. They come from the `@expo-google-fonts` packages at build time and are served from the FLEXON domain (`dist/assets/node_modules/@expo-google-fonts/`), so the browser never calls Google. The fonts are under the SIL Open Font License (`node_modules/@expo-google-fonts/instrument-sans/LICENSE_FONT`; check the Big Shoulders Display page on Google Fonts for its licence), and the packages are MIT.
- **Owner.** None.
- **Cost.** No account and no charge.
- **Feeds.** Nothing at run time. Do not skip `dist/assets/node_modules/` on upload (`README.md`, step 2).

## 11. Let's Encrypt (no account)

- **Why.** HTTPS for the domain. Service workers, web push and the "add to home screen" install all need it.
- **Set up.** `certbot` on the VPS (`README.md`, step 3). It asks for an email for expiry notices: use a shared Flexon address.
- **Owner.** Flexon (the notice email).
- **Cost.** Not in §18. Let's Encrypt itself charges nothing.
- **Feeds.** `ssl_certificate` and `ssl_certificate_key` in the nginx block.

## 12. Web push keys (no account)

- **Why.** Browser notifications for follows (proposal §4, §13; questions-log 12). `alerts.setPush` stores a Push API subscription (`push_subscriptions` in the schema). No email or WhatsApp is involved.
- **Set up.** Generate one VAPID key pair (for example with the `web-push` package's key generator), keep the private key as an Edge Function secret, and give the public key to the build. The browser's push services need no account with VAPID.
- **Owner.** Flexon (the key pair is a secret like any other).
- **Cost.** No account.
- **Feeds.** `EXPO_PUBLIC_VAPID_PUBLIC_KEY` at build time, and `VAPID_PRIVATE_KEY` and `VAPID_SUBJECT` in Edge Functions (all proposed).

## Hand-over checklist

- [ ] Every account above is in Flexon Ventures' name, with two-factor authentication, and has a second admin at Flexon.
- [ ] Razorpay KYC is approved, the GSTIN is supplied, and the live keys and webhook secret are set.
- [ ] Meta business verification is approved, and the WhatsApp templates are approved.
- [ ] DLT registration is approved (entity, sender ID, templates), or SMS stays off (C-21).
- [ ] YouTube live streaming is on, and every court has a stream link in Setup, Streams.
- [ ] Every secret is in Supabase Edge Function secrets or GitHub Actions secrets, and nowhere else (CLAUDE.md rule 13).
- [ ] The engineer's access is reduced to what the support period needs once the work is handed over.
