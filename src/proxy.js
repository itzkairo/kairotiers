import { NextResponse } from "next/server";
import crypto from "crypto";

// NOTE: this file must live in src/ (not the project root) because the app
// uses a src/ directory — a root-level proxy.js is silently ignored, which
// previously left /admin/dashboard ungated. The matcher also covers
// /admin/dashboard itself (`:path*` alone requires a sub-path).

export function proxy(request) {
  const pathname = request.nextUrl.pathname;

  if (!pathname.startsWith("/admin/dashboard")) {
    return NextResponse.next();
  }

  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }

  const expectedToken = crypto
    .createHash("sha256")
    .update(adminPassword)
    .digest("hex");

  const adminCookie = request.cookies.get("kairo_admin")?.value;

  if (adminCookie !== expectedToken) {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard", "/admin/dashboard/:path*"],
};
