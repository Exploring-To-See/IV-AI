"use client";
import { useEffect, useRef, useState } from "react";
import { Gift, X } from "lucide-react";
import { useStore } from "./store";
import { Button } from "./ui/button";
import { Logo } from "./logo";

/**
 * Phone OTP sign-in. Phase 1 accepts any 6 digits so the flow can be clicked through.
 * Backend: POST /auth/otp {phone} then POST /auth/verify {phone, code} (BACKEND.md).
 *
 * Consent (DPDP Act s.6): the number is needed for the account and the alerts the person asks for.
 * Offers from featured nights are a separate, optional, unticked choice with its own notice, and
 * every choice is recorded with the notice version (sent to POST /me/consents once the backend lands).
 */
export const CONSENT_NOTICE = "2026-12-06";
function recordConsent(phone: string, marketing: boolean) {
  try {
    const log = JSON.parse(localStorage.getItem("nw_consents") ?? "[]");
    log.push({ phone, purpose: "marketing-whatsapp", granted: marketing, notice: CONSENT_NOTICE, at: new Date().toISOString() });
    localStorage.setItem("nw_consents", JSON.stringify(log));
  } catch { /* private mode: the server copy is the record */ }
}
export function AuthDialog() {
  const { authOpen, authReason, closeAuth, signIn, channels, setChannels } = useStore();
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [offers, setOffers] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (authOpen && !d.open) { d.showModal(); setStep("phone"); setCode(""); setError(null); }
    if (!authOpen && d.open) d.close();
  }, [authOpen]);

  const digits = phone.replace(/\D/g, "");

  return (
    <dialog
      ref={ref}
      onClose={closeAuth}
      onClick={(e) => e.target === ref.current && closeAuth()}
      className="m-auto w-[min(420px,calc(100%-32px))] rounded-2xl border border-line bg-slab p-0 text-bone backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative grid gap-5 p-6">
        <button onClick={closeAuth} aria-label="Close" className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-line text-smoke hover:text-bone"><X className="h-4 w-4" /></button>
        <Logo />
        <div className="grid gap-1.5">
          <h2 className="display-wide text-[26px]">{authReason ?? "Never miss a night"}</h2>
          <p className="text-sm text-smoke">Follow artists, venues and promoters. We'll alert you here when they post a night, when tickets drop and when a night you saved changes.</p>
        </div>

        {step === "phone" ? (
          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (digits.length !== 10) return setError("Enter a 10-digit mobile number.");
              setError(null);
              setStep("code");
            }}
          >
            <label htmlFor="auth-phone" className="eyebrow">Mobile number</label>
            <div className="flex items-center gap-2 rounded-xl border border-line bg-ink px-3 focus-within:border-uv">
              <span className="font-mono text-sm text-smoke">+91</span>
              <input id="auth-phone" inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" className="h-12 min-w-0 flex-1 bg-transparent font-mono tracking-wider outline-none placeholder:text-smoke/60" />
            </div>
            <label className="flex items-start gap-2.5 rounded-xl bg-ink/60 p-3 text-sm">
              <input id="auth-offers" type="checkbox" checked={offers} onChange={(e) => setOffers(e.target.checked)} className="mt-0.5 h-4 w-4 flex-none accent-[var(--color-uv)]" />
              <span className="grid gap-1">
                <span className="font-medium text-bone"><Gift className="mr-1 inline h-3.5 w-3.5 text-strobe" />Get guest-list spots and early tickets</span>
                <span className="text-[12px] text-smoke">Nightwatch may send you offers from featured venues and promoters on WhatsApp or SMS, at most twice a week. Optional: you can sign up without it and turn it off any time in Following, or reply STOP.</span>
              </span>
            </label>
            {error && <p role="alert" className="text-sm text-ember">{error}</p>}
            <Button type="submit" size="lg">Send code</Button>
          </form>
        ) : (
          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^\d{6}$/.test(code)) return setError("Enter the 6-digit code we sent.");
              recordConsent("+91 " + digits, offers);
              setChannels({ ...channels, whatsapp: offers });
              signIn({ phone: "+91 " + digits });
            }}
          >
            <label htmlFor="auth-code" className="eyebrow">Code sent to +91 {digits.slice(0, 5)} {digits.slice(5)}</label>
            <input id="auth-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="••••••" className="h-14 rounded-xl border border-line bg-ink text-center font-mono text-2xl tracking-[.5em] outline-none focus:border-uv" autoFocus />
            {error && <p role="alert" className="text-sm text-ember">{error}</p>}
            <Button type="submit" size="lg">Verify and continue</Button>
            <button type="button" onClick={() => setStep("phone")} className="text-sm text-smoke hover:text-bone">Change number</button>
            <p className="text-center font-mono text-[10px] uppercase tracking-[.1em] text-smoke/70">Preview: any 6 digits work</p>
          </form>
        )}
        <p className="text-[11px] text-smoke">We use your number to sign you in and to send the alerts you choose. By continuing you agree to the Terms and Privacy Policy. We never share your number with venues or promoters.</p>
      </div>
    </dialog>
  );
}

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div key={toast.id} role="status" className="fixed bottom-[calc(76px+env(safe-area-inset-bottom,0px))] left-1/2 z-[60] w-max max-w-[calc(100%-32px)] -translate-x-1/2 animate-rise rounded-full bg-bone px-4 py-2.5 text-[13px] font-medium text-ink shadow-2xl md:bottom-8">
      {toast.text}
    </div>
  );
}
