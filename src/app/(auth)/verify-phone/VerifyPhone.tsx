"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { PhoneField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { OtpInput } from "@/components/ui/OtpInput";
import { ActionBar } from "@/components/ui/Screen";
import { authClient } from "@/lib/auth/client";
import { formatNG, toE164NG } from "@/lib/phone";

const RESEND_SECONDS = 60;
const MAX_TRIES = 3; // matches allowedAttempts in src/lib/auth

export function VerifyPhone({ pendingPhone }: { pendingPhone: string | null }) {
  const router = useRouter();
  const [phone, setPhone] = useState<string | null>(pendingPhone);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [triesLeft, setTriesLeft] = useState(MAX_TRIES);
  const [wait, setWait] = useState(0);
  const [busy, setBusy] = useState(false);
  const sentOnce = useRef(false);

  const send = useCallback(async (to: string) => {
    setError(null);
    const { error } = await authClient.phoneNumber.sendOtp({ phoneNumber: to });
    if (error) {
      setError(error.status === 429
        ? "Too many codes requested. Wait a few minutes, then try again."
        : "We couldn't send the code. Check the number and try again.");
      return;
    }
    setCode("");
    setTriesLeft(MAX_TRIES);
    setWait(RESEND_SECONDS);
  }, []);

  // Send automatically on arrival, once.
  useEffect(() => {
    if (phone && !sentOnce.current) { sentOnce.current = true; void send(phone); }
  }, [phone, send]);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const confirm = async () => {
    if (!phone || code.length !== 6) return;
    setBusy(true);
    const { error } = await authClient.phoneNumber.verify({ phoneNumber: phone, code, updatePhoneNumber: true });
    setBusy(false);
    if (!error) { router.replace("/"); router.refresh(); return; } // TODO: /onboarding once buyer onboarding is built
    const left = triesLeft - 1;
    setTriesLeft(left);
    setError(left > 0
      ? `That code isn't right. Check the text and try again. ${left} ${left === 1 ? "try" : "tries"} left.`
      : "That code has stopped working. Request a new one.");
  };

  // No number on file (e.g. older account): ask for one first.
  if (!phone) {
    return <AskForNumber onSubmit={(p) => { sentOnce.current = false; setPhone(p); }} />;
  }

  const locked = triesLeft <= 0;
  return (
    <>
      <div className="flex flex-1 flex-col gap-5 px-5 py-6">
        <h1 className="text-h1">Enter the 6-digit code</h1>
        <p className="text-base leading-normal text-text-2">We texted it to <strong className="text-text">{formatNG(phone)}</strong>.</p>
        <fieldset className="flex flex-col gap-2.5">
          <legend className="sr-only">Verification code</legend>
          <OtpInput value={code} onChange={(v) => { setCode(v); if (error && !locked) setError(null); }} invalid={!!error} disabled={locked} />
          {error && (
            <span role="alert" className="flex items-start gap-1.5 text-sm leading-5 text-error">
              <Icon name="alert" size={16} className="mt-0.5 shrink-0" />{error}
            </span>
          )}
        </fieldset>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-text-2">Didn't get it?</span>
          <button type="button" disabled={wait > 0} onClick={() => send(phone)}
            className="h-11 text-sm font-medium text-oya-text disabled:text-text-3">
            {wait > 0 ? `Resend code in 0:${String(wait).padStart(2, "0")}` : "Resend code"}
          </button>
        </div>
        <Note>Oya will never call or message you to ask for this code. Don&apos;t share it with anyone, including sellers.</Note>
        <button type="button" onClick={() => { setPhone(null); setError(null); }} className="self-start text-sm text-text-2 underline">
          Wrong number? Change it
        </button>
      </div>
      <ActionBar>
        <Button full onClick={confirm} disabled={code.length !== 6 || busy || locked}>{busy ? "Checking…" : "Confirm"}</Button>
      </ActionBar>
    </>
  );
}

function AskForNumber({ onSubmit }: { onSubmit: (e164: string) => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string>();
  return (
    <form className="flex flex-1 flex-col" onSubmit={(e) => {
      e.preventDefault();
      const e164 = toE164NG(value);
      if (!e164) return setError("Enter a Nigerian mobile number, e.g. 0809 551 2034");
      onSubmit(e164);
    }}>
      <div className="flex flex-col gap-5 px-5 py-6">
        <h1 className="text-h1">Add your phone number</h1>
        <p className="text-base leading-normal text-text-2">Riders and sellers use it to reach you about orders. We&apos;ll text a code to confirm it.</p>
        <PhoneField label="Phone number" value={value} onChange={(e) => setValue(e.target.value)} error={error} autoFocus />
      </div>
      <ActionBar><Button type="submit" full>Send code</Button></ActionBar>
    </form>
  );
}
