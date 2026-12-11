import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { discordAvatarUrl, defaultDiscordAvatarUrl } from "@/lib/teamRoles";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const DISCORD_ID_RE = /^\d{17,20}$/;
const DISCORD_API = "https://discord.com/api/v10";

// Server-only Discord lookup by verified Discord User ID.
//
// Discord has no public "search by username" endpoint, and usernames are not
// unique/reliable identifiers, so this route intentionally does NOT pretend
// to resolve a bare username. It resolves a Discord User ID (snowflake) via
// the Discord API with the server-only DISCORD_BOT_TOKEN (the same bot the
// site already integrates with — no bot code changes needed, just the token
// in server env). The bot token is never sent to the browser.
//
// Fallbacks when no bot token is configured: the admin can use the OAuth2
// "connect" flow (member authorizes, see ../oauth) or fill the fields in
// manually; a default avatar can still be derived from the User ID.
export async function POST(request) {
  if (!verifyAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const discordId = String(body?.discord_id ?? body?.discordId ?? "").trim();
  const usernameHint = String(body?.username ?? body?.discord_username ?? "").trim();

  if (!discordId) {
    return NextResponse.json(
      {
        error:
          "A Discord username alone cannot identify an account. Enter the Discord User ID (Discord app: Settings → Advanced → Developer Mode, then right-click the user → Copy User ID), or use Connect with Discord so the member authorizes their own account.",
        code: "DISCORD_ID_REQUIRED",
      },
      { status: 400 }
    );
  }

  if (!DISCORD_ID_RE.test(discordId)) {
    return NextResponse.json(
      { error: "Discord User ID must be a 17–20 digit snowflake.", code: "INVALID_DISCORD_ID" },
      { status: 400 }
    );
  }

  const botToken = process.env.DISCORD_BOT_TOKEN;
  if (!botToken) {
    return NextResponse.json(
      {
        error:
          "Discord lookup is not configured on the server (DISCORD_BOT_TOKEN missing). You can still add the member manually, or configure Discord OAuth2 / the bot token — see .env.example.",
        code: "DISCORD_LOOKUP_UNAVAILABLE",
        profile: {
          id: discordId,
          username: usernameHint || null,
          display_name: usernameHint || null,
          avatar_url: defaultDiscordAvatarUrl(discordId),
        },
      },
      { status: 503 }
    );
  }

  let response;
  try {
    response = await fetch(`${DISCORD_API}/users/${discordId}`, {
      headers: { Authorization: `Bot ${botToken}` },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not reach the Discord API. Please try again.", code: "DISCORD_UNREACHABLE" },
      { status: 502 }
    );
  }

  if (response.status === 404) {
    return NextResponse.json(
      { error: "No Discord user found with that User ID.", code: "DISCORD_USER_NOT_FOUND" },
      { status: 404 }
    );
  }
  if (!response.ok) {
    return NextResponse.json(
      { error: `Discord API lookup failed (${response.status}).`, code: "DISCORD_LOOKUP_FAILED" },
      { status: 502 }
    );
  }

  const user = await response.json();
  return NextResponse.json({
    success: true,
    profile: {
      id: String(user.id),
      username: user.username || null,
      display_name: user.global_name || user.username || null,
      avatar_url: discordAvatarUrl(String(user.id), user.avatar, 256),
    },
  });
}
