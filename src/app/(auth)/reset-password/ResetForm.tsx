"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PasswordField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/cn";
import { passwordRules } from "@/lib/validation/auth";

export function ResetForm({ token }: { token: string }) {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const checks = [
    ...passwordRules.map((r) => ({ label: r.label, ok: r.test(pw) })),
    { label: "Passwords match", ok: pw.length > 0 && pw === confirm },
  ];
  const ready = checks.every((c) => c.ok);
  const mismatch = confirm.length > 0 && confirm !== pw;

  const save = async () => {
    setBusy(true);
    setError(null);
    const { error } = await authClient.resetPassword({ newPassword: pw, token });
    setBusy(false);
    if (error) return setError("This link has expired or was already used. Ask for a new one.");
    router.replace("/login?reset=1");
  };

  return (
    <>
      <div className="flex flex-1 flex-col gap-5 px-5 py-6">
        <h1 className="text-h1">Set a new password</h1>
        {error && <Note tone="error">{error}</Note>}
        <PasswordField label="New password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        <ul className="flex flex-col gap-2" aria-label="Password requirements">
          {checks.map((c) => (
            <li key={c.label} className={cn("flex items-center gap-2 text-sm", c.ok ? "text-text" : "text-text-2")}>
              <Icon name={c.ok ? "check" : "x"} size={16} className={c.ok ? "text-success" : "text-text-3"} />
              {c.label}<span className="sr-only">{c.ok ? ", done" : ", not yet"}</span>
            </li>
          ))}
        </ul>
        <PasswordField label="Confirm new password" autoComplete="new-password" value={confirm}
          onChange={(e) => setConfirm(e.target.value)} error={mismatch ? "These passwords don't match yet." : undefined} />
        <p className="text-[13px] leading-normal text-text-3">Setting a new password logs you out of Oya on every other device.</p>
      </div>
      <ActionBar><Button full onClick={save} disabled={!ready || busy}>{busy ? "Saving…" : "Save new password"}</Button></ActionBar>
    </>
  );
}
