import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { discordAvatarUrl } from "@/lib/teamRoles";
import { DISCORD_STATE_COOKIE, DISCORD_PREVIEW_COOKIE } from "@/lib/discordOAuth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// OAuth2 callback. Exchanges the code server-side (client secret never
// reaches the browser), fetches the authorized user's profile with the
// short-lived access token, stores ONLY the public profile fields in a
// short-lived httpOnly preview cookie, discards the access token, and
// returns the admin to Team Management with the form pre-filled.
export async function GET(request) {
  const url = new URL(request.url);
  const fail = (reason) =>
    NextResponse.redirect(
      new URL(`/admin/dashboard?section=team&discord_error=${reason}`, request.url)
    );

  if (!verifyAdmin(request)) return fail("unauthorized");
  if (url.searchParams.get("error")) return fail("denied");

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const expectedState = request.cookies.get(DISCORD_STATE_COOKIE)?.value;
  if (!code || !state || !expectedState || state !== expectedState) {
    return fail("invalid_state");
  }

  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  if (!clientId || !clientSecret) return fail("not_configured");

  const redirectUri =
    process.env.DISCORD_REDIRECT_URI ||
    new URL("/api/admin/discord/oauth/callback", request.url).toString();

  let accessToken;
  try {
    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!tokenResponse.ok) return fail("token_exchange");
    const tokenData = await tokenResponse.json();
    accessToken = tokenData.access_token;
  } catch {
    return fail("token_exchange");
  }
  if (!accessToken) return fail("token_exchange");

  let profile;
  try {
    const meResponse = await fetch("https://discord.com/api/users/@me", {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!meResponse.ok) return fail("profile_fetch");
    const user = await meResponse.json();
    profile = {
      id: String(user.id),
      username: user.username || null,
      display_name: user.global_name || user.username || null,
      avatar_url: discordAvatarUrl(String(user.id), user.avatar, 256),
    };
  } catch {
    return fail("profile_fetch");
  }
  // The access token is deliberately not stored, logged, or returned.

  const response = NextResponse.redirect(
    new URL("/admin/dashboard?section=team&discord=connected", request.url)
  );
  response.cookies.set(DISCORD_PREVIEW_COOKIE, JSON.stringify(profile), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 900,
  });
  response.cookies.set(DISCORD_STATE_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/api/admin/discord/oauth",
    maxAge: 0,
  });
  return response;
}
