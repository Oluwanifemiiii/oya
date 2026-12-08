"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { OtpInput } from "@/components/ui/OtpInput";
import { ActionBar } from "@/components/ui/Screen";
import { authClient } from "@/lib/auth/client";

const RESEND_SECONDS = 60;
const MAX_TRIES = 3; // matches otpOptions.allowedAttempts in src/lib/auth

type AuthError = { status: number; code?: string } | null;

/** One message per failure, in plain words. Never says whether the account exists. */
function messageFor(error: NonNullable<AuthError>, triesLeft: number) {
  if (error.status === 429) return "Too many attempts. Wait a few minutes, then try again.";
  switch (error.code) {
    case "INVALID_TWO_FACTOR_COOKIE":
      return "This log-in timed out. Log in again to get a new code.";
    case "ACCOUNT_TEMPORARILY_LOCKED":
      return "Too many wrong codes. Your account is locked for a short while. Try again later.";
    case "OTP_HAS_EXPIRED":
    case "TOO_MANY_ATTEMPTS_REQUEST_NEW_CODE":
      return "That code has stopped working. Request a new one.";
    case "INVALID_BACKUP_CODE":
      return "That backup code isn't right, or it was already used.";
    default:
      return triesLeft > 0
        ? `That code isn't right. Check it and try again. ${triesLeft} ${triesLeft === 1 ? "try" : "tries"} left.`
        : "That code has stopped working. Request a new one.";
  }
}

export function TwoFactorForm({ method, next }: { method: "text" | "app"; next: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<"text" | "app" | "backup">(method);
  const [code, setCode] = useState("");
  const [backup, setBackup] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [expired, setExpired] = useState(false);
  const [triesLeft, setTriesLeft] = useState(MAX_TRIES);
  const [wait, setWait] = useState(0);
  const [busy, setBusy] = useState(false);
  const sentOnce = useRef(false);

  const send = useCallback(async () => {
    setError(null);
    const { error } = await authClient.twoFactor.sendOtp();
    if (error) {
      if (error.code === "INVALID_TWO_FACTOR_COOKIE") setExpired(true);
      setError(error.status === 429 ? "Too many codes requested. Wait a few minutes, then try again." : messageFor(error, MAX_TRIES));
      return;
    }
    setCode("");
    setTriesLeft(MAX_TRIES);
    setWait(RESEND_SECONDS);
  }, []);

  // Text codes go out automatically on arrival, once.
  useEffect(() => {
    if (mode === "text" && !sentOnce.current) { sentOnce.current = true; void send(); }
  }, [mode, send]);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const done = () => { router.replace(next); router.refresh(); };

  const confirm = async () => {
    setBusy(true);
    setError(null);
    const { error } = mode === "text"
      ? await authClient.twoFactor.verifyOtp({ code })
      : mode === "app"
        ? await authClient.twoFactor.verifyTotp({ code })
        : await authClient.twoFactor.verifyBackupCode({ code: backup.trim() });
    setBusy(false);
    if (!error) return done();
    if (error.code === "INVALID_TWO_FACTOR_COOKIE") setExpired(true);
    const left = error.code === "INVALID_CODE" ? triesLeft - 1 : triesLeft;
    setTriesLeft(left);
    if (left <= 0 || error.code === "OTP_HAS_EXPIRED" || error.code === "TOO_MANY_ATTEMPTS_REQUEST_NEW_CODE") setTriesLeft(0);
    setError(messageFor(error, left));
  };

  if (expired) {
    return (
      <div className="flex flex-1 flex-col gap-5 px-5 py-6">
        <h1 className="text-h1">Log in again</h1>
        <Note tone="error">This log-in timed out. For your safety, codes only work for 10 minutes after you enter your password.</Note>
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="flex h-11 items-center self-start text-sm font-semibold no-underline">Back to log in</Link>
      </div>
    );
  }

  const locked = mode === "text" && triesLeft <= 0;
  const ready = mode === "backup" ? backup.trim().length >= 8 : code.length === 6;

  return (
    <form className="flex flex-1 flex-col" onSubmit={(e) => { e.preventDefault(); if (ready && !busy && !locked) void confirm(); }}>
      <div className="flex flex-1 flex-col gap-5 px-5 py-6">
        <span className="text-[13px] font-medium text-text-3">Step 2 of 2</span>
        <h1 className="text-h1">{mode === "backup" ? "Enter a backup code" : "Enter your 6-digit code"}</h1>
        <p className="text-base leading-normal text-text-2">
          {mode === "text" && "Two-step verification is on for your account, so we texted a code to your confirmed phone number."}
          {mode === "app" && "Open your authenticator app and enter the code it shows for Oya."}
          {mode === "backup" && "Use one of the backup codes you saved when you set up your authenticator. Each code works once."}
        </p>

        {mode === "backup" ? (
          <TextField label="Backup code" value={backup} onChange={(e) => { setBackup(e.target.value); setError(null); }}
            autoComplete="one-time-code" autoCapitalize="none" spellCheck={false} error={error ?? undefined} autoFocus />
        ) : (
          <fieldset className="flex flex-col gap-2.5">
            <legend className="sr-only">Login code</legend>
            <OtpInput value={code} onChange={(v) => { setCode(v); if (error && !locked) setError(null); }} invalid={!!error} disabled={locked} />
            {error && (
              <span role="alert" className="flex items-start gap-1.5 text-sm leading-5 text-error">
                <Icon name="alert" size={16} className="mt-0.5 shrink-0" />{error}
              </span>
            )}
          </fieldset>
        )}

        {mode === "text" && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-text-2">Didn&apos;t get it?</span>
            <button type="button" disabled={wait > 0} onClick={() => void send()}
              className="h-11 text-sm font-medium text-oya-text disabled:text-text-3">
              {wait > 0 ? `Resend code in 0:${String(wait).padStart(2, "0")}` : "Resend code"}
            </button>
          </div>
        )}
        {method === "app" && (
          <button type="button" onClick={() => { setMode(mode === "backup" ? "app" : "backup"); setError(null); }}
            className="flex h-11 items-center self-start text-sm font-semibold text-oya-text">
            {mode === "backup" ? "Use my authenticator app" : "Use a backup code"}
          </button>
        )}

        <Note>Oya will never call or message you to ask for this code. Don&apos;t share it with anyone, including sellers.</Note>
      </div>
      <ActionBar>
        <Button type="submit" full disabled={!ready || busy || locked}>{busy ? "Checking…" : "Log in"}</Button>
      </ActionBar>
    </form>
  );
}
