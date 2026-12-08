"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PasswordField, TextField } from "@/components/ui/Field";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { authClient } from "@/lib/auth/client";
import { looksLikePhone, toE164NG } from "@/lib/phone";

export function LogInForm({ next }: { next: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const id = String(form.get("identifier") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (!id || !password) return setError("Enter your email or phone number and your password.");

    setBusy(true);
    setError(null);
    let result;
    if (looksLikePhone(id)) {
      const phoneNumber = toE164NG(id);
      if (!phoneNumber) { setBusy(false); return setError("Enter a Nigerian mobile number, e.g. 0809 551 2034"); }
      result = await authClient.signIn.phoneNumber({ phoneNumber, password });
    } else {
      result = await authClient.signIn.email({ email: id.toLowerCase(), password });
    }
    setBusy(false);

    if (result.error) {
      // Same message for wrong email, wrong number and wrong password: don't reveal which accounts exist.
      setError(result.error.status === 429
        ? "Too many attempts. Wait a minute, then try again."
        : "That email, number or password isn't right. Try again or reset your password.");
      return;
    }
    // Two-step verification on: the password was right but there's no session yet. The code screen finishes the log-in.
    if (result.data && "twoFactorRedirect" in result.data && result.data.twoFactorRedirect) {
      const methods: string[] = "twoFactorMethods" in result.data ? (result.data.twoFactorMethods as string[]) : [];
      const method = methods.includes("totp") ? "app" : "text";
      router.replace(`/two-factor?method=${method}&next=${encodeURIComponent(next)}`);
      return;
    }
    router.replace(next);
    router.refresh();
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
      <div className="flex flex-col gap-[18px] px-5 pb-6">
        {error && <Note tone="error">{error}</Note>}
        <TextField label="Email or phone number" name="identifier" autoComplete="username" autoCapitalize="none" spellCheck={false} />
        <PasswordField label="Password" name="password" autoComplete="current-password" />
        <Link href="/forgot-password" className="flex h-11 items-center self-start text-sm font-semibold no-underline">Forgot password?</Link>
      </div>
      <ActionBar>
        <Button type="submit" full disabled={busy}>{busy ? "Logging in…" : "Log in"}</Button>
        <span className="text-center text-sm text-text-2">New to Oya? <Link href="/signup">Create an account</Link></span>
      </ActionBar>
    </form>
  );
}
