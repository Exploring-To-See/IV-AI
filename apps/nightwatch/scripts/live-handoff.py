"""
Convert ChatGPT's "handoff" JSON (city names, time, price text, ticketUrl, lastChecked) into the
live-events format, optionally appending it to a run file already in that format.
  python3 scripts/live-handoff.py <handoff.json> [run.json] > out.json   then   npm run live:add -- out.json
Source notes inside descriptions are dropped; artwork URLs are not carried over (rights unclear).
"""
import json, re, sys
src = json.load(open(sys.argv[1]))
pasted = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else {"generatedAt": None, "events": []}
AREAS = {"Santacruz West", "Vasant Vihar", "Bellandur", "Vagator", "Kalyani Nagar", "Porur", "The Mills, Bund Garden Road"}
NOTE = re.compile(r"sourced|not stated|listing states|confirm|verify|spells|no map pin|venue cover is mandatory|requires|District says", re.I)
GENRE = {"techno": ["techno"], "house": ["house"], "bollywood": ["bollywood"]}
rows = []
for e in src["events"]:
    venue, area = e["venue"], None
    if "," in venue:
        v, rest = [s.strip() for s in venue.split(",", 1)]
        if rest in AREAS: venue, area = v, rest
        elif v.lower().startswith("venue to be announced"): venue = "Venue to be announced"
    desc = e.get("description") or ""
    age = re.search(r"\b(18|21)\+", desc)
    sentences = [s.strip() for s in re.split(r"(?<=\.)\s+", desc) if s.strip()]
    keep = [s for s in sentences if not NOTE.search(s) and not re.match(r"^(18|21)\+", s) and s != "ID required."]
    if "presale" in e: keep.append("Presale sold out; general sale is live.")
    keep = [re.sub(r"; exact music mix unspecified on event page", "", k) for k in keep]
    nums = [int(n.replace(",", "")) for n in re.findall(r"₹([\d,]+)", e["price"])]
    cover, cover_note, policy = None, None, None
    m = re.search(r"\+ ₹([\d,]+) venue cover", e["price"])
    if m:
        cover = int(m.group(1).replace(",", ""))
        if re.search(r"redeemable", desc, re.I): cover_note = "Redeemable on food and drinks, subject to terms"
    if re.search(r"mandatory venue cover ₹[\d,]+–₹[\d,]+", e["price"]):
        policy = "Mandatory venue cover of " + re.search(r"₹[\d,]+–₹[\d,]+", e["price"]).group(0) + ", depending on arrival time"
    rows.append({
        "title": e["title"], "city": e["city"], "date": e["date"], "startTime": e.get("time"), "endTime": None,
        "venue": venue, "area": area, "artists": e.get("artists") or None, "promoter": None,
        "genres": GENRE.get(e["genre"].lower()), "priceFrom": nums[0] if nums else None,
        "status": e["status"], "bookingUrl": e["ticketUrl"], "bookingSeller": e["sourceName"],
        "instagram": None, "sourceUrl": e["sourceUrl"], "sourceName": e["sourceName"], "sourceKind": "ticketing",
        "checkedAt": e["lastChecked"], "description": " ".join(keep) or None,
        "minAge": int(age.group(1)) if age else None, "entryPolicy": policy, "cover": cover, "coverNote": cover_note,
        "dressCode": None,
    })
out = {"generatedAt": pasted.get("generatedAt") or src.get("asOf"), "generatedBy": "chatgpt", "events": pasted["events"] + rows}
json.dump(out, sys.stdout, indent=1, ensure_ascii=False)
