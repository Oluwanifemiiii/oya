import { notFound } from "next/navigation";
import { TagArt } from "@/components/brand/TagArt";
import { AppHeader } from "@/components/ui/AppHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { AppFrame } from "@/components/web/AppFrame";
import { comingSoon } from "@/lib/site-links";

export const metadata = { title: "Coming soon", robots: { index: false } };

/**
 * Shown in place of pages that are planned but not built (src/lib/site-links.ts COMING_SOON).
 * The middleware rewrites those paths here, so the address bar keeps the real link (/explore, /wallet ...).
 * No dates or promises: it only says what the page will be for.
 */
export default async function ComingSoonPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  const page = from ? comingSoon(from) : null;
  if (!page) notFound();

  return (
    <AppFrame tabBar>
      <div className="lg:hidden"><AppHeader /></div>
      <main className="flex flex-1 flex-col justify-center px-4 py-8">
        <EmptyState art={<TagArt icon="clock" width={140} />} title={page.title} body={page.body}
          action={{ label: "Go to Home", href: "/" }} />
      </main>
    </AppFrame>
  );
}
