import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Section header + horizontally scrolling row (scroll-snap on phones). */
export function Rail({ title, note, href, linkLabel = "See all", children, className }: { title: string; note?: string; href?: string; linkLabel?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("grid gap-4", className)}>
      <SectionHead title={title} note={note} href={href} linkLabel={linkLabel} />
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 sm:-mx-0 sm:px-0">{children}</div>
    </section>
  );
}

export function SectionHead({ title, note, href, linkLabel = "See all" }: { title: string; note?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
      <div className="grid gap-1">
        <h2 className="display-wide text-[clamp(22px,3vw,30px)]">{title}</h2>
        {note && <p className="text-[13px] text-smoke">{note}</p>}
      </div>
      {href && <Link href={href} className="inline-flex h-10 flex-none items-center gap-1 text-[13px] text-smoke hover:text-bone">{linkLabel}<ArrowRight className="h-3.5 w-3.5" /></Link>}
    </div>
  );
}
