import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { getSupabaseServerClient } from "@/lib/supabaseAdmin";
import { logAdminAction } from "@/lib/auditLog";
import {
  TEAM_ROLES,
  isValidTeamRole,
  discordProfileUrl,
} from "@/lib/teamRoles";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const COLUMNS =
  "id, discord_id, discord_username, display_name, avatar_url, role, sort_order, description, discord_url, created_at, updated_at";
const DISCORD_ID_RE = /^\d{17,20}$/;

function dbUnavailable() {
  return NextResponse.json(
    {
      error:
        "Database is not configured on the server (NEXT_PUBLIC_SUPABASE_URL / key missing).",
    },
    { status: 500 }
  );
}

// Only genuine "relation does not exist" signals count as a missing table.
// Do NOT match on just /team_members/: that also matches RLS denials
// ("new row violates row-level security policy for table \"team_members\""),
// "permission denied for table team_members", and missing-COLUMN errors
// ("Could not find the 'discord_url' column of 'team_members' ..."), which
// previously caused existing tables to be misreported as not found.
function tableMissing(error) {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  const message = error.message || "";
  return (
    /could not find the table ['"]?public\.team_members['"]? in the schema cache/i.test(message) ||
    /relation ["']?(?:public\.)?team_members["']? does not exist/i.test(message)
  );
}

// The table exists but Postgres refused the operation for this key:
// 42501 (insufficient_privilege), an RLS policy violation, or a missing
// table-level grant. With the anon/publishable fallback key this happens
// on writes because the migration grants no anon write policies; the
// service-role key bypasses RLS.
function rlsDenied(error) {
  if (!error) return false;
  if (error.code === "42501") return true;
  const message = error.message || "";
  return (
    /row-level security policy for table/i.test(message) ||
    /permission denied for table/i.test(message)
  );
}

const RLS_DENIED_MESSAGE =
  "team_members exists, but the server key cannot read/write it (permission denied / RLS). " +
  "Set SUPABASE_SERVICE_ROLE_KEY on the server (service role bypasses RLS), and make sure " +
  "NEXT_PUBLIC_SUPABASE_URL points at the same Supabase project where the table was created.";

function cleanText(value, max) {
  if (value == null) return null;
  const text = String(value).trim();
  if (!text) return null;
  return text.slice(0, max);
}

function cleanHttpsUrl(value, max = 2048) {
  const text = cleanText(value, max);
  if (!text) return null;
  try {
    const url = new URL(text);
    if (url.protocol !== "https:") return "INVALID";
    return text;
  } catch {
    return "INVALID";
  }
}

// Validates + normalizes a create payload or a merged update payload.
// Returns { value } or { error }.
function validateMember(input) {
  const discordId = cleanText(input.discord_id ?? input.discordId, 32);
  if (discordId && !DISCORD_ID_RE.test(discordId)) {
    return { error: "Discord User ID must be a 17-20 digit snowflake." };
  }

  const username = cleanText(
    input.discord_username ?? input.discordUsername ?? input.username,
    64
  );
  const displayName = cleanText(
    input.display_name ?? input.displayName,
    64
  );
  if (!username && !displayName) {
    return { error: "Discord username or display name is required." };
  }

  const role = cleanText(input.role, 32);
  if (!role || !isValidTeamRole(role)) {
    return {
      error: `Role must be one of: ${TEAM_ROLES.map((r) => r.key).join(", ")}.`,
    };
  }

  let sortOrder = input.sort_order ?? input.sortOrder;
  if (sortOrder != null && sortOrder !== "") {
    sortOrder = Number(sortOrder);
    if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 100000) {
      return { error: "Position/order must be a whole number between 0 and 100000." };
    }
  } else {
    sortOrder = null; // server assigns end-of-role position on create
  }

  const avatarUrl = cleanHttpsUrl(input.avatar_url ?? input.avatarUrl);
  if (avatarUrl === "INVALID") {
    return { error: "Avatar URL must be a valid https URL." };
  }

  const discordUrlRaw = cleanHttpsUrl(input.discord_url ?? input.discordUrl);
  if (discordUrlRaw === "INVALID") {
    return { error: "Discord profile link must be a valid https URL." };
  }
  const discordUrl = discordUrlRaw || discordProfileUrl(discordId);

  return {
    value: {
      discord_id: discordId,
      discord_username: username || displayName,
      display_name: displayName,
      avatar_url: avatarUrl,
      role,
      sort_order: sortOrder,
      description: cleanText(input.description, 500),
      discord_url: discordUrl,
    },
  };
}

async function nextSortOrder(supabase, role) {
  const { data } = await supabase
    .from("team_members")
    .select("sort_order")
    .eq("role", role)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data?.sort_order ?? -1) + 1;
}

export async function GET(request) {
  if (!verifyAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const supabase = getSupabaseServerClient();
  if (!supabase) return dbUnavailable();

  const { data, error } = await supabase
    .from("team_members")
    .select(COLUMNS)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    if (tableMissing(error)) {
      return NextResponse.json({
        success: true,
        members: [],
        configured: false,
        error:
          "team_members table not found. Run supabase/migrations/20261211000000_team_and_audit.sql in the Supabase SQL editor.",
      });
    }
    if (rlsDenied(error)) {
      return NextResponse.json({
        success: true,
        members: [],
        configured: false,
        error: RLS_DENIED_MESSAGE,
      });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, members: data || [], configured: true });
}

