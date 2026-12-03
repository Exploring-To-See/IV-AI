import { cn } from "@/lib/cn";
import Link from "next/link";

type Variant = "solid" | "outline" | "ghost" | "uv";
const base = "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background,color,border-color,transform] active:scale-[.97] disabled:opacity-50 disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  solid: "bg-bone text-ink hover:bg-white",
  outline: "border border-line text-bone hover:border-smoke",
  ghost: "text-smoke hover:text-bone",
  uv: "bg-uv text-ink hover:brightness-110",
};
const sizes = { sm: "h-8 px-3 text-[13px]", md: "h-10 px-4", lg: "h-12 px-5 text-[15px]" };

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: keyof typeof sizes;
}

export function Button({ variant = "solid", size = "md", className, ...p }: ButtonProps) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...p} />;
}

export function ButtonLink({ href, variant = "solid", size = "md", className, external, children }: { href: string; variant?: Variant; size?: keyof typeof sizes; className?: string; external?: boolean; children: React.ReactNode }) {
  const cls = cn(base, variants[variant], sizes[size], className);
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}
