import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

const PROTECTED = ["/onboarding", "/sell", "/profile", "/settings", "/wallet", "/orders", "/inbox", "/admin"];

/**
 * Optimistic check only (cookie present). Real authorisation happens on the server in
 * src/lib/access.ts and adminAction(); never trust this alone.
 */
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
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
