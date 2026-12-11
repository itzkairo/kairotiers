import { createClient } from "@supabase/supabase-js";

// Server-only Supabase client for admin API routes.
// Prefers the service-role key (bypasses RLS, never exposed to the browser).
// Falls back to the publishable/anon key server-side — the same key the
// existing /api/tier-update bot endpoint already uses — so the site keeps
// working before a service-role key is configured. See .env.example.
//
// IMPORTANT: this module reads server-only env vars. Never import it from a
// client component.
let cachedClient = null;
let cachedSignature = null;

export function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const fallbackKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const key = serviceRoleKey || fallbackKey;
  if (!url || !key) return null;

  const signature = `${url}|${serviceRoleKey ? "service" : "publishable"}`;
  if (cachedClient && cachedSignature === signature) return cachedClient;

  cachedClient = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  cachedSignature = signature;
  return cachedClient;
}

export function isUsingServiceRole() {
  return Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
}
