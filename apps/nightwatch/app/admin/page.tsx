import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ExternalLink, X } from "lucide-react";
import { adminEnabled, isAdmin, setupStatus } from "@/lib/admin";
import { SOURCES } from "@/lib/data/sources";
import { CITIES } from "@/lib/data/catalog";
import { addSource, login, logout } from "./actions";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const NOTES: Record<string, string> = {
  empty: "Paste a link or an Instagram handle first.",
  nodb: "Not saved: the database isn't connected yet (see Setup). Keep the link and add it again once it's connected.",
  soon: "Database is connected; saving links arrives in the next build run.",
};
const TYPES = [["platform", "Ticket platforms"], ["venue", "Venues"], ["promoter", "Promoters"]] as const;

export default async function Admin({ searchParams }: { searchParams: Promise<{ city?: string; e?: string; n?: string }> }) {
  if (!adminEnabled()) notFound();
  const { city = "kolkata", e, n } = await searchParams;
  if (!(await isAdmin())) {
    return (
      <form action={login} className="gutter mx-auto grid max-w-[360px] gap-3 pt-20">
        <h1 className="display text-[44px]">Admin</h1>
        <input name="password" type="password" required autoFocus placeholder="Password" aria-label="Password" className="h-12 rounded-full border border-line bg-slab px-5 outline-none focus:border-uv" />
        {e && <p className="text-[13px] text-ember">Wrong password.</p>}
        <button className="h-12 rounded-full bg-uv font-semibold text-ink">Open</button>
      </form>
    );
  }
  const status = setupStatus();
  const rows = SOURCES.filter((s) => s.city === city || s.city === "india");
  return (
    <div className="gutter mx-auto grid max-w-[1200px] gap-10 pb-20 pt-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[13px] text-smoke">Nightwatch control room</p><h1 className="display text-[clamp(44px,7vw,80px)]">Sources</h1></div>
        <form action={logout}><button className="text-[13px] text-smoke hover:text-bone">Sign out</button></form>
      </header>

      <section aria-label="Setup" className="grid gap-2 sm:grid-cols-5">
        {status.map((s) => (
          <div key={s.key} className="rounded-xl bg-slab p-4">
            <p className="flex items-center gap-2 font-semibold">{s.ok ? <Check className="h-4 w-4 text-mint" /> : <X className="h-4 w-4 text-ember" />}{s.key}</p>
            {!s.ok && <p className="mt-1 text-[12px] text-smoke">Needs {s.need}</p>}
          </div>
        ))}
      </section>

      <nav aria-label="City" className="flex flex-wrap gap-1.5">
        {CITIES.map((c) => <Link key={c.slug} href={`/admin?city=${c.slug}`} className={cn("h-9 rounded-full px-4 text-[14px] leading-9", c.slug === city ? "bg-bone text-ink" : "border border-line")}>{c.name} <span className="opacity-60">{SOURCES.filter((s) => s.city === c.slug).length}</span></Link>)}
      </nav>

      <form action={addSource} className="grid gap-2 rounded-2xl bg-slab p-4 sm:grid-cols-[1fr_auto_auto]">
        <input type="hidden" name="city" value={city} />
        <input name="link" placeholder="Paste a ticket page, website or Instagram link (or @handle)" aria-label="Link" className="h-12 rounded-full border border-line bg-ink px-5 outline-none focus:border-uv" />
        <select name="type" aria-label="Kind" className="h-12 rounded-full border border-line bg-ink px-4"><option value="venue">Venue</option><option value="promoter">Promoter</option><option value="platform">Ticket platform</option></select>
        <button className="h-12 rounded-full bg-uv px-6 font-semibold text-ink">Add for vetting</button>
        {n && NOTES[n] && <p className="text-[13px] text-smoke sm:col-span-3">{NOTES[n]}</p>}
      </form>

      {TYPES.map(([t, label]) => {
        const list = rows.filter((s) => s.type === t);
        return (
          <section key={t} className="grid gap-3">
            <h2 className="flex items-baseline gap-2 text-[22px] font-semibold">{label}<span className="text-[14px] font-normal text-smoke">{list.length}</span></h2>
            <ul className="divide-y divide-line rounded-2xl border border-line">
              {list.map((s) => (
                <li key={s.id} className="grid gap-1 p-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_auto] md:items-center md:gap-6">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{s.name}</p>
                    <p className="flex flex-wrap gap-x-3 text-[13px] text-smoke">
                      {s.instagram && <a href={`https://www.instagram.com/${s.instagram}/`} target="_blank" rel="noreferrer" className="hover:text-bone">@{s.instagram}</a>}
                      {s.url && <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-bone">site<ExternalLink className="h-3 w-3" /></a>}
                      {s.evidence && <a href={s.evidence} target="_blank" rel="noreferrer" className="hover:text-bone">evidence</a>}
                    </p>
                  </div>
                  <p className="line-clamp-2 text-[13px] text-smoke">{s.note}</p>
                  <p className="flex items-center gap-2 text-[12px]">
                    <span className={cn("rounded-full px-2.5 py-1", s.verified === false ? "bg-ember/15 text-ember" : "bg-white/5 text-smoke")}>{s.verified === false ? "unverified" : s.method.replace(/-/g, " ")}</span>
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-smoke">{s.status}</span>
                  </p>
                </li>
              ))}
              {!list.length && <li className="p-4 text-[14px] text-smoke">None yet for this city.</li>}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
