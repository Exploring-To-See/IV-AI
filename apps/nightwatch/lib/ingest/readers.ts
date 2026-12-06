/** The readers the scheduled run uses, one per allowed method. Unconfigured = undefined (skipped). */
import type { Candidate, SourceRecord } from "./types.ts";
import type { Reader } from "./run.ts";
import { businessDiscovery, igConfigured, looksLikeEvent } from "./instagram.ts";
import { extractConfigured, extractFromPost } from "./extract.ts";
import { nightOf } from "./normalise.ts";

/** Posts older than this are not re-read (they were handled in earlier runs). */
const LOOKBACK_DAYS = 21;

export function readers(env: Record<string, string | undefined> = process.env, now = new Date()): Partial<Record<SourceRecord["method"], Reader>> {
  return {
    "instagram-business-discovery": async (s) => {
      if (!s.instagram || !igConfigured(env) || !extractConfigured(env)) return undefined;
      const profile = await businessDiscovery(s.instagram, { env, limit: 12 });
      const since = now.getTime() - LOOKBACK_DAYS * 86_400_000;
      const posts = profile.posts.filter((p) => Date.parse(p.timestamp) >= since && looksLikeEvent(p.caption));
      const out: Candidate[] = [];
      for (const p of posts) out.push(...(await extractFromPost(p, { handle: s.instagram, city: s.city, sourceId: s.id, today: nightOf(now.toISOString()) }, { env })));
      return out;
    },
    // partner-feed, allevents-api and jsonld-permitted get readers as permissions and keys arrive.
  };
}
