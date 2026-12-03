"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import { Expand, X } from "lucide-react";
import Link from "next/link";

/**
 * Event sheet: bottom sheet on phones (swipe down to close), side panel on desktop.
 * Opened by an intercepted route, so the URL is shareable and a refresh shows the full page.
 */
export function Sheet({ children, title, href }: { children: React.ReactNode; title: string; href: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const m = matchMedia("(min-width: 768px)");
    setDesktop(m.matches);
    const on = () => setDesktop(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  return (
    <Drawer.Root
      open={open}
      direction={desktop ? "right" : "bottom"}
      onOpenChange={(o) => { if (!o) { setOpen(false); setTimeout(() => router.back(), 220); } }}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px]" />
        <Drawer.Content
          aria-describedby={undefined}
          className={
            desktop
              ? "fixed inset-y-0 right-0 z-50 flex w-[min(520px,100vw)] flex-col border-l border-line bg-ink outline-none"
              : "fixed inset-x-0 bottom-0 z-50 flex max-h-[94dvh] flex-col overflow-hidden rounded-t-2xl border-t border-line bg-ink outline-none"
          }
        >
          <Drawer.Title className="sr-only">{title}</Drawer.Title>
          {!desktop && <div className="absolute left-1/2 top-2 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-white/40" />}
          <div className="absolute right-3 top-[calc(12px+env(safe-area-inset-top,0px))] z-10 flex gap-2 md:top-3">
            <Link href={href} onClick={(ev) => { ev.preventDefault(); window.location.href = href; }} aria-label="Open full page" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-ink/70 backdrop-blur hover:bg-ink"><Expand className="h-4 w-4" /></Link>
            <Drawer.Close aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-ink/70 backdrop-blur hover:bg-ink"><X className="h-4 w-4" /></Drawer.Close>
          </div>
          <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom,0px)]" data-vaul-no-drag={desktop || undefined}>
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
