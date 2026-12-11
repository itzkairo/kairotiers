"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  TEAM_ROLES,
  STAFF_ROLES,
  TESTER_ROLES,
  groupTeamMembers,
  discordProfileUrl,
} from "../../../lib/teamRoles";
import { PlusIcon, TrashIcon, CheckIcon } from "../../components/CodeIcons";

const EMPTY_FORM = {
  discord_id: "",
  discord_username: "",
  display_name: "",
  avatar_url: "",
  role: "helper",
  sort_order: "",
  description: "",
  discord_url: "",
};

function initials(name) {
  const words = String(name || "?").trim().split(/\s+/).filter(Boolean);
  return ((words[0]?.[0] || "?") + (words[1]?.[0] || "")).toUpperCase();
}

export default function TeamManagement() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [setupError, setSetupError] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupMessage, setLookupMessage] = useState("");
  const [avatarBroken, setAvatarBroken] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [oauthConfigured, setOauthConfigured] = useState(null);

  const formRef = useRef(null);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "avatar_url") setAvatarBroken(false);
  };

  const loadMembers = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/team", { cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) {
        setError("Admin session expired. Please log in again.");
        return;
      }
      if (!response.ok) {
        setSetupError(data.error || "Failed to load team members.");
        setConfigured(false);
        return;
      }
      setMembers(data.members || []);
      setConfigured(data.configured !== false);
      if (data.configured === false && data.error) setSetupError(data.error);
    } catch {
      setError("Failed to load team members. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // On mount: check Discord OAuth status / a just-connected Discord profile,
  // and surface ?discord_error=... from the OAuth callback.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      await loadMembers();
      if (cancelled) return;

      const params = new URLSearchParams(window.location.search);
      const discordError = params.get("discord_error");
      if (discordError) {
        const messages = {
          denied: "Discord connection was cancelled.",
          unauthorized: "Admin session expired during Discord connection. Please log in and try again.",
          invalid_state: "Discord connection could not be verified. Please try again.",
          not_configured: "Discord OAuth2 is not configured on the server.",
          token_exchange: "Discord connection failed while exchanging the authorization code.",
          profile_fetch: "Discord connection succeeded but the profile could not be fetched.",
        };
        setError(messages[discordError] || "Discord connection failed.");
        window.history.replaceState({}, "", window.location.pathname + "?section=team");
      }

      try {
        const response = await fetch("/api/admin/discord/oauth/session", {
          cache: "no-store",
        });
        if (!response.ok) return;
        const data = await response.json();
        setOauthConfigured(Boolean(data.configured));
        if (data.profile) {
          const profile = data.profile;
          setForm((prev) => ({
            ...prev,
            discord_id: profile.id || prev.discord_id,
            discord_username: profile.username || prev.discord_username,
            display_name: profile.display_name || prev.display_name,
            avatar_url: profile.avatar_url || prev.avatar_url,
            discord_url: discordProfileUrl(profile.id) || prev.discord_url,
          }));
          setLookupMessage(
            "Discord account connected — details filled in below. Review the preview, choose a role, then save."
          );
          fetch("/api/admin/discord/oauth/session", { method: "DELETE" }).catch(() => {});
        }
      } catch {
        /* OAuth status is optional; ignore failures. */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadMembers]);

  const groups = useMemo(() => groupTeamMembers(members), [members]);

  async function handleLookup() {
    setLookupMessage("");
    setError("");
    const discordId = form.discord_id.trim();
    if (!discordId) {
      setLookupMessage(
        "Enter a Discord User ID first. In Discord: enable Developer Mode (Settings → Advanced), then right-click the user → Copy User ID. A username alone cannot identify an account."
      );
      return;
    }
    try {
      setLookupLoading(true);
      const response = await fetch("/api/admin/discord/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ discord_id: discordId, username: form.discord_username }),
      });
      const data = await response.json().catch(() => ({}));
      if (data.profile) {
        // Fill what we reliably know; never overwrite a manual avatar with a
        // default one unless the lookup actually returned a real profile.
        setForm((prev) => ({
          ...prev,
          discord_id: data.profile.id || prev.discord_id,
          discord_username: data.profile.username || prev.discord_username,
          display_name: data.profile.display_name || prev.display_name,
          avatar_url: data.profile.avatar_url || prev.avatar_url,
          discord_url: discordProfileUrl(data.profile.id) || prev.discord_url,
        }));
        setAvatarBroken(false);
      }
      if (!response.ok) {
        setLookupMessage(data.error || "Discord lookup failed. You can fill the fields in manually.");
        return;
      }
      setLookupMessage("Discord account found — preview updated below.");
    } catch {
      setLookupMessage("Discord lookup failed. You can fill the fields in manually.");
    } finally {
      setLookupLoading(false);
    }
  }

  function startEdit(member) {
    setEditingId(member.id);
    setAvatarBroken(false);
    setMessage("");
    setError("");
    setForm({
      discord_id: member.discord_id || "",
      discord_username: member.discord_username || "",
      display_name: member.display_name || "",
      avatar_url: member.avatar_url || "",
      role: member.role,
      sort_order: member.sort_order != null ? String(member.sort_order) : "",
      description: member.description || "",
      discord_url: member.discord_url || "",
    });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setAvatarBroken(false);
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!form.discord_username.trim() && !form.display_name.trim()) {
      setError("Discord username or display name is required.");
      return;
    }

    const payload = {
      discord_id: form.discord_id.trim() || null,
      discord_username: form.discord_username.trim(),
      display_name: form.display_name.trim() || null,
      avatar_url: form.avatar_url.trim() || null,
      role: form.role,
      sort_order: form.sort_order === "" ? null : Number(form.sort_order),
      description: form.description.trim() || null,
      discord_url: form.discord_url.trim() || null,
    };

    try {
      setSaving(true);
      const isEdit = editingId != null;
      const response = await fetch("/api/admin/team", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { id: editingId, ...payload } : payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Failed to save team member.");
        return;
      }
      setMessage(
        isEdit
          ? `${data.member.display_name || data.member.discord_username} updated.`
          : `${data.member.display_name || data.member.discord_username} added to the team.`
      );
      cancelEdit();
      await loadMembers();
    } catch {
      setError("Failed to save team member. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!pendingDelete) return;
    try {
      const response = await fetch(`/api/admin/team?id=${pendingDelete.id}`, {
        method: "DELETE",
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Failed to remove team member.");
        return;
      }
      setMessage("Team member removed.");
      if (editingId === pendingDelete.id) cancelEdit();
      setPendingDelete(null);
      await loadMembers();
    } catch {
      setError("Failed to remove team member. Please try again.");
    }
  }

  async function move(member, direction) {
    const group = groups.find((g) => g.key === member.role);
    if (!group) return;
    const index = group.members.findIndex((m) => m.id === member.id);
    const neighborIndex = direction === "up" ? index - 1 : index + 1;
    if (neighborIndex < 0 || neighborIndex >= group.members.length) return;

    // Rebuild the role's order with this member swapped, then persist
    // normalized positions (0, 10, 20, …) for everyone whose position changed.
    const reordered = [...group.members];
    [reordered[index], reordered[neighborIndex]] = [
      reordered[neighborIndex],
      reordered[index],
    ];

    try {
      setError("");
      for (let i = 0; i < reordered.length; i++) {
        const target = reordered[i];
        const desired = i * 10;
        if (target.sort_order === desired) continue;
        const response = await fetch("/api/admin/team", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: target.id, sort_order: desired }),
        });
        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data.error || "Failed to reorder.");
        }
      }
      await loadMembers();
    } catch (err) {
      setError(err.message || "Failed to reorder team member.");
    }
  }

  const previewName = form.display_name.trim() || form.discord_username.trim() || "Team member";
  const previewUsername = form.discord_username.trim();

  return (
    <div className="mt-6">
      {message && (
        <div className="mb-4 flex items-center gap-2 rounded-[9px] border border-[#1E3A24] bg-[#0A120C] px-4 py-3 text-[13px] text-[#4ADE80]">
          <CheckIcon className="h-4 w-4 shrink-0" /> {message}
        </div>
      )}
      {error && (
        <div className="mb-4 rounded-[9px] border border-line-red bg-[#120909] px-4 py-3 text-[13px] text-[#F87171]">
          {error}{" "}
          {error.includes("log in") && (
            <a href="/admin/login" className="underline">Go to login</a>
          )}
        </div>
      )}
      {!configured && (
        <div className="mb-4 rounded-[9px] border border-line-red bg-[#120909] px-4 py-3 text-[13px] leading-relaxed text-[#FCA5A5]">
          Team storage is not ready yet. {setupError || "Run the SQL migration in supabase/migrations/20261211000000_team_and_audit.sql, then reload."}
        </div>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-[420px_minmax(0,1fr)]">
        {/* ============ ADD / EDIT FORM ============ */}
        <section ref={formRef} className="overflow-hidden rounded-[12px] border border-line bg-surface">
          <div className="border-b border-line-soft px-5 py-4">
            <h2 className="text-[15px] font-semibold text-white">
              {editingId ? "Edit team member" : "Add team member"}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#6F6F78]">
              Look up a Discord account by User ID, connect with Discord, or fill the fields manually.
            </p>
          </div>

          <form onSubmit={handleSave} className="grid gap-4 p-5">
            {/* Discord lookup */}
            <div>
              <label htmlFor="team-discord-id" className="text-[12px] font-medium text-[#A1A1AA]">
                Discord User ID
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="team-discord-id"
                  value={form.discord_id}
                  onChange={(e) => setField("discord_id", e.target.value)}
                  placeholder="e.g. 123456789012345678"
                  inputMode="numeric"
                  className="field h-11 px-3.5"
                />
                <button
                  type="button"
                  onClick={handleLookup}
                  disabled={lookupLoading}
                  className="h-11 shrink-0 rounded-[9px] border border-line bg-surface-elevated px-3.5 text-[13px] font-semibold text-white transition-colors hover:border-line-red disabled:opacity-50"
                >
                  {lookupLoading ? "Looking up…" : "Look up"}
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#6F6F78]">
                A username alone can&rsquo;t identify an account. Enable Developer Mode in Discord
                (Settings → Advanced), then right-click the user → Copy User ID.
              </p>
              {oauthConfigured && (
                <a
                  href="/api/admin/discord/oauth/start"
                  className="mt-2.5 inline-flex h-9 items-center rounded-[8px] border border-line bg-[#0A0A0A] px-3 text-[12px] font-medium text-[#A1A1AA] transition-colors hover:border-line-red hover:text-white"
                >
                  Connect with Discord (member authorizes)
                </a>
              )}
              {lookupMessage && (
                <p className="mt-2 rounded-[8px] border border-line bg-[#0A0A0A] px-3 py-2 text-[12px] leading-relaxed text-[#A1A1AA]">
                  {lookupMessage}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="team-username" className="text-[12px] font-medium text-[#A1A1AA]">
                  Discord username
                </label>
                <input
                  id="team-username"
                  value={form.discord_username}
                  onChange={(e) => setField("discord_username", e.target.value)}
                  placeholder="username"
                  className="field mt-2 h-11 px-3.5"
                />
              </div>
              <div>
                <label htmlFor="team-display" className="text-[12px] font-medium text-[#A1A1AA]">
                  Display name
                </label>
                <input
                  id="team-display"
                  value={form.display_name}
                  onChange={(e) => setField("display_name", e.target.value)}
                  placeholder="Display name"
                  className="field mt-2 h-11 px-3.5"
                />
              </div>
            </div>

            <div>
              <label htmlFor="team-avatar" className="text-[12px] font-medium text-[#A1A1AA]">
                Avatar URL <span className="text-[#6F6F78]">(filled by lookup; editable)</span>
              </label>
              <input
                id="team-avatar"
                value={form.avatar_url}
                onChange={(e) => setField("avatar_url", e.target.value)}
                placeholder="https://cdn.discordapp.com/avatars/…"
                className="field mt-2 h-11 px-3.5"
              />
            </div>

            {/* Live preview */}
            <div>
              <p className="text-[12px] font-medium text-[#A1A1AA]">Profile picture preview</p>
              <div className="mt-2 flex items-center gap-3.5 rounded-[12px] border border-line bg-surface p-4">
                {form.avatar_url.trim() && !avatarBroken ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={form.avatar_url.trim()}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-full border border-line bg-[#0A0A0A] object-cover"
                    onError={() => setAvatarBroken(true)}
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-surface-elevated text-[16px] font-semibold text-white">
                    {initials(previewName)}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold text-white">{previewName}</p>
                  {previewUsername && previewUsername !== previewName && (
                    <p className="truncate text-[12px] text-[#6F6F78]">@{previewUsername}</p>
                  )}
                  <p className="text-[12px] font-medium text-[#E05252]">
                    {TEAM_ROLES.find((r) => r.key === form.role)?.label || form.role}
                  </p>
                </div>
              </div>
              {avatarBroken && (
                <p className="mt-1.5 text-[11px] text-[#F87171]">
                  That avatar URL could not be loaded — the public page will show initials instead.
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_130px]">
              <div>
                <label htmlFor="team-role" className="text-[12px] font-medium text-[#A1A1AA]">
                  Role
                </label>
                <select
                  id="team-role"
                  value={form.role}
                  onChange={(e) => setField("role", e.target.value)}
                  className="field mt-2 h-11 px-3.5"
                >
                  <optgroup label="Staff">
                    {STAFF_ROLES.map((role) => (
                      <option key={role.key} value={role.key}>{role.label}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Testers">
                    {TESTER_ROLES.map((role) => (
                      <option key={role.key} value={role.key}>{role.label}</option>
                    ))}
                  </optgroup>
                </select>
              </div>
              <div>
                <label htmlFor="team-order" className="text-[12px] font-medium text-[#A1A1AA]">
                  Position
                </label>
                <input
                  id="team-order"
                  type="number"
                  min="0"
                  step="1"
                  value={form.sort_order}
                  onChange={(e) => setField("sort_order", e.target.value)}
                  placeholder="End"
                  className="field mt-2 h-11 px-3.5"
                />
              </div>
            </div>

            <div>
              <label htmlFor="team-description" className="text-[12px] font-medium text-[#A1A1AA]">
                Description <span className="text-[#6F6F78]">(optional)</span>
              </label>
              <textarea
                id="team-description"
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                placeholder="Short bio shown on the Team page"
                rows={3}
                maxLength={500}
                className="field mt-2 resize-none px-3.5 py-3"
              />
            </div>

            <div>
              <label htmlFor="team-link" className="text-[12px] font-medium text-[#A1A1AA]">
                Discord profile link <span className="text-[#6F6F78]">(optional; auto-filled from User ID)</span>
              </label>
              <input
                id="team-link"
                value={form.discord_url}
                onChange={(e) => setField("discord_url", e.target.value)}
                placeholder="https://discord.com/users/…"
                className="field mt-2 h-11 px-3.5"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[9px] bg-accent text-[14px] font-semibold text-white transition-colors hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <PlusIcon className="h-4 w-4" />
                {saving ? "Saving…" : editingId ? "Save changes" : "Add team member"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="h-11 rounded-[9px] border border-line bg-surface-elevated px-4 text-[13px] font-semibold text-[#A1A1AA] transition-colors hover:text-white"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* ============ CURRENT TEAM ============ */}
        <section className="overflow-hidden rounded-[12px] border border-line bg-surface">
          <div className="flex items-center justify-between gap-3 border-b border-line-soft px-5 py-4">
            <h2 className="text-[15px] font-semibold text-white">Current team</h2>
            <span className="rounded-full border border-line bg-[#0A0A0A] px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#A1A1AA]">
              {members.length}
            </span>
          </div>

          {loading ? (
            <p className="px-6 py-16 text-center text-[13px] text-[#6F6F78]">Loading team…</p>
          ) : members.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-[14px] font-medium text-[#D4D4D8]">No team members yet</p>
              <p className="mt-1.5 text-[13px] text-[#6F6F78]">
                Add the first member with the form. They&rsquo;ll appear on the public Team page immediately.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#1A1A1A]">
              {groups
                .filter((group) => group.members.length > 0)
                .map((group) => (
                  <div key={group.key}>
                    <p className="bg-[#0A0A0A] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-[#6F6F78]">
                      {group.section === "testers" ? "Testers — " : ""}{group.label}
                    </p>
                    {group.members.map((member, index) => (
                      <div
                        key={member.id}
                        className="flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-[#0D0A0A] sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {member.avatar_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={member.avatar_url}
                              alt=""
                              className="h-10 w-10 shrink-0 rounded-full border border-line bg-[#0A0A0A] object-cover"
                              onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                          ) : (
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface-elevated text-[12px] font-semibold text-white">
                              {initials(member.display_name || member.discord_username)}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-semibold text-white">
                              {member.display_name || member.discord_username}
                              {member.display_name && member.discord_username && member.display_name !== member.discord_username && (
                                <span className="ml-2 text-[12px] font-normal text-[#6F6F78]">@{member.discord_username}</span>
                              )}
                            </p>
                            <p className="truncate text-[12px] text-[#6F6F78]">
                              #{index + 1} · order {member.sort_order ?? 0}
                              {member.description ? ` · ${member.description}` : ""}
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button type="button" onClick={() => move(member, "up")} disabled={index === 0} className="h-8 rounded-[7px] border border-line px-2 text-[12px] text-[#A1A1AA] transition-colors hover:text-white disabled:opacity-35" aria-label={`Move ${member.discord_username} up`}>↑</button>
                          <button type="button" onClick={() => move(member, "down")} disabled={index === group.members.length - 1} className="h-8 rounded-[7px] border border-line px-2 text-[12px] text-[#A1A1AA] transition-colors hover:text-white disabled:opacity-35" aria-label={`Move ${member.discord_username} down`}>↓</button>
                          <button type="button" onClick={() => startEdit(member)} className="h-8 rounded-[7px] border border-line px-2.5 text-[12px] font-medium text-[#A1A1AA] transition-colors hover:border-line-red hover:text-white">Edit</button>
                          <button type="button" onClick={() => setPendingDelete(member)} className="flex h-8 items-center gap-1.5 rounded-[7px] border border-line-red bg-[#120909] px-2.5 text-[12px] font-medium text-[#F87171] transition-colors hover:bg-[#1A0D0D] hover:text-white">
                            <TrashIcon className="h-3.5 w-3.5" /> Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          )}
        </section>
      </div>

      {/* ============ DELETE CONFIRM ============ */}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-[420px] rounded-[12px] border border-line-red bg-surface p-6">
            <h3 className="text-[16px] font-semibold text-white">Remove team member?</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
              Remove <span className="font-semibold text-white">{pendingDelete.display_name || pendingDelete.discord_username}</span> ({pendingDelete.role}) from the public Team page? This cannot be undone here.
            </p>
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={handleDelete} className="h-10 flex-1 rounded-[9px] bg-accent text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C]">
                Yes, remove
              </button>
              <button type="button" onClick={() => setPendingDelete(null)} className="h-10 flex-1 rounded-[9px] border border-line px-4 text-[13px] font-semibold text-[#A1A1AA] transition-colors hover:text-white">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
