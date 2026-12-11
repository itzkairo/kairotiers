import { describePlayerTiers, ALL_TIER_COLUMNS } from "@/lib/gamemodes";

// Serializes one `players` row for admin tier tooling.
export function serializeAdminPlayer(row) {
  if (!row) return null;
  const tiers = describePlayerTiers(row);
  return {
    id: row.id,
    ign: row.ign || null,
    discordId: row.discord_id ? String(row.discord_id) : null,
    tiers,
    activeTiers: tiers.filter((tier) => tier.status === "active"),
    activeTierCount: tiers.filter((tier) => tier.status === "active").length,
  };
}

export const PLAYER_COLUMNS = ["id", "ign", "discord_id", ...ALL_TIER_COLUMNS].join(", ");
