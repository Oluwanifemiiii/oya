import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(self), geolocation=(self), microphone=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Load these from node_modules at runtime: bundling ws breaks its optional
  // native bufferutil ("bufferUtil.mask is not a function") and every DB call fails.
  serverExternalPackages: ["ws", "@neondatabase/serverless"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [], // add the R2 public bucket host in M2
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
