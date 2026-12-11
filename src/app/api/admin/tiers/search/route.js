import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { getSupabaseServerClient } from "@/lib/supabaseAdmin";
import {
  serializeAdminPlayer,
  PLAYER_COLUMNS,
} from "@/app/api/lib/modPlayerSerializer.mjs";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function escapeLike(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/%/g, "\\%").replace(/_/g, "\\_");
}

// GET /api/admin/tiers/search?q=<ign fragment>
// Admin-only player search by Minecraft IGN (partial, case-insensitive).
export async function GET(request) {
  if (!verifyAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database is not configured on the server." },
      { status: 500 }
    );
  }

  const query = (new URL(request.url).searchParams.get("q") || "").trim();
  if (!query) {
    return NextResponse.json({ players: [], count: 0 });
  }
  if (query.length > 64) {
    return NextResponse.json({ error: "Search is too long." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("players")
    .select(PLAYER_COLUMNS)
    .ilike("ign", `%${escapeLike(query)}%`)
    .order("ign", { ascending: true })
    .limit(25);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const players = (data || []).map(serializeAdminPlayer);
  return NextResponse.json({ success: true, players, count: players.length });
}
