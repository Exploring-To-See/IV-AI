export function Logo({ className }: { className?: string }) {
  return (
    <span className={"display inline-flex items-baseline text-[24px] tracking-[.01em] " + (className ?? "")}>
      Night<span className="text-uv">watch</span>
    </span>
  );
}
