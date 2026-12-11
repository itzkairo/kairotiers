import crypto from "crypto";
import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

import { DISCORD_STATE_COOKIE } from "@/lib/discordOAuth";

// Starts Discord OAuth2 (identify scope). The team member authorizes their
// own account; the callback fetches id/username/display name/avatar and
// hands them to the admin form via a short-lived httpOnly preview cookie.
// Requires DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET (server-only) and the
// redirect URI registered in the Discord developer portal. No bot changes.
export async function GET(request) {
  if (!verifyAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const clientId = process.env.DISCORD_CLIENT_ID;
  if (!clientId || !process.env.DISCORD_CLIENT_SECRET) {
    return NextResponse.json(
      {
        error:
          "Discord OAuth2 is not configured (DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET missing). See .env.example.",
        code: "DISCORD_OAUTH_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const redirectUri =
    process.env.DISCORD_REDIRECT_URI ||
    new URL("/api/admin/discord/oauth/callback", request.url).toString();

  const state = crypto.randomBytes(24).toString("hex");
  const authorizeUrl = new URL("https://discord.com/oauth2/authorize");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("scope", "identify");
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl.toString());
  response.cookies.set(DISCORD_STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/admin/discord/oauth",
    maxAge: 600,
  });
  return response;
}
