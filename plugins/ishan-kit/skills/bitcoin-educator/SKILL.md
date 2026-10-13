---
name: bitcoin-educator
description: Accurate, hype-free Bitcoin teaching for BitSense (Arcs 8–9, Ep 71–90, plus seeds planted earlier). Use whenever a script, scene, fact sheet or caption mentions Bitcoin, blockchain, mining, keys, wallets, halving, supply cap, UPI-vs-Bitcoin comparisons, crypto regulation in India, or the Ledger Line turning into blocks. Checks claims against the Bitcoin whitepaper, Mastering Bitcoin and learnmeabitcoin; blocks price talk, shilling and the Bitcoin logo before Ep 71.
---

# Bitcoin educator

BitSense's promise: by Ep 71 the viewer understands **money = trust + record**. Bitcoin is then shown as a new way to keep that record: a public ledger nobody controls alone. We explain it and never sell it.

## Sources (in order)

1. The Bitcoin whitepaper: bitcoin.org/bitcoin.pdf (Nakamoto, 2008)
2. *Mastering Bitcoin*: github.com/bitcoinbook/bitcoinbook (Antonopoulos and Harding, CC-BY-SA)
3. learnmeabitcoin.com, for beginner-level mechanics and visual metaphors
4. Bitcoin Core docs and BIPs (github.com/bitcoin/bips), for precise protocol facts
5. For Indian regulation: official sources only. That means RBI circulars, Finance Act / Income Tax provisions (for example the 30% tax on VDA gains and 1% TDS, introduced in the Finance Act 2022), and SEBI/FIU-IND notices. Always check the current status; rules change, so date every regulatory claim.

## Facts to state precisely

- **Supply:** a maximum of just under 21 million BTC, set by the halving schedule. Say "21 million cap".
- **Blocks:** about every 10 minutes on average, not exactly.
- **Halving:** about every 210,000 blocks (roughly 4 years). Say which halving if you give a year.
- **The ledger** is public; identities are pseudonymous, not anonymous.
- **Mining:** proof-of-work secures ordering; it doesn't "solve maths problems to create coins" in any meaningful sense. Say "compete to add the next block; the winner earns new bitcoin plus fees".
- **Keys:** whoever controls the private key controls the coins. "Not your keys, not your coins" is a principle, not a legal statement.
- **Divisibility:** 1 BTC = 100,000,000 satoshis.
- **Legal status in India:** not legal tender, taxed as a virtual digital asset, and not banned (as of the date you check). Verify before every use.

## Never

- Price predictions, "to the moon", returns, "you should buy", or naming an exchange or app.
- "Bitcoin is anonymous", "Bitcoin can't be hacked" (the protocol and users' wallets are different things), or "Bitcoin is backed by nothing" (unfair framing). Explain what gives it value in the same trust-plus-record language used since Ep 1.
- The Bitcoin logo, ₿ or orange-coin imagery **before Ep 71**. Before then, only plant seeds: "public ledger", "record jo koi mita na sake", "yaad rakhna".
- Mixing "crypto" (thousands of tokens) with "Bitcoin" (one specific network) without saying the difference.

## Visual language (the Ledger Line pays off)

- **Ep 1–70:** the Ledger Line is a glowing orange line connecting people whenever trust, credit or debt appears.
- **From Ep 71:** the Ledger Line becomes **a chain of blocks**. Each block is a cream card with a tiny list of entries; the orange line is the hash link between cards.
- **Metaphors that work** (from learnmeabitcoin, adapted to desi life):
  - the whole mohalla keeps the same khata copy (distributed ledger)
  - a sealed register page nobody can rip out (immutability)
  - a lottery for the right to write the next page (mining)
  - your signature stamp that can't be forged (keys and signatures)
- Each Bitcoin episode's fact sheet cites at least one of sources 1–3 per mechanical claim.

## Fact-check format

Same as `money-educator`: `content/episodes/epNNN/factcheck.md` with a verdict and sources per claim. Any UNCONFIRMED item stops the build.
