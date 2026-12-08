"use server";
import { redirect } from "next/navigation";
import { saveMyInterests } from "@/lib/access";
import { interestsFromForm } from "@/lib/validation/interests";

export type InterestsState = { error?: string };

/** "from" is a fixed choice, never a URL from the client, so it can't redirect anywhere else. */
const next = (form: FormData) => (form.get("from") === "profile" ? "/profile" : "/");

export async function saveInterestsAction(_prev: InterestsState, form: FormData): Promise<InterestsState> {
  const parsed = interestsFromForm(form);
  if (!parsed.success) return { error: "Something in your picks wasn't recognised. Refresh the page and try again." };
  await saveMyInterests(parsed.data);
  redirect(next(form));
}

/** Skip keeps any earlier picks and still marks onboarding done, so it doesn't come back. */
export async function skipInterestsAction(form: FormData) {
  await saveMyInterests(null);
  redirect(next(form));
}
