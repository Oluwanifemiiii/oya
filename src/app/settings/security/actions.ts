"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { requireUser } from "@/lib/access";

export type LogOutOthersState = { done?: boolean; error?: string };

/** Ends every session of the signed-in user except this one. Takes no input. */
export async function logOutOtherDevicesAction(): Promise<LogOutOthersState> {
  await requireUser();
  try {
    await auth.api.revokeOtherSessions({ headers: await headers() });
  } catch (e) {
    console.error("revokeOtherSessions failed", e);
    return { error: "We couldn't log out your other devices. Check your connection and try again." };
  }
  revalidatePath("/settings/security");
  return { done: true };
}
