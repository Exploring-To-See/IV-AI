"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, Moon, Search } from "lucide-react";
import { CITY_OPTIONS } from "@/lib/nav";
import { useStore } from "./store";
import { cn } from "@/lib/cn";

/** Direction A's four tabs. Bottom bar on phones, centred in the header on desktop. */
export function useTabs() {
  const path = usePathname();
  const { homeCity } = useStore();
  const seg = path.split("/")[1];
  const isCity = CITY_OPTIONS.some((c) => c.slug === seg);
  const city = isCity ? seg : homeCity;
  return [
    { href: city ? `/${city}` : "/", label: "Tonight", icon: Moon, active: path === "/" || (isCity && path.split("/").length === 2) || path.startsWith("/event") },
    { href: "/explore", label: "Explore", icon: Compass, active: ["/explore", "/tours", "/festivals", "/artist", "/venue", "/promoter", "/nights"].some((p) => path.startsWith(p)) || (isCity && path.split("/").length > 2) },
    { href: "/search", label: "Search", icon: Search, active: path.startsWith("/search") },
    { href: "/following", label: "Following", icon: Heart, active: path.startsWith("/following") },
  ];
}

export function TabBar() {
  const tabs = useTabs();
  return (
    <nav aria-label="Tabs" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-xl md:hidden">
      <div className="flex justify-around">
        {tabs.map((t) => (
          <Link key={t.label} href={t.href} aria-current={t.active ? "page" : undefined} className={cn("grid min-w-[72px] justify-items-center gap-1 py-2.5 text-[12px]", t.active ? "text-uv" : "text-smoke")}>
            <t.icon className="h-5 w-5" strokeWidth={1.7} />
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function DesktopTabs() {
  const tabs = useTabs();
  return (
    <nav aria-label="Tabs" className="hidden min-w-0 items-center gap-0 md:flex lg:gap-1">
      {tabs.map((t) => (
        <Link key={t.label} href={t.href} aria-current={t.active ? "page" : undefined} className={cn("flex h-10 items-center gap-2 rounded-full px-2.5 text-[14px] transition lg:px-4", t.active ? "text-uv" : "text-smoke hover:text-bone")}>
          <t.icon className="hidden h-[18px] w-[18px] lg:block" strokeWidth={1.7} />
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
