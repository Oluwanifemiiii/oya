import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";

const CATEGORIES = ["Women", "Men", "Shoes", "Bags", "Accessories", "Kids", "Creators"];

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
}

/**
 * Desktop and laptop header (DesktopHome.dc.html): search, account links and Sell replace the mobile tab bar.
 * userName null: a signed-out visitor (e.g. on a public storefront) gets Log in and Sign up instead.
 */
export function DesktopHeader({ userName, unread = 0 }: { userName: string | null; unread?: number }) {
  return (
    <header className="border-b border-surface-3">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-4 px-6 py-3.5">
        <Link href="/" aria-label="Oya home" className="flex min-h-11 items-center"><Logo height={40} /></Link>

        <form action="/search" role="search" className="flex-[1_1_360px]">
          <label className="flex h-12 items-center gap-2.5 rounded-md border border-line bg-surface-2 px-3.5">
            <Icon name="search" size={20} className="text-text-2" />
            <span className="sr-only">Search Oya</span>
            <input name="q" placeholder="Search Zara, Ankara, sneakers"
              className="min-w-0 flex-1 bg-transparent text-body text-text outline-none placeholder:text-text-3" />
          </label>
        </form>

        {userName === null ? (
          <nav aria-label="Account" className="flex items-center gap-2">
            <Link href="/login" className="flex h-11 items-center px-3 text-[15px] font-semibold text-text no-underline">Log in</Link>
            <Link href="/signup"
              className="flex h-11 items-center rounded-sm bg-oya px-4 text-[15px] font-semibold text-ink no-underline active:bg-oya-pressed">
              Sign up
            </Link>
          </nav>
        ) : (
          <nav aria-label="Account" className="flex items-center gap-1">
            <Link href="/inbox" aria-label={unread ? `Inbox, ${unread} unread` : "Inbox"}
              className="relative flex h-11 w-11 items-center justify-center text-text">
              <Icon name="chat" />
              {unread > 0 && <span className="absolute right-2 top-[9px] h-[9px] w-[9px] rounded-full bg-oya shadow-[0_0_0_2px_var(--color-ink)]" />}
            </Link>
            <Link href="/favourites" aria-label="Favourites" className="flex h-11 w-11 items-center justify-center text-text">
              <Icon name="heart" />
            </Link>
            <Link href="/profile" aria-label="Profile" className="flex h-11 w-11 items-center justify-center no-underline">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-[13px] font-semibold text-ink">
                {initials(userName)}
              </span>
            </Link>
            <Link href="/sell"
              className="ml-2 flex h-11 items-center gap-1.5 rounded-sm bg-oya px-4 text-[15px] font-semibold text-ink no-underline active:bg-oya-pressed">
              <Icon name="plus" size={20} strokeWidth={2.25} />
              Sell an item
            </Link>
          </nav>
        )}
      </div>

      <nav aria-label="Categories" className="mx-auto flex max-w-[1280px] flex-wrap gap-1 px-4">
        {CATEGORIES.map((c) => (
          <Link key={c} href={`/explore?category=${c.toLowerCase()}`}
            className="flex h-11 items-center px-2.5 text-[15px] font-medium text-text no-underline hover:text-oya-text">
            {c}
          </Link>
        ))}
      </nav>
    </header>
  );
}
