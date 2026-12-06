# Nightwatch: law, messaging and running costs (India)

Checked 6 Dec 2026. Every link below was opened on that date. **[UNVERIFIED]** marks a claim from a third-party page, a conflict between sources, or my own inference. This is research, not legal advice; get a lawyer to review the consent flow and terms before launch.

---

## 1. DPDP Act 2023 + DPDP Rules 2025

### What is in force and when

The Rules are G.S.R. 846(E), dated **13 Nov 2025** in the Gazette ([Rules PDF, MeitY](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)). PIB gives the notification date as 14 Nov 2025 ([PIB explainer PDF](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)). Rule 1 sets the phases:

| Phase | Date | What starts | Status on 6 Dec 2026 |
|---|---|---|---|
| 1 | 13 Nov 2025 | Rules 1, 2, 17-21 (the Data Protection Board and how it works) | In force |
| 2 | 13 Nov 2026 ("one year after") | Rule 4 (registration and duties of Consent Managers) | In force since about 3 weeks ago |
| 3 | 13 May 2027 ("eighteen months after") | Rules 3, 5-16, 22, 23: notice, security, breach reporting, retention, contact person, children, rights | **Not yet in force** |

- Act sections follow the same three phases: S.6(9) and 27(1)(d) at one year; S.3-17 and the rest at 18 months ([Taxmann](https://www.taxmann.com/post/blog/govt-notifies-commencement-dates-for-dpdp-act/), [TeamLease RegTech](https://teamleaseregtech.com/updates/article/49364/meity-issued-a-notification-regarding-the-commencement-of-the-dpdp-act-2023/)). **[UNVERIFIED]** These are secondary sources, they disagree on some groupings, and I did not open the commencement notification itself.
- **Timeline risk.** In Jan 2026 MeitY consulted on cutting the 18 months to 12 ([Chambers](https://chambers.com/articles/meity-plans-to-cut-short-dpdp-compliance-timeline-and-notify-cross-border-restrictions-for-sdfs)). I found no notified amendment. An Aug 2026 law-firm note still gives 13 May 2027 ([Legal500, 14 Aug 2026](https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss)). One Oct 2026 article says Sections 9-10 start on 13 Mar 2027 ([India Briefing](https://www.india-briefing.com/news/dpdp-removal-of-difficulties-order-2026-consent-data-audit-47274.html/)), which does not match the Rules' 18-month text. **[UNVERIFIED]**
- The DPDP (Removal of Difficulties) Order 2026 only fixes wording in S.9(1) and S.10(2)(c)(ii) ([India Briefing](https://www.india-briefing.com/news/dpdp-removal-of-difficulties-order-2026-consent-data-audit-47274.html/)).
- When S.44(2) starts, it repeals IT Act **S.43A**, which is the basis for the old SPDI regime ([Act PDF](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf), s.44(2)(a)). Until then the old regime still applies.
- Penalties: up to ₹250 crore for failed security safeguards, up to ₹200 crore for breach-notice or children's-data failures, up to ₹50 crore for anything else ([PIB](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)).

### Can sign-up require consent to promotional messages? No.

Quotes are from the [Act PDF](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf).

- **S.6(1):** "The consent given by the Data Principal shall be free, specific, informed, **unconditional** and unambiguous with a clear affirmative action, and shall signify an agreement to the processing of her personal data for the specified purpose and be **limited to such personal data as is necessary for such specified purpose**."
  - The Act's own illustration covers bundled consent. A telemedicine app asks for consent to its service *and* to the contact list. Because "phone contact list is not necessary", consent "shall be limited to" the service.
  - Promotional messages are not necessary to deliver a nightlife guide. Making them a condition of sign-up fails both "unconditional" and "necessary".
- **S.6(4):** the user may "withdraw her consent at any time, with the ease of doing so being comparable to the ease with which such consent was given."
- **S.6(10):** if consent is challenged, the Data Fiduciary must **prove** that notice was given and that consent was valid. Keep a consent log.
- **S.7(a), legitimate use:** this covers data the user "voluntarily provided ... for the specified purpose". It supports transactional messages the user asked for, such as an OTP, a booking confirmation, or alerts from a venue they follow. It does not cover marketing.
- **Rule 3, notice (from 13 May 2027):** the notice must stand on its own and give "an **itemised description** of such personal data" and "the specified purpose or purposes". It must also give a link and other ways to withdraw consent, exercise rights, and complain to the Board.
- **Rule 4, Consent Managers (in force 13 Nov 2026):** these are optional Board-registered platforms that let users give and withdraw consent. Nightwatch does not need one. PIB says they must be India-based companies ([PIB](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)).
- **Other duties from 13 May 2027:**
  - Rule 9: publish a contact person for data questions.
  - Rule 7: tell affected users "without delay" after a breach, and send the Board a detailed report within 72 hours.
  - Rule 8(3): keep processing logs for at least 1 year.
  - Rights requests (access, correction, erasure): answer within 90 days ([PIB](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)).
- **TRAI says the same thing.** TCCCPR, as amended in Sep 2026, states that nothing in it "shall exempt the Sender from its obligations, or liability under the Digital Personal Data Protection Act, 2023" ([TRAI regulation PDF](https://www.trai.gov.in/sites/default/files/2026-09/Regulation_18092026.pdf), reg. 2(k), Explanation 3).

### Children and age (nightlife is 18+ to 25+)

- The Act defines a child as anyone who "has not completed the age of eighteen years" (S.2(f)).
- S.9(1) requires verifiable consent from a parent before processing a child's data.
- S.9(3) bans "tracking or behavioural monitoring of children or targeted advertising directed at children".
- Rule 10 sets the parental check: the parent's age and identity from reliable details already held, or details "voluntarily provided", including a "virtual token" from an authorised entity ([Rules PDF](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)).
- Legal drinking age by state, per Wikipedia: Delhi 25, Maharashtra 25, Punjab 25, Goa 18, Karnataka 18 or 21 (ambiguous), Telangana, Tamil Nadu, Haryana, UP and West Bengal 21. Bihar, Gujarat, Nagaland, Mizoram and Lakshadweep are dry ([Wikipedia](https://en.wikipedia.org/wiki/Alcohol_laws_of_India)). **[UNVERIFIED]** These are secondary figures; check each state's excise rules before showing them as fact.
- **What this means for Nightwatch** (my reading, **[UNVERIFIED]**):
  1. Make the web app 18+ only. Put an age gate (date of birth) at sign-up, and block under-18s rather than collecting parental consent.
  2. Show the state's drinking age on venue and event pages. Venues still check ID at the door; do not claim Nightwatch verifies age.
  3. Personalisation and marketing must never target anyone who may be under 18.
  4. The Rules do not say whether a self-declared date of birth is enough "due diligence" for adults.

### Compliant alternative for the founder

1. Sign-up asks only for what the service needs: phone or email, and city.
2. Promotional messages get a **separate, unticked, optional** checkbox for each channel (WhatsApp, SMS, email). Sign-up must work without it.
3. Show an itemised notice next to the checkbox: what data, what purpose, how to withdraw. Keep one short notice for each purpose.
4. Withdrawal must be as easy as giving consent: a toggle in the profile view, plus STOP in WhatsApp and SMS.
5. Store a consent record for each purpose: timestamp, notice version, channel, and the IP or user agent.
6. Rely on "service" consent or legitimate use for OTPs, confirmations and alerts the user asked for (S.7(a)).

**Why do it now**, even though Rule 3 starts in May 2027: TRAI already requires consent for promotional SMS, and Meta already requires opt-in (sections 2 and 3). Building it later means rework.

---

## 2. TRAI rules for SMS (TCCCPR 2018 and amendments)

### Amendments in force

| Instrument | Date | Starts |
|---|---|---|
| TCCCPR 2018 (6 of 2018) | 2018 | The base regulation |
| Second Amendment (1 of 2025) | 12 Feb 2025 | 30 days after Gazette publication; some regs after 60 days ([PDF](https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf)) |
| Third Amendment (05 of 2026) | 18 Sep 2026 | 30 days after Gazette publication; regs 4, 6, 8(a) and 18 after 60 days; Annexure items after 90 days ([PDF](https://www.trai.gov.in/sites/default/files/2026-09/Regulation_18092026.pdf)). **[UNVERIFIED]** The exact publication date was not checked, so the 90-day items fall in roughly mid-to-late Dec 2026. |

### Message categories (2025 amendment, [PDF](https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf))

- **Promotional (-P):**
  - Must carry an opt-out mechanism "in the same Message".
  - Any promotional content mixed into a transactional or service message makes the whole message promotional.
  - Promotional messages go only to people who have not blocked that category, or who have given consent in the Consent Register.
  - Explicit digital consent overrides a block.
- **Transactional (-T):** a message "in response to Customer initiated transaction within thirty minutes", "such as OTP from banks, non-bank-entities like e-commerce, apps login etc." No explicit consent is needed.
  - **The 2026 amendment deletes the words "apps login"** from this definition ([2026 PDF](https://www.trai.gov.in/sites/default/files/2026-09/Regulation_18092026.pdf), reg. 2(l)).
  - **[UNVERIFIED]** As a result, a login OTP for a non-bank web app probably falls under Service. Ask the DLT provider which template category to register it under.
- **Service (-S):** this replaces the older "service implicit" and "service explicit" labels.
  - Messages to your own customer about the product or service need no explicit consent.
  - Messages that facilitate a commercial transaction need explicit consent, valid for **7 days**. The 2026 version adds "or until revoked", renewable by the customer.
- **Government (-G):** a new category for messages sent on government direction.
- Header suffixes -P, -S, -T and -G are added to SMS headers (11-character alphanumeric). MSG91 says DLT platforms began adding them on 6 May 2025 ([MSG91 help](https://msg91.com/help/dlt-registration-in-india/suffix-in-sms-sender-id)).

### Consent and preferences after the 2026 amendment

- "Explicit Consent" now means consent verified directly from the recipient and recorded by the Consent Registrar, or obtained by other verifiable means and then registered in the Consent Register.
- "Fully blocked" becomes **BLOCK PROMO** (1909 / `*1909*50#`). It blocks all promotional messages but not transactional, service or government ones.
- Per-category blocks include:
  - 6: Communication/Broadcasting/Entertainment
  - 7: Tourism and Leisure
  - 8: Food and Beverages
  - Nightlife promotions will likely fall under 6, 7 or 8.
- A **Consent Registration Function** lets senders upload legacy consents. Users get an SMS with a link to the telecom provider's consent page, where they can revoke. TRAI piloted this with 11 banks under a direction dated 10 Dec 2025.
- New penalties for misused headers or templates:
  - Suspension within 6 hours.
  - The sender must reset credentials within 3 business days and file a police complaint.
- Source for this whole list: [2026 regulation PDF](https://www.trai.gov.in/sites/default/files/2026-09/Regulation_18092026.pdf).

### DLT registration: steps, time, cost

**Steps:**
1. Register the entity (Principal Entity ID) on one operator portal: Jio, Airtel, Vi (ViLPower), or BSNL. The registration is shared across operators.
2. Register headers (sender IDs).
3. Register content templates, plus consent templates for promotional messages.

**Time:** about 2-7 business days for entity approval. **[UNVERIFIED]** This comes from third-party guides ([Exotel](https://developer.exotel.com/docs/sms-support/dlt-entity-registration), [EnableX](https://www.enablex.io/insights/a-step-by-step-guide-to-dlt-registration/)).

**Cost:** **[UNVERIFIED]** Most third-party guides give ₹5,900 one-time (₹5,000 + 18% GST). Others say it is free on some portals ([Meritto](https://help.meritto.com/portal/en/kb/articles/dlt-registration-for-sms-services-mandatory), [MSG91 help](https://msg91.com/help/entity-registration-on-dlt-platform)). Confirm on the operator portal.

**Recommendation:** Nightwatch needs DLT only if it sends **SMS**. Using WhatsApp for authentication avoids DLT entirely (section 3).

---

## 3. WhatsApp Business Platform (India)

### Pricing model

- **Per-message billing since 1 Jul 2025**, by template category and recipient country ([Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).
- Changes since then:
  - From **1 Oct 2026**, service messages beyond 1,000 free per number per month are charged.
  - From 1 Oct 2026, utility messages sent inside an open customer-service window are charged too.
  - Messages within 7 days of a Click-to-WhatsApp ad free entry point are free.
- **India billing in INR:** eligible India businesses must move to INR by 31 Dec 2026. From 1 Jan 2027, Meta stops delivering messages from non-INR accounts of eligible India businesses. The INR rate card has no change for India on 1 Jan 2027 ([same page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).

### Meta list rates for India recipients (INR rate card, effective 1 Oct 2026)

Source: the INR list-rate file linked from [Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).

| Marketing | Utility | Authentication | Authentication-international | Service (beyond free tier) |
|---|---|---|---|---|
| ₹0.8631 | ₹0.115 | ₹0.115 | ₹2.4971 | ₹0.115 |

- Volume tiers apply only to utility and authentication. The India list rate holds up to 25M (utility) and 750K (authentication) messages a month.
- GST and any provider markup come on top. For example, AiSensy lists ₹1.09 marketing and ₹0.145 utility or authentication ([AiSensy](https://aisensy.com/pricing)). **[UNVERIFIED]** That looks like Meta's rate plus 18% GST plus a small margin.

### Templates and opt-in

- **Authentication templates:**
  - "Fixed, non-customizable preset text" ("<CODE> is your verification code").
  - Optional security line, and optional expiry of 1-90 min.
  - Copy-code or one-tap autofill button; zero-tap on Android only ([Meta docs](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/authentication-templates/authentication-templates)).
- **Opt-in:**
  - Must state clearly that the person is opting in to receive messages from the business, and must name the business.
  - The opt-in does not have to mention WhatsApp.
  - The business "must comply with applicable law" ([Meta opt-in](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in)).
  - Separate opt-ins per message category are recommended. In India, DPDP S.6 makes a separate marketing opt-in the safe choice.
- **Marketing frequency caps:**
  - Meta sets a dynamic per-user limit based on the user's recent read rate and how much business mail they already receive.
  - Messages sent inside a 24-hour window after the user replies do not count.
  - Blocked sends fail with error **131049**. Wait at least 24 hours before retrying ([Meta per-user limits](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits)).
  - **[UNVERIFIED]** One provider describes a fixed rule of "2 marketing templates per user per 24h in India", but Meta's page gives no fixed number ([Exotel](https://docs.exotel.com/messaging-apis/whatsapps-new-marketing-message-limits-policy-change-detailed-guide)).

### Providers (BSPs)

| Option | What it costs | Notes |
|---|---|---|
| Meta Cloud API direct | Meta rates only | No provider fee. You build the templates, webhooks and opt-out handling yourself. |
| Gupshup | ₹0 platform fee, prepaid wallet + 18% GST ([Gupshup](https://www.gupshup.ai/pricing)) | Per-message rate card not on the page. **[UNVERIFIED]** |
| Interakt | From ₹2,499/month; WhatsApp marketing plans priced in USD ($55-69/month) ([Interakt](https://www.interakt.shop/pricing/)) | Template charges on a separate page |
| AiSensy | ₹1.09 marketing, ₹0.145 utility or authentication ([AiSensy](https://aisensy.com/pricing)) | Has a "Free Forever" plan; ₹50 credit at sign-up |

---

## 4. OTP providers (India)

| Provider | Price per OTP | Do they handle DLT? | WhatsApp OTP | Free tier |
|---|---|---|---|---|
| MSG91 | ₹0.25 (5K pack) down to ₹0.18 (8.5L pack), + 18% GST ([MSG91 OTP pricing](https://msg91.com/in/pricing/otp)) | No. You need your own DLT entity, header and template. A default template is allowed only "till your template is not approved" ([MSG91 SendOTP](https://msg91.com/help/sendotp)) | Has a WhatsApp product; OTP price not checked | None listed |
| Twilio Verify | $0.05 per successful verification + channel fee ([Twilio Verify](https://www.twilio.com/en-us/verify/pricing)); SMS to India $0.0832 per segment ([Twilio India SMS](https://www.twilio.com/en-us/sms/pricing/in)) | Not stated. **[UNVERIFIED]** | Yes (WhatsApp channel) | Free trial |
| Gupshup | Rate card not on the public page. **[UNVERIFIED]** | Offers DLT registration help ([Gupshup DLT](https://www.gupshup.ai/dlt/principal-entity-registration)) | Yes (it is a WhatsApp provider) | ₹0 platform fee |
| 2Factor | ₹0.16 per delivered SMS OTP ([2Factor llms.txt](https://2factor.in/llms.txt)). Its SLA page says 0.18 ([2Factor SMS API](https://2factor.in/v3/sms-api)), so the figures conflict. Voice OTP ₹0.34 | "DLT/TRAI compliance handled end-to-end"; whether you still need your own entity is unclear | ₹0.13 per authentication message + platform fee | 21-day WhatsApp trial |
| Firebase Phone Auth | India $0.07 per SMS; "the first ten SMS that you send per day are not billed" ([Identity Platform pricing](https://cloud.google.com/identity-platform/pricing)). Needs the paid Blaze plan; phone auth is "Not applicable" on the free Spark plan ([Firebase pricing](https://firebase.google.com/pricing)) | Not stated. **[UNVERIFIED]** | Not listed | 10 SMS a day |

**Cheapest path that also avoids DLT:** a WhatsApp authentication template through Meta Cloud API direct at ₹0.115, with SMS as the fallback. **[UNVERIFIED]** The cost advantage is my inference from the rates above; I did not test delivery rates.

---

## 5. Notifications for the web app

- **Android Chrome:** the Push API has been supported since Chrome Android 42 and works in the browser without installing the web app ([MDN browser-compat-data](https://unpkg.com/@mdn/browser-compat-data@6.0.0/data.json), `api.PushManager`).
- **iOS and iPadOS Safari:** needs version 16.4 or later. MDN notes "Notifications are supported in web apps saved to the home screen" (same source). WebKit adds three conditions ([WebKit blog](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)):
  1. The web app must be added to the Home Screen.
  2. The manifest `display` must be `standalone` or `fullscreen`.
  3. The permission request must respond to "direct user interaction".
- **Device share:** in India in Nov 2026, Android had **94.75%** of mobile OS share and iOS **5.2%** ([StatCounter](https://gs.statcounter.com/os-market-share/mobile/india)). StatCounter measures share of tracked web page views, not of users.
- **Realistic plan:**
  1. Keep the PWA manifest and install prompt: Android's prompt, and an "Add to Home Screen" coach mark for iOS.
  2. Ask for push permission only after a real action, such as following a venue or saving an event. Use it for alerts the user asked for.
  3. Send WhatsApp marketing only to users who opted in separately (sections 1 and 3).
  4. Use WhatsApp utility messages for event reminders the user requested.
  5. Use email as the fallback, especially for iOS users who don't install.

---

## 6. Hosting, runtime and AI costs

| Service | Free tier | Limits that matter |
|---|---|---|
| Vercel Hobby | Free | **"You shall only use the Services under a Hobby plan for your personal or non-commercial use"** ([Vercel Terms s.4](https://vercel.com/legal/terms)). Selling featured listings is commercial, so **Pro is needed** at $20 per developer seat per month ([Hobby docs](https://vercel.com/docs/plans/hobby)). Function max duration 300s on Hobby; 300s default and 800s max on Pro ([limits](https://vercel.com/docs/functions/limitations)). |
| Vercel Cron Jobs (legacy) | All plans | Hobby: 100 jobs, **once per day**, timing ±59 min. "Expressions that would run more frequently will fail during deployment." Pro: down to once a minute ([cron docs](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing)). So **twice a day is not possible with Hobby cron**. |
| Vercel Schedules (beta) | Hobby included | Hobby: at most every 15 min (15-min jitter), 5,000 runs per billing period. Pro: every minute ([Schedules limits](https://vercel.com/docs/schedules/limits)). Twice a day works here, but the Hobby non-commercial rule still applies. |
| Neon Free | 100 projects | 1 GB storage per project (20 GB total), 100 CU-hours per project per month, scale to zero after 5 min, 5 GB egress. Launch plan is pay-as-you-go: $0.106 per CU-hour, $0.35 per GB-month ([Neon](https://neon.com/pricing)) |
| Supabase Free | 2 active projects | 500 MB database, 50K monthly active users, 1 GB file storage, 5 GB egress, 500K edge function calls. **Paused after 1 week of inactivity.** Pro from $25/month ([Supabase](https://supabase.com/pricing)) |
| GitHub Actions (private repo) | Free plan $12/month credit, Pro $18 | Linux 2-core costs $0.006/min, so $12 buys about 2,000 min (my arithmetic) ([GitHub billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)). Shortest schedule is every 5 min. Runs "can be delayed during periods of high loads", including "the start of every hour". Schedules run on the default branch only. Public repos auto-disable schedules after 60 days without activity ([events doc](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)). |
| Cloudflare R2 | 10 GB-month, 1M Class A ops, 10M Class B ops, **free egress** | Then $0.015 per GB-month, $4.50 per M Class A, $0.36 per M Class B ([R2 pricing](https://developers.cloudflare.com/r2/pricing/)) |

### Claude API: extracting one event from an Instagram caption and poster

Prices from the [pricing page](https://platform.claude.com/docs/en/about-claude/pricing):

| Model | Input per M tokens | Output per M tokens | Batch (−50%) |
|---|---|---|---|
| Claude Haiku 5.5 (prompts ≤100K tokens) | $0.10 | $0.50 | $0.05 / $0.25 |
| Claude Haiku 4.5 | $1 | $5 | $0.50 / $2.50 |
| Claude Sonnet 5.5 | $2 | $10 | $1 / $5 |

- The API has no free tier; the minimum credit purchase is $5 (same page).
- An image costs ⌈w/28⌉ × ⌈h/28⌉ tokens. Claude 4.7 and later models allow up to a 2,576 px long edge and 4,784 tokens ([Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)).

**Worked estimate.** The token counts are **assumptions**; measure them with token counting before relying on them.

- **Inputs:**
  - Poster at 1080×1350: 39 × 49 = **1,911 tokens**.
  - Caption: about 400 tokens.
  - Instructions and JSON schema: about 1,200 tokens.
  - Total input: about **3,500 tokens**.
- **Output:** about 300 tokens of JSON. Allow up to about 1,300 tokens if thinking is left on.

| Model | Cost per post | Cost per 10,000 posts |
|---|---|---|
| Haiku 5.5 | 3,500 × $0.10/M + 300 × $0.50/M = **$0.0005**; up to about $0.001 with thinking | about $5-10; about $2.50-5 with Batch |
| Sonnet 5.5 | 3,500 × $2/M + 300 × $10/M = **about $0.01** | about $100 |

---

## 7. Business registration basics

- **GST:** registration is needed once aggregate turnover from services goes over **₹20 lakh**, or **₹10 lakh** in Manipur, Mizoram, Nagaland and Tripura. Registering voluntarily is allowed. Inter-state service suppliers under the threshold are exempt ([GST Council flyer](https://www.gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration_under_GST_Law_new.pdf)). **[UNVERIFIED]** The flyer is undated and I did not check it against 2025-26 notifications. Venues buying featured listings will likely want GST invoices so they can claim input tax credit (my inference).
- **Privacy policy and grievance officer:**
  - IT Rules 2021, r.3(1)(a): an intermediary "shall prominently publish ... the rules and regulations, privacy policy and user agreement".
  - r.3(2): publish the Grievance Officer's name and contact details. The officer must acknowledge a complaint within **24 hours** and dispose of it within **15 days** ([IT Rules 2021 as notified](https://www.thc.nic.in/Central%20Governmental%20Rules/IT(Intermediary%20Guidelines%20and%20Digital%20Media%20Ethics%20Code)%20Rules,%202021.pdf)).
  - **[UNVERIFIED]** The 2022 and 2023 amendments to the Rules were not re-read.
  - DPDP Rule 9 separately requires a published contact for data questions, from 13 May 2027.
- **Intermediary angle:**
  - The IT Act s.2(1)(w) definition covers anyone who "on behalf of another person receives, stores or transmits that record or provides any service with respect to that record", and it names "online-market places".
  - s.79 gives safe harbour only if the intermediary does not "select or modify the information" and follows due diligence ([IT Act, India Code](https://www.indiacode.nic.in/bitstream/123456789/13116/1/it_act_2000_updated.pdf)).
  - **[UNVERIFIED, legal view needed]** Listings that venues submit are likely intermediary content. Event pages that Nightwatch extracts from Instagram and edits with AI are likely Nightwatch's own content, with no safe harbour.
