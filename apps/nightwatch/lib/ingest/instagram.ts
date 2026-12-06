/**
 * Instagram, the official way: Business Discovery from Nightwatch's own Instagram professional
 * account (Graph API, Standard Access). Reads public Business/Creator accounts only. Never scrape
 * instagram.com. Docs: research/nightwatch/data/SOURCES-ACCESS.md (section B).
 * Env: META_IG_USER_ID, META_ACCESS_TOKEN, META_GRAPH_VERSION (e.g. v27.0).
 */
export interface IgPost {
  id: string;
  caption?: string;
  mediaType?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  permalink: string;
  timestamp: string;
}

export interface IgProfile { handle: string; followers?: number; mediaCount?: number; posts: IgPost[] }

type Env = Record<string, string | undefined>;
export const igConfigured = (env: Env = process.env) => !!(env.META_IG_USER_ID && env.META_ACCESS_TOKEN);

export async function businessDiscovery(handle: string, opts: { env?: Env; limit?: number; fetchImpl?: typeof fetch } = {}): Promise<IgProfile> {
  const env = opts.env ?? process.env;
  if (!igConfigured(env)) throw new Error("Instagram not configured: set META_IG_USER_ID and META_ACCESS_TOKEN");
  const v = env.META_GRAPH_VERSION || "v27.0";
  const h = handle.replace(/^@/, "").trim();
  const fields = `business_discovery.username(${h}){followers_count,media_count,media.limit(${opts.limit ?? 12}){id,caption,media_type,media_url,thumbnail_url,permalink,timestamp}}`;
  const url = `https://graph.facebook.com/${v}/${env.META_IG_USER_ID}?fields=${encodeURIComponent(fields)}&access_token=${encodeURIComponent(env.META_ACCESS_TOKEN!)}`;
  const res = await (opts.fetchImpl ?? fetch)(url);
  const body = (await res.json()) as { business_discovery?: { followers_count?: number; media_count?: number; media?: { data?: Record<string, string>[] } }; error?: { message: string; code: number } };
  if (!res.ok || body.error) throw new Error(`Instagram ${h}: ${body.error?.message ?? res.status}`);
  const bd = body.business_discovery ?? {};
  return {
    handle: h,
    followers: bd.followers_count,
    mediaCount: bd.media_count,
    posts: (bd.media?.data ?? []).map((m) => ({ id: m.id, caption: m.caption, mediaType: m.media_type, mediaUrl: m.media_url, thumbnailUrl: m.thumbnail_url, permalink: m.permalink, timestamp: m.timestamp })),
  };
}

/** Cheap first pass before paying for extraction: does this post look like an event announcement? */
export function looksLikeEvent(caption = ""): boolean {
  const c = caption.toLowerCase();
  const signals = [/\b(tonight|this (fri|sat|sun)|friday|saturday|sunday|thursday)\b/, /\b\d{1,2}(st|nd|rd|th)?\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/, /\b(dj|line ?up|b2b|live set|gig|night|party|guest ?list|entry|tickets?|cover|rsvp|doors)\b/, /\b\d{1,2}(:\d{2})?\s*(pm|am)\b/, /(₹|rs\.?\s?\d)/];
  return signals.filter((r) => r.test(c)).length >= 2;
}
