import Link from "next/link";
import { SiteFooter } from "@/components/web/SiteFooter";
import { SiteHeader } from "@/components/web/SiteHeader";
import { cn } from "@/lib/cn";
import { liveOnly, POLICIES } from "@/lib/site-links";
import { PolicyTocAside, PolicyTocSelect } from "./PolicyToc";

export type PolicySection = { title: string; summary: React.ReactNode; legal?: React.ReactNode };

/**
 * Shared template for Terms, Privacy, Seller, Delivery and Community pages (WebPolicy.dc.html, WebPolicyM.dc.html).
 * Each section shows a plain-language summary, then the legal text. Until Oya's lawyers supply that text,
 * the section says so plainly rather than showing made-up legal wording.
 */
export function PolicyPage({ title, href, version, sections }: {
  title: string; href: string; version: string; sections: PolicySection[];
}) {
  const items = sections.map((s, i) => ({ id: `s${i + 1}`, title: `${i + 1}. ${s.title}` }));
  const draft = sections.some((s) => !s.legal);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-8 px-4 pb-16 pt-2">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-text-3">
          <Link href="/terms" className="flex min-h-11 items-center text-text-2 no-underline">Policies</Link>
          <span aria-hidden="true">/</span>
          <span className="text-text" aria-current="page">{title}</span>
        </nav>

        <nav aria-label="Policies" className="-mt-6 flex gap-1.5 overflow-x-auto pt-2">
          {liveOnly(POLICIES).map((p) => (
            <Link key={p.href} href={p.href} aria-current={p.href === href ? "page" : undefined}
              className={cn("flex min-h-11 shrink-0 items-center rounded-sm px-3.5 text-sm font-semibold no-underline",
                p.href === href ? "bg-surface-2 text-text" : "text-text-2 hover:text-text")}>
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[clamp(32px,4vw,48px)] font-semibold leading-tight">{title}</h1>
          <span className="text-sm text-text-3">
            Version {version}
            {draft && <> · <span className="text-warning">Draft, awaiting legal review</span></>}
          </span>
        </div>

        <PolicyTocSelect items={items} />

        <div className="flex items-start gap-14">
          <PolicyTocAside items={items} />
          <article className="flex min-w-0 max-w-[720px] flex-1 flex-col gap-7">
            <p className="text-base leading-normal text-text-2">
              Each section starts with a short summary in plain words. The legal text that follows it is what applies.
            </p>
            {sections.map((s, i) => (
              <section key={items[i].id} id={items[i].id} aria-labelledby={`${items[i].id}-h`}
                className="flex scroll-mt-6 flex-col gap-2.5 pt-2">
                <h2 id={`${items[i].id}-h`} className="text-[22px] font-semibold leading-7">{items[i].title}</h2>
                <p className="text-base leading-[26px] text-text-2">{s.summary}</p>
                {s.legal ?? (
                  <p className="text-base leading-[26px] text-warning">Legal text for this section is being written by Oya&apos;s lawyers.</p>
                )}
              </section>
            ))}
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
