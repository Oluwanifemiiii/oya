"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { PasswordField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { OtpInput } from "@/components/ui/OtpInput";
import { Sheet } from "@/components/ui/Sheet";
import { useToast } from "@/components/ui/Toast";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/cn";

const masked = (e164: string) => `+234 •••• ${e164.slice(-4)}`;
const RESEND_SECONDS = 60;

/**
 * Turning on: we text a code first, so it's only switched on once we know codes reach the phone
 * (Better Auth enables two-step when a signed-in user confirms a code). Turning off needs the password.
 */
export function TwoStepSwitch({ enabled, phone, locked }: { enabled: boolean; phone: string | null; locked: boolean }) {
  const [sheet, setSheet] = useState<"on" | "off" | null>(null);
  const label = "Ask for a code when I log in";
  const disabled = locked || (!enabled && !phone);

  return (
    <>
      <label className="flex min-h-12 items-center justify-between gap-3">
        <span className="flex flex-col gap-0.5">
          <span className={cn("text-[15px]", disabled && !enabled && "text-text-disabled")}>{label}</span>
          <span className="text-xs leading-4 text-text-3">
            {phone ? `Text message to ${masked(phone)}` : "Confirm your phone number to turn this on"}
          </span>
        </span>
        <span className="relative h-7 w-12 shrink-0">
          <input type="checkbox" role="switch" checked={enabled} disabled={disabled} aria-label={label}
            onChange={() => setSheet(enabled ? "off" : "on")}
            className="peer absolute inset-0 m-0 cursor-pointer opacity-0 disabled:cursor-not-allowed" />
          <span aria-hidden="true"
            className={cn("flex h-7 w-12 items-center rounded-full p-[3px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-oya",
              enabled ? "justify-end bg-oya" : "justify-start bg-surface-3", disabled && "opacity-50")}>
            <span className={cn("h-[22px] w-[22px] rounded-full", enabled ? "bg-ink" : "bg-text-2")} />
          </span>
        </span>
      </label>
      {!phone && !enabled && (
        <Link href="/verify-phone" className="flex min-h-11 items-center self-start text-sm font-semibold no-underline">Confirm your phone number</Link>
      )}

      <Sheet open={sheet === "on"} onClose={() => setSheet(null)} title="Turn on two-step verification">
        {sheet === "on" && phone && <TurnOn phone={phone} onDone={() => setSheet(null)} />}
      </Sheet>
      <Sheet open={sheet === "off"} onClose={() => setSheet(null)} title="Turn off two-step verification">
        {sheet === "off" && <TurnOff onDone={() => setSheet(null)} />}
      </Sheet>
    </>
  );
}

function ErrorLine({ children }: { children: React.ReactNode }) {
  return (
    <span role="alert" className="flex items-start gap-1.5 text-sm leading-5 text-error">
      <Icon name="alert" size={16} className="mt-0.5 shrink-0" />{children}
    </span>
  );
}

function TurnOn({ phone, onDone }: { phone: string; onDone: () => void }) {
  const router = useRouter();
  const toast = useToast();
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const send = async () => {
    setBusy(true);
    setError(null);
    const { error } = await authClient.twoFactor.sendOtp();
    setBusy(false);
    if (error) {
      return setError(error.status === 429 ? "Too many codes requested. Wait a few minutes, then try again." : "We couldn't send the code. Try again.");
    }
    setSent(true);
    setCode("");
    setWait(RESEND_SECONDS);
  };

  const confirm = async () => {
    setBusy(true);
    setError(null);
    const { error } = await authClient.twoFactor.verifyOtp({ code });
    setBusy(false);
    if (error) {
      return setError(error.status === 429 ? "Too many attempts. Wait a few minutes, then try again."
        : error.code === "OTP_HAS_EXPIRED" || error.code === "TOO_MANY_ATTEMPTS_REQUEST_NEW_CODE" ? "That code has stopped working. Send a new one."
        : "That code isn't right. Check the text and try again.");
    }
    toast({ message: "Two-step verification is on" });
    onDone();
    router.refresh();
  };

  if (!sent) {
    return (
      <div className="flex flex-col gap-4 pb-2">
        <p className="text-base leading-normal text-text-2">
          Each time you log in on a new device, we&apos;ll text a 6-digit code to <strong className="text-text">{masked(phone)}</strong>.
          First, let&apos;s check a code reaches you.
        </p>
        {error && <ErrorLine>{error}</ErrorLine>}
        <Button full onClick={send} disabled={busy}>{busy ? "Sending…" : "Text me a code"}</Button>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-4 pb-2" onSubmit={(e) => { e.preventDefault(); if (code.length === 6 && !busy) void confirm(); }}>
      <p className="text-base leading-normal text-text-2">Enter the code we texted to <strong className="text-text">{masked(phone)}</strong>.</p>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="sr-only">Code</legend>
        <OtpInput value={code} onChange={(v) => { setCode(v); setError(null); }} invalid={!!error} />
        {error && <ErrorLine>{error}</ErrorLine>}
      </fieldset>
      <button type="button" disabled={wait > 0 || busy} onClick={send} className="h-11 self-start text-sm font-medium text-oya-text disabled:text-text-3">
        {wait > 0 ? `Resend code in 0:${String(wait).padStart(2, "0")}` : "Resend code"}
      </button>
      <Button type="submit" full disabled={code.length !== 6 || busy}>{busy ? "Checking…" : "Turn on"}</Button>
    </form>
  );
}

function TurnOff({ onDone }: { onDone: () => void }) {
  const router = useRouter();
  const toast = useToast();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError(null);
    const { error } = await authClient.twoFactor.disable({ password });
    setBusy(false);
    if (error) {
      return setError(error.status === 429 ? "Too many attempts. Wait a few minutes, then try again."
        : error.code === "SESSION_NOT_FRESH" ? "For your safety, log out and log in again before turning this off."
        : "That password isn't right. Try again.");
    }
    toast({ message: "Two-step verification is off" });
    onDone();
    router.refresh();
  };

  return (
    <form className="flex flex-col gap-4 pb-2" onSubmit={submit}>
      <Note tone="error">Without it, anyone who learns your password can log in and withdraw your money.</Note>
      <PasswordField label="Your password" autoComplete="current-password" value={password}
        onChange={(e) => { setPassword(e.target.value); setError(null); }} error={error ?? undefined} />
      <Button type="submit" variant="destructive" full disabled={!password || busy}>{busy ? "Turning off…" : "Turn off"}</Button>
    </form>
  );
}
