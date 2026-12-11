// Canonical team hierarchy, in display order.
// Staff roles come first; Senior Tester / Verified Tester live in their own
// Tester section below the staff hierarchy.
export const TEAM_ROLES = [
  { key: "owner", label: "Owner", section: "staff" },
  { key: "administrator", label: "Administrator", section: "staff" },
  { key: "overseer", label: "Overseer", section: "staff" },
  { key: "regulator", label: "Regulator", section: "staff" },
  { key: "sr-mod", label: "Sr. Mod", section: "staff" },
  { key: "mod", label: "Mod", section: "staff" },
  { key: "helper", label: "Helper", section: "staff" },
  { key: "senior-tester", label: "Senior Tester", section: "testers" },
  { key: "verified-tester", label: "Verified Tester", section: "testers" },
];

export const STAFF_ROLES = TEAM_ROLES.filter((role) => role.section === "staff");
export const TESTER_ROLES = TEAM_ROLES.filter((role) => role.section === "testers");
export const TESTER_SECTION_TITLE = "Testers";

const ROLE_BY_KEY = new Map(TEAM_ROLES.map((role) => [role.key, role]));

export function isValidTeamRole(key) {
  return ROLE_BY_KEY.has(key);
}

export function getTeamRole(key) {
  return ROLE_BY_KEY.get(key) || null;
}

export function roleLabel(key) {
  return ROLE_BY_KEY.get(key)?.label || key;
}

// Groups members by role preserving hierarchy order, and sorts each group by
// sort_order then created_at. Unknown roles are appended (defensive).
export function groupTeamMembers(members = []) {
  const groups = TEAM_ROLES.map((role) => ({
    ...role,
    members: [],
  }));
  const byKey = new Map(groups.map((group) => [group.key, group]));

  for (const member of members) {
    const group = byKey.get(member.role);
    if (group) group.members.push(member);
  }

  for (const group of groups) {
    group.members.sort(
      (a, b) =>
        (a.sort_order ?? 0) - (b.sort_order ?? 0) ||
        String(a.created_at || "").localeCompare(String(b.created_at || "")) ||
        String(a.id).localeCompare(String(b.id))
    );
  }

  return groups;
}

// Default Discord avatar (documented legacy formula) used when an account has
// no custom avatar. `id` must be a numeric snowflake string.
export function defaultDiscordAvatarUrl(discordId) {
  const id = String(discordId || "");
  if (!/^\d+$/.test(id)) return null;
  try {
    const index = Number(BigInt(id) >> 22n) % 6;
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
  } catch {
    return null;
  }
}

export function discordAvatarUrl(discordId, avatarHash, size = 256) {
  if (avatarHash) {
    const ext = String(avatarHash).startsWith("a_") ? "gif" : "png";
    return `https://cdn.discordapp.com/avatars/${discordId}/${avatarHash}.${ext}?size=${size}`;
  }
  return defaultDiscordAvatarUrl(discordId);
}

export function discordProfileUrl(discordId) {
  const id = String(discordId || "").trim();
  return /^\d{17,20}$/.test(id) ? `https://discord.com/users/${id}` : null;
}
