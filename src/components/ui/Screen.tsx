import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** Full-height mobile column. Desktop centres it at phone width until desktop layouts land. */
export function Screen({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto flex min-h-dvh max-w-md flex-col bg-ink", className)}>{children}</div>;
}

/** Back arrow, centred-left title, 44px spacer to balance. */
export function ScreenHeader({ title, backHref, bordered }: { title?: string; backHref?: string; bordered?: boolean }) {
  return (
    <header className={cn("flex min-h-[60px] items-center gap-1 pl-1 pr-1.5", bordered && "border-b border-surface-3")}>
      {backHref ? (
        <Link href={backHref} aria-label="Back" className="flex h-11 w-11 items-center justify-center text-text"><Icon name="back" /></Link>
      ) : <span className="w-11" />}
      <span className="flex-1 text-[17px] font-semibold leading-[22px]">{title}</span>
      <span className="w-11" />
    </header>
  );
}

/** Sticky bottom bar holding the screen's one primary action. */
export function ActionBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 mt-auto flex flex-col gap-3 border-t border-surface-3 bg-surface-1 px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3">
      {children}
    </div>
  );
}
