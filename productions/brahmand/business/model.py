"""IV-AI Brahmand cost + earnings model (10 Nov 2026). Every input is sourced in
research/business/brahmand-forecast-2026-11/FACTS.md or measured in production/ledger.md; ASSUMPTIONS are labelled.
Run: python3 -I model.py  -> model.json (read by forecast.html build)."""
import json
FX = 93.8579                                   # RBI/FBIL, 9 Nov 2026
usd = lambda x: round(x * FX)
# --- monthly tool prices (official pricing pages, seen 10 Nov) ---
P = {"claude_max": usd(100), "claude_ultra": usd(200), "heygen_creator": usd(29), "heygen_pro": usd(49),
     "suno_pro": usd(10), "x_premium": 650}     # X Premium India: ₹427-650 (sources conflict), take the high one
# --- measured HeyGen credits (ledger 9-10 Nov) ---
CR_REEL_NOW, CR_REEL_LEAN = 17, 12             # Reels 2-3: 16 clip credits + 1 voice; lean = reuse library (target)
CR_LONG_NOW, CR_LONG_LEAN = 40, 30             # ASSUMPTION: long video = ~60% reused Reel footage + ~5 new clips + voice
def cadence(name, reels, longs, lean):
    cr = reels * (CR_REEL_LEAN if lean else CR_REEL_NOW) + longs * (CR_LONG_LEAN if lean else CR_LONG_NOW)
    heygen = "heygen_creator" if cr <= 600 else "heygen_pro"
    claude = "claude_max" if lean else ("claude_ultra" if reels >= 28 else "claude_max")
    total = P[claude] + P[heygen] + P["suno_pro"] + P["x_premium"]
    return {"name": name, "reels": reels, "longs": longs, "credits": cr, "heygen": heygen, "claude": claude, "total": total}
C = [cadence("Daily, as built today", 30, 4, False), cadence("Daily, lean (recommended)", 30, 4, True),
     cadence("5 a week + long every 2 weeks", 22, 2, True), cadence("3 a week + 1 long a month", 13, 1, True)]
# --- revenue rates (third-party; low/high) ---
RPM_LONG = (25, 150)    # ₹ per 1,000 long views: AIR India CPM $0.74 x 55% share x ~2/3 monetised ≈ ₹25 (low); vidIQ India education ₹100-300 (use 150 as high)
RPM_SHORT = (0.75, 5)   # ₹ per 1,000 Shorts views: AIR India $0.008 (low); blogs ₹5-30 (use 5 as high)
def scen(key, title, anchor, yt_subs, ig_f, shorts_m, long_k, brand, fan, pool_ok):
    lo = long_k * 1000 * RPM_LONG[0] / 1000 + (shorts_m * 1e6 * RPM_SHORT[0] / 1000 if pool_ok else 0) + brand[0] + fan[0]
    hi = long_k * 1000 * RPM_LONG[1] / 1000 + (shorts_m * 1e6 * RPM_SHORT[1] / 1000 if pool_ok else 0) + brand[1] + fan[1]
    return dict(key=key, title=title, anchor=anchor, yt_subs=yt_subs, ig_f=ig_f, shorts_m=shorts_m, long_k=long_k,
                yt_long=(long_k * RPM_LONG[0], long_k * RPM_LONG[1]),
                yt_shorts=((shorts_m * 1000 * RPM_SHORT[0], shorts_m * 1000 * RPM_SHORT[1]) if pool_ok else (0, 0)),
                brand=brand, fan=fan, lo=round(lo), hi=round(hi))
S = [scen("A", "Slow build", "Kapwing's AI-voiced test channel: 157 days to 1,000 subs", 5_000, 5_000, 0.5, 20, (1_000, 12_000), (0, 0), False),
     scen("B", "Steady niche", "Faceless Hindi space peers: Sleep Over It 34K, Cosmion 22K, Science Documentaries 159K in 4 yrs", 40_000, 30_000, 4, 150, (16_000, 160_000), (2_000, 5_000), True),
     scen("C", "Breakout", "GetsetflySCIENCE averaged ~94K subs a month to 4.5M (2017-21); Antriksh TV ~58K a month", 500_000, 300_000, 40, 1_500, (300_000, 1_300_000), (10_000, 30_000), True)]
json.dump({"fx": FX, "prices": P, "cadence": C, "scenarios": S}, open("model.json", "w"), indent=1)
for c in C: print(c)
for s in S: print(s["key"], s["lo"], s["hi"])
