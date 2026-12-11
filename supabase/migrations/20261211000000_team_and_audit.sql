-- KairoTiers: Team Management + admin audit log.
--
-- Run this once in the Supabase SQL editor (Dashboard -> SQL Editor), or via
-- `supabase db push` if you use the Supabase CLI locally.
--
-- It does NOT touch the existing `players` table: tiers stay in the existing
-- `<gamemode>_tier` columns on each player row, which is the same source of
-- truth the Discord bot writes through POST /api/tier-update.
--
-- Security model:
--   * `team_members` is publicly readable (anon) so the /team page can render.
--   * All writes go through the server-side admin API routes, which verify
--     the admin cookie and use SUPABASE_SERVICE_ROLE_KEY (service_role
--     bypasses RLS). No anon/authenticated write policies are granted here.
--   * `admin_audit_log` has RLS enabled with no public policies: only the
--     service role (used server-side) can read/write it.

create table if not exists public.team_members (
  id             bigint generated always as identity primary key,
  discord_id     text,
  discord_username text not null,
  display_name   text,
  avatar_url     text,
  role           text not null check (
                   role in (
                     'owner', 'administrator', 'overseer', 'regulator',
                     'sr-mod', 'mod', 'helper',
                     'senior-tester', 'verified-tester'
                   )
                 ),
  sort_order     integer not null default 0,
  description    text,
  discord_url    text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- One row per Discord account when a Discord ID is known.
create unique index if not exists team_members_discord_id_unique
  on public.team_members (discord_id)
  where discord_id is not null;

create index if not exists team_members_role_sort_idx
  on public.team_members (role, sort_order, created_at);

create table if not exists public.admin_audit_log (
  id           bigint generated always as identity primary key,
  actor        text not null,
  operation    text not null,
  target_type  text,
  target_id    text,
  target_label text,
  details      jsonb,
  created_at   timestamptz not null default now()
);

create index if not exists admin_audit_log_created_idx
  on public.admin_audit_log (created_at desc);

alter table public.team_members enable row level security;
alter table public.admin_audit_log enable row level security;

-- Public read for the Team page (anon publishable key).
drop policy if exists "team_members_public_read" on public.team_members;
create policy "team_members_public_read"
  on public.team_members
  for select
  to anon, authenticated
  using (true);

-- Intentionally no insert/update/delete policies for anon/authenticated:
-- writes are performed server-side with the service-role key after admin
-- cookie verification in the API routes. If you have not configured
-- SUPABASE_SERVICE_ROLE_KEY yet, the server falls back to the publishable
-- key; in that case add explicit policies matching your deployment, or
-- preferably configure the service-role key (recommended).

comment on table public.team_members is
  'Public team/staff roster rendered on /team. Managed via Admin Panel Team Management.';
comment on table public.admin_audit_log is
  'Append-only audit trail for admin actions (team edits, tier removals).';
