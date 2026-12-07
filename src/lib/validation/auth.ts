import { z } from "zod";
import { toE164NG } from "@/lib/phone";

/** Shared by the forms (instant feedback) and the server actions (the real check). */
export const passwordRules = [
  { id: "length", label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { id: "number", label: "Contains a number", test: (p: string) => /\d/.test(p) },
] as const;

export const password = z.string()
  .min(8, "At least 8 characters with one number")
  .max(128, "That password is too long")
  .regex(/\d/, "At least 8 characters with one number");

export const nigerianPhone = z.string().transform((v, ctx) => {
  const e164 = toE164NG(v);
  if (!e164) { ctx.addIssue({ code: "custom", message: "Enter a Nigerian mobile number, e.g. 0809 551 2034" }); return z.NEVER; }
  return e164;
});

export const signUpSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(60, "Keep it under 60 characters"),
  email: z.string().trim().toLowerCase().email("Enter a valid email, e.g. halima.b@example.com"),
  phone: nigerianPhone,
  password,
  consent: z.literal("on", { errorMap: () => ({ message: "Tick the box to agree to the Terms of Use and Privacy Policy" }) }),
});

export type SignUpErrors = Partial<Record<keyof z.input<typeof signUpSchema> | "form", string>>;
