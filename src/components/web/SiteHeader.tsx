import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { getSession } from "@/lib/access";
import { liveOnly, SITE_NAV } from "@/lib/site-links";

const navLink = "flex h-11 items-center px-2.5 text-[15px] text-text no-underline hover:text-oya-text";

/** Header for public web pages (policies, help, about): WebPolicy.dc.html. The menu is a <details>, so it needs no JS. */
export async function SiteHeader() {
  const session = await getSession();
  const nav = liveOnly(SITE_NAV);
  const account = session
    ? { label: "Your profile", href: "/profile" }
    : { label: "Log in", href: "/login" };

  return (
    <header className="border-b border-surface-3">
      <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 py-2.5">
        <Link href="/" aria-label="Oya home" className="flex min-h-11 items-center"><Logo height={36} /></Link>
        {nav.length > 0 && (
          <nav aria-label="Site" className="ml-4 hidden gap-1 lg:flex">
            {nav.map((l) => <Link key={l.href} href={l.href} className={navLink}>{l.label}</Link>)}
          </nav>
        )}
        <div className="ml-auto flex items-center gap-2">
          <Link href={account.href} className="hidden h-11 items-center px-3 text-[15px] font-semibold text-text no-underline lg:flex">
            {account.label}
          </Link>
          <Link href="/sell"
            className="hidden h-11 items-center rounded-sm bg-oya px-4 text-[15px] font-semibold text-ink no-underline active:bg-oya-pressed lg:flex">
            Sell an item
          </Link>
          <details className="group relative lg:hidden">
            <summary aria-label="Open menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center text-text [&::-webkit-details-marker]:hidden">
              <Icon name="list" />
            </summary>
            <nav aria-label="Menu"
              className="absolute right-0 top-12 z-20 flex w-60 flex-col rounded-lg border border-line bg-surface-3 p-2">
              {nav.map((l) => <Link key={l.href} href={l.href} className={navLink}>{l.label}</Link>)}
              <Link href={account.href} className={navLink}>{account.label}</Link>
              <Link href="/sell" className={navLink}>Sell an item</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
