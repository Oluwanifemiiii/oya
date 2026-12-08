import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { AppFrame } from "@/components/web/AppFrame";
import { ChangePasswordForm } from "./ChangePasswordForm";

export const metadata = { title: "Change password" };

export default function ChangePasswordPage() {
  return (
    <AppFrame>
      <header className="flex min-h-[60px] items-center gap-1 border-b border-surface-3 pl-1 pr-1.5">
        <Link href="/settings/security" aria-label="Back" className="flex h-11 w-11 items-center justify-center text-text"><Icon name="back" /></Link>
        <h1 className="flex-1 text-[17px] font-semibold leading-[22px]">Change password</h1>
        <span className="w-11" />
      </header>
      <ChangePasswordForm />
    </AppFrame>
  );
}
