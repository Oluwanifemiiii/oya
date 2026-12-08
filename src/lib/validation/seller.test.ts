import { describe, expect, it } from "vitest";
import { businessDetailsSchema, slugify } from "./seller";

describe("slugify", () => {
  it("makes a storefront slug from a business name", () => {
    expect(slugify("Lagos Denim Co.")).toBe("lagos-denim-co");
    expect(slugify("Kemi's Thrift Hub")).toBe("kemi-s-thrift-hub");
    expect(slugify("Orí & Àṣẹ Studio")).toBe("ori-and-ase-studio");
  });
  it("always meets the database rule (3 to 40 of a-z, 0-9, -)", () => {
    for (const name of ["AB", "!!!", "x".repeat(80), "a ".repeat(30)]) {
      expect(slugify(name)).toMatch(/^[a-z0-9-]{3,40}$/);
    }
  });
});

const valid = {
  businessName: "Lagos Denim Co.",
  ownerName: "Tunde Adebayo",
  businessPhone: "0803 412 7781",
  state: "Lagos",
  area: "Ikeja",
  address: "14 Allen Avenue, Shop 6",
};

describe("businessDetailsSchema", () => {
  it("accepts the required fields and leaves optional ones out", () => {
    const r = businessDetailsSchema.parse({ ...valid, cacNumber: "", instagram: "", tiktok: "", website: "" });
    expect(r.businessPhone).toBe("+2348034127781");
    expect(r.cacNumber).toBeUndefined();
    expect(r.instagram).toBeUndefined();
  });
  it("normalises CAC numbers, handles and websites", () => {
    const r = businessDetailsSchema.parse({
      ...valid, cacNumber: "rc1849302", instagram: "https://instagram.com/lagosdenimco/", tiktok: "@lagos.denim", website: "lagosdenim.ng",
    });
    expect(r.cacNumber).toBe("RC 1849302");
    expect(r.instagram).toBe("lagosdenimco");
    expect(r.tiktok).toBe("lagos.denim");
    expect(r.website).toBe("https://lagosdenim.ng");
  });
  it("rejects areas outside Lagos, bad numbers and bad handles", () => {
    expect(businessDetailsSchema.safeParse({ ...valid, area: "Wuse" }).success).toBe(false);
    expect(businessDetailsSchema.safeParse({ ...valid, cacNumber: "12" }).success).toBe(false);
    expect(businessDetailsSchema.safeParse({ ...valid, instagram: "has space" }).success).toBe(false);
    expect(businessDetailsSchema.safeParse({ ...valid, website: "not a site" }).success).toBe(false);
  });
});
