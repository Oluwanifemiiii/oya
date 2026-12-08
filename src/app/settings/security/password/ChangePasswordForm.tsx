"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PasswordField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { useToast } from "@/components/ui/Toast";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/cn";
import { passwordRules } from "@/lib/validation/auth";

/** Same rules and wording as Reset password. A new password logs out every other device. */
export function ChangePasswordForm() {
  const router = useRouter();
  const toast = useToast();
  const [current, setCurrent] = useState("");
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const checks = [
    ...passwordRules.map((r) => ({ label: r.label, ok: r.test(pw) })),
    { label: "Passwords match", ok: pw.length > 0 && pw === confirm },
  ];
  const ready = current.length > 0 && checks.every((c) => c.ok);
  const mismatch = confirm.length > 0 && confirm !== pw;

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true);
    setError(null);
    const { error } = await authClient.changePassword({ currentPassword: current, newPassword: pw, revokeOtherSessions: true });
    setBusy(false);
    if (error) {
      return setError(error.status === 429 ? "Too many attempts. Wait a few minutes, then try again."
        : "Your current password isn't right. Try again, or log out and use Forgot password.");
    }
    toast({ message: "Password changed. Your other devices are logged out." });
    router.replace("/settings/security");
    router.refresh();
  };

  return (
    <form onSubmit={save} className="flex flex-col gap-5 px-4 py-5">
      {error && <Note tone="error">{error}</Note>}
      <PasswordField label="Current password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} autoFocus />
      <PasswordField label="New password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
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
      <Button type="submit" full disabled={!ready || busy}>{busy ? "Saving…" : "Save new password"}</Button>
    </form>
  );
}
