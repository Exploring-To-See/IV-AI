import Link from "next/link";

export default function NotFound() {
  return (
    <div className="gutter mx-auto grid max-w-[720px] justify-items-start gap-6 py-24">
      <div className="eyebrow">404</div>
      <h1 className="display text-[clamp(56px,12vw,140px)]">Wrong<br /><span className="text-uv">door</span></h1>
      <p className="text-smoke">This page doesn't exist, or the night has already happened.</p>
      <Link href="/" className="rounded-full bg-bone px-5 py-3 font-medium text-ink">Find tonight's nights</Link>
    </div>
  );
}
