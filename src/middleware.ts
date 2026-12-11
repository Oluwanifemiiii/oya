import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";
import { comingSoon } from "@/lib/site-links";

const PROTECTED = ["/onboarding", "/sell", "/profile", "/settings", "/wallet", "/orders", "/inbox", "/admin"];

/**
 * Optimistic check only (cookie present). Real authorisation happens on the server in
 * src/lib/access.ts and adminAction(); never trust this alone.
 */
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Planned pages that aren't built yet show a "coming soon" screen, not a 404. The address bar keeps the real link.
  if (comingSoon(path)) {
    const url = request.nextUrl.clone();
    url.pathname = "/soon";
    url.search = `?from=${encodeURIComponent(path)}`;
    return NextResponse.rewrite(url);
  }

  if (PROTECTED.some((p) => path.startsWith(p)) && !getSessionCookie(request)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icons|manifest.webmanifest|.*\\.(?:png|jpg|jpeg|svg|webp|avif)$).*)"],
};
