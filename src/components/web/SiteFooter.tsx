import Link from "next/link";
import { FOOTER_COLUMNS, liveOnly } from "@/lib/site-links";

/** Full web footer (WebFooter.dc.html). Columns only list pages that exist; empty columns are dropped. */
export function SiteFooter() {
  const columns = FOOTER_COLUMNS.map((c) => ({ ...c, links: liveOnly(c.links) })).filter((c) => c.links.length > 0);
  return (
    <footer className="mt-auto border-t border-surface-3 bg-surface-1">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 pb-6 pt-10">
        <div className="flex flex-wrap gap-8">
          <div className="flex flex-[1_1_260px] flex-col gap-3.5">
            <span className="font-display text-[13px] font-medium tracking-[0.16em] text-text-2">BUY IT. SELL IT. OYA.</span>
            <span className="max-w-[280px] text-sm leading-[21px] text-text-3">
              Buy and sell pre-loved and new fashion in Lagos. Your money is held until your order arrives.
            </span>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title} className="flex min-w-40 flex-[1_1_160px] flex-col gap-0.5">
              <span className="pb-1.5 text-[13px] font-semibold text-text">{c.title}</span>
              {c.links.map((l) => (
                <Link key={l.href + l.label} href={l.href}
                  className="flex min-h-11 items-center text-sm text-text-2 no-underline hover:text-oya-text lg:min-h-9">
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-surface-3 pt-5 text-[13px] text-text-3">
          <span>© {new Date().getFullYear()} Oya. Lagos, Nigeria.</span>
          {/* "Payments processed by Paystack." returns when checkout lands in M4: no payments run through Oya yet. */}
        </div>
      </div>
    </footer>
  );
}
