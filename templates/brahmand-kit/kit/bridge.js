// IV-AI Brahmand kit: the on-screen "Poori kahani" bridge line, worded from the long video's day and slot in
// launch/<week>/pack.json (long.day, long.slot), so a moved slot rewrites every Part's end card. No imports: the
// stage (browser) and check-pack.mjs (Node) both load this file. English only (27 Oct rule).
//   bridgeLine({ day: "Saturday", slot: "Evening, 19:00 IST (proposed)" })            -> "Full story: Saturday, 7 pm IST"
//   bridgeLine({ day: "Saturday", slot: "Evening, 19:30 IST" }, "Saturday")          -> "Full story: tonight, 7:30 pm IST"
export function hourLabel(slot) {
  const m = /(\d{1,2}):(\d{2})/.exec(String(slot || ""));
  if (!m) throw new Error(`bridgeLine: no HH:MM hour in the long video's slot "${slot}"`);
  const h = +m[1], min = +m[2], h12 = ((h + 11) % 12) + 1;
  return `${h12}${min ? ":" + m[2] : ""} ${h < 12 ? "am" : "pm"}`;
}
/** long = pack.long ({ day, slot }); partDay = the day the Part posts ("tonight" when it is the long video's day) */
export function bridgeLine(long, partDay = null) {
  if (!long || !long.day) throw new Error("bridgeLine: pack.long.day is missing");
  const when = partDay && partDay === long.day ? "tonight" : long.day;
  return `Full story: ${when}, ${hourLabel(long.slot)} IST`;
}
