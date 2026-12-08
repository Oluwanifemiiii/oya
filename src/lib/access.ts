import "server-only";
import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "@/db";
import { user } from "@/db/auth-schema";
import { businessDetails, profiles, sellerAccounts, verifications } from "@/db/schema";
import { auth } from "@/lib/auth";
import { slugify, type BusinessDetailsInput } from "@/lib/validation/seller";

/**
 * The data-access layer. With Neon there is no row-level security tied to the signed-in user,
 * so every read and write that depends on WHO is asking goes through functions here.
 * Pages and server actions never query user-owned tables directly.
 */

export class AccessError extends Error {}

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireUser() {
  const s = await getSession();
  if (!s) throw new AccessError("Not signed in");
  return s.user;
}

export type BadgeKind = "email" | "phone" | "id" | "registered_business";

/** Public view of a person: never includes email, phone or business address. */
export async function getPublicProfile(userId: string) {
  const [p] = await db
    .select({
      userId: profiles.userId,
      displayName: profiles.displayName,
      username: profiles.username,
      avatarUrl: profiles.avatarUrl,
      bio: profiles.bio,
      state: profiles.state,
      joinedAt: profiles.createdAt,
      sellerType: sellerAccounts.type,
      shopName: sellerAccounts.shopName,
      slug: sellerAccounts.slug,
      logoUrl: sellerAccounts.logoUrl,
      bannerUrl: sellerAccounts.bannerUrl,
      socials: sellerAccounts.socials,
    })
    .from(profiles)
    .leftJoin(sellerAccounts, and(eq(sellerAccounts.userId, profiles.userId), eq(sellerAccounts.status, "active")))
    .where(eq(profiles.userId, userId));
  if (!p) return null;

  const badges = await db
    .select({ kind: verifications.kind })
    .from(verifications)
    .where(and(eq(verifications.userId, userId), eq(verifications.status, "verified")));

  return { ...p, badges: badges.map((b) => b.kind as BadgeKind) };
}

/** The signed-in user's own private details. Only ever for the owner. */
export async function getMyPrivateDetails() {
  const me = await requireUser();
  const [row] = await db
    .select({ email: user.email, phoneNumber: user.phoneNumber, phoneNumberVerified: user.phoneNumberVerified })
    .from(user)
    .where(eq(user.id, me.id));
  return row;
}

/* ---------- Selling: always the signed-in user's own seller account ---------- */

export type MySellerAccount = { id: string; type: "personal" | "business"; shopName: string | null; slug: string | null; status: "active" | "restricted" | "suspended" };

export async function getMySellerAccount(): Promise<MySellerAccount | null> {
  const me = await requireUser();
  const [row] = await db
    .select({ id: sellerAccounts.id, type: sellerAccounts.type, shopName: sellerAccounts.shopName, slug: sellerAccounts.slug, status: sellerAccounts.status })
    .from(sellerAccounts)
    .where(eq(sellerAccounts.userId, me.id));
  return row ?? null;
}

/** The owner's own business details, for editing. Private: never use this for anything another user sees. */
export async function getMyBusinessDetails() {
  const me = await requireUser();
  const [row] = await db
    .select({
      businessName: businessDetails.businessName,
      ownerName: businessDetails.ownerName,
      businessPhone: businessDetails.businessPhone,
      address: businessDetails.address,
      cacNumber: businessDetails.cacNumber,
      socials: sellerAccounts.socials,
      state: profiles.state,
      area: profiles.area,
    })
    .from(sellerAccounts)
    .innerJoin(businessDetails, eq(businessDetails.sellerAccountId, sellerAccounts.id))
    .innerJoin(profiles, eq(profiles.userId, sellerAccounts.userId))
    .where(eq(sellerAccounts.userId, me.id));
  return row ?? null;
}

