"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Loader2, Star, Trash2, X } from "lucide-react";
import { StarRating } from "@/components/ui/StarRating";
import type { AdminTestimonial } from "@/types/admin";
import type { TestimonialStatus } from "@/types/db";

type Tab = "pending" | "approved" | "rejected" | "all";

const TABS: { id: Tab; label: string }[] = [
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
  { id: "all", label: "All" },
];

const STATUS_STYLES: Record<TestimonialStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  approved: "bg-green-500/20 text-green-400 border-green-500/30",
  rejected: "bg-red-500/20 text-red-400 border-red-500/30",
};

export function TestimonialsManager() {
  const [items, setItems] = useState<AdminTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("pending");
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/testimonials", { cache: "no-store" })
      .then(async (res) => {
        if (res.status === 401) {
          window.location.assign("/admin/login");
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load");
        if (active) setItems(data.testimonials ?? []);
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

  const counts = useMemo(
    () => ({
      pending: items.filter((t) => t.status === "pending").length,
      approved: items.filter((t) => t.status === "approved").length,
      rejected: items.filter((t) => t.status === "rejected").length,
      all: items.length,
    }),
    [items],
  );

  const visible = useMemo(
    () => (tab === "all" ? items : items.filter((t) => t.status === tab)),
    [items, tab],
  );

  async function act(
    id: string,
    request: () => Promise<Response>,
    apply: (prev: AdminTestimonial[]) => AdminTestimonial[],
  ) {
    setBusyId(id);
    setError(null);
    try {
      const res = await request();
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Action failed");
      setItems(apply);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setBusyId(null);
    }
  }

  const patch = (id: string, body: Record<string, unknown>) =>
    fetch(`/api/admin/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  const setStatus = (t: AdminTestimonial, status: TestimonialStatus) =>
    act(
      t.id,
      () => patch(t.id, { status }),
      (prev) =>
        prev.map((x) =>
          x.id === t.id
            ? {
                ...x,
                status,
                isFeatured: status === "approved" ? x.isFeatured : false,
              }
            : x,
        ),
    );

  const toggleFeatured = (t: AdminTestimonial) =>
    act(
      t.id,
      () => patch(t.id, { is_featured: !t.isFeatured }),
      (prev) =>
        prev.map((x) =>
          x.id === t.id ? { ...x, isFeatured: !t.isFeatured } : x,
        ),
    );

  const remove = (t: AdminTestimonial) => {
    if (!confirm(`Delete the testimonial from ${t.name}?`)) return;
    return act(
      t.id,
      () => fetch(`/api/admin/testimonials/${t.id}`, { method: "DELETE" }),
      (prev) => prev.filter((x) => x.id !== t.id),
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
      <div data-tour="tm-tabs" className="flex gap-2 flex-wrap">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              tab === id
                ? "bg-[#c9a84c] text-[#0d0d0d]"
                : "bg-[#1a1a1a] text-[#b8b0a8] border border-[#333333] hover:border-[#c9a84c]/50"
            }`}
          >
            {label} <span className="opacity-60">({counts[id]})</span>
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs">
          {error}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="bg-[#1a1a1a] border border-[#333333] rounded-xl py-12 text-center text-sm text-[#7a7270]">
          Nothing here.
        </div>
      ) : (
        <div data-tour="tm-list" className="space-y-3">
          {visible.map((t) => {
            const busy = busyId === t.id;
            return (
              <article
                key={t.id}
                className="bg-[#1a1a1a] border border-[#333333] rounded-xl p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-white font-semibold">{t.name}</p>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${STATUS_STYLES[t.status]}`}
                      >
                        {t.status}
                      </span>
                      {t.isFeatured && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#c9a84c]/10 text-[#c9a84c]">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#7a7270]">
                      {[t.role, t.email, t.eventTitle]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                  <StarRating rating={t.rating} />
                </div>

                <p className="text-sm text-[#b8b0a8] leading-relaxed whitespace-pre-line mb-4">
                  {t.quote}
                </p>

                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <p className="text-[10px] text-[#7a7270]">
                    Submitted {new Date(t.createdAt).toLocaleDateString()}
                  </p>
                  <div className="flex items-center gap-1">
                    {busy && (
                      <Loader2
                        size={16}
                        className="animate-spin text-[#c9a84c] m-2"
                      />
                    )}
                    {!busy && t.status !== "approved" && (
                      <button
                        onClick={() => setStatus(t, "approved")}
                        title="Approve"
                        className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-green-400 hover:bg-green-500/10 rounded-lg"
                      >
                        <Check size={14} /> Approve
                      </button>
                    )}
                    {!busy && t.status !== "rejected" && (
                      <button
                        onClick={() => setStatus(t, "rejected")}
                        title="Reject"
                        className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-yellow-400 hover:bg-yellow-500/10 rounded-lg"
                      >
                        <X size={14} /> Reject
                      </button>
                    )}
                    {!busy && t.status === "approved" && (
                      <button
                        onClick={() => toggleFeatured(t)}
                        title={t.isFeatured ? "Unfeature" : "Feature"}
                        className="p-2 text-[#c9a84c] hover:bg-[#c9a84c]/10 rounded-lg"
                      >
                        <Star
                          size={16}
                          className={t.isFeatured ? "fill-[#c9a84c]" : ""}
                        />
                      </button>
                    )}
                    {!busy && (
                      <button
                        onClick={() => remove(t)}
                        title="Delete"
                        className="p-2 text-[#7a7270] hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
