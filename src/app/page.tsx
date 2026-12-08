import Link from "next/link";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/ui/AppHeader";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { Screen } from "@/components/ui/Screen";
import { TabBar } from "@/components/ui/TabBar";
import { DesktopHeader } from "@/components/web/DesktopHeader";
import { getSession } from "@/lib/access";
import { getSetting } from "@/lib/settings";

// Placeholder until M2, when Home gets real listings (Home.dc.html, DesktopHome.dc.html).
// Checks the real session (not just the cookie) so a stale cookie can't loop with /welcome.
export default async function Home() {
  const session = await getSession();
  if (!session) redirect("/welcome");
  const inspectionHours = await getSetting<number>("inspection_window_hours");

  const empty = (
    <EmptyState
      title="Nothing listed yet"
      body="Fashion from sellers across Lagos will show here once listings open."
    />
  );

  return (
    <>
      {/* Phones and tablets: the app shell with the bottom tab bar */}
      <div className="lg:hidden">
        <Screen className="pb-[88px]">
          <AppHeader />
          <main className="flex flex-1 flex-col px-4 pt-2">{empty}</main>
          <TabBar />
        </Screen>
      </div>

      {/* Laptops and desktops: full-width web layout */}
      <div className="hidden min-h-dvh flex-col lg:flex">
        <DesktopHeader userName={session.user.name} />

        <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-14 px-6">
          <section className="flex flex-wrap items-stretch gap-8 pt-10">
            <div className="flex min-w-0 flex-[999_1_520px] flex-col justify-center gap-5">
              <h1 className="max-w-[14ch] font-display text-[clamp(36px,4.4vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">
                Buy and sell pre-loved fashion in Lagos.
              </h1>
              <p className="max-w-[520px] text-[19px] leading-7 text-text-2">
                Your money is held until your order arrives. Riders deliver with a code, so you only pay out when you have the item.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/sell">Sell an item</ButtonLink>
                <ButtonLink href="/explore" variant="secondary">Explore</ButtonLink>
              </div>
            </div>

            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-1 rounded-lg bg-surface-1 p-6">
              <span className="flex items-center gap-2 pb-2 text-[15px] font-semibold">
                <Icon name="shield" size={20} className="text-success" />
                How Buyer Protection works
              </span>
              {[
                { t: "Pay on Oya", d: "Card, bank transfer or USSD through Paystack." },
                { t: "We hold the money", d: "The seller ships with an Oya rider. You give the rider your delivery code." },
                { t: "You confirm", d: `You have ${inspectionHours} hours to check the item or report a problem before the seller is paid.` },
              ].map((s, i) => (
                <div key={s.t} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 border-t border-surface-3 py-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-surface-3 text-sm font-semibold">{i + 1}</span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[15px] font-semibold">{s.t}</span>
                    <span className="text-small text-text-2">{s.d}</span>
                  </div>
                </div>
              ))}
              <Link href="/buyer-protection" className="flex h-11 items-center self-start text-sm font-semibold text-oya-text no-underline">
                Read the full policy
              </Link>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-0.5">
              <h2 className="text-h1">New today</h2>
              <span className="text-small text-text-3">Listed in the last 24 hours across Lagos</span>
            </div>
            {empty}
          </section>
        </main>

        <footer className="mt-18 border-t border-surface-3">
          <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-4 p-6 text-small text-text-3">
            <span>Oya is live in Lagos. More states soon.</span>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
              {[["Buyer Protection", "/buyer-protection"], ["Help", "/help"], ["Privacy", "/privacy"], ["Terms", "/terms"]].map(([label, href]) => (
                <Link key={href} href={href!} className="text-text-2 no-underline hover:text-text">{label}</Link>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </>
  );
}