/** Personal seller: no shop name or storefront, listings show the person's first name and photo. Never downgrades a Business. */
export async function becomePersonalSeller() {
  const me = await requireUser();
  await db.insert(sellerAccounts).values({ userId: me.id, type: "personal" }).onConflictDoNothing({ target: sellerAccounts.userId });
}

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** First free slug: lagos-denim-co, then lagos-denim-co-2, -3 ... */
async function freeSlug(tx: Tx, name: string) {
  const base = slugify(name);
  for (let n = 1; n < 100; n++) {
    const suffix = n === 1 ? "" : `-${n}`;
    const candidate = base.slice(0, 40 - suffix.length).replace(/-+$/, "") + suffix;
    const [taken] = await tx.select({ id: sellerAccounts.id }).from(sellerAccounts).where(eq(sellerAccounts.slug, candidate));
    if (!taken) return candidate;
  }
  return `${base.slice(0, 31)}-${crypto.randomUUID().slice(0, 8)}`;
}

/**
 * Create or update the signed-in user's Business account in one transaction. Upgrades a Personal account.
 * The storefront slug is set once and kept, so shared links don't break when the name changes.
 * A CAC number only ever creates a *pending* check: the Registered business badge needs staff or a provider to verify it.
 */
export async function saveMyBusinessDetails(input: BusinessDetailsInput) {
  const me = await requireUser();
  await db.transaction(async (tx) => {
    const [existing] = await tx
      .select({ id: sellerAccounts.id, slug: sellerAccounts.slug, status: sellerAccounts.status })
      .from(sellerAccounts).where(eq(sellerAccounts.userId, me.id));
    if (existing && existing.status !== "active") throw new AccessError("Seller account is not active");

    const socials: Record<string, string> = {};
    if (input.instagram) socials.instagram = input.instagram;
    if (input.tiktok) socials.tiktok = input.tiktok;
    if (input.website) socials.website = input.website;

    const slug = existing?.slug ?? (await freeSlug(tx, input.businessName));
    const [account] = await tx
      .insert(sellerAccounts)
      .values({ userId: me.id, type: "business", shopName: input.businessName, slug, socials })
      .onConflictDoUpdate({
        target: sellerAccounts.userId,
        set: { type: "business", shopName: input.businessName, slug, socials, updatedAt: new Date() },
      })
      .returning({ id: sellerAccounts.id });

    const details = {
      businessName: input.businessName,
      ownerName: input.ownerName,
      businessPhone: input.businessPhone,
      address: input.address,
      cacNumber: input.cacNumber ?? null,
      updatedAt: new Date(),
    };
    const [before] = await tx.select({ cacNumber: businessDetails.cacNumber })
      .from(businessDetails).where(eq(businessDetails.sellerAccountId, account.id));
    await tx.insert(businessDetails).values({ sellerAccountId: account.id, ...details })
      .onConflictDoUpdate({ target: businessDetails.sellerAccountId, set: details });

    await tx.update(profiles).set({ state: input.state, area: input.area, updatedAt: new Date() }).where(eq(profiles.userId, me.id));

    // Registered business badge: a new or changed number restarts the check; removing it removes the badge.
    const cacChanged = (before?.cacNumber ?? null) !== (input.cacNumber ?? null);
    if (cacChanged) {
      await tx.delete(verifications).where(and(eq(verifications.userId, me.id), eq(verifications.kind, "registered_business")));
      if (input.cacNumber) {
        await tx.insert(verifications).values({ userId: me.id, kind: "registered_business", status: "pending" });
      }
    }
  });
}

/** Set-up checklist state for the signed-in seller. Steps that need later milestones report false until they ship. */
export async function getMySetupProgress() {
  const me = await requireUser();
  const [row] = await db
    .select({ phone: user.phoneNumber, phoneVerified: user.phoneNumberVerified, avatarUrl: profiles.avatarUrl, logoUrl: sellerAccounts.logoUrl })
    .from(user)
    .leftJoin(profiles, eq(profiles.userId, user.id))
    .leftJoin(sellerAccounts, eq(sellerAccounts.userId, user.id))
    .where(eq(user.id, me.id));
  const verified = await db.select({ kind: verifications.kind }).from(verifications)
    .where(and(eq(verifications.userId, me.id), eq(verifications.status, "verified")));
  return {
    phone: row?.phoneVerified ? row.phone : null,
    hasPhoto: !!(row?.avatarUrl || row?.logoUrl),
    hasListing: false, // listings arrive in M2
    idVerified: verified.some((v) => v.kind === "id"),
    hasBank: false, // bank accounts arrive with payouts in M4
  };
}
