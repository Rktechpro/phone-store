import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("accessToken")?.value;
  const role = request.cookies.get("role")?.value;

  // Public route
  if (pathname === "/auth") {
    if (token) {
      if (role === "Admin") {
        return NextResponse.redirect(new URL("/admin/dashboard", request.url));
      }

      if (role === "Vandor") {
        return NextResponse.redirect(new URL("/vandor/dashboard", request.url));
      }

      if (role === "Customer") {
        return NextResponse.redirect(new URL("/", request.url));
      }
    }

    return NextResponse.next();
  }

  // Authentication check
  if (!token) {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  // Admin protection
  if (pathname.startsWith("/admin") && role !== "Admin") {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  // Vandor protection
  if (pathname.startsWith("/vandor") && role !== "Vandor") {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  // Customer protection
  if (pathname.startsWith("/customer") && role !== "Customer") {
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/auth/:path*",
    "/admin/:path*",
    "/vandor/:path*",
    "/customer/:path*",
  ],
};
