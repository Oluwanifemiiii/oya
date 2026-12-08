/** Oya app tables (M1). Auth tables live in auth-schema.ts. All money columns (later) are bigint kobo. */
import { sql } from "drizzle-orm";
import {
  bigint, boolean, check, index, jsonb, pgEnum, pgTable, text, timestamp, unique, uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export const sellerType = pgEnum("seller_type", ["personal", "business"]);
export const sellerStatus = pgEnum("seller_status", ["active", "restricted", "suspended"]);
export const verificationKind = pgEnum("verification_kind", ["email", "phone", "id", "registered_business"]);
export const verificationStatus = pgEnum("verification_status", ["pending", "verified", "failed"]);
export const adminRole = pgEnum("admin_role", ["super_admin", "ops", "support", "moderator", "finance"]);

const ts = (name: string) => timestamp(name, { withTimezone: true });

export type Interests = { categories?: string[]; clothingSizes?: string[]; shoeSizes?: string[] };

/** Public profile: safe to show other users. 1:1 with user. */
export const profiles = pgTable("profiles", {
  userId: text("user_id").primaryKey().references(() => user.id, { onDelete: "cascade" }),
  displayName: text("display_name").notNull(),
  username: text("username").unique(),
  avatarUrl: text("avatar_url"),
  bio: text("bio"),
  state: text("state"),
  area: text("area"),
  /** PRIVATE. Number typed at sign-up, waiting for the SMS code. Moves to user.phoneNumber once verified. */
  phonePending: text("phone_pending"),
  /** Buyer onboarding picks (categories and UK sizes), used to order the feed. Empty until chosen. */
  interests: jsonb("interests").$type<Interests>().notNull().default({}),
  /** Set when the buyer finishes or skips onboarding, so it only shows once. */
  onboardedAt: ts("onboarded_at"),
  termsAcceptedAt: ts("terms_accepted_at").notNull(),
  termsVersion: text("terms_version").notNull(),
  createdAt: ts("created_at").notNull().defaultNow(),
  updatedAt: ts("updated_at").notNull().defaultNow(),
}, (t) => [
  check("username_format", sql`${t.username} ~ '^[a-z0-9_]{3,24}$'`),
  check("bio_length", sql`char_length(${t.bio}) <= 280`),
]);

export const sellerAccounts = pgTable("seller_accounts", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().unique().references(() => user.id, { onDelete: "cascade" }),
  type: sellerType("type").notNull(),
  shopName: text("shop_name"),
  slug: text("slug").unique(),
  logoUrl: text("logo_url"),
  bannerUrl: text("banner_url"),
  socials: jsonb("socials").$type<Record<string, string>>().notNull().default({}),
  status: sellerStatus("status").notNull().default("active"),
  createdAt: ts("created_at").notNull().defaultNow(),
  updatedAt: ts("updated_at").notNull().defaultNow(),
}, (t) => [check("slug_format", sql`${t.slug} ~ '^[a-z0-9-]{3,40}$'`)]);

/** Private to the seller and staff. */
export const businessDetails = pgTable("business_details", {
  sellerAccountId: uuid("seller_account_id").primaryKey().references(() => sellerAccounts.id, { onDelete: "cascade" }),
  businessName: text("business_name").notNull(),
  ownerName: text("owner_name").notNull(),
  address: text("address").notNull(),
  businessPhone: text("business_phone"),
  cacNumber: text("cac_number"),
  updatedAt: ts("updated_at").notNull().defaultNow(),
});

/** Source of truth for badges. A badge shows only when status = verified. */
export const verifications = pgTable("verifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  kind: verificationKind("kind").notNull(),
  status: verificationStatus("status").notNull().default("pending"),
  provider: text("provider"),
  providerRef: text("provider_ref"),
  verifiedAt: ts("verified_at"),
  createdAt: ts("created_at").notNull().defaultNow(),
}, (t) => [unique("verifications_user_kind").on(t.userId, t.kind)]);

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  description: text("description").notNull(),
  updatedBy: text("updated_by").references(() => user.id),
  updatedAt: ts("updated_at").notNull().defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  userId: text("user_id").primaryKey().references(() => user.id, { onDelete: "cascade" }),
  role: adminRole("role").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: ts("created_at").notNull().defaultNow(),
});

/** Append-only. The trigger in scripts/db-setup.ts blocks UPDATE and DELETE. */
export const auditLog = pgTable("audit_log", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  actorId: text("actor_id").references(() => user.id),
  actorRole: adminRole("actor_role"),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: text("entity_id"),
  before: jsonb("before"),
  after: jsonb("after"),
  reason: text("reason"),
  createdAt: ts("created_at").notNull().defaultNow(),
}, (t) => [index("audit_log_entity_idx").on(t.entity, t.entityId), index("audit_log_created_idx").on(t.createdAt)]);
