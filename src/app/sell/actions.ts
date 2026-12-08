"use server";
import { redirect } from "next/navigation";
import { AccessError, becomePersonalSeller, saveMyBusinessDetails } from "@/lib/access";
import { businessDetailsSchema, sellerTypeSchema, type BusinessDetailsErrors } from "@/lib/validation/seller";

export type ChooseTypeState = { error?: string };

/** Personal is created straight away. Business needs its details first, so it goes to the form. */
export async function chooseSellerTypeAction(_prev: ChooseTypeState, form: FormData): Promise<ChooseTypeState> {
  const parsed = sellerTypeSchema.safeParse(form.get("type"));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (parsed.data === "business") redirect("/sell/business");
  await becomePersonalSeller();
  redirect("/sell/setup");
}

export type BusinessDetailsValues = Record<string, string>;
export type BusinessDetailsState = { errors?: BusinessDetailsErrors; values?: BusinessDetailsValues };

export async function saveBusinessDetailsAction(_prev: BusinessDetailsState, form: FormData): Promise<BusinessDetailsState> {
  const values = Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]));
  const parsed = businessDetailsSchema.safeParse(values);
  if (!parsed.success) {
    const errors: BusinessDetailsErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof BusinessDetailsErrors;
      errors[key] ??= issue.message;
    }
    return { errors, values };
  }
  try {
    await saveMyBusinessDetails(parsed.data);
  } catch (e) {
    if (e instanceof AccessError) {
      return { errors: { form: "Your seller account is paused, so these details can't be changed. Contact Support for help." }, values };
    }
    console.error("saveBusinessDetails failed", e);
    return { errors: { form: "We couldn't save your details. Check your connection and try again." }, values };
  }
  redirect("/sell/setup");
}
