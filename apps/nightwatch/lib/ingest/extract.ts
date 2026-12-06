/**
 * Turns an Instagram post (caption + poster) into a Candidate with Claude, via a forced tool call
 * so the answer is always JSON. Unknown fields stay empty: never guess a date, time or price.
 * Env: ANTHROPIC_API_KEY, NIGHTWATCH_EXTRACT_MODEL (the model id lives only in env, never in code).
 */
import type { Candidate } from "./types.ts";
import type { IgPost } from "./instagram.ts";
import { canonicalUrl, toIst } from "./normalise.ts";

type Env = Record<string, string | undefined>;
export const extractConfigured = (env: Env = process.env) => !!(env.ANTHROPIC_API_KEY && env.NIGHTWATCH_EXTRACT_MODEL);

const TOOL = {
  name: "record_events",
  description: "Record every nightlife event announced in this post. Return an empty list if it announces none.",
  input_schema: {
    type: "object",
    properties: {
      events: {
        type: "array",
        items: {
          type: "object",
          properties: {
            title: { type: "string" },
            date: { type: "string", description: "YYYY-MM-DD, only if the post states or clearly implies it" },
            start_time: { type: "string", description: "HH:MM 24h IST, only if stated" },
            venue: { type: "string" },
            city: { type: "string" },
            artists: { type: "array", items: { type: "string" } },
            price_from_inr: { type: "number", description: "Lowest stated price in rupees; 0 only if it says free" },
            ticket_url: { type: "string" },
            cancelled: { type: "boolean" },
            postponed: { type: "boolean" },
            confidence: { type: "number", description: "0 to 1" },
          },
          required: ["title", "confidence"],
        },
      },
    },
    required: ["events"],
  },
} as const;

export function extractionRequest(post: IgPost, ctx: { handle: string; city: string; today: string }, model: string) {
  const text = [
    `Instagram post by @${ctx.handle} (a ${ctx.city} nightlife account). Today is ${ctx.today} (IST). Posted ${post.timestamp}.`,
    "Rules: use only what the post says. Leave a field out if it is not stated. A weekday with no date means the next such day after the post time. Times are IST.",
    `Caption:\n${post.caption ?? "(no caption)"}`,
  ].join("\n\n");
  const img = post.mediaType === "VIDEO" ? post.thumbnailUrl : post.mediaUrl;
  return {
    model,
    max_tokens: 1200,
    tools: [TOOL],
    tool_choice: { type: "tool", name: TOOL.name },
    messages: [{ role: "user", content: [...(img ? [{ type: "image", source: { type: "url", url: img } }] : []), { type: "text", text }] }],
  };
}

interface Raw { title: string; date?: string; start_time?: string; venue?: string; city?: string; artists?: string[]; price_from_inr?: number; ticket_url?: string; cancelled?: boolean; postponed?: boolean; confidence: number }

export function candidatesFromTool(raw: { events?: Raw[] }, post: IgPost, sourceId: string, city: string): Candidate[] {
  return (raw.events ?? []).filter((e) => e.title).map((e) => ({
    sourceId,
    sourceUrl: canonicalUrl(post.permalink),
    title: e.title.trim(),
    startsAt: e.date ? toIst(`${e.date}T${/^\d{2}:\d{2}$/.test(e.start_time ?? "") ? e.start_time : "21:00"}:00`) : undefined,
    venueName: e.venue?.trim() || undefined,
    city: e.city?.trim() || city,
    artists: e.artists ?? [],
    organizers: [],
    priceFrom: typeof e.price_from_inr === "number" && e.price_from_inr >= 0 ? Math.round(e.price_from_inr) : undefined,
    ticketUrl: e.ticket_url ? canonicalUrl(e.ticket_url) : undefined,
    image: post.mediaUrl ?? post.thumbnailUrl,
    cancelled: !!e.cancelled,
    postponed: !!e.postponed,
    // No stated time means we used 9 PM as a placeholder: always a human check.
    confidence: Math.max(0, Math.min(1, e.confidence)) * (e.start_time ? 1 : 0.7),
  }));
}

export async function extractFromPost(post: IgPost, ctx: { handle: string; city: string; sourceId: string; today: string }, opts: { env?: Env; fetchImpl?: typeof fetch } = {}): Promise<Candidate[]> {
  const env = opts.env ?? process.env;
  if (!extractConfigured(env)) throw new Error("Extraction not configured: set ANTHROPIC_API_KEY and NIGHTWATCH_EXTRACT_MODEL");
  const res = await (opts.fetchImpl ?? fetch)("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY!, "anthropic-version": "2023-06-01" },
    body: JSON.stringify(extractionRequest(post, ctx, env.NIGHTWATCH_EXTRACT_MODEL!)),
  });
  const body = (await res.json()) as { content?: { type: string; input?: { events?: Raw[] } }[]; error?: { message: string } };
  if (!res.ok) throw new Error(`Extraction failed: ${body.error?.message ?? res.status}`);
  const tool = body.content?.find((b) => b.type === "tool_use");
  return candidatesFromTool(tool?.input ?? {}, post, ctx.sourceId, ctx.city);
}
