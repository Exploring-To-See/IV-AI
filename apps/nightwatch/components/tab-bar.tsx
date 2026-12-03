"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Moon, Route, Search } from "lucide-react";
import { CITY_OPTIONS } from "@/lib/nav";
import { useStore } from "./store";
import { cn } from "@/lib/cn";

/** Phone-only bottom navigation. */
export function TabBar() {
  const path = usePathname();
  const { homeCity } = useStore();
  const seg = path.split("/")[1];
  const city = CITY_OPTIONS.some((c) => c.slug === seg) ? seg : homeCity;
  const tabs = [
    { href: city ? `/${city}` : "/", label: "Tonight", icon: Moon, active: path === "/" || CITY_OPTIONS.some((c) => c.slug === seg) || path.startsWith("/event") },
    { href: "/search", label: "Search", icon: Search, active: path.startsWith("/search") },
    { href: "/tours", label: "Tours", icon: Route, active: path.startsWith("/tours") || path.startsWith("/festivals") || path.startsWith("/artist") },
    { href: "/following", label: "Following", icon: Bell, active: path.startsWith("/following") },
  ];
  return (
    <nav aria-label="Tabs" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-slab/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-xl md:hidden">
      <div className="gutter flex justify-around">
        {tabs.map((t) => (
          <Link key={t.label} href={t.href} className={cn("grid justify-items-center gap-1 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[.06em]", t.active ? "text-bone" : "text-smoke")}>
            <t.icon className="h-[18px] w-[18px]" />
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
