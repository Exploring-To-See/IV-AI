import json, sys
import os
D = os.path.dirname(os.path.abspath(__file__)) + "/"
OUT = sys.argv[1]
j = json.load(open(D + "ep01.json", encoding="utf-8"))

def ts(sec):
    sec = int(round(sec)); return f"{sec//60}:{sec%60:02d}"

yt = "\n".join(f"{ts(c['start'])} {c['title']}" for c in j["chapters"])
facts = [
# id, claim, where, url, status
("F1", "Hawking held a party for time travellers on 28 June 2009 at Gonville and Caius College, Cambridge, and sent the invitations only after it", "1.1, 8.3", "https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party", "read (secondary; cites The Daily Telegraph and Live Science)"),
("F2", "Champagne, balloons and nibbles were laid out", "1.1", "https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party", "read (secondary)"),
("F3", "Hawking called it \"experimental evidence that time travel is not possible\"", "1.1 (\"experiment\"), 8.3", "https://en.wikipedia.org/wiki/Hawking%27s_time_traveller_party", "read (secondary; cites BBC News and Ars Technica)"),
("F4", "Hawking, 2012 Seattle Science Festival: \"I gave a party for time-travellers, but I didn't send out the invitations until after the party\" and \"I sat there a long time, but no one came\"", "8.3", "https://www.sciencealert.com/stephen-hawking-s-memorial-service-is-open-to-time-travellers", "read (secondary, reported quote)"),
("F5", "Newton's picture: \"Absolute, true, and mathematical time, from its own nature, passes equably without relation to anything external\"", "2.1", "https://plato.stanford.edu/entries/newton-stm/", "read"),
("F6", "In 1905 Einstein published the paper \"On the Electrodynamics of Moving Bodies\" (special relativity)", "2.1, 2.2", "https://en.wikipedia.org/wiki/Special_relativity ; https://physicsworld.com/a/a-very-brief-history-of-relativity/", "read"),
("F7", "\"The speed of light in vacuum is the same for all observers, regardless of the motion of light source or observer\"", "2.2, 2.3", "https://en.wikipedia.org/wiki/Special_relativity", "read (secondary)"),
("F8", "c = 299,792,458 m/s, exact (\"about 3 lakh km per second\")", "2.2", "https://physics.nist.gov/cgi-bin/cuu/Value?c", "read"),
("F9", "Light goes round the Earth about 7.5 times in one second", "2.2", "Earth equatorial radius 6,378.137 km: https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html", "our arithmetic: 2π × 6,378.137 = 40,075 km; 299,792 ÷ 40,075 = 7.48"),
("F10", "Moving clocks tick slower for an outside observer (time dilation); the light clock shows why; it applies to every process, including ageing", "2.4, 2.5", "https://en.wikipedia.org/wiki/Special_relativity", "read (secondary); light-clock picture is the standard textbook derivation, not quoted from the page"),
("F11", "At everyday speeds the effect is too small for ordinary clocks; atomic clocks are needed", "2.5", "NIST 2010 page (speeds of \"several meters per second\" needed atomic clocks): https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale", "read"),
("F12", "October 1971: Hafele and Keating flew four cesium-beam atomic clocks round the world twice on commercial jet flights, eastward then westward, compared with the US Naval Observatory time scale", "3.1", "https://hyperphysics.gsu.edu/hbase/Relativ/airtim.html ; https://en.wikipedia.org/wiki/Hafele%E2%80%93Keating_experiment", "read"),
("F13", "Measured: eastward −59 ± 10 ns, westward +273 ± 7 ns; predicted −40 ± 23 ns and +275 ± 21 ns; published in Science, 1972", "3.2", "same as F12", "read"),
("F14", "The east/west difference comes from speed and height together, with Earth's own eastward spin making the eastbound plane faster in the non-rotating frame", "3.2", "https://hyperphysics.gsu.edu/hbase/Relativ/airtim.html", "read (numbers); the explanation is standard physics, simplified, not quoted from the page"),
("F15", "1 nanosecond = one billionth (ek arabvaan hissa) of a second", "3.2", "SI prefix nano = 10⁻⁹", "verified (definition)"),
("F16", "Muons are made when cosmic rays hit the upper atmosphere; mean lifetime about 2.2 µs", "3.3", "https://en.wikipedia.org/wiki/Rossi%E2%80%93Hall_experiment", "read (secondary)"),
("F17", "Without time dilation a muon at nearly light speed would travel only about 660 m", "3.4", "inputs F8 and F16", "our arithmetic: 299,792,458 m/s × 2.2 × 10⁻⁶ s = 659.5 m"),
("F18", "1940: Rossi and Hall counted muons at Echo Lake (3,240 m) and Denver (1,616 m); speeds above 0.99 c; results confirmed time dilation \"in a qualitative manner\"", "3.4", "https://en.wikipedia.org/wiki/Rossi%E2%80%93Hall_experiment", "read (secondary)"),
("F19", "1915: general relativity, gravity as a curvature of space-time (field equations presented in November 1915)", "4.1", "https://physicsworld.com/a/a-very-brief-history-of-relativity/", "read"),
("F20", "Clocks run faster higher up; NIST (2010) measured it with two aluminium-ion clocks 33 cm (about 1 foot) apart", "4.1–4.3", "https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale", "read"),
("F21", "\"You age faster when you stand a couple of steps higher on a staircase\": about 90 billionths of a second over a 79-year lifetime", "4.3", "same as F20", "read"),
("F22", "2022: JILA measured gravitational time dilation across about 1 mm in a cloud of strontium atoms (Nature, 17 Feb 2022 issue)", "4.4", "https://www.nist.gov/node/1693351", "read"),
("F23", "Head (1.7 m above the feet) ages a few hundred nanoseconds more over a lifetime", "4.4", "g = 9.81 m/s², h = 1.7 m, 79 years", "our arithmetic: g·h/c² × 79 yr = 463 ns; same formula gives 89.8 ns for 33 cm, matching NIST's 90 ns (F21)"),
("F24", "GPS satellites orbit at about 20,200 km and circle the Earth twice a day", "5.1", "https://www.gps.gov/space-segment", "read"),
("F25", "Each GPS satellite carries an atomic clock; a receiver times signals from several satellites (at least 4 always visible, usually 6 to 12 used) and computes its position", "5.2", "https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html", "read"),
("F26", "GPS clocks must be known to 20 to 30 ns", "5.2", "same as F25", "read"),
("F27", "Light travels about 30 cm in 1 ns and about 300 m in 1 µs", "5.2, Short", "F8", "our arithmetic: 299,792,458 × 10⁻⁹ = 0.30 m; × 10⁻⁶ = 300 m"),
("F28", "Satellites move at about 14,000 km/h: clocks fall behind about 7 µs a day (special relativity) but run ahead about 45 µs a day (general relativity); net about +38 µs a day", "5.3", "same as F25", "read"),
("F29", "Uncorrected, position errors would grow by about 10 km each day", "5.4", "same as F25", "read"),
("F30", "\"A week = 70 km\"", "5.4", "F29 × 7", "our arithmetic"),
("F31", "Engineers correct it in advance (onboard clocks designed to tick at a slower frequency before launch; receivers apply the rest)", "5.4, Short", "same as F25", "read"),
("F32", "Going to the future by moving fast or staying near mass is established physics", "6.1", "F12–F22 (all read)", "verified by the experiments above"),
("F33", "ISS: about 17,500 mph (≈28,000 km/h), average altitude about 250 miles (≈400 km), 16 orbits a day", "6.2", "https://www.nasa.gov/international-space-station/space-station-facts-and-figures/ ; https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-the-international-space-station-grades-5-8/", "read (km conversions ours)"),
("F34", "On the ISS the speed effect beats the height effect; 6 months there = about 4.5 ms less ageing", "6.2", "v = 7.66 km/s, h = 400 km, GM = 3.986 × 10¹⁴ m³/s²", "our arithmetic: v²/2c² = 3.26 × 10⁻¹⁰ minus GM(1/R − 1/(R+h))/c² = 0.41 × 10⁻¹⁰ → 2.85 × 10⁻¹⁰ × 182.5 days = 4.5 ms (4.7 ms at 7.82 km/s)"),
("F35", "Parker Solar Probe, 24 Dec 2024: about 430,000 mph, \"faster than any human-made object has ever moved\"", "6.3", "https://science.nasa.gov/science-research/heliophysics/nasas-parker-solar-probe-makes-history-with-closest-pass-to-sun/", "read"),
("F36", "That is about 7 lakh km/h and less than 1/1,500 of light speed", "6.3", "F35, F8", "our arithmetic: 430,000 × 1.609 = 692,000 km/h = 192 km/s = 0.064% of c (1/1,560)"),
("F37", "At 99.5% of light speed a clock runs about 10 times slower: 1 year on board = about 10 years on Earth; a twin comes back 9 years younger", "6.4", "Lorentz factor", "our arithmetic: 1/√(1 − 0.995²) = 10.01 (acceleration phases ignored)"),
("F38", "Twin paradox: the travelling twin returns to an Earth that has aged more", "6.4", "https://en.wikipedia.org/wiki/Special_relativity", "read (secondary)"),
("F39", "No material object can travel faster than light in vacuum", "6.5", "https://en.wikipedia.org/wiki/Special_relativity", "read (secondary)"),
("F40", "The energy needed rises ever more steeply near light speed", "6.5", "E = γmc², γ → ∞ as v → c", "verified (standard formula; not quoted from a page we opened)"),
("F41", "Interstellar (2014): Kip Thorne was executive producer and science adviser; he shared the 2017 Nobel Prize in Physics", "6.6", "https://www.caltech.edu/about/news/barish-and-thorne-awarded-nobel-prize-physics-52463", "read"),
("F42", "In the film, 23 years pass on the Endurance while the crew is on the planet near the black hole", "6.6", "https://en.wikipedia.org/wiki/Interstellar_(film)", "read (secondary; film plot)"),
("F43", "Gödel presented models of general relativity that contain closed timelike curves (1949)", "7.1", "https://plato.stanford.edu/entries/time-travel/", "read (SEP section 4.1 and bibliography: Gödel 1949a, Reviews of Modern Physics 21: 447–450)"),
("F44", "Morris, Thorne and Yurtsever (PRL 61, 1446, 26 Sep 1988): if a civilization can create and maintain a wormhole it can be turned into a time machine; whether wormholes can exist rests on \"deep, ill-understood issues\" including quantum gravity", "7.2", "https://authors.library.caltech.edu/records/m644f-tbz27", "read"),
("F45", "The grandfather paradox is the most important objection to backward time travel; still debated", "7.3", "https://plato.stanford.edu/entries/time-travel/", "read"),
("F46", "Hawking (1992) proposed the chronology protection conjecture: physics prevents closed timelike curves, \"makes the universe safe for historians\"; it is unresolved whether quantum gravity prevents time machines", "7.4", "https://en.wikipedia.org/wiki/Chronology_protection_conjecture (APS abstract https://journals.aps.org/prd/abstract/10.1103/PhysRevD.46.603 not opened: 403)", "read (secondary)"),
("F47", "Sunlight takes about 8.3 minutes to reach us", "8.1, 8.4", "https://spaceplace.nasa.gov/light-year/en/", "read"),
("F48", "Andromeda is about 2.5 million light-years away; we see it as it was 2.5 million years ago", "8.2", "https://spaceplace.nasa.gov/light-year/en/", "read"),
("F49", "Andromeda can be seen as a fuzzy patch with unaided eyes from a dark site; its light left \"when our earliest ancestors figured out stone tools\"", "8.2", "https://science.nasa.gov/solar-system/skywatching/night-sky-network/catch-andromeda-rising/", "read"),
]
ft = ["| ID | Claim | Beat | Source | Status |", "|---|---|---|---|---|"]
for f in facts:
    ft.append("| " + " | ".join(x.replace("|", "/") for x in f) + " |")

tmpl = open(D + "ep01.tmpl.md", encoding="utf-8").read()
rep = {
 "{{TOTAL}}": ts(j["totals"]["total"]) + " (" + str(round(j["totals"]["total"])) + " s)",
 "{{WORDS}}": str(j["totals"]["words"]),
 "{{A_WORDS}}": str(j["totals"]["A"]), "{{B_WORDS}}": str(j["totals"]["B"]),
 "{{CHAPTERS_YT}}": yt,
 "{{CHAPTERS_TABLE}}": open(D + "ep01.chapters.md", encoding="utf-8").read(),
 "{{SCRIPT}}": open(D + "ep01.script.md", encoding="utf-8").read(),
 "{{FACTS}}": "\n".join(ft),
}
for k, v in rep.items():
    tmpl = tmpl.replace(k, v)
import re
tmpl = re.sub(r"\{\{T:([\d.]+)\}\}", lambda m: ts(j["beats"][m.group(1)]["start"]), tmpl)
assert "{{" not in tmpl, re.findall(r"\{\{[^}]*\}\}", tmpl)
open(OUT, "w", encoding="utf-8").write(tmpl)
print("facts", len(facts), "chars", len(tmpl))
