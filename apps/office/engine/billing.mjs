// Billing: how money moves on the IV-AI platform. Pure functions, all amounts in rupees.
//
//  1. AI and paid tools: the founder pays providers directly, from their own accounts
//     (Anthropic, Google, Sarvam...), topped up by them. IV-AI never holds that money.
//     The platform only meters the spend, to show it and to compute the fee.
//  2. The IV-AI wallet: closed-loop credits the founder recharges (Razorpay in live mode).
//     They pay only for IV-AI's own services: the server share at cost ("open charge")
//     and the IV-AI fee. They cannot be withdrawn or spent anywhere else (that keeps the
//     wallet a closed-system prepaid instrument; confirm with your CA).
//  3. The IV-AI fee: `feeRate` (5%) of the fee base. Default base 'total' = metered AI
//     and tools spend + the server share, which is how Ishan described it. 'server' is
//     the alternative (5% of the server share only). The operator picks.
//  4. GST on IV-AI's own charges once IV-AI is GST-registered: gstRate from settings
//     (0 until registered; your CA confirms the rate).
// Nothing here is a tax opinion; the platform's finance agent and Ishan's CA own that.

export const DEFAULTS = { feeRate: 0.05, feeBase: 'total', gstRate: 0, minFeeInr: 0, minBalanceInr: 0 };

const r2 = (n) => Math.round(n * 100) / 100;

// The server's monthly cost split across the founders on it, never below a floor.
export function serverShare({ serverCostInr, tenants, floorInr = 0 }) {
  if (!(serverCostInr >= 0) || !(tenants >= 1)) throw new Error('serverCostInr and tenants (>= 1) are required');
  return r2(Math.max(floorInr, serverCostInr / tenants));
}

// What a founder pays in a month, and to whom.
export function monthlyBill({ aiInr, extrasInr = 0, serverShareInr, settings = {} }) {
  const s = { ...DEFAULTS, ...settings };
  const base = s.feeBase === 'server' ? serverShareInr : aiInr + extrasInr + serverShareInr;
  const fee = r2(Math.max(s.minFeeInr, base * s.feeRate));
  const gst = r2((serverShareInr + fee) * s.gstRate);
  const wallet = r2(serverShareInr + fee + gst);
  return {
    paidToProviders: r2(aiInr + extrasInr),   // the founder's own Claude and tools accounts
    wallet,                                     // IV-AI wallet: server share + fee + GST
    lines: { aiInr: r2(aiInr), extrasInr: r2(extrasInr), serverShareInr: r2(serverShareInr), feeBaseInr: r2(base), feeInr: fee, gstInr: gst },
    total: r2(aiInr + extrasInr + wallet),
    ivaiRevenue: fee,                           // the only part IV-AI keeps
  };
}

// Usage from model calls is metered in USD; convert with the operator's exchange rate.
export function usdToInr(usd, usdInr) {
  if (!(usdInr > 0)) throw new Error('Set the USD to INR rate (OFFICE_USD_INR) to meter spend in rupees');
  return r2(usd * usdInr);
}

// The wallet ledger is events too: wallet.topup, wallet.charge, wallet.refund.
export function walletBalance(events) {
  let bal = 0; const charges = []; const topups = [];
  for (const e of events) {
    if (e.type === 'wallet.topup') { bal += e.data.inr; topups.push(e.data); }
    if (e.type === 'wallet.charge') { bal -= e.data.inr; charges.push(e.data); }
    if (e.type === 'wallet.refund') bal -= e.data.inr;
  }
  return { balanceInr: r2(bal), charges, topups };
}

// Charges for a period (pro rata by days): server share and the fee on metered spend.
export function periodCharges({ days, serverShareMonthlyInr, meteredInr, settings = {} }) {
  const s = { ...DEFAULTS, ...settings };
  const server = r2((serverShareMonthlyInr * days) / 30);
  const base = s.feeBase === 'server' ? server : meteredInr + server;
  const fee = r2(base * s.feeRate);
  const gst = r2((server + fee) * s.gstRate);
  return [
    { kind: 'server', inr: server, note: `${days} day(s) of the server share` },
    { kind: 'fee', inr: fee, note: `${Math.round(s.feeRate * 100)}% of ₹${r2(base).toLocaleString('en-IN')}` },
    ...(gst ? [{ kind: 'gst', inr: gst, note: `GST at ${Math.round(s.gstRate * 100)}% on IV-AI charges` }] : []),
  ].filter((c) => c.inr > 0);
}

// The office keeps working only while the wallet covers IV-AI's own charges.
export function walletOk(balanceInr, settings = {}) {
  return balanceInr > ({ ...DEFAULTS, ...settings }).minBalanceInr;
}

// How many founders IV-AI needs for the fee to cover a monthly cost (planning helper).
export function foundersToCover({ monthlyCostInr, avgFounderSpendInr, settings = {} }) {
  const fee = monthlyBill({ aiInr: avgFounderSpendInr, serverShareInr: 0, settings }).lines.feeInr;
  return fee > 0 ? Math.ceil(monthlyCostInr / fee) : Infinity;
}
