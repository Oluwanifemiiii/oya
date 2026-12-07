import { describe, expect, it } from "vitest";
import { formatNG, looksLikePhone, toE164NG } from "./phone";

describe("phone", () => {
  it.each(["08095512034", "8095512034", "2348095512034", "+234 809 551 2034"])("normalises %s", (n) =>
    expect(toE164NG(n)).toBe("+2348095512034"));
  it("rejects landlines and junk", () => { expect(toE164NG("12345")).toBeNull(); expect(toE164NG("012345678")).toBeNull(); });
  it("formats", () => expect(formatNG("+2348095512034")).toBe("+234 809 551 2034"));
  it("tells phone from email", () => { expect(looksLikePhone("0809 551 2034")).toBe(true); expect(looksLikePhone("a@b.co")).toBe(false); });
});
