import { Screen } from "@/components/ui/Screen";
import { TabBar } from "@/components/ui/TabBar";
import { getSession } from "@/lib/access";
import { cn } from "@/lib/cn";
import { DesktopHeader } from "./DesktopHeader";

/**
 * Column pages (seller set-up, profile, storefront). Phones: the app column, with the tab bar if asked.
 * Laptops: the desktop header, the same column centred as a card, no tab bar.
 */
export async function AppFrame({ children, tabBar = false, className }: { children: React.ReactNode; tabBar?: boolean; className?: string }) {
  const session = await getSession();
  return (
    <div className="min-h-dvh lg:flex lg:flex-col">
      <div className="hidden lg:block"><DesktopHeader userName={session?.user.name ?? null} /></div>
      <Screen className={cn("lg:my-8 lg:min-h-0 lg:flex-1 lg:overflow-hidden lg:rounded-lg lg:border lg:border-surface-3",
        tabBar && "pb-[88px] lg:pb-0", className)}>
        {children}
      </Screen>
      {tabBar && <div className="lg:hidden"><TabBar /></div>}
    </div>
  );
}
