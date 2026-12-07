import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { ScreenHeader } from "@/components/ui/Screen";
import { getSession } from "@/lib/access";
import { VerifyPhone } from "./VerifyPhone";

export const metadata = { title: "Confirm your phone" };

export default async function VerifyPhonePage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/verify-phone");
  if (session.user.phoneNumberVerified) redirect("/");
  const [p] = await db.select({ phone: profiles.phonePending }).from(profiles).where(eq(profiles.userId, session.user.id));
  return (
    <>
      <ScreenHeader title="Confirm your phone" backHref={session.user.emailVerified ? undefined : "/signup/check-email"} />
      <VerifyPhone pendingPhone={p?.phone ?? null} />
    </>
  );
}
