"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, MapPin, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { CITY_OPTIONS } from "@/lib/nav";
import { useStore } from "./store";
import { Logo } from "./logo";
import { DesktopTabs } from "./tab-bar";
import { cn } from "@/lib/cn";

/** Direction A header: logo, (desktop) the four tabs, the city pill. Nothing else. */
export function Header() {
  const path = usePathname();
  const router = useRouter();
  const { homeCity, setHomeCity } = useStore();
  const seg = path.split("/")[1];
  const onCity = CITY_OPTIONS.find((c) => c.slug === seg);
  const current = onCity?.slug ?? (path === "/" ? "" : homeCity ?? "");
  const label = CITY_OPTIONS.find((c) => c.slug === current)?.name ?? "All India";
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => { dlg.current?.close(); }, [path]);

  const pick = (slug: string) => {
    if (slug) setHomeCity(slug);
    dlg.current?.close();
    const tonight = path === "/" || (onCity && path.split("/").length === 2);
    if (tonight || !slug) router.push(slug ? `/${slug}` : "/");
  };

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-line bg-ink/90 backdrop-blur-xl">
      <div className="gutter mx-auto flex h-14 max-w-[1560px] items-center justify-between gap-3 md:h-16">
        <Link href={homeCity ? `/${homeCity}` : "/"} aria-label="Nightwatch, tonight" className="flex h-10 items-center"><Logo /></Link>
        <DesktopTabs />
        <button type="button" onClick={() => dlg.current?.showModal()} aria-haspopup="dialog"
          className="flex h-10 flex-none items-center gap-1.5 rounded-full border border-line px-3 text-[14px] hover:border-smoke">
          <MapPin className="h-4 w-4 text-uv" /><span className="max-w-[92px] truncate">{label}</span><ChevronDown className="h-4 w-4 text-smoke" />
        </button>
      </div>
      <dialog ref={dlg} aria-labelledby="city-title" onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        className="m-0 mt-auto w-full max-w-none rounded-t-[18px] border border-line bg-slab p-5 pb-[calc(20px+env(safe-area-inset-bottom,0px))] text-bone backdrop:bg-black/60 md:m-auto md:max-w-[470px] md:rounded-[18px]">
        <div className="flex items-center justify-between">
          <h2 id="city-title" className="display text-[34px]">Choose your city</h2>
          <button type="button" onClick={() => dlg.current?.close()} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-line"><X className="h-4 w-4" /></button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {[{ slug: "", name: "All India" }, ...CITY_OPTIONS].map((c) => (
            <button key={c.slug || "all"} type="button" onClick={() => pick(c.slug)} aria-pressed={c.slug === current}
              className={cn("h-10 rounded-full px-4 text-[14px]", c.slug === current ? "bg-bone text-ink" : "border border-line hover:border-smoke")}>{c.name}</button>
          ))}
        </div>
      </dialog>
    </header>
  );
}
