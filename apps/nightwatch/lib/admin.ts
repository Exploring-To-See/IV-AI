import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

/** Admin is locked by ADMIN_PASSWORD. With no password set it works only in local dev. */
export const COOKIE = "nw_admin";
const hash = (s: string) => createHash("sha256").update(`nightwatch-admin:${s}`).digest("hex");

export function adminEnabled() {
  return !!process.env.ADMIN_PASSWORD || process.env.NODE_ENV !== "production";
}
export function passwordOk(input: string) {
  const want = process.env.ADMIN_PASSWORD;
  if (!want) return process.env.NODE_ENV !== "production";
  const a = Buffer.from(hash(input)), b = Buffer.from(hash(want));
  return a.length === b.length && timingSafeEqual(a, b);
}
export const sessionValue = () => hash(process.env.ADMIN_PASSWORD ?? "dev");
export async function isAdmin() {
  if (!adminEnabled()) return false;
  if (!process.env.ADMIN_PASSWORD) return true; // local dev
  return (await cookies()).get(COOKIE)?.value === sessionValue();
}

/** What is connected. Shown at the top of admin so it's clear what the next setup step is. */
export function setupStatus() {
  const e = process.env;
  return [
    { key: "Database", ok: !!e.DATABASE_URL, need: "DATABASE_URL (Neon)" },
    { key: "Instagram", ok: !!(e.META_IG_USER_ID && e.META_ACCESS_TOKEN), need: "META_IG_USER_ID, META_ACCESS_TOKEN" },
    { key: "Poster reading", ok: !!(e.ANTHROPIC_API_KEY && e.NIGHTWATCH_EXTRACT_MODEL), need: "ANTHROPIC_API_KEY, NIGHTWATCH_EXTRACT_MODEL" },
    { key: "Schedule", ok: !!e.CRON_SECRET, need: "CRON_SECRET (also as a GitHub secret)" },
    { key: "Admin lock", ok: !!e.ADMIN_PASSWORD, need: "ADMIN_PASSWORD" },
  ];
}
