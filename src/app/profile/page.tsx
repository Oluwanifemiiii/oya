import Link from "next/link";
import { redirect } from "next/navigation";
import { TagArt } from "@/components/brand/TagArt";
import { AppHeader } from "@/components/ui/AppHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { VerificationBadge, type BadgeKind } from "@/components/ui/Labels";
import { AppFrame } from "@/components/web/AppFrame";
import { getMySellerAccount, getPublicProfile, getSession } from "@/lib/access";
import { isLive } from "@/lib/site-links";
import { logOutAction } from "./actions";

export const metadata = { title: "Profile" };

const BADGE_ORDER: BadgeKind[] = ["registered_business", "id", "phone", "email"];
const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
const monthYear = (d: Date) => d.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "Africa/Lagos" });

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
              {isLive(m.href)
                ? <Icon name="chevR" size={20} className="text-text-3" />
                : <span className="rounded-xs bg-surface-2 px-2 py-0.5 text-xs font-medium text-text-3">Soon</span>}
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
