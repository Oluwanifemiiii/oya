import "server-only";
import { eq } from "drizzle-orm";
import { db, type DB } from "@/db";
import { adminUsers, auditLog } from "@/db/schema";
import { getSession } from "@/lib/access";

export type AdminRole = "super_admin" | "ops" | "support" | "moderator" | "finance";

type AuditInput = {
  action: string;          // e.g. "settings.update"
  entity: string;          // e.g. "settings"
  entityId?: string;
  before?: unknown;
  after?: unknown;
  reason?: string;
};

export class AdminError extends Error {}

/**
 * Every admin write goes through here: checks staff role and that two-step login is on,
 * runs the change and the audit insert in ONE transaction, so a change without an audit row can't exist.
 */
export async function adminAction<T>(
  allowed: AdminRole[],
  run: (ctx: { actorId: string; role: AdminRole; tx: Parameters<Parameters<DB["transaction"]>[0]>[0] }) => Promise<{ result: T; audit: AuditInput }>,
): Promise<T> {
  const session = await getSession();
  if (!session) throw new AdminError("Not signed in");
  if (!session.user.twoFactorEnabled) throw new AdminError("Two-step verification required for staff");

  const [staff] = await db.select().from(adminUsers).where(eq(adminUsers.userId, session.user.id));
  if (!staff?.active || !allowed.includes(staff.role)) throw new AdminError("Not allowed");

  return db.transaction(async (tx) => {
    const { result, audit } = await run({ actorId: session.user.id, role: staff.role, tx });
    await tx.insert(auditLog).values({
      actorId: session.user.id,
      actorRole: staff.role,
      action: audit.action,
      entity: audit.entity,
      entityId: audit.entityId ?? null,
      before: audit.before ?? null,
      after: audit.after ?? null,
      reason: audit.reason ?? null,
    });
    return result;
  });
}
