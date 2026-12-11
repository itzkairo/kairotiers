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

// GET /api/admin/tiers/player?id=<players.id>
// Full tier detail for one selected player row, plus any duplicate rows
// sharing the same IGN (they are selected explicitly before any action).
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

  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Valid player id is required." }, { status: 400 });
  }

  const { data: row, error } = await supabase
    .from("players")
    .select(PLAYER_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!row) return NextResponse.json({ error: "Player not found." }, { status: 404 });

  let duplicates = [];
  if (row.ign) {
    const { data } = await supabase
      .from("players")
      .select(PLAYER_COLUMNS)
      .ilike("ign", escapeLike(row.ign))
      .neq("id", id)
      .limit(10);
    duplicates = (data || []).map(serializeAdminPlayer);
  }

  return NextResponse.json({
    success: true,
    player: serializeAdminPlayer(row),
    duplicates,
    duplicateCount: duplicates.length,
  });
}
