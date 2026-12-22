import { NextResponse, type NextRequest } from "next/server";

// Proxy runs on the server BEFORE a private page loads (Next.js 16 name for "middleware").
// No "token" cookie = not logged in -> send to /login and remember where the user wanted to go.
//
// This only guards the pages. The real safety check is on the backend:
// every private API verifies the JWT (verifyToken) and the role (verifyRole).
export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    // e.g. /login?redirect=/checkout?turf=t1&date=2026-12-24&hour=18
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Only these pages are private. Everything else (home, turfs, login) is open to all.
export const config = {
  matcher: ["/checkout/:path*", "/payment/:path*", "/dashboard/:path*"],
};