export async function POST(request) {
  const admin = verifyAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = getSupabaseServerClient();
  if (!supabase) return dbUnavailable();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { value, error } = validateMember(body || {});
  if (error) return NextResponse.json({ error }, { status: 400 });

  if (value.discord_id) {
    const { data: existing } = await supabase
      .from("team_members")
      .select("id")
      .eq("discord_id", value.discord_id)
      .maybeSingle();
    if (existing) {
      return NextResponse.json(
        { error: "A team member with this Discord User ID already exists." },
        { status: 409 }
      );
    }
  }

  const row = {
    ...value,
    sort_order: value.sort_order ?? (await nextSortOrder(supabase, value.role)),
  };

  const { data, error: insertError } = await supabase
    .from("team_members")
    .insert(row)
    .select(COLUMNS)
    .single();

  if (insertError) {
    if (tableMissing(insertError)) {
      return NextResponse.json(
        {
          error:
            "team_members table not found. Run supabase/migrations/20261211000000_team_and_audit.sql first.",
        },
        { status: 503 }
      );
    }
    if (rlsDenied(insertError)) {
      return NextResponse.json(
        { error: RLS_DENIED_MESSAGE },
        { status: 503 }
      );
    }
    if (insertError.code === "23505") {
      return NextResponse.json(
        { error: "A team member with this Discord User ID already exists." },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  await logAdminAction({
    actor: admin.actor,
    operation: "team.add",
    targetType: "team_member",
    targetId: data.id,
    targetLabel: data.display_name || data.discord_username,
    details: { role: data.role, discord_id: data.discord_id },
  });

  return NextResponse.json({ success: true, member: data }, { status: 201 });
}

export async function PUT(request) {
  const admin = verifyAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = getSupabaseServerClient();
  if (!supabase) return dbUnavailable();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const id = Number(body?.id);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Valid member id is required." }, { status: 400 });
  }

  const { data: existing, error: fetchError } = await supabase
    .from("team_members")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (fetchError) return NextResponse.json({ error: fetchError.message }, { status: 500 });
  if (!existing) return NextResponse.json({ error: "Team member not found." }, { status: 404 });

  // Merge provided fields onto the existing row, then validate the result.
  const merged = {
    discord_id: "discord_id" in body || "discordId" in body ? body.discord_id ?? body.discordId : existing.discord_id,
    discord_username:
      "discord_username" in body || "discordUsername" in body || "username" in body
        ? body.discord_username ?? body.discordUsername ?? body.username
        : existing.discord_username,
    display_name:
      "display_name" in body || "displayName" in body
        ? body.display_name ?? body.displayName
        : existing.display_name,
    avatar_url:
      "avatar_url" in body || "avatarUrl" in body
        ? body.avatar_url ?? body.avatarUrl
        : existing.avatar_url,
    role: "role" in body ? body.role : existing.role,
    sort_order:
      "sort_order" in body || "sortOrder" in body
        ? body.sort_order ?? body.sortOrder
        : existing.sort_order,
    description: "description" in body ? body.description : existing.description,
    discord_url:
      "discord_url" in body || "discordUrl" in body
        ? body.discord_url ?? body.discordUrl
        : existing.discord_url,
  };

  const { value, error } = validateMember(merged);
  if (error) return NextResponse.json({ error }, { status: 400 });

  if (value.discord_id && value.discord_id !== existing.discord_id) {
    const { data: clash } = await supabase
      .from("team_members")
      .select("id")
      .eq("discord_id", value.discord_id)
      .neq("id", id)
      .maybeSingle();
    if (clash) {
      return NextResponse.json(
        { error: "Another team member already uses this Discord User ID." },
        { status: 409 }
      );
    }
  }

  const row = {
    ...value,
    sort_order: value.sort_order ?? existing.sort_order ?? 0,
    updated_at: new Date().toISOString(),
  };

  const { data, error: updateError } = await supabase
    .from("team_members")
    .update(row)
    .eq("id", id)
    .select(COLUMNS)
    .single();

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  await logAdminAction({
    actor: admin.actor,
    operation: "team.update",
    targetType: "team_member",
    targetId: data.id,
    targetLabel: data.display_name || data.discord_username,
    details: { role: data.role, discord_id: data.discord_id },
  });

  return NextResponse.json({ success: true, member: data });
}

export async function DELETE(request) {
  const admin = verifyAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = getSupabaseServerClient();
  if (!supabase) return dbUnavailable();

  let id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    try {
      const body = await request.json();
      id = Number(body?.id);
    } catch {
      /* fall through to validation */
    }
  }
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Valid member id is required." }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from("team_members")
    .select("id, discord_username, display_name, role")
    .eq("id", id)
    .maybeSingle();
  if (!existing) {
    return NextResponse.json({ error: "Team member not found." }, { status: 404 });
  }

  const { error } = await supabase.from("team_members").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await logAdminAction({
    actor: admin.actor,
    operation: "team.remove",
    targetType: "team_member",
    targetId: id,
    targetLabel: existing.display_name || existing.discord_username,
    details: { role: existing.role },
  });

  return NextResponse.json({ success: true, removedId: id });
}
