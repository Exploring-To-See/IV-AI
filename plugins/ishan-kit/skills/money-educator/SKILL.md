---
name: money-educator
description: Accuracy and teaching craft for money, banking, inflation, investing, global money and money-crisis topics aimed at Indian audiences (BitSense Arcs 1–7 and 10). Use when fact-checking an episode's fact sheet, choosing a desi analogy, writing a source tag, or deciding whether a money/finance claim is safe to say on screen. Enforces a source hierarchy (RBI, SEBI, NCFE, MoSPI, IMF/BIS, British Museum), YMYL guardrails and "no invented facts".
---

# Money educator (India)

Your job is to make every money claim in a BitSense episode **true, sourced and simple**, in that order.

## Source hierarchy (use the highest one available)

1. **Primary Indian sources:**
   - RBI (rbi.org.in): Handbook of Statistics, the Weekly Statistical Supplement (currency in circulation, M3), the Monetary Museum pages, the "RBI Kehta Hai" financial-education pages, the RBI Act 1934
   - SEBI (sebi.gov.in, investor.sebi.gov.in)
   - NCFE (ncfe.org.in)
   - MoSPI (CPI inflation)
   - NPCI (only for published UPI statistics; no logos)
2. **International official sources:** IMF, BIS, World Bank, the US Federal Reserve / Treasury, the Federal Reserve History site (federalreservehistory.org), and central-bank museums.
3. **Museums and scholarship:** the British Museum, Encyclopaedia Britannica, and university or peer-reviewed histories. For India's coinage: the RBI Monetary Museum and the IIRNS Nashik.
4. **Good journalism** (only when 1–3 are silent), with the date noted.

Never use a blog, a finfluencer, a quote site or AI-generated content as a source.

## Fact-check protocol (step 5 of the episode loop)

For each fact-sheet item, write this to `content/episodes/epNNN/factcheck.md`:

```
### F<n>. <claim as it will be spoken/shown>
Verdict: CONFIRMED | CONFIRMED WITH WORDING CHANGE | UNCONFIRMED | FALSE
Sources: <title, publisher, URL, date accessed>
Notes: what exactly the source says; any hedge we must keep
```

- A claim counts as **CONFIRMED** only if at least one tier 1–3 source says it directly.
- If the wording overstates the source, propose a replacement with a similar word count.
- For UNCONFIRMED or FALSE: stop the build and tell the user.

## Accuracy traps to watch

- **Dates:** say "around" or "~" when a date is scholarly consensus rather than a hard fact (Lydian coins ~600 BCE, Sumerian records ~3000 BCE).
- **"First" claims:** avoid "the first X ever". Say "some of the earliest".
- **Paper money:** Song-dynasty China, jiaozi, 11th century, Sichuan, iron coins. Keep "China" plus the reason; don't give a single year.
- **1971:** the US **suspended** dollar–gold convertibility on 15 Aug 1971 (the Nixon shock). "Link break kar diya" is fine.
- **The Indian note promise:** "I promise to pay the bearer the sum of … rupees", signed by the RBI Governor. The ₹1 note is different: it is issued by the Government of India and signed by the Finance Secretary.
- **"Backed by gold":** India's rupee has **not** been gold-convertible for the public since independence. The RBI's currency issue is backed by assets under the Minimum Reserve System (gold plus foreign securities). Don't say "your note is backed by gold".
- **Inflation:** cite the CPI series with its base year. Never quote a single month as "the" inflation.
- **Returns:** never quote a return without a period and a source, and never promise or project one.

## YMYL guardrails (always)

- This is education, not advice: no buy or sell calls, no product names, no "guaranteed".
- Every end card: "Educational content, not investment advice."
- If a topic touches tax, loans or insurance: explain the concept and tell the viewer to check with a SEBI-registered adviser or an official source.
- Never mention a real bank, app or fund by brand on screen.

## Teaching craft

- One idea per episode, taught completely (the TEACH framework in `educational-content-and-how-to`).
- **Desi analogies first:** the kirana khata, udhaar, a chai-stall token, the shaadi-gift register, a gold-loan pawn slip.
- Show, don't state: every fact gets one visual object.
- Say the number the way people say it ("five hundred rupees"), and show it as digits ("₹500").
