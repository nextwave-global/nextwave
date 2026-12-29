"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { ScorePanel } from "@/components/admin/ScorePanel";
import { CAREER_ROLES, getRole } from "@/data/careers";
import { MAX_TOTAL, rankingScore, type AutoScore, type Scores } from "@/lib/scoring";
import type { AdminApplication } from "@/types/admin";
import type { ApplicationStatus } from "@/types/db";

type Tab = ApplicationStatus | "all";

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: "New",
  shortlisted: "Shortlisted",
  accepted: "Accepted",
  rejected: "Rejected",
};
const STATUSES = Object.keys(STATUS_LABELS) as ApplicationStatus[];
const TABS: Tab[] = [...STATUSES, "all"];

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  new: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  shortlisted: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  accepted: "bg-green-500/20 text-green-400 border-green-500/30",
  rejected: "bg-red-500/20 text-red-400 border-red-500/30",
};

const roleTitle = (slug: string) => getRole(slug)?.title ?? slug;

/** Turns http(s) links in applicant text into anchors; the rest stays text. */
function LinkedText({ text }: { text: string }) {
  return text.split(/(https?:\/\/\S+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="text-[#c9a84c] hover:underline"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function Answer({ title, text }: { title: string; text: string | null }) {
  if (!text) return null;
  return (
    <div>
      <h4 className="text-xs font-semibold text-[#c9a84c] mb-1">{title}</h4>
      <p className="text-sm text-[#d0c8c0] leading-relaxed whitespace-pre-line break-words">
        <LinkedText text={text} />
      </p>
    </div>
  );
}

export function ApplicationsManager() {
  const [items, setItems] = useState<AdminApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("new");
  const [roleFilter, setRoleFilter] = useState("");
  const [sort, setSort] = useState<"newest" | "score">("newest");
  const [scoringId, setScoringId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/applications", { cache: "no-store" })
      .then(async (res) => {
        if (res.status === 401) {
          window.location.assign("/admin/login");
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load");
        if (active) setItems(data.applications ?? []);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const forRole = useMemo(
    () => items.filter((a) => !roleFilter || a.roleSlug === roleFilter),
    [items, roleFilter],
  );
  const inTab = forRole.filter((a) => tab === "all" || a.status === tab);
  // The API already returns newest first; unscored applications go last
  const visible =
    sort === "score"
      ? [...inTab].sort(
          (a, b) =>
            (rankingScore(b)?.total ?? -1) - (rankingScore(a)?.total ?? -1),
        )
      : inTab;

  async function act(
    id: string,
    init: RequestInit,
    apply: (prev: AdminApplication[]) => AdminApplication[],
  ) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/applications/${id}`, init);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Action failed");
      setItems(apply);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setBusyId(null);
    }
  }

  const setStatus = (a: AdminApplication, status: ApplicationStatus) =>
    act(
      a.id,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      },
      (prev) => prev.map((x) => (x.id === a.id ? { ...x, status } : x)),
    );

  const saveScore = (a: AdminApplication, scores: Scores, reviewNote: string) =>
    act(
      a.id,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scores, reviewNote }),
      },
      (prev) =>
        prev.map((x) =>
          x.id === a.id ? { ...x, scores, reviewNote: reviewNote || null } : x,
        ),
    );

  const autoScore = async (a: AdminApplication) => {
    setScoringId(a.id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/applications/${a.id}/auto-score`, {
        method: "POST",
      });
      const data: { autoScore?: AutoScore; error?: string } = await res
        .json()
        .catch(() => ({}));
      const result = data.autoScore;
      if (!res.ok || !result) {
        throw new Error(data.error || "Automatic scoring failed");
      }
      setItems((prev) =>
        prev.map((x) => (x.id === a.id ? { ...x, autoScore: result } : x)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Automatic scoring failed");
    } finally {
      setScoringId(null);
    }
  };

  const remove = (a: AdminApplication) => {
    if (!confirm(`Delete the application from ${a.fullName}?`)) return;
    return act(a.id, { method: "DELETE" }, (prev) =>
      prev.filter((x) => x.id !== a.id),
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#c9a84c]" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div
        data-tour="app-filters"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex gap-2 flex-wrap">
          {TABS.map((id) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                tab === id
                  ? "bg-[#c9a84c] text-[#0d0d0d]"
                  : "bg-[#1a1a1a] text-[#b8b0a8] border border-[#333333] hover:border-[#c9a84c]/50"
              }`}
            >
              {id === "all" ? "All" : STATUS_LABELS[id]}{" "}
              <span className="opacity-60">
                (
                {id === "all"
                  ? forRole.length
                  : forRole.filter((a) => a.status === id).length}
                )
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          <select
            aria-label="Sort applications"
            value={sort}
            onChange={(e) =>
              setSort(e.target.value === "score" ? "score" : "newest")
            }
            className="px-4 py-2 bg-[#1a1a1a] border border-[#333333] rounded-lg text-sm text-white"
          >
            <option value="newest">Newest first</option>
            <option value="score">Highest score first</option>
          </select>
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 bg-[#1a1a1a] border border-[#333333] rounded-lg text-sm text-white"
          >
            <option value="">All roles</option>
            {CAREER_ROLES.map((role) => (
              <option key={role.slug} value={role.slug}>
                {role.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs"
        >
          {error}
        </div>
      )}

      {visible.length === 0 ? (
        !error && (
          <div className="bg-[#1a1a1a] border border-[#333333] rounded-xl py-12 text-center text-sm text-[#b8b0a8]">
            No applications here yet.
          </div>
        )
      ) : (
        <div data-tour="app-list" className="space-y-3">
          {visible.map((a) => {
            const score = rankingScore(a);
            return (
              <details
                key={a.id}
                className="group bg-[#1a1a1a] border border-[#333333] rounded-xl open:border-[#c9a84c]/40"
              >
                <summary className="cursor-pointer list-none p-5 flex items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-semibold">
                        {a.fullName}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_STYLES[a.status]}`}
                      >
                        {STATUS_LABELS[a.status]}
                      </span>
                    </div>
                    <p className="text-sm text-[#c9a84c] mt-0.5">
                      {roleTitle(a.roleSlug)}
                    </p>
                    <p className="text-xs text-[#b8b0a8] mt-1">
                      {a.university} · {a.level} · Applied{" "}
                      {new Date(a.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-sm text-[#b8b0a8]">
                      {score ? (
                        <>
                          {score.automatic && "Auto "}
                          <strong className="text-white">{score.total}</strong> /{" "}
                          {MAX_TOTAL}
                        </>
                      ) : (
                        "Not scored"
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#c9a84c] text-lg leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </div>
                </summary>

                <div className="px-5 pb-5 space-y-5">
                  <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm border-t border-[#333333] pt-4">
                    {[
                      ["Email", a.email],
                      ["Phone", a.phone],
                      ["Course", a.course],
                      ["Availability", a.availability],
                    ].map(([label, value]) => (
                      <div key={label} className="min-w-0">
                        <dt className="text-xs text-[#b8b0a8]">{label}</dt>
                        <dd className="text-white break-words">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Answer title="Why they want to join" text={a.motivation} />
                  <Answer title="Previous experience" text={a.experience} />
                  <Answer title="Portfolio" text={a.portfolio} />
                  <Answer title="Assessment response" text={a.assessment} />

                  <ScorePanel
                    application={a}
                    busy={busyId === a.id}
                    scoring={scoringId === a.id}
                    onSave={(scores, note) => saveScore(a, scores, note)}
                    onAutoScore={() => autoScore(a)}
                  />

                  <div className="flex items-center justify-between gap-3 flex-wrap border-t border-[#333333] pt-4">
                    <label className="flex items-center gap-2 text-xs text-[#b8b0a8]">
                      Status
                      <select
                        value={a.status}
                        disabled={busyId === a.id}
                        onChange={(e) =>
                          setStatus(a, e.target.value as ApplicationStatus)
                        }
                        className="px-3 py-2 bg-[#0d0d0d] border border-[#333333] rounded-lg text-sm text-white disabled:opacity-50"
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      onClick={() => remove(a)}
                      disabled={busyId === a.id}
                      className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10 rounded-lg disabled:opacity-50"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      )}
    </div>
  );
}
