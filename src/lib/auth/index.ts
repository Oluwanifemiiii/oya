import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { phoneNumber, twoFactor } from "better-auth/plugins";
import { db } from "@/db";
import * as authSchema from "@/db/auth-schema";
import { eq } from "drizzle-orm";
import { profiles, verifications } from "@/db/schema";
import { sendEmail } from "@/lib/email";
import { sendSms } from "@/lib/otp/termii";

/** Mirror auth checks into `verifications`, the single source for badges. */
async function markVerified(userId: string, kind: "email" | "phone", provider: string) {
  await db.insert(verifications)
    .values({ userId, kind, status: "verified", provider, verifiedAt: new Date() })
    .onConflictDoUpdate({ target: [verifications.userId, verifications.kind], set: { status: "verified", verifiedAt: new Date() } });
}

export const auth = betterAuth({
  appName: "Oya",
  database: drizzleAdapter(db, { provider: "pg", schema: authSchema }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    // Off so sign-up flows straight into the phone check (design: SignUp > EmailSent > PhoneOTP).
    // The email badge still needs the link clicked; gate selling and checkout on it later if the client wants.
    requireEmailVerification: false,
    autoSignIn: true,
    revokeSessionsOnPasswordReset: true, // design: "Setting a new password logs you out of Oya on every other device."
    resetPasswordTokenExpiresIn: 60 * 30, // design: link works for 30 minutes
    sendResetPassword: async ({ user, url }) =>
      sendEmail(user.email, "Reset your Oya password", `Reset your password here: ${url}\n\nIf you didn't ask for this, ignore this email.`),
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) =>
      sendEmail(user.email, "Confirm your email for Oya", `Confirm your email: ${url}`),
    afterEmailVerification: async (user) => markVerified(user.id, "email", "better-auth"),
  },
  session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },
  rateLimit: {
    enabled: true,
    storage: "database",
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-in/phone-number": { window: 60, max: 5 },
      "/phone-number/send-otp": { window: 60 * 10, max: 3 },
      "/phone-number/verify": { window: 60 * 10, max: 5 },
      "/two-factor/send-otp": { window: 60 * 10, max: 3 },
      "/two-factor/verify-otp": { window: 60 * 10, max: 6 },
      "/two-factor/verify-totp": { window: 60 * 10, max: 6 },
      "/two-factor/verify-backup-code": { window: 60 * 10, max: 5 },
      "/two-factor/disable": { window: 60 * 10, max: 5 },
      "/change-password": { window: 60 * 10, max: 5 },
    },
  },
  plugins: [
    phoneNumber({
      otpLength: 6,
      expiresIn: 600,
      sendOTP: async ({ phoneNumber, code }) =>
        sendSms(phoneNumber, `Your Oya code is ${code}. It expires in 10 minutes. Never share this code with anyone.`),
      allowedAttempts: 3, // design: "2 tries left" after the first miss
      callbackOnVerification: async ({ user }) => {
        if (!user) return;
        await markVerified(user.id, "phone", "termii");
        await db.update(profiles).set({ phonePending: null }).where(eq(profiles.userId, user.id));
      },
    }),
    twoFactor({
      issuer: "Oya",
      // Members: a text to their confirmed phone (Security.dc.html). Staff also get authenticator apps (AdminLogin.dc.html).
      otpOptions: {
        period: 10, // minutes, same as the phone check
        allowedAttempts: 3,
        storeOTP: "hashed",
        sendOTP: async ({ user, otp }) => {
          const u = user as typeof user & { phoneNumber?: string | null; phoneNumberVerified?: boolean | null };
          const text = `Your Oya login code is ${otp}. It expires in 10 minutes. Never share this code with anyone.`;
          // Turning it on needs a confirmed phone; email covers a number removed since.
          if (u.phoneNumber && u.phoneNumberVerified) await sendSms(u.phoneNumber, text);
          else await sendEmail(u.email, "Your Oya login code", text);
        },
      },
    }),
    nextCookies(), // keep last
  ],
});

export type Session = typeof auth.$Infer.Session;
