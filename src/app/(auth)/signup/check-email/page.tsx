import { redirect } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { ScreenHeader } from "@/components/ui/Screen";
import { getSession } from "@/lib/access";
import { CheckEmailActions } from "./CheckEmailActions";

export const metadata = { title: "Confirm your email" };

export default async function CheckEmailPage({ searchParams }: { searchParams: Promise<{ changed?: string }> }) {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.user.emailVerified) redirect("/verify-phone");
  const { changed } = await searchParams;
  return (
    <>
      <ScreenHeader title="Confirm your email" />
      <CheckEmailActions email={session.user.email} changed={!!changed}>
        <span className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-surface-2 text-oya-text">
          <Icon name="mail" size={24} />
        </span>
        <h1 className="text-h1">Check your inbox</h1>
      </CheckEmailActions>
    </>
  );
}
