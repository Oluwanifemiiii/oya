import { describe, expect, it } from "vitest";
import { kobo, serviceFee } from "./money";

const s = { percent: 5, fixed_kobo: 10000, cap_kobo: 500000 };

describe("serviceFee", () => {
  it("adds percent and fixed", () => expect(serviceFee(kobo(2_000_000), s)).toBe(110000)); // ₦20,000 -> ₦1,100
  it("caps", () => expect(serviceFee(kobo(50_000_000), s)).toBe(500000));
  it("rejects non-integer kobo", () => expect(() => kobo(1.5)).toThrow());
});
