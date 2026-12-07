"use server";
import { APIError } from "better-auth/api";
import { and, eq, ne } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { user } from "@/db/auth-schema";
import { profiles, settings } from "@/db/schema";
import { requireUser } from "@/lib/access";
import { auth } from "@/lib/auth";
import { looksLikePhone, toE164NG } from "@/lib/phone";
import { signUpSchema, type SignUpErrors } from "@/lib/validation/auth";

export type SignUpState = { errors?: SignUpErrors; values?: { name: string; email: string; phone: string } };

/** Sign up: create the auth user, then the profile with consent recorded. Phone waits for its SMS code. */
export async function signUpAction(_prev: SignUpState, form: FormData): Promise<SignUpState> {
  const raw = Object.fromEntries(form) as Record<string, string>;
  const values = { name: raw.name ?? "", email: raw.email ?? "", phone: raw.phone ?? "" };
  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: SignUpErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof SignUpErrors;
      errors[key] ??= issue.message;
    }
    return { errors, values };
  }
  const { name, email, phone, password } = parsed.data;

  const [taken] = await db.select({ id: user.id }).from(user).where(eq(user.phoneNumber, phone));
  if (taken) return { errors: { phone: "This number is already on an Oya account. Log in instead." }, values };

  let userId: string;
  try {
    const res = await auth.api.signUpEmail({
      body: { name, email, password, callbackURL: "/verify-phone" },
      headers: await headers(),
    });
    userId = res.user.id;
  } catch (e) {
    if (e instanceof APIError && /exist/i.test(e.message)) {
      return { errors: { email: "There's already an account with this email. Log in instead." }, values };
    }
    console.error("signUp failed", e);
    return { errors: { form: "We couldn't create your account. Check your connection and try again." }, values };
  }

  const [tv] = await db.select({ value: settings.value }).from(settings).where(eq(settings.key, "terms_version"));
  await db.insert(profiles).values({
    userId,
    displayName: name,
    phonePending: phone,
    termsAcceptedAt: new Date(),
    termsVersion: String(tv?.value ?? "draft-1"),
  });

  redirect("/signup/check-email");
}

const emailOnly = z.string().trim().toLowerCase().email("Enter a valid email address");

/** "Use a different email": only while the current one is unconfirmed. */
export type FormState = { error?: string };
export type ResetState = { error?: string; sent?: boolean };

export async function changeUnverifiedEmailAction(_prev: FormState, form: FormData): Promise<FormState> {
  const me = await requireUser();
  if (me.emailVerified) return { error: "Your email is already confirmed. Change it from Settings." };
  const parsed = emailOnly.safeParse(form.get("email"));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const [clash] = await db.select({ id: user.id }).from(user).where(and(eq(user.email, parsed.data), ne(user.id, me.id)));
  if (clash) return { error: "That email is already on another Oya account." };
  await db.update(user).set({ email: parsed.data, updatedAt: new Date() }).where(eq(user.id, me.id));
  await auth.api.sendVerificationEmail({ body: { email: parsed.data, callbackURL: "/verify-phone" }, headers: await headers() });
  redirect("/signup/check-email?changed=1");
}

/**
 * Forgot password by email or phone. Always answers the same way, so nobody can test which
 * emails or numbers have accounts. A phone number sends the link to that account's email.
 */
export async function requestResetAction(_prev: ResetState, form: FormData): Promise<ResetState> {
  const id = String(form.get("identifier") ?? "").trim();
  if (!id) return { error: "Enter the email or phone number on your account" };

  let email: string | null = null;
  if (looksLikePhone(id)) {
    const phone = toE164NG(id);
    if (!phone) return { error: "Enter a Nigerian mobile number, e.g. 0809 551 2034" };
    const [row] = await db.select({ email: user.email }).from(user).where(eq(user.phoneNumber, phone));
    email = row?.email ?? null;
  } else {
    const parsed = emailOnly.safeParse(id);
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    email = parsed.data;
  }

  if (email) {
    try {
      // Named forgetPassword before Better Auth 1.3. If typecheck fails here, use whichever the installed version exports.
      await auth.api.requestPasswordReset({ body: { email, redirectTo: "/reset-password" } });
    } catch (e) {
      console.error("reset request failed", e); // swallow: the answer to the user stays the same
    }
  }
  return { sent: true };
}
