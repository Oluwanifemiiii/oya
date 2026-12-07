"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Tab = { href: string; label: string; icon: IconName };

const LEFT: Tab[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/explore", label: "Explore", icon: "compass" },
];
const RIGHT: Tab[] = [
  { href: "/favourites", label: "Favourites", icon: "heart" },
  { href: "/profile", label: "Profile", icon: "user" },
];

/** Reels slot sits between Explore and Sell. Flip this on when Reels ships; the grid already handles 6. */
const REELS_ENABLED = false;

export function TabBar() {
  const path = usePathname();
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const tabs = [...LEFT, ...(REELS_ENABLED ? [{ href: "/reels", label: "Reels", icon: "note" as IconName }] : [])];

  const item = (t: Tab) => (
    <Link key={t.href} href={t.href} aria-current={active(t.href) ? "page" : undefined}
      className={cn("flex flex-col items-center justify-center gap-1 text-[11px] no-underline",
        active(t.href) ? "font-semibold text-oya-text" : "font-medium text-text-2")}>
      <Icon name={t.icon} />
      {t.label}
    </Link>
  );

  return (
    <nav aria-label="Main"
      className={cn("fixed inset-x-0 bottom-0 z-40 mx-auto grid h-[72px] max-w-md border-t border-surface-3 bg-surface-1 pb-[env(safe-area-inset-bottom)]",
        REELS_ENABLED ? "grid-cols-6" : "grid-cols-5")}>
      {tabs.map(item)}
      {/* Sell: the tag end points into the app */}
      <Link href="/sell" aria-current={active("/sell") ? "page" : undefined}
        className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-text no-underline">
        <span className="flex h-9 w-[58px] items-center justify-center rounded-r-md pl-2.5 text-ink"
          style={{
            background: "radial-gradient(circle at 11px 50%, #15110E 2.5px, transparent 3px), #FF5A1F",
            clipPath: "polygon(12px 0, 100% 0, 100% 100%, 12px 100%, 0 50%)",
          }}>
          <Icon name="plus" size={20} strokeWidth={2.5} />
        </span>
        Sell
      </Link>
      {RIGHT.map(item)}
    </nav>
  );
}
