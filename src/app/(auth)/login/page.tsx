import { redirect } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Note } from "@/components/ui/Note";
import { ScreenHeader } from "@/components/ui/Screen";
import { getSession } from "@/lib/access";
import { LogInForm } from "./LogInForm";

export const metadata = { title: "Log in" };

export default async function LogInPage({ searchParams }: { searchParams: Promise<{ next?: string; reset?: string }> }) {
  if (await getSession()) redirect("/");
  const { next, reset } = await searchParams;
  // Only same-site paths, never a full URL (open-redirect guard).
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
  return (
    <>
      <ScreenHeader backHref="/welcome" />
      <div className="flex flex-col gap-6 px-5 pb-6 pt-2">
        <Logo height={40} />
        <h1 className="text-h1">Welcome back</h1>
        {reset && <Note tone="success">Password updated. Log in with your new password.</Note>}
      </div>
      <LogInForm next={safeNext} />
    </>
  );
}
