import Link from "next/link";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/ui/AppHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { VerificationBadge, type BadgeKind } from "@/components/ui/Labels";
import { AppFrame } from "@/components/web/AppFrame";
import { getMySellerAccount, getPublicProfile, getSession } from "@/lib/access";
import { logOutAction } from "./actions";

export const metadata = { title: "Profile" };

const BADGE_ORDER: BadgeKind[] = ["registered_business", "id", "phone", "email"];
const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
const monthYear = (d: Date) => d.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "Africa/Lagos" });

/** Same tag-and-shop art as Become a seller, at card size. Tokens only. */
function TagArt({ icon }: { icon: "tag" | "store" }) {
  const d = icon === "tag"
    ? "M12 2H2v10l9.3 9.3a2 2 0 0 0 2.8 0l7.2-7.2a2 2 0 0 0 0-2.8zM7 7h.01"
    : "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0M9 20v-5h6v5";
  return (
    <svg viewBox="0 0 160 110" width="96" height="66" aria-hidden="true" className="block shrink-0">
      <path d="M6 18 Q34 10 52 44" fill="none" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
      <g transform="rotate(-8 95 60)">
        <path d="M48 28 H140 Q150 28 150 38 V82 Q150 92 140 92 H48 L26 60 Z" className="fill-oya" />
        <circle cx="52" cy="60" r="7" className="fill-cream" />
        <g transform="translate(82 36) scale(2)" fill="none" className="stroke-ink" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} />
        </g>
      </g>
    </svg>
  );
}

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/profile");
  const [me, seller] = await Promise.all([getPublicProfile(session.user.id), getMySellerAccount()]);
  const name = me?.displayName ?? session.user.name;
  const badges = BADGE_ORDER.filter((b) => me?.badges.includes(b));

  const menu: { label: string; href: string; icon: IconName }[] = [
    { label: "Orders", href: "/orders", icon: "receipt" },
    { label: "Wallet", href: "/wallet", icon: "wallet" },
    ...(seller ? [{ label: "My listings", href: "/sell/listings", icon: "list" as IconName }] : []),
    { label: "Your interests", href: "/onboarding/interests?from=profile", icon: "heart" },
    { label: "Addresses", href: "/addresses", icon: "pin" },
    { label: "Notifications", href: "/settings/notifications", icon: "bell" },
    { label: "Security", href: "/settings/security", icon: "lock" },
    { label: "Help and Buyer Protection", href: "/help", icon: "help" },
  ];

  return (
    <AppFrame tabBar>
      <div className="lg:hidden"><AppHeader /></div>
      <main className="flex flex-col gap-[18px] px-4 pb-6 pt-2 lg:pt-6">
        <div className="flex items-center gap-3.5">
          {me?.avatarUrl ? (
            <img src={me.avatarUrl} alt="" className="h-[72px] w-[72px] rounded-full object-cover" />
          ) : (
            <span aria-hidden="true" className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-cream font-display text-[26px] font-semibold text-ink">
              {initials(name)}
            </span>
          )}
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="font-display text-2xl font-semibold leading-[1.15] tracking-[-0.01em]">{name}</h1>
            <span className="text-[13px] text-text-3">
              On Oya since {monthYear(me?.joinedAt ?? new Date())}{me?.area ? ` · ${me.area}` : ""}
            </span>
          </div>
        </div>

        {badges.length > 0 && (
          <ul aria-label="Verified" className="flex flex-wrap gap-2">
            {badges.map((b) => <li key={b}><VerificationBadge kind={b} /></li>)}
          </ul>
        )}

        {/* Cream moment: become a seller, or a way into your own shop */}
        <div className="flex flex-col gap-3 rounded-lg bg-cream p-4 text-ink">
          {!seller ? (
            <>
              <div className="flex items-center gap-3.5">
                <TagArt icon="tag" />
                <div className="flex flex-col gap-1">
                  <span className="text-[17px] font-semibold">Clear your wardrobe</span>
                  <span className="text-small text-on-cream-2">List in minutes. Paid when the buyer confirms.</span>
                </div>
              </div>
              <ButtonLink href="/sell" variant="ink" full>Become a seller</ButtonLink>
            </>
          ) : seller.type === "business" && seller.slug ? (
            <>
              <div className="flex items-center gap-3.5">
                <TagArt icon="store" />
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="truncate text-[17px] font-semibold">{seller.shopName}</span>
                  <span className="text-small text-on-cream-2">Your Business storefront</span>
                </div>
              </div>
              <ButtonLink href={`/shop/${seller.slug}`} variant="ink" full>View your storefront</ButtonLink>
              <Link href="/sell/setup" className="flex min-h-11 items-center justify-center text-sm font-semibold text-ink">Set up your shop</Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3.5">
                <TagArt icon="tag" />
                <div className="flex flex-col gap-1">
                  <span className="text-[17px] font-semibold">Selling as Personal</span>
                  <span className="text-small text-on-cream-2">Your first name and photo show on your listings.</span>
                </div>
              </div>
              <ButtonLink href="/sell/setup" variant="ink" full>Set up your shop</ButtonLink>
            </>
          )}
        </div>

        <nav aria-label="Account" className="flex flex-col">
          {menu.map((m) => (
            <Link key={m.label} href={m.href}
              className="flex min-h-14 items-center gap-3 border-b border-surface-3 py-1.5 text-text no-underline">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-2 text-text-2">
                <Icon name={m.icon} size={20} />
              </span>
              <span className="flex-1 text-[15px]">{m.label}</span>
              <Icon name="chevR" size={20} className="text-text-3" />
            </Link>
          ))}
        </nav>

        <form action={logOutAction}>
          <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-sm text-base font-semibold text-text-2">
            <Icon name="logout" size={20} />Log out
          </button>
        </form>
      </main>
    </AppFrame>
  );
}
