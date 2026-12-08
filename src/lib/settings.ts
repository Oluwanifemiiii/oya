import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { settings } from "@/db/schema";

/** Values the brief calls editable live in `settings`. Read them here, never hard-code them. */
export async function getSetting<T>(key: string): Promise<T> {
  const [row] = await db.select({ value: settings.value }).from(settings).where(eq(settings.key, key));
  if (!row) throw new Error(`Missing setting "${key}". Run npm run db:setup.`);
  return row.value as T;
}
