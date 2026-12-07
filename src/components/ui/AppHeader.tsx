import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "./Icon";

/** 60px header: logo left, inbox right (inbox lives here, not in the tab bar). */
export function AppHeader({ unread = 0, children }: { unread?: number; children?: React.ReactNode }) {
  return (
    <header className="flex h-[60px] items-center justify-between pl-4 pr-2">
      <div className="flex items-center gap-2.5">
        <Link href="/" aria-label="Oya home"><Logo height={32} /></Link>
        {children}
      </div>
      <Link href="/inbox" aria-label={unread ? `Inbox, ${unread} unread` : "Inbox"} className="relative flex h-11 w-11 items-center justify-center text-text">
        <Icon name="chat" />
        {unread > 0 && <span className="absolute right-2 top-[9px] h-[9px] w-[9px] rounded-full bg-oya shadow-[0_0_0_2px_var(--color-ink)]" />}
      </Link>
    </header>
  );
}

/** Back header for inner screens. */
export function BackHeader({ title, backHref }: { title?: string; backHref: string }) {
  return (
    <header className="flex h-[60px] items-center gap-1 px-2">
      <Link href={backHref} aria-label="Back" className="flex h-11 w-11 items-center justify-center text-text"><Icon name="back" /></Link>
      {title && <h1 className="text-h3 font-sans">{title}</h1>}
    </header>
  );
}
