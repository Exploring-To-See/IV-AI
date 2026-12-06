import { NextResponse } from "next/server";
import { SOURCES } from "@/lib/data/sources";
import { MemoryStore, runIngest } from "@/lib/ingest/run";
import { readers } from "@/lib/ingest/readers";

/**
 * The twice-daily data run (12 PM and 12 AM IST), called by .github/workflows/nightwatch-ingest.yml
 * with `Authorization: Bearer $CRON_SECRET`. Until the database is connected it is a dry run:
 * it reads approved sources and reports what it would change, without saving.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 300;

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  const dry = !process.env.DATABASE_URL;
  const store = new MemoryStore(); // replaced by the Postgres store when lib/db.ts lands
  const report = await runIngest({ sources: SOURCES, readers: readers(), store });
  return NextResponse.json({ dryRun: dry, report, review: store.review.length });
}
