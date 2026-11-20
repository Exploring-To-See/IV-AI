// Billing v2 (Ishan, 20 Nov 2026): a ₹499 Base plan on free models, and an IV-AI wallet
// whose credits pay for paid models only on jobs the founder approves. Pure functions; rupees.
//
//  Base plan, ₹499 a month: the founder's AI team on free models (their own free accounts
//    first, IV-AI's shared pool as fallback). IV-AI's only running cost is the server.
//  Credits: the founder tops up the wallet (e.g. ₹500). Before a job that would use a paid
//    model, Ishu shows the estimate and the choices (free, value, premium). If the founder
//    approves, IV-AI holds the maximum, deducts the actual usage at provider list prices
//    plus the 5% agentic fee, and releases the rest when the job is delivered.
//  Own keys: a founder can also connect their own paid accounts and pay providers directly.
//  The wallet is closed-loop: it only buys IV-AI's services (the plan and AI work done by
//  IV-AI). No cash-out, no payments to third parties on the founder's behalf. Confirm with a CA.
//  GST on IV-AI's charges once IV-AI is registered (gstRate setting; the CA decides).

export const PLANS = {
  base: {
    id: 'base', inr: 499, label: 'IV-AI Agentic Team · Base',
    includes: ['Ishu (AI CEO), IV-Manager, IV-Check, IV-Libra, IV-Kaizen and up to 15 desks', 'Free AI models: your own free accounts plus IV-AI\'s shared pool (fair use)', 'Onboarding, the living brief, approvals, the office dashboard'],
  },
};
export const DEFAULTS = { feeRate: 0.05, gstRate: 0, holdMultiplier: 2 };

const r2 = (n) => Math.round(n * 100) / 100;

// ---------- estimates ----------
// Rough token budget per step (measured numbers replace these after live runs; see PLATFORM.md).
export const STEP_TOKENS = { make: [7000, 2500], check: [5000, 900], plan: [6000, 1800], deliver: [2500, 400] };

// prices: [$ per M input, $ per M output] for the chosen model; usdInr: the day's rate.
export function estimateJob({ tasks, prices, usdInr, settings = {} }) {
  const s = { ...DEFAULTS, ...settings };
  if (!prices || !(usdInr > 0)) return null;
  const steps = tasks * 2 * (STEP_TOKENS.make[0] * prices[0] + STEP_TOKENS.make[1] * prices[1]) / 1e6   // make, with one rework allowed
    + tasks * 2 * (STEP_TOKENS.check[0] * prices[0] + STEP_TOKENS.check[1] * prices[1]) / 1e6;
  const usdLikely = steps / 2;                       // most jobs need no rework
  const likely = usdLikely * usdInr * (1 + s.feeRate);
  const max = Math.max(likely * s.holdMultiplier, steps * usdInr * (1 + s.feeRate));
  return { likelyInr: r2(likely), maxInr: r2(max) };
}

// One model call billed to the wallet: actual cost at list price, plus the agentic fee.
export function chargeForCall({ costUsd, usdInr, settings = {} }) {
  const s = { ...DEFAULTS, ...settings };
  const llm = r2(costUsd * usdInr);
  const fee = r2(llm * s.feeRate);
  return { llmInr: llm, feeInr: fee, gstInr: r2((fee) * s.gstRate), totalInr: r2(llm + fee + fee * s.gstRate) };
}

// ---------- the wallet ledger (events: wallet.topup, wallet.hold, wallet.charge, wallet.release, wallet.refund) ----------
export function walletBalance(events) {
  let bal = 0; const charges = []; const topups = []; const holds = {};
  for (const e of events) {
    const d = e.data || {};
    if (e.type === 'wallet.topup') { bal += d.inr; topups.push(d); }
    if (e.type === 'wallet.charge') {
      bal -= d.inr; charges.push(d);
      if (d.requestId && holds[d.requestId]) holds[d.requestId].charged += d.inr;
    }
    if (e.type === 'wallet.refund') bal -= d.inr;
    if (e.type === 'wallet.hold') holds[d.requestId] = { inr: d.inr, charged: 0, open: true, choice: d.choice };
    if (e.type === 'wallet.release' && holds[d.requestId]) holds[d.requestId].open = false;
  }
  const reservedInr = Object.values(holds).filter((h) => h.open).reduce((n, h) => n + Math.max(0, h.inr - h.charged), 0);
  return { balanceInr: r2(bal), reservedInr: r2(reservedInr), availableInr: r2(bal - reservedInr), charges, topups, holds };
}

export function walletOk(balanceInr) { return balanceInr > 0; }

// ---------- the founder's month, and IV-AI's side ----------
export function monthlyBill({ plan = 'base', creditsInr = 0, settings = {} }) {
  const s = { ...DEFAULTS, ...settings };
  const planInr = PLANS[plan]?.inr ?? PLANS.base.inr;
  const llm = r2(creditsInr / (1 + s.feeRate));     // credits spent include the fee
  const fee = r2(creditsInr - llm);
  const gst = r2((planInr + fee) * s.gstRate);
  return { planInr, creditsInr: r2(creditsInr), lines: { llmInr: llm, feeInr: fee, gstInr: gst }, total: r2(planInr + creditsInr + gst), ivaiRevenue: r2(planInr + fee) };
}

// The server's monthly cost split across founders (IV-AI's cost per Base plan).
export function serverShare({ serverCostInr, tenants, floorInr = 0 }) {
  if (!(serverCostInr >= 0) || !(tenants >= 1)) throw new Error('serverCostInr and tenants (>= 1) are required');
  return r2(Math.max(floorInr, serverCostInr / tenants));
}

export function usdToInr(usd, usdInr) {
  if (!(usdInr > 0)) throw new Error('Set the USD to INR rate (OFFICE_USD_INR) to meter spend in rupees');
  return r2(usd * usdInr);
}

// How many Base founders cover IV-AI's monthly costs (server + Ishan's own spend).
export function foundersToCover({ monthlyCostInr, avgCreditsInr = 0, settings = {} }) {
  const perFounder = monthlyBill({ creditsInr: avgCreditsInr, settings }).ivaiRevenue;
  return perFounder > 0 ? Math.ceil(monthlyCostInr / perFounder) : Infinity;
}
