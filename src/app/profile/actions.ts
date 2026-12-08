"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

/** Ends this device's session (nextCookies clears the cookie) and returns to Welcome. */
export async function logOutAction() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/welcome");
}
