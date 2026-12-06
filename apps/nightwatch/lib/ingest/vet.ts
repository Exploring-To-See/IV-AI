/**
 * First-pass vetting of a candidate source (venue, promoter or platform). The AI note and Ishan's
 * weekly decision come after; this score just orders the list. Reasons are shown in admin.
 */
export interface SourceStats {
  followers?: number;
  postsLast30?: number;
  eventPostsLast30?: number;
  daysSinceLastPost?: number;
  /** How many approved sources mention or tag it (organisers, venues, platforms). */
  mentionedBy?: number;
  inCity?: boolean;
  verifiedHandle?: boolean;
}

export function vetSource(s: SourceStats): { score: number; verdict: "add" | "watch" | "skip"; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];
  const add = (n: number, why: string) => { score += n; reasons.push(`${n > 0 ? "+" : ""}${n} ${why}`); };
  if (s.verifiedHandle) add(15, "handle verified from a second source"); else add(-10, "handle not verified");
  if (s.inCity === false) add(-30, "not in a Nightwatch city");
  if ((s.eventPostsLast30 ?? 0) >= 4) add(30, "posts events every week"); else if ((s.eventPostsLast30 ?? 0) >= 1) add(15, "posted an event this month");
  if (s.daysSinceLastPost !== undefined) { if (s.daysSinceLastPost > 60) add(-30, "quiet for 60+ days"); else if (s.daysSinceLastPost <= 7) add(10, "active this week"); }
  if ((s.followers ?? 0) >= 10_000) add(15, "10k+ followers"); else if ((s.followers ?? 0) >= 1_000) add(8, "1k+ followers");
  if ((s.mentionedBy ?? 0) >= 2) add(15, "tagged by 2+ tracked sources"); else if ((s.mentionedBy ?? 0) === 1) add(6, "tagged by a tracked source");
  score = Math.max(0, Math.min(100, score + 20));
  return { score, verdict: score >= 60 ? "add" : score >= 35 ? "watch" : "skip", reasons };
}
