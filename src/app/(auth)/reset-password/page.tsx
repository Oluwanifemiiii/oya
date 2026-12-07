import { ButtonLink } from "@/components/ui/Button";
import { ActionBar, ScreenHeader } from "@/components/ui/Screen";
import { ResetForm } from "./ResetForm";

export const metadata = { title: "Set a new password" };

/** Better Auth sends people here as /reset-password?token=... (or ?error=INVALID_TOKEN when the link expired). */
export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string; error?: string }> }) {
  const { token, error } = await searchParams;
  return (
    <>
      <ScreenHeader title="Reset password" backHref="/login" />
      {token && !error ? <ResetForm token={token} /> : (
        <>
          <div className="flex flex-1 flex-col gap-5 px-5 py-6">
            <h1 className="text-h1">This link has expired</h1>
            <p className="text-base leading-normal text-text-2">Reset links work for 30 minutes and only once. Ask for a new one.</p>
          </div>
          <ActionBar><ButtonLink href="/forgot-password" full>Send a new link</ButtonLink></ActionBar>
        </>
      )}
    </>
  );
}
