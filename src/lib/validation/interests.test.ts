import { describe, expect, it } from "vitest";
import { interestsFromForm } from "./interests";

const form = (entries: [string, string][]) => {
  const f = new FormData();
  for (const [k, v] of entries) f.append(k, v);
  return f;
};

describe("interestsFromForm", () => {
  it("keeps known picks in option order and drops duplicates", () => {
    const r = interestsFromForm(form([["categories", "Shoes"], ["categories", "Women"], ["categories", "Shoes"], ["clothingSizes", "12"], ["shoeSizes", "6"]]));
    expect(r.success && r.data).toEqual({ categories: ["Women", "Shoes"], clothingSizes: ["12"], shoeSizes: ["6"] });
  });
  it("accepts nothing picked", () => {
    const r = interestsFromForm(form([]));
    expect(r.success && r.data).toEqual({ categories: [], clothingSizes: [], shoeSizes: [] });
  });
  it("rejects values that aren't options", () => {
    expect(interestsFromForm(form([["categories", "Cars"]])).success).toBe(false);
    expect(interestsFromForm(form([["shoeSizes", "47"]])).success).toBe(false);
  });
});
