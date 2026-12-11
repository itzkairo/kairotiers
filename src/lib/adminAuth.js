import crypto from "crypto";

// Server-only admin authorization, compatible with the existing login flow:
// /api/admin/login sets the httpOnly `kairo_admin` cookie to
// sha256(ADMIN_PASSWORD) (see proxy.js, which guards /admin/dashboard).
// Every new admin API route verifies that cookie here on the backend —
// hiding buttons in the frontend is never treated as authorization.
export const ADMIN_COOKIE = "kairo_admin";

function expectedToken() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return crypto.createHash("sha256").update(password).digest("hex");
}

function timingSafeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getAdminToken(request) {
  try {
    return request.cookies.get(ADMIN_COOKIE)?.value || null;
  } catch {
    const header = request.headers.get("cookie") || "";
    for (const part of header.split(";")) {
      const [name, ...rest] = part.trim().split("=");
      if (name === ADMIN_COOKIE) return decodeURIComponent(rest.join("="));
    }
    return null;
  }
}

// Returns { actor } when the request carries a valid admin cookie, else null.
// The current auth model is a single shared admin password, so the actor is
// recorded as "site-admin". No secret material is ever logged or stored.
export function verifyAdmin(request) {
  const expected = expectedToken();
  if (!expected) return null;
  const actual = getAdminToken(request);
  if (!actual || !timingSafeEqual(actual, expected)) return null;
  return { actor: "site-admin" };
}

export function unauthorizedResponse() {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
