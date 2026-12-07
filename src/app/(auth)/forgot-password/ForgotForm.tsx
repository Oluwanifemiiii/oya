"use client";
import { useActionState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { requestResetAction } from "../actions";

export function ForgotForm() {
  const [state, action, pending] = useActionState(requestResetAction, {});

  if (state.sent) {
    return (
      <>
        <div className="flex flex-1 flex-col gap-5 px-5 py-6">
          <h1 className="text-h1">Check your email</h1>
          <p className="text-base leading-normal text-text-2">
            If an account matches, a reset link is on its way to the email on that account. It works for 30 minutes.
          </p>
          <Note>Didn&apos;t get it? Check Spam or Promotions, or try again in a few minutes.</Note>
        </div>
        <ActionBar><ButtonLink href="/login" variant="secondary" full>Back to log in</ButtonLink></ActionBar>
      </>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-1 flex-col">
      <div className="flex flex-col gap-5 px-5 py-6">
        <h1 className="text-h1">Forgot your password?</h1>
        <p className="text-base leading-normal text-text-2">
          Enter the email or phone number on your account. We&apos;ll email you a link to set a new password.
        </p>
        <TextField label="Email or phone number" name="identifier" autoComplete="username" autoCapitalize="none" error={state.error} autoFocus />
        <Note icon="clock">If an account matches, the link arrives within a few minutes and works for 30 minutes.</Note>
      </div>
      <ActionBar><Button type="submit" full disabled={pending}>{pending ? "Sending…" : "Send reset link"}</Button></ActionBar>
    </form>
  );
}
