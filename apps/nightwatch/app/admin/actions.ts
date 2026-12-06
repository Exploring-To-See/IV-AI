"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, isAdmin, passwordOk, sessionValue } from "@/lib/admin";

export async function login(form: FormData) {
  if (!passwordOk(String(form.get("password") ?? ""))) redirect("/admin?e=1");
  (await cookies()).set(COOKIE, sessionValue(), { httpOnly: true, secure: true, sameSite: "lax", path: "/admin", maxAge: 60 * 60 * 24 * 30 });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
  redirect("/admin");
}

/** Add a link to the registry. Saved once the database is connected; until then it says so. */
export async function addSource(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const link = String(form.get("link") ?? "").trim();
  const city = String(form.get("city") ?? "kolkata");
  if (!link) redirect(`/admin?city=${city}&n=empty`);
  if (!process.env.DATABASE_URL) redirect(`/admin?city=${city}&n=nodb`);
  // Database write lands with lib/db.ts (BACKLOG: "Admin writes").
  redirect(`/admin?city=${city}&n=soon`);
}
