import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { DISCORD_PREVIEW_COOKIE } from "@/lib/discordOAuth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const DISCORD_ID_RE = /^\d{17,20}$/;

function readPreview(request) {
  const raw = request.cookies.get(DISCORD_PREVIEW_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || !DISCORD_ID_RE.test(String(parsed.id || ""))) return null;
    return {
      id: String(parsed.id),
      username: parsed.username ? String(parsed.username).slice(0, 64) : null,
      display_name: parsed.display_name
        ? String(parsed.display_name).slice(0, 64)
        : null,
      avatar_url: parsed.avatar_url
        ? String(parsed.avatar_url).slice(0, 2048)
        : null,
    };
  } catch {
    return null;
  }
}

// Lets the Team Management form know whether OAuth is configured and whether
// a member just connected (preview profile waiting to be applied to the form).
export async function GET(request) {
  if (!verifyAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    configured: Boolean(
      process.env.DISCORD_CLIENT_ID && process.env.DISCORD_CLIENT_SECRET
    ),
    profile: readPreview(request),
  });
}

export async function DELETE(request) {
  if (!verifyAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const response = NextResponse.json({ success: true });
  response.cookies.set(DISCORD_PREVIEW_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
