import { z } from "zod";

/** Interests picker options (Interests.dc.html). Category slugs match the Explore links. */
export const INTEREST_CATEGORIES = ["Women", "Men", "Shoes", "Bags", "Accessories", "Kids"] as const;
export const CLOTHING_SIZES_UK = ["6", "8", "10", "12", "14", "16", "18"] as const;
export const SHOE_SIZES_UK = ["4", "5", "6", "7", "8", "9", "10", "11"] as const;

/** Unknown values are rejected, duplicates dropped, order kept as the options list. */
const pick = <T extends readonly string[]>(options: T) =>
  z.array(z.enum(options as unknown as [T[number], ...T[number][]]))
    .transform((v) => options.filter((o) => v.includes(o)) as T[number][]);

export const interestsSchema = z.object({
  categories: pick(INTEREST_CATEGORIES),
  clothingSizes: pick(CLOTHING_SIZES_UK),
  shoeSizes: pick(SHOE_SIZES_UK),
});

export type InterestsInput = z.output<typeof interestsSchema>;

export function interestsFromForm(form: FormData) {
  return interestsSchema.safeParse({
    categories: form.getAll("categories").map(String),
    clothingSizes: form.getAll("clothingSizes").map(String),
    shoeSizes: form.getAll("shoeSizes").map(String),
  });
}
