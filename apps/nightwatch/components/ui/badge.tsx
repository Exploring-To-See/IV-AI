import { cn } from "@/lib/cn";
import type { NightEvent } from "@/lib/types";
import { nightDay, todayNight } from "@/lib/time";

const tones = {
  strobe: "bg-strobe text-ink",
  uv: "bg-uv text-ink",
  ember: "bg-ember text-ink",
  outline: "border border-line text-smoke bg-ink/70 backdrop-blur",
  uvline: "border border-uv/60 text-uv bg-ink/70 backdrop-blur",
  mint: "border border-mint/50 text-mint bg-ink/70 backdrop-blur",
};

export function Badge({ tone = "outline", className, children }: { tone?: keyof typeof tones; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex w-max items-center gap-1 rounded-[3px] px-1.5 py-[3px] font-mono text-[10px] uppercase leading-none tracking-[.12em]", tones[tone], className)}>
      {children}
    </span>
  );
}

/** The one badge a card shows, in priority order. */
export function StatusBadge({ e }: { e: NightEvent }) {
  if (e.sample) return <Badge>Sample</Badge>;
  if (e.status === "sold-out") return <Badge tone="ember">Sold out</Badge>;
  if (e.status === "postponed") return <Badge tone="ember">Postponed</Badge>;
  if (e.featured) return <Badge tone="uv">Featured</Badge>;
  if (nightDay(new Date(e.startsAt)) === todayNight()) return <Badge tone="strobe">Tonight</Badge>;
  if (e.status === "few-left") return <Badge tone="uvline">Few left</Badge>;
  if (e.changes?.length) return <Badge tone="uvline">Changed</Badge>;
  if (e.pick) return <Badge tone="mint">Our pick</Badge>;
  if (e.status === "announced") return <Badge>Tickets soon</Badge>;
  if (!e.sources.some((s) => s.kind === "ticketing")) return <Badge>Via Instagram</Badge>;
  return null;
}
