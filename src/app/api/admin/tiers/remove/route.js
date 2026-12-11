import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { getSupabaseServerClient } from "@/lib/supabaseAdmin";
import { logAdminAction } from "@/lib/auditLog";
import { getGamemode, normalizeTier } from "@/lib/gamemodes";
import {
  serializeAdminPlayer,
  PLAYER_COLUMNS,
} from "@/app/api/lib/modPlayerSerializer.mjs";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// POST /api/admin/tiers/remove  { playerId, gamemode, expectedTier? }
// Clears ONLY the selected gamemode's tier column on the selected player
// row. The player profile (IGN, Discord link, ...) is untouched, as are all
// other gamemodes. This updates the same `players` table the bot reads/
// writes through /api/tier-update, so website and bot stay in sync.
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

  const gamemode = getGamemode(body?.gamemode);
  if (!gamemode) {
    return NextResponse.json({ error: "Invalid gamemode." }, { status: 400 });
  }

  // Confirmation happens in the UI dialog; the expectedTier race guard below
  // additionally protects against acting on a stale view of the tier.
  const { data: row, error: fetchError } = await supabase
    .from("players")
    .select(PLAYER_COLUMNS)
    .eq("id", playerId)
    .maybeSingle();
  if (fetchError) return NextResponse.json({ error: fetchError.message }, { status: 500 });
  if (!row) return NextResponse.json({ error: "Player not found." }, { status: 404 });

  const currentTier = normalizeTier(row[gamemode.column]);
  if (!currentTier) {
    return NextResponse.json({
      success: true,
      removed: false,
      message: `This player has no ${gamemode.label} tier to remove.`,
      player: serializeAdminPlayer(row),
    });
  }

  // Race guard: refuse if the tier changed since the admin viewed it.
  if (
    body?.expectedTier != null &&
    normalizeTier(body.expectedTier) !== currentTier
  ) {
    return NextResponse.json(
      {
        error: `Tier already changed (now ${currentTier}). Refresh and try again.`,
        code: "TIER_CHANGED",
      },
      { status: 409 }
    );
  }

  const { data: updated, error: updateError } = await supabase
    .from("players")
    .update({ [gamemode.column]: null })
    .eq("id", playerId)
    .select(PLAYER_COLUMNS)
    .single();

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  await logAdminAction({
    actor: admin.actor,
    operation: "tier.remove",
    targetType: "player",
    targetId: updated.id,
    targetLabel: updated.ign,
    details: {
      gamemode: gamemode.key,
      removedTier: currentTier,
      discord_id: updated.discord_id ? String(updated.discord_id) : null,
    },
  });

  return NextResponse.json({
    success: true,
    removed: true,
    gamemode: gamemode.key,
    removedTier: currentTier,
    player: serializeAdminPlayer(updated),
  });
}
