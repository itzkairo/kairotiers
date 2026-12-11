import Navbar from "../components/Navbar";
import { ArrowUpRightIcon, NavIcon } from "../components/CodeIcons";
import { getSupabaseServerClient } from "../../lib/supabaseAdmin";
import {
  STAFF_ROLES,
  TESTER_ROLES,
  TESTER_SECTION_TITLE,
  groupTeamMembers,
} from "../../lib/teamRoles";

export const revalidate = 60;

const COLUMNS =
  "id, discord_id, discord_username, display_name, avatar_url, role, sort_order, description, discord_url, created_at, updated_at";

async function getTeamMembers() {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("team_members")
    .select(COLUMNS)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    // Table may not exist before the migration is run — render empty state.
    console.warn("Team page: team_members unavailable:", error.message);
    return [];
  }
  return data || [];
}

function initials(name) {
  const words = String(name || "?").trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] || "?";
  const second = words[1]?.[0] || "";
  return (first + second).toUpperCase();
}

function MemberCard({ member, featured = false, index = 0 }) {
  const name = member.display_name || member.discord_username || "Team member";
  const username = member.discord_username;
  const showUsername = username && username !== name;
  const isOwner = member.role === "owner";

  return (
    <article
      className={`animate-rise group relative flex flex-col overflow-hidden rounded-[12px] border bg-surface text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-line-red hover:bg-surface-hover ${
        featured
          ? "border-line-red p-6 shadow-[0_0_0_1px_rgba(220,38,38,0.12)] sm:p-8"
          : "border-line p-5"
      }`}
      style={{ animationDelay: `${Math.min(index * 0.05, 0.3)}s` }}
    >
      {isOwner && (
        <span className="absolute inset-x-0 top-0 h-[3px] bg-accent" aria-hidden="true" />
      )}

      <div className="flex flex-col items-center">
        {member.avatar_url ? (
          // Discord CDN avatars; plain <img> matches the rest of the site.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.avatar_url}
            alt=""
            width={featured ? 96 : 72}
            height={featured ? 96 : 72}
            loading="lazy"
            className={`rounded-full border border-line bg-[#0A0A0A] object-cover transition-transform duration-200 group-hover:scale-105 ${
              featured ? "h-24 w-24" : "h-[72px] w-[72px]"
            }`}
          />
        ) : (
          <div
            aria-hidden="true"
            className={`flex items-center justify-center rounded-full border border-line bg-surface-elevated font-semibold text-white ${
              featured ? "h-24 w-24 text-[26px]" : "h-[72px] w-[72px] text-[20px]"
            }`}
          >
            {initials(name)}
          </div>
        )}

        <h3
          className={`mt-4 max-w-full truncate font-semibold tracking-[-0.02em] text-white ${
            featured ? "text-[22px]" : "text-[17px]"
          }`}
          title={name}
        >
          {name}
        </h3>

        {showUsername && (
          <p className="mt-0.5 max-w-full truncate text-[12px] text-[#6F6F78]" title={`@${username}`}>
            @{username}
          </p>
        )}

        <span
          className={`mt-3 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            featured || isOwner
              ? "bg-accent text-white"
              : "border border-line bg-[#0A0A0A] text-[#E05252]"
          }`}
        >
          {member.roleLabel}
        </span>

        {member.description && (
          <p className="mt-3.5 w-full border-t border-line-soft pt-3.5 text-[13px] leading-relaxed text-[#A1A1AA]">
            {member.description}
          </p>
        )}

        {member.discord_url && (
          <a
            href={member.discord_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-[8px] border border-line bg-[#0A0A0A] px-3 py-1.5 text-[12px] font-medium text-[#A1A1AA] transition-colors duration-200 hover:border-line-red hover:text-white"
          >
            <NavIcon name="discord" className="h-3.5 w-3.5" />
            Discord profile
            <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#4A4A52]" />
          </a>
        )}
      </div>
    </article>
  );
}

function RoleSection({ group, indexOffset = 0 }) {
  const featured = group.key === "owner";

  return (
    <section aria-labelledby={`team-role-${group.key}`} className="mt-10 first:mt-0">
      <div className="flex items-center gap-3">
        <h2
          id={`team-role-${group.key}`}
          className="shrink-0 text-[18px] font-semibold tracking-[-0.02em] text-white"
        >
          {group.label}
        </h2>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-line bg-surface px-1.5 text-[11px] font-medium tabular-nums text-[#A1A1AA]">
          {group.members.length}
        </span>
        <span className="h-px flex-1 bg-line-soft" aria-hidden="true" />
      </div>

      {group.members.length === 0 ? (
        <p className="mt-4 rounded-[12px] border border-dashed border-line px-5 py-6 text-center text-[13px] text-[#6F6F78]">
          No {group.label} members yet.
        </p>
      ) : featured ? (
        <div className="mt-5 flex justify-center">
          <div className="w-full max-w-[420px]">
            {group.members.map((member, index) => (
              <MemberCard
                key={member.id}
                member={{ ...member, roleLabel: group.label }}
                featured
                index={indexOffset + index}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {group.members.map((member, index) => (
            <MemberCard
              key={member.id}
              member={{ ...member, roleLabel: group.label }}
              index={indexOffset + index}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default async function TeamPage() {
  const members = await getTeamMembers();
  const groups = groupTeamMembers(members);
  const byKey = new Map(groups.map((group) => [group.key, group]));
  const staffGroups = STAFF_ROLES.map((role) => byKey.get(role.key));
  const testerGroups = TESTER_ROLES.map((role) => byKey.get(role.key));
  const totalMembers = members.length;

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />

      <main className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1320px]">
          {/* ================= HEADER ================= */}
          <div className="flex flex-col gap-5 border-b border-line-soft pb-7 pt-8 sm:flex-row sm:items-end sm:justify-between sm:pb-8 sm:pt-10">
            <div>
              <p className="text-[12px] font-semibold text-[#E05252]">
                Meet the team
              </p>
              <h1 className="mt-2 text-[36px] font-bold leading-none tracking-[-0.045em] text-white sm:text-[46px]">
                Team
              </h1>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#A1A1AA]">
                The people who run KairoTiers — from ownership and moderation
                through to the testers keeping tiers fair.
              </p>
            </div>

            <p className="text-[13px] font-medium text-[#8B8B94]">
              {totalMembers} {totalMembers === 1 ? "member" : "members"}
            </p>
          </div>

          {/* ================= STAFF HIERARCHY ================= */}
          <div className="mt-10">
            {staffGroups.map((group, index) => (
              <div key={group.key} className={index > 0 ? "mt-10" : undefined}>
                <RoleSection group={group} indexOffset={index * 2} />
              </div>
            ))}
          </div>

          {/* ================= TESTERS ================= */}
          <div className="mt-16 border-t border-line-soft pt-10">
            <div className="max-w-xl">
              <p className="text-[12px] font-semibold text-[#E05252]">
                Quality &amp; fairness
              </p>
              <h2 className="mt-2 text-[28px] font-bold leading-none tracking-[-0.035em] text-white sm:text-[34px]">
                {TESTER_SECTION_TITLE}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#A1A1AA]">
                Testers verify matches and tier placements so every ranking on
                KairoTiers is earned fairly.
              </p>
            </div>

            <div className="mt-8">
              {testerGroups.map((group, index) => (
                <div key={group.key} className={index > 0 ? "mt-10" : undefined}>
                  <RoleSection group={group} indexOffset={12 + index * 2} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
