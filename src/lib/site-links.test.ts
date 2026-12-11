import { describe, expect, it } from "vitest";
import { comingSoon, isLive } from "./site-links";

describe("coming-soon pages", () => {
  it("matches a planned page and its sub-paths", () => {
    expect(comingSoon("/explore")?.title).toBe("Explore opens soon");
    expect(comingSoon("/orders/abc123")?.title).toBe("Orders open soon");
    expect(isLive("/explore?category=women")).toBe(false);
  });

  it("never covers built pages that share a prefix", () => {
    expect(isLive("/sell")).toBe(true);
    expect(isLive("/sell/setup")).toBe(true);
    expect(isLive("/settings/security")).toBe(true);
    expect(isLive("/helpful")).toBe(true);
    expect(isLive("/terms")).toBe(true);
  });
});
