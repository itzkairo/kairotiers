import { getSupabaseServerClient } from "./supabaseAdmin";

// Best-effort audit logging into `admin_audit_log` (see
// supabase/migrations/20261211000000_team_and_audit.sql).
// A missing table or DB error must never break the underlying admin action,
// and no secrets / tokens are ever written here.
export async function logAdminAction({
  actor = "site-admin",
  operation,
  targetType = null,
  targetId = null,
  targetLabel = null,
  details = null,
}) {
  try {
    const supabase = getSupabaseServerClient();
    if (!supabase || !operation) return false;

    const { error } = await supabase.from("admin_audit_log").insert({
      actor: String(actor).slice(0, 120),
      operation: String(operation).slice(0, 120),
      target_type: targetType ? String(targetType).slice(0, 120) : null,
      target_id: targetId != null ? String(targetId).slice(0, 120) : null,
      target_label: targetLabel ? String(targetLabel).slice(0, 500) : null,
      details: details ?? null,
    });

    if (error) {
      console.warn("Audit log unavailable:", error.message);
      return false;
    }
    return true;
  } catch (error) {
    console.warn("Audit log failed:", error?.message || error);
    return false;
  }
}
