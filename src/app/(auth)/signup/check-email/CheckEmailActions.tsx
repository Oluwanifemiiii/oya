"use client";
import { useActionState, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { authClient } from "@/lib/auth/client";
import { changeUnverifiedEmailAction } from "../../actions";

const time = () => new Date().toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit" }).toLowerCase();

export function CheckEmailActions({ email, changed, children }: { email: string; changed: boolean; children: React.ReactNode }) {
  const [sentAt, setSentAt] = useState<string | null>(null);
  const [resendError, setResendError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [editing, setEditing] = useState(false);
  const [changeState, changeAction, changing] = useActionState(changeUnverifiedEmailAction, {});

  const resend = async () => {
    setSending(true);
    setResendError(null);
    const { error } = await authClient.sendVerificationEmail({ email, callbackURL: "/verify-phone" });
    setSending(false);
    if (error) setResendError("We couldn't send it just now. Wait a minute and try again.");
    else setSentAt(time());
  };

  return (
    <>
      <div className="flex flex-1 flex-col gap-5 px-5 py-6">
        {children}
        <p className="text-base leading-normal text-text-2">
          We sent a confirmation link to <strong className="text-text">{email}</strong>. Tap it to confirm your email, then come back here.
        </p>
        {(sentAt || changed) && (
          <Note tone="success">
            {sentAt ? `Sent again at ${sentAt}.` : "Email updated and a new link sent."} It can take a minute. Check Spam or Promotions too.
          </Note>
        )}
        {resendError && <Note tone="error">{resendError}</Note>}

        {editing ? (
          <form action={changeAction} className="flex flex-col gap-3">
            <TextField label="New email" name="email" type="email" autoComplete="email" error={changeState.error} autoFocus />
            <div className="flex gap-3">
              <Button type="submit" variant="secondary" disabled={changing}>{changing ? "Saving…" : "Send link here"}</Button>
              <Button type="button" variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col items-start gap-1">
            <Button variant="ghost" className="px-0" onClick={resend} disabled={sending}>{sending ? "Sending…" : "Resend email"}</Button>
            <Button variant="ghost" className="px-0 text-text-2" onClick={() => setEditing(true)}>Use a different email</Button>
          </div>
        )}
      </div>
      <ActionBar>
        <ButtonLink href="/verify-phone" full>Continue to phone check</ButtonLink>
      </ActionBar>
    </>
  );
}
