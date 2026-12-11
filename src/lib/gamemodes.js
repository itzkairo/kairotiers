// Shared gamemode definitions for the `players` table.
// The source of truth is one nullable `<mode>_tier` text column per gamemode
// on the existing `players` row (see /api/tier-update, which the Discord bot
// writes through). A non-null value is an active tier; null means the player
// has no (retired) tier in that gamemode. There is no separate tier table.
export const GAMEMODES = [
  { key: "sword", label: "Sword", column: "sword_tier", icon: "/icons/sword.svg" },
  { key: "axe", label: "Axe", column: "axe_tier", icon: "/icons/axe.svg" },
  { key: "mace", label: "Mace", column: "mace_tier", icon: "/icons/mace.svg" },
  { key: "crystal", label: "Crystal", column: "crystal_tier", icon: "/icons/crystal.svg" },
  { key: "diapot", label: "DiaPot", column: "diapot_tier", icon: "/icons/diapot.svg" },
  { key: "nethpot", label: "NethPot", column: "nethpot_tier", icon: "/icons/nethpot.svg" },
  { key: "smp", label: "SMP", column: "smp_tier", icon: "/icons/smp.svg" },
  { key: "uhc", label: "UHC", column: "uhc_tier", icon: "/icons/uhc.svg" },
];

export const TIER_COLUMNS = Object.fromEntries(
  GAMEMODES.map((mode) => [mode.key, mode.column])
);

export const ALL_TIER_COLUMNS = GAMEMODES.map((mode) => mode.column);

export function getGamemode(key) {
  if (typeof key !== "string") return null;
  return GAMEMODES.find((mode) => mode.key === key.toLowerCase().trim()) || null;
}

// Normalizes a stored tier value. Returns null for empty/unknown values.
const VALID_TIERS = new Set([
  "LT5", "HT5", "LT4", "HT4", "LT3", "HT3", "LT2", "HT2", "LT1", "HT1", "HT",
]);

export function normalizeTier(value) {
  if (typeof value !== "string") return null;
  const tier = value.trim().toUpperCase();
  if (!tier || tier === "UNRANKED" || tier === "NULL") return null;
  return VALID_TIERS.has(tier) ? tier : tier;
}

// Builds the per-gamemode view used by admin tooling.
export function describePlayerTiers(row) {
  if (!row) return [];
  return GAMEMODES.map((mode) => {
    const tier = normalizeTier(row[mode.column]);
    return {
      gamemode: mode.key,
      label: mode.label,
      column: mode.column,
      tier,
      // Active = a tier is currently recorded. Retired = null / no tier.
      status: tier ? "active" : "retired",
    };
  });
}
