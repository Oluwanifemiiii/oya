"use client";
import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox, PasswordField, PhoneField, TextField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { signUpAction, type SignUpState } from "../actions";

export function SignUpForm() {
  const [state, action, pending] = useActionState<SignUpState, FormData>(signUpAction, {});
  const e = state.errors ?? {};
  const v = state.values;
  return (
    <form action={action} noValidate className="flex flex-1 flex-col">
      <div className="flex flex-col gap-[18px] px-4 pb-6 pt-5">
        {e.form && <Note tone="error">{e.form}</Note>}
        <TextField label="Full name" name="name" autoComplete="name" defaultValue={v?.name} error={e.name} required />
        <TextField label="Email" name="email" type="email" autoComplete="email" inputMode="email" defaultValue={v?.email} error={e.email} required />
        <PhoneField label="Phone number" name="phone" placeholder="809 551 2034" defaultValue={v?.phone}
          hint="We'll text a code to confirm it" error={e.phone} required />
        <PasswordField label="Password" name="password" autoComplete="new-password" placeholder="At least 8 characters"
          hint="At least 8 characters with one number" error={e.password} required />
        <Checkbox name="consent" error={e.consent} required>
          I agree to the <Link href="/terms">Terms of Use</Link> and <Link href="/privacy">Privacy Policy</Link>.
        </Checkbox>
        <div className="flex flex-col gap-2 rounded-lg bg-surface-1 p-3.5">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <Icon name="shield" size={16} className="text-text-2" />What we collect and why
          </span>
          <p className="text-[13px] leading-normal text-text-2">
            Your name, email and phone run your account, let riders and sellers reach you about orders, and help us stop
            fraud. Your full address is shared only with the seller and rider of an order you pay for.
          </p>
        </div>
      </div>
      <ActionBar>
        <Button type="submit" full disabled={pending}>{pending ? "Creating account…" : "Create account"}</Button>
        <span className="text-center text-sm text-text-2">Already on Oya? <Link href="/login">Log in</Link></span>
      </ActionBar>
    </form>
  );
}
