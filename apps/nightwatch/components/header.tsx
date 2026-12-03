"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, MapPin, Search } from "lucide-react";
import { RingingBell } from "./vendor/beui/ringing-bell";
import { useEffect, useRef, useState } from "react";
import { CITY_OPTIONS } from "@/lib/nav";
import { useStore } from "./store";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

export function Header({ unread }: { unread: number }) {
  const path = usePathname();
  const router = useRouter();
  const { homeCity, setHomeCity, user, openAuth } = useStore();
  const seg = path.split("/")[1];
  const current = CITY_OPTIONS.find((c) => c.slug === seg)?.slug ?? homeCity ?? "";
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!menu.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);

  const links = [
    { href: current ? `/${current}` : "/", label: "Tonight" },
    { href: "/tours", label: "Tours" },
    { href: "/festivals", label: "Festivals" },
    { href: "/nights/new-years-eve", label: "NYE" },
  ];

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="gutter mx-auto flex h-14 max-w-[1320px] items-center gap-2 min-[380px]:gap-3 sm:gap-5">
        <div className="relative" ref={menu}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-label={`City: ${CITY_OPTIONS.find((c) => c.slug === current)?.name ?? "All India"}`}
            className="flex h-10 flex-none items-center gap-1.5 rounded-full border border-line px-3 text-[13px] hover:border-smoke"
          >
            <MapPin className="h-3.5 w-3.5 text-uv" />
            <span className="hidden max-w-[92px] truncate min-[380px]:inline">{CITY_OPTIONS.find((c) => c.slug === current)?.name ?? "All India"}</span>
            <ChevronDown className="h-3.5 w-3.5 text-smoke" />
          </button>
          {open && (
            <div role="listbox" className="absolute left-0 top-10 z-50 grid w-56 gap-0.5 rounded-xl border border-line bg-slab p-1.5 shadow-2xl animate-rise">
              <Link href="/" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm text-smoke hover:bg-slab-2 hover:text-bone">All India</Link>
              {CITY_OPTIONS.map((c) => (
                <button
                  key={c.slug}
                  role="option"
                  aria-selected={c.slug === current}
                  onClick={() => { setHomeCity(c.slug); setOpen(false); router.push(`/${c.slug}`); }}
                  className={cn("flex justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-slab-2", c.slug === current && "text-uv")}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link href="/" aria-label="Nightwatch home" className="mr-auto flex h-10 items-center md:mr-0"><Logo /></Link>

        <form
          action="/search"
          className="hidden h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-line px-3.5 text-[13px] text-smoke focus-within:border-smoke md:flex"
          role="search"
        >
          <Search className="h-4 w-4 flex-none" />
          <input name="q" placeholder="Artist, venue, promoter or vibe" aria-label="Search" className="min-w-0 flex-1 bg-transparent text-bone outline-none placeholder:text-smoke" />
          {current && <input type="hidden" name="city" value={current} />}
        </form>

        <nav className="hidden items-center gap-5 text-[13px] lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className={cn("text-smoke hover:text-bone", (path === l.href || (l.href !== "/" && path.startsWith(l.href))) && "text-bone")}>{l.label}</Link>
          ))}
        </nav>

        <Link href="/search" aria-label="Search" className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line md:hidden"><Search className="h-4 w-4" /></Link>
        <Link href="/following" aria-label={`Notifications${unread ? `, ${unread} new` : ""}`} className="relative grid h-10 w-10 flex-none place-items-center rounded-full border border-line hover:border-smoke">
          <RingingBell count={unread} />
          {unread > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-ember px-1.5 font-mono text-[10px] leading-4 text-ink">{unread}</span>}
        </Link>
        {!user && (
          <button onClick={() => openAuth()} className="hidden h-10 rounded-full bg-bone px-4 text-[13px] font-medium text-ink sm:block">Sign in</button>
        )}
      </div>
    </header>
  );
}
