import { z } from "zod";
import { LAGOS_AREAS, STATES } from "@/lib/places";
import { nigerianPhone } from "./auth";

export const sellerTypeSchema = z.enum(["personal", "business"], {
  errorMap: () => ({ message: "Choose how you'll sell" }),
});

/** "Lagos Denim Co." -> "lagos-denim-co". Always 3 to 40 of [a-z0-9-], matching the seller_accounts check. */
export function slugify(name: string): string {
  const s = name
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    .slice(0, 40).replace(/-+$/, "");
  return s.length >= 3 ? s : `shop-${s || "oya"}`.slice(0, 40);
}

/** Empty strings from untouched inputs become undefined, so optional fields stay optional. */
const blankToUndefined = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess(blankToUndefined, schema.optional());

/** Accepts "@name", "name" or a profile URL; stores the bare handle. */
const handle = (site: "instagram.com" | "tiktok.com", max: number) =>
  z.string().trim()
    .transform((v) => v.replace(new RegExp(`^(https?://)?(www\\.)?${site.replace(".", "\\.")}/@?`, "i"), "").replace(/^@/, "").replace(/\/.*$/, ""))
    .pipe(z.string().regex(new RegExp(`^[A-Za-z0-9._]{2,${max}}$`), "Use letters, numbers, dots and underscores only"));

/** "lagosdenim.ng" or "https://lagosdenim.ng/shop" -> "https://lagosdenim.ng/shop" */
const website = z.string().trim()
  .transform((v) => (/^https?:\/\//i.test(v) ? v : `https://${v}`))
  .pipe(z.string().url("Enter a web address, e.g. lagosdenim.ng").max(200, "That address is too long")
    .refine((u) => { try { return new URL(u).hostname.includes("."); } catch { return false; } }, "Enter a web address, e.g. lagosdenim.ng"));

/** CAC numbers: RC (companies), BN (business names), IT (trustees). "rc1849302" -> "RC 1849302" */
const cacNumber = z.string().trim().toUpperCase()
  .transform((v) => v.replace(/\s+/g, ""))
  .pipe(z.string().regex(/^(RC|BN|IT)?\d{5,8}$/, "Enter the number on your CAC certificate, e.g. RC 1849302"))
  .transform((v) => { const m = v.match(/^(RC|BN|IT)?(\d+)$/)!; return `${m[1] ?? "RC"} ${m[2]}`; });

export const businessDetailsSchema = z.object({
  businessName: z.string().trim().min(2, "Enter your business name").max(60, "Keep it under 60 characters"),
  ownerName: z.string().trim().min(2, "Enter the owner's full name as it appears on their ID").max(80, "Keep it under 80 characters"),
  businessPhone: nigerianPhone,
  state: z.enum(STATES, { errorMap: () => ({ message: "Oya is in Lagos for now" }) }),
  area: z.enum(LAGOS_AREAS, { errorMap: () => ({ message: "Choose the area your business is in" }) }),
  address: z.string().trim().min(5, "Enter the street address for pickups").max(200, "Keep it under 200 characters"),
  cacNumber: optional(cacNumber),
  instagram: optional(handle("instagram.com", 30)),
  tiktok: optional(handle("tiktok.com", 24)),
  website: optional(website),
});

export type BusinessDetailsInput = z.output<typeof businessDetailsSchema>;
export type BusinessDetailsErrors = Partial<Record<keyof z.input<typeof businessDetailsSchema> | "form", string>>;
