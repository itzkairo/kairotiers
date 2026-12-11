import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabaseAdmin";
import { TEAM_ROLES } from "@/lib/teamRoles";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const ROLE_ORDER = new Map(TEAM_ROLES.map((role, index) => [role.key, index]));
const COLUMNS =
  "id, discord_id, discord_username, display_name, avatar_url, role, sort_order, description, discord_url, created_at, updated_at";

// Public roster for /team and any client. Degrades to an empty list (200)
// if the table has not been migrated yet, so the page never hard-fails.
export async function GET() {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { success: true, members: [], count: 0, configured: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const { data, error } = await supabase
    .from("team_members")
    .select(COLUMNS)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.warn("Public team query unavailable:", error.message);
    return NextResponse.json(
      { success: true, members: [], count: 0, configured: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const members = [...(data || [])].sort((a, b) => {
    const roleDiff =
      (ROLE_ORDER.get(a.role) ?? 99) - (ROLE_ORDER.get(b.role) ?? 99);
    if (roleDiff !== 0) return roleDiff;
    return (
      (a.sort_order ?? 0) - (b.sort_order ?? 0) ||
      String(a.created_at || "").localeCompare(String(b.created_at || ""))
    );
  });

  return NextResponse.json(
    { success: true, members, count: members.length, configured: true },
    { headers: { "Cache-Control": "no-store" } }
  );
}
