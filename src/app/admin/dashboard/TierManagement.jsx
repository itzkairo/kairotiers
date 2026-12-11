"use client";

import { useCallback, useState } from "react";
import { GAMEMODES } from "../../../lib/gamemodes";
import { SearchIcon, TrashIcon, CheckIcon } from "../../components/CodeIcons";

async function apiJson(url, options) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Request failed.");
    error.status = response.status;
    throw error;
  }
  return data;
}

function StatusPill({ status }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3A24] bg-[#0A120C] px-2.5 py-1 text-[11px] font-semibold text-[#4ADE80]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
        Active
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#0A0A0A] px-2.5 py-1 text-[11px] font-semibold text-[#6F6F78]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#4A4A52]" aria-hidden="true" />
      Retired
    </span>
  );
}

export default function TierManagement() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);

  const [selected, setSelected] = useState(null); // serializeAdminPlayer
  const [duplicates, setDuplicates] = useState([]);
  const [loadingPlayer, setLoadingPlayer] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const [removeTarget, setRemoveTarget] = useState(null); // { gamemode, label, tier }
  const [wipeOpen, setWipeOpen] = useState(false);
  const [wipeConfirmText, setWipeConfirmText] = useState("");

  const handleError = useCallback((err) => {
    if (err?.status === 401) {
      setError("Admin session expired. Please log in again.");
    } else {
      setError(err?.message || "Something went wrong. Please try again.");
    }
  }, []);

  async function runSearch(event) {
    if (event) event.preventDefault();
    setError("");
    setMessage("");
    const q = query.trim();
    if (!q) {
      setResults([]);
      setSearched(false);
      return;
    }
    try {
      setSearching(true);
      const data = await apiJson(
        `/api/admin/tiers/search?q=${encodeURIComponent(q)}`
      );
      setResults(data.players || []);
      setSearched(true);
    } catch (err) {
      handleError(err);
      setResults([]);
      setSearched(true);
    } finally {
      setSearching(false);
    }
  }

  async function loadPlayer(id) {
    setLoadingPlayer(true);
    setError("");
    try {
      const data = await apiJson(`/api/admin/tiers/player?id=${id}`);
      setSelected(data.player);
      setDuplicates(data.duplicates || []);
      return data.player;
    } catch (err) {
      handleError(err);
      return null;
    } finally {
      setLoadingPlayer(false);
    }
  }

  async function refreshAfterMutation() {
    if (!selected) return;
    const fresh = await loadPlayer(selected.id);
    // Keep search result counts in sync without losing the query.
    if (query.trim()) {
      try {
        const data = await apiJson(
          `/api/admin/tiers/search?q=${encodeURIComponent(query.trim())}`
        );
        setResults(data.players || []);
      } catch {
        /* detail refresh already succeeded */
      }
    }
    return fresh;
  }

  async function handleRemoveTier() {
    if (!selected || !removeTarget) return;
    try {
      setBusy(true);
      setError("");
      const data = await apiJson("/api/admin/tiers/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerId: selected.id,
          gamemode: removeTarget.gamemode,
          expectedTier: removeTarget.tier,
          confirm: true,
        }),
      });
      setRemoveTarget(null);
      if (data.removed) {
        setMessage(
          `Removed ${removeTarget.label} ${removeTarget.tier} from ${selected.ign}. Other gamemodes and the player profile are unchanged.`
        );
      } else {
        setMessage(data.message || "Nothing to remove — that tier was already empty.");
      }
      await refreshAfterMutation();
    } catch (err) {
      handleError(err);
    } finally {
      setBusy(false);
    }
  }

  async function handleWipeAll() {
    if (!selected) return;
    try {
      setBusy(true);
      setError("");
      const data = await apiJson("/api/admin/tiers/wipe-all", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerId: selected.id,
          confirmIgn: wipeConfirmText.trim(),
        }),
      });
      setWipeOpen(false);
      setWipeConfirmText("");
      setMessage(
        `Wiped ${data.removedCount} tier record${data.removedCount === 1 ? "" : "s"} from ${selected.ign}. ` +
          `The player profile (IGN and Discord link) was kept.`
      );
      await refreshAfterMutation();
    } catch (err) {
      handleError(err);
    } finally {
      setBusy(false);
    }
  }

  const wipeMatches =
    selected &&
    wipeConfirmText.trim().toLowerCase() === String(selected.ign || "").toLowerCase();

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
      {error === "" && !message && (
        <p className="mb-4 rounded-[9px] border border-line bg-surface px-4 py-3 text-[13px] leading-relaxed text-[#8B8B94]">
          Tier removals update the same player records the Discord bot syncs through, so the
          website and bot stay correct. Removing tiers never deletes the player profile.
        </p>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-[420px_minmax(0,1fr)]">
        {/* ============ SEARCH ============ */}
        <section className="overflow-hidden rounded-[12px] border border-line bg-surface">
          <div className="border-b border-line-soft px-5 py-4">
            <h2 className="text-[15px] font-semibold text-white">Search player</h2>
            <p className="mt-0.5 text-[12px] text-[#6F6F78]">
              Search by Minecraft IGN, then select the correct profile before acting.
            </p>
          </div>

          <form onSubmit={runSearch} className="flex gap-2 p-5 pb-4">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6F78]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Minecraft IGN…"
                aria-label="Search by Minecraft IGN"
                className="field h-11 pl-10 pr-3.5"
              />
            </div>
            <button
              type="submit"
              disabled={searching}
              className="h-11 shrink-0 rounded-[9px] bg-accent px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C] disabled:opacity-50"
            >
              {searching ? "Searching…" : "Search"}
            </button>
          </form>

          <div className="px-2 pb-3">
            {!searched ? (
              <p className="px-3 py-6 text-center text-[13px] text-[#6F6F78]">
                No search yet. Results will appear here.
              </p>
            ) : results.length === 0 ? (
              <p className="px-3 py-6 text-center text-[13px] text-[#6F6F78]">
                No players matched &ldquo;{query.trim()}&rdquo;.
              </p>
            ) : (
              <ul className="divide-y divide-[#1A1A1A]">
                {results.map((player) => {
                  const isSelected = selected?.id === player.id;
                  return (
                    <li key={player.id}>
                      <button
                        type="button"
                        onClick={() => loadPlayer(player.id)}
                        aria-pressed={isSelected}
                        className={`flex w-full items-center gap-3 rounded-[9px] px-3 py-3 text-left transition-colors ${
                          isSelected ? "bg-surface-hover" : "hover:bg-[#0D0A0A]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://mc-heads.net/avatar/${encodeURIComponent(player.ign || "Steve")}/64`}
                          alt=""
                          className="h-10 w-10 shrink-0 rounded-[8px] border border-line bg-[#0A0A0A] object-cover"
                          onError={(e) => {
                            e.currentTarget.src = "https://mc-heads.net/avatar/Steve/64";
                          }}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] font-semibold text-white">
                            {player.ign}
                          </span>
                          <span className="block truncate text-[12px] text-[#6F6F78]">
                            {player.discordId ? `Discord ${player.discordId}` : "No Discord linked"}
                            {" · "}profile #{player.id}
                          </span>
                          <span className="mt-1.5 flex flex-wrap gap-1">
                            {player.activeTiers.length > 0 ? (
                              player.activeTiers.map((tier) => (
                                <span
                                  key={tier.gamemode}
                                  className="rounded-full border border-line bg-[#0A0A0A] px-1.5 py-0.5 text-[10px] font-medium text-[#A1A1AA]"
                                >
                                  {tier.label} {tier.tier}
                                </span>
                              ))
                            ) : (
                              <span className="text-[11px] text-[#6F6F78]">No active tiers</span>
                            )}
                          </span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums ${
                            isSelected
                              ? "border-line-red text-[#F87171]"
                              : "border-line text-[#A1A1AA]"
                          }`}
                        >
                          {player.activeTierCount} active
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* ============ PLAYER DETAIL ============ */}
        <section className="overflow-hidden rounded-[12px] border border-line bg-surface">
          <div className="border-b border-line-soft px-5 py-4">
            <h2 className="text-[15px] font-semibold text-white">Player tiers</h2>
            <p className="mt-0.5 text-[12px] text-[#6F6F78]">
              Select a player from search results to view and manage their tiers.
            </p>
          </div>

          {loadingPlayer ? (
            <p className="px-6 py-16 text-center text-[13px] text-[#6F6F78]">Loading player…</p>
          ) : !selected ? (
            <div className="px-6 py-16 text-center">
              <p className="text-[14px] font-medium text-[#D4D4D8]">No player selected</p>
              <p className="mt-1.5 text-[13px] text-[#6F6F78]">
                Search by IGN and select a profile to see its gamemodes and tiers here.
              </p>
            </div>
          ) : (
            <div className="p-5">
              <div className="flex flex-wrap items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://mc-heads.net/avatar/${encodeURIComponent(selected.ign || "Steve")}/96`}
                  alt=""
                  className="h-12 w-12 rounded-[10px] border border-line bg-[#0A0A0A] object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://mc-heads.net/avatar/Steve/96";
                  }}
                />
                <div className="min-w-0">
                  <h3 className="truncate text-[20px] font-semibold tracking-[-0.02em] text-white">
                    {selected.ign}
                  </h3>
                  <p className="text-[12px] text-[#6F6F78]">
                    Profile #{selected.id}
                    {selected.discordId ? ` · Discord ${selected.discordId}` : " · No Discord linked"}
                    {" · "}
                    {selected.activeTierCount} active tier{selected.activeTierCount === 1 ? "" : "s"}
                  </p>
                </div>
              </div>

              {duplicates.length > 0 && (
                <div className="mt-4 rounded-[9px] border border-line-red bg-[#120909] px-4 py-3 text-[12px] leading-relaxed text-[#FCA5A5]">
                  Warning: {duplicates.length} other profile{duplicates.length === 1 ? "" : "s"} share
                  this IGN ({duplicates.map((d) => `#${d.id} (${d.activeTierCount} active)`).join(", ")}).
                  You are managing profile <strong>#{selected.id}</strong> only — select a different
                  search result to manage a different profile.
                </div>
              )}

              <ul className="mt-5 divide-y divide-[#1A1A1A] overflow-hidden rounded-[10px] border border-line">
                {selected.tiers.map((tier) => {
                  const mode = GAMEMODES.find((m) => m.key === tier.gamemode);
                  const active = tier.status === "active";
                  return (
                    <li
                      key={tier.gamemode}
                      className="flex items-center gap-3 bg-[#0A0A0A] px-4 py-3"
                    >
                      {mode?.icon && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={mode.icon} alt="" className="h-6 w-6 shrink-0 object-contain" />
                      )}
                      <span className="w-[92px] shrink-0 text-[14px] font-medium text-white">
                        {tier.label}
                      </span>
                      <span
                        className={`flex-1 text-[15px] font-semibold tabular-nums ${
                          active ? "text-white" : "text-[#4A4A52]"
                        }`}
                      >
                        {active ? tier.tier : "—"}
                      </span>
                      <StatusPill status={tier.status} />
                      <button
                        type="button"
                        disabled={!active || busy}
                        onClick={() =>
                          setRemoveTarget({
                            gamemode: tier.gamemode,
                            label: tier.label,
                            tier: tier.tier,
                          })
                        }
                        className="flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] border border-line-red bg-[#120909] px-3 text-[12px] font-medium text-[#F87171] transition-colors hover:bg-[#1A0D0D] hover:text-white disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-[#4A4A52]"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Danger zone */}
              <div className="mt-5 rounded-[10px] border border-line-red bg-[#120909] p-4">
                <h4 className="text-[14px] font-semibold text-[#F87171]">Wipe all tiers</h4>
                <p className="mt-1 text-[12px] leading-relaxed text-[#A1A1AA]">
                  Removes every tier record for {selected.ign} across all gamemodes
                  {selected.activeTierCount > 0
                    ? ` (${selected.activeTierCount} active now)`
                    : ""}. The player profile, IGN and Discord link are kept.
                </p>
                <button
                  type="button"
                  disabled={busy || selected.activeTierCount === 0}
                  onClick={() => {
                    setWipeConfirmText("");
                    setWipeOpen(true);
                  }}
                  className="mt-3 flex h-10 items-center gap-2 rounded-[9px] bg-accent px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <TrashIcon className="h-4 w-4" />
                  Wipe all tiers
                </button>
                {selected.activeTierCount === 0 && (
                  <p className="mt-2 text-[11px] text-[#6F6F78]">This player already has no active tiers.</p>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* ============ REMOVE ONE TIER CONFIRM ============ */}
      {removeTarget && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-[440px] rounded-[12px] border border-line-red bg-surface p-6">
            <h3 className="text-[16px] font-semibold text-white">Remove this tier?</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
              Remove <span className="font-semibold text-white">{removeTarget.label} {removeTarget.tier}</span> from{" "}
              <span className="font-semibold text-white">{selected.ign}</span> (profile #{selected.id})?
              Only this gamemode&rsquo;s tier will be removed — all other tiers and the profile stay intact.
            </p>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={handleRemoveTier}
                disabled={busy}
                className="h-10 flex-1 rounded-[9px] bg-accent text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C] disabled:opacity-50"
              >
                {busy ? "Removing…" : `Remove ${removeTarget.label} tier`}
              </button>
              <button
                type="button"
                onClick={() => setRemoveTarget(null)}
                disabled={busy}
                className="h-10 flex-1 rounded-[9px] border border-line px-4 text-[13px] font-semibold text-[#A1A1AA] transition-colors hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============ WIPE ALL CONFIRM ============ */}
      {wipeOpen && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-[460px] rounded-[12px] border border-line-red bg-surface p-6">
            <h3 className="text-[16px] font-semibold text-white">Wipe all tiers for {selected.ign}?</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
              This permanently removes all {selected.activeTierCount} active tier record
              {selected.activeTierCount === 1 ? "" : "s"} from profile #{selected.id} in every gamemode.
              The player profile, IGN and Discord link will remain.
            </p>
            <label htmlFor="wipe-confirm" className="mt-4 block text-[12px] font-medium text-[#A1A1AA]">
              Type the player&rsquo;s IGN to confirm
            </label>
            <input
              id="wipe-confirm"
              value={wipeConfirmText}
              onChange={(e) => setWipeConfirmText(e.target.value)}
              placeholder={selected.ign || ""}
              autoComplete="off"
              className="field mt-2 h-11 px-3.5"
            />
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={handleWipeAll}
                disabled={busy || !wipeMatches}
                className="h-10 flex-1 rounded-[9px] bg-accent text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {busy ? "Wiping…" : "Wipe all tiers"}
              </button>
              <button
                type="button"
                onClick={() => setWipeOpen(false)}
                disabled={busy}
                className="h-10 flex-1 rounded-[9px] border border-line px-4 text-[13px] font-semibold text-[#A1A1AA] transition-colors hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
