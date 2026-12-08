import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SellerTypeTag, VerificationBadge, type BadgeKind } from "@/components/ui/Labels";
import { AppFrame } from "@/components/web/AppFrame";
import { ShareButton } from "@/components/web/ShareButton";
import { getPublicStorefront, getSession } from "@/lib/access";

type Props = { params: Promise<{ slug: string }> };

// Badges in the order buyers care about most. Only verified checks ever reach this page.
const BADGE_ORDER: BadgeKind[] = ["registered_business", "id", "phone", "email"];

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
const monthYear = (d: Date) => d.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "Africa/Lagos" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const shop = await getPublicStorefront((await params).slug);
  if (!shop) return { title: "Shop not found" };
  const place = shop.area ? ` in ${shop.area}, Lagos` : "";
  return { title: shop.shopName ?? "Shop", description: `Shop ${shop.shopName}${place} on Oya.` };
}

export default async function StorefrontPage({ params }: Props) {
  const { slug } = await params;
  const [shop, session] = await Promise.all([getPublicStorefront(slug), getSession()]);
  if (!shop) notFound();
  const name = shop.shopName ?? shop.displayName;
  const isOwner = session?.user.id === shop.userId;
  const badges = BADGE_ORDER.filter((b) => shop.badges.includes(b));

  const links = shop.socials ?? {};
  const socials: { href: string; label: string; icon: IconName }[] = [];
  if (links.instagram) socials.push({ href: `https://instagram.com/${links.instagram}`, label: "Instagram", icon: "insta" });
  if (links.tiktok) socials.push({ href: `https://www.tiktok.com/@${links.tiktok}`, label: "TikTok", icon: "note" });
  if (links.website) socials.push({ href: links.website, label: new URL(links.website).hostname.replace(/^www\./, ""), icon: "globe" });

  return (
    <AppFrame tabBar>
      {/* Banner: the seller's image once uploads open (M2); until then a plain panel */}
      <div className="relative h-[168px] bg-surface-2">
        {shop.bannerUrl && <img src={shop.bannerUrl} alt="" className="h-full w-full object-cover" />}
        <div className="absolute inset-x-2 top-2 flex justify-between">
          <Link href="/" aria-label="Back" className="flex h-11 w-11 items-center justify-center rounded-md bg-ink/82 text-text">
            <Icon name="back" />
          </Link>
          <ShareButton title={name} label="Share storefront" className="rounded-md bg-ink/82 text-text" />
        </div>
      </div>

      <section className="flex flex-col gap-3.5 px-4">
        <div className="relative -mt-9 flex items-end justify-between">
          {shop.logoUrl ? (
            <img src={shop.logoUrl} alt={`${name} logo`} className="h-20 w-20 rounded-lg object-cover shadow-[0_0_0_4px_var(--color-ink)]" />
          ) : (
            <div aria-hidden="true"
              className="flex h-20 w-20 items-center justify-center rounded-lg bg-oya font-display text-[30px] font-bold tracking-[-0.02em] text-ink shadow-[0_0_0_4px_var(--color-ink)]">
              {initials(name)}
            </div>
          )}
          {isOwner && <ButtonLink href="/sell/business" variant="secondary" size="sm">Edit shop</ButtonLink>}
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h1 className="text-h1">{name}</h1>
            <SellerTypeTag type="business" />
          </div>
          <span className="text-small text-text-3">
            {shop.area ? `${shop.area}, Lagos · ` : ""}On Oya since {monthYear(shop.joinedAt)}
          </span>
        </div>

        {shop.bio && <p className="text-[15px] leading-[22px] text-text">{shop.bio}</p>}

        {badges.length > 0 && (
          <ul aria-label="Verified" className="flex flex-wrap gap-2">
            {badges.map((b) => <li key={b}><VerificationBadge kind={b} /></li>)}
          </ul>
        )}

        {socials.length > 0 && (
          <div className="-ml-2.5 flex flex-wrap gap-1">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer nofollow"
                className="flex h-11 items-center gap-1.5 px-2.5 text-sm text-text no-underline">
                <Icon name={s.icon} size={20} className="text-text-2" />{s.label}
              </a>
            ))}
          </div>
        )}
      </section>

      <div className="mt-2 flex gap-1 border-b border-surface-3 px-4">
        <span className="flex h-12 items-center border-b-2 border-oya px-3 text-[15px] font-semibold">Shop</span>
      </div>

      <div className="px-4 pb-8 pt-4">
        {isOwner ? (
          <EmptyState title="Your shop is empty" body="Listing opens soon. Your items will show here for buyers to browse and save." />
        ) : (
          <EmptyState title="Nothing listed yet" body={`${name} hasn't listed anything yet. Check back soon.`} />
        )}
      </div>
    </AppFrame>
  );
}
