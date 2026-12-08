/**
 * A readable device name from a browser user agent, for the Security screen ("Chrome on Windows").
 * Deliberately simple: the brand of an Android phone is often missing, so Android shows as "Android phone".
 */
export type DeviceKind = "phone" | "laptop";

export function describeDevice(ua: string | null | undefined): { name: string; kind: DeviceKind } {
  if (!ua) return { name: "Unknown device", kind: "laptop" };

  const os =
    /iPhone/.test(ua) ? "iPhone"
    : /iPad/.test(ua) ? "iPad"
    : /Android/.test(ua) ? "Android"
    : /Windows/.test(ua) ? "Windows"
    : /CrOS/.test(ua) ? "Chromebook"
    : /Mac OS X|Macintosh/.test(ua) ? "Mac"
    : /Linux/.test(ua) ? "Linux"
    : null;

  // Order matters: Edge and Opera also say "Chrome"; Chrome also says "Safari".
  const browser =
    /EdgA?\//.test(ua) ? "Edge"
    : /OPR\/|Opera/.test(ua) ? "Opera"
    : /SamsungBrowser/.test(ua) ? "Samsung Internet"
    : /Firefox|FxiOS/.test(ua) ? "Firefox"
    : /Chrome|CriOS/.test(ua) ? "Chrome"
    : /Safari/.test(ua) ? "Safari"
    : null;

  const kind: DeviceKind = os === "iPhone" || os === "Android" || /Mobile/.test(ua) ? "phone" : "laptop";
  if (browser && os) return { name: `${browser} on ${os === "Android" ? "Android" : os}`, kind };
  return { name: browser ?? os ?? "Unknown device", kind };
}
