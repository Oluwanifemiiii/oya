import { Screen } from "@/components/ui/Screen";
import { DesktopHeader } from "@/components/web/DesktopHeader";
import { getSession } from "@/lib/access";

/**
 * Seller set-up screens. Phones: the app column. Laptops: the desktop header on top, with the
 * same narrow column centred below it (forms read best narrow), and no bottom tab bar.
 */
export default async function SellLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  return (
    <div className="min-h-dvh lg:flex lg:flex-col">
      {session && <div className="hidden lg:block"><DesktopHeader userName={session.user.name} /></div>}
      <Screen className="lg:my-8 lg:min-h-0 lg:flex-1 lg:overflow-hidden lg:rounded-lg lg:border lg:border-surface-3">{children}</Screen>
    </div>
  );
}
