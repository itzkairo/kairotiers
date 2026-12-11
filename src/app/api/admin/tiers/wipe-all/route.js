import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { getSupabaseServerClient } from "@/lib/supabaseAdmin";
import { logAdminAction } from "@/lib/auditLog";
import { GAMEMODES, ALL_TIER_COLUMNS } from "@/lib/gamemodes";
import {
  serializeAdminPlayer,
  PLAYER_COLUMNS,
} from "@/app/api/lib/modPlayerSerializer.mjs";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// POST /api/admin/tiers/wipe-all  { playerId, confirmIgn?, confirm? }
// Nulls every `<gamemode>_tier` column on the selected player row. The
// profile itself (IGN, Discord account link, unrelated data) is preserved —
// only tier records are removed. Confirmation is mandatory: the UI asks the
// admin to type the player's IGN, and `confirmIgn` must match server-side.
export async function POST(request) {
  const admin = verifyAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database is not configured on the server." },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const playerId = Number(body?.playerId ?? body?.id);
  if (!Number.isInteger(playerId) || playerId <= 0) {
    return NextResponse.json({ error: "Valid playerId is required." }, { status: 400 });
  }

  const confirmIgn =
    typeof body?.confirmIgn === "string" ? body.confirmIgn.trim() : null;
  const confirmed = body?.confirm === true || body?.confirm === "true";
  if (!confirmIgn && !confirmed) {
    return NextResponse.json(
      { error: "Confirmation is required before wiping tiers." },
      { status: 400 }
    );
  }

  const { data: row, error: fetchError } = await supabase
    .from("players")
    .select(PLAYER_COLUMNS)
    .eq("id", playerId)
    .maybeSingle();
  if (fetchError) return NextResponse.json({ error: fetchError.message }, { status: 500 });
  if (!row) return NextResponse.json({ error: "Player not found." }, { status: 404 });

  if (confirmIgn) {
    if (!row.ign || confirmIgn.toLowerCase() !== String(row.ign).toLowerCase()) {
      return NextResponse.json(
        { error: "Confirmation IGN does not match this player." },
        { status: 400 }
      );
    }
  }

  const removedModes = GAMEMODES.filter((mode) => row[mode.column]).map(
    (mode) => mode.key
  );

  const wipePayload = Object.fromEntries(ALL_TIER_COLUMNS.map((c) => [c, null]));
  const { data: updated, error: updateError } = await supabase
    .from("players")
    .update(wipePayload)
    .eq("id", playerId)
    .select(PLAYER_COLUMNS)
    .single();

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  await logAdminAction({
    actor: admin.actor,
    operation: "tier.wipe_all",
    targetType: "player",
    targetId: updated.id,
    targetLabel: updated.ign,
    details: {
      removedCount: removedModes.length,
      removedGamemodes: removedModes,
      discord_id: updated.discord_id ? String(updated.discord_id) : null,
    },
  });

  return NextResponse.json({
    success: true,
    removedCount: removedModes.length,
    removedGamemodes: removedModes,
    player: serializeAdminPlayer(updated),
  });
}
