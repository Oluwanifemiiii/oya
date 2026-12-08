import { redirect } from "next/navigation";
import { ScreenHeader } from "@/components/ui/Screen";
import { getSession } from "@/lib/access";
import { TwoFactorForm } from "./TwoFactorForm";

export const metadata = { title: "Enter your code" };

/**
 * Second step of log-in when two-step verification is on. The password was already checked;
 * Better Auth holds a 10-minute "two-factor" cookie and only creates the session once the code is right.
 */
export default async function TwoFactorPage({ searchParams }: { searchParams: Promise<{ next?: string; method?: string }> }) {
  const { next, method } = await searchParams;
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
  if (await getSession()) redirect(safeNext);
  return (
    <>
      <ScreenHeader backHref="/login" />
      <TwoFactorForm method={method === "app" ? "app" : "text"} next={safeNext} />
    </>
  );
}
