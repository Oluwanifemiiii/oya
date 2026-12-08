import { describe, expect, it } from "vitest";
import { describeDevice } from "./devices";

describe("describeDevice", () => {
  it("names common browsers and systems", () => {
    expect(describeDevice("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"))
      .toEqual({ name: "Chrome on Windows", kind: "laptop" });
    expect(describeDevice("Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"))
      .toEqual({ name: "Safari on iPhone", kind: "phone" });
    expect(describeDevice("Mozilla/5.0 (Linux; Android 13; TECNO KI5q) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36"))
      .toEqual({ name: "Chrome on Android", kind: "phone" });
    expect(describeDevice("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15"))
      .toEqual({ name: "Safari on Mac", kind: "laptop" });
  });

  it("doesn't mistake Edge or Opera for Chrome", () => {
    expect(describeDevice("Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 Edg/131.0").name).toBe("Edge on Windows");
    expect(describeDevice("Mozilla/5.0 (Linux; Android 12) AppleWebKit/537.36 Chrome/119 Mobile Safari/537.36 OPR/79").name).toBe("Opera on Android");
  });

  it("falls back when there's nothing to go on", () => {
    expect(describeDevice(null).name).toBe("Unknown device");
    expect(describeDevice("curl/8.4.0").name).toBe("Unknown device");
  });
});
