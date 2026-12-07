import "server-only";
import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "@/db";
import { user } from "@/db/auth-schema";
import { profiles, sellerAccounts, verifications } from "@/db/schema";
import { auth } from "@/lib/auth";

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
