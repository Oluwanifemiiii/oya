import { TagArt } from "@/components/brand/TagArt";
import { ButtonLink } from "@/components/ui/Button";
import { SiteFooter } from "@/components/web/SiteFooter";
import { SiteHeader } from "@/components/web/SiteHeader";
import { isLive } from "@/lib/site-links";

export const metadata = { title: "Page not found" };

/** WebNotFound.dc.html / WebNotFoundM.dc.html. Used for unknown URLs and every notFound() call. */
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center gap-[18px] px-4 py-12 text-center">
        <div className="flex w-full max-w-[420px] flex-col items-center gap-3.5 rounded-sheet bg-cream p-7 text-ink">
          <TagArt icon="search" width={180} />
          <span className="font-display text-[56px] font-semibold leading-none text-oya-deep">404</span>
          <span className="font-display text-[13px] font-medium tracking-[0.16em]">BUY IT. SELL IT. OYA.</span>
        </div>
        <h1 className="font-display text-[clamp(28px,4vw,40px)] font-semibold leading-tight">This tag has no item on it</h1>
        <p className="max-w-[520px] text-[17px] leading-[26px] text-text-2">
          The page may have moved, or the link was typed wrong. The item might also have sold.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Go to Home</ButtonLink>
          {isLive("/search") && <ButtonLink href="/search" variant="secondary">Search Oya</ButtonLink>}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
