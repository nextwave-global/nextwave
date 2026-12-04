"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Star,
  ExternalLink,
  Loader2,
  Pencil,
  X,
  User,
  Image as ImageIcon,
  Users,
  CreditCard,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { EventForm } from "@/components/admin/EventForm";
import type { DbEvent } from "@/types/db";
import {
  computedStatus,
  statusLabel,
  statusColor,
  formatMoney,
} from "@/lib/events";

export default function AdminEventsPage() {
  const [events, setEvents] = useState<DbEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<DbEvent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      // Admin endpoint keeps meeting_url; the public one strips it
      const r = await fetch("/api/admin/events", { cache: "no-store" });
      if (r.status === 401) {
        window.location.assign("/admin/login");
        return;
      }
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Failed to load events");
      setEvents(d.events ?? []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const reload = async () => {
    setLoading(true);
    await load();
  };

  const del = async (id: string) => {
    if (!confirm("Delete this event and all its registrations?")) return;
    const r = await fetch(`/api/admin/events?id=${id}`, { method: "DELETE" });
    if (r.ok) void reload();
    else alert("Failed to delete");
  };

  const openNew = () => {
    setEditing(null);
    setShowForm(true);
  };
  const openEdit = (e: DbEvent) => {
    setEditing(e);
    setShowForm(true);
  };
  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  return (
    <AdminShell
      title="Events"
      subtitle="Create, edit, and manage all events. Status auto-updates from dates."
    >
      <div className="flex justify-end mb-6">
        <button
          data-tour="events-add"
          onClick={showForm ? closeForm : openNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] rounded-lg font-semibold"
        >
          {showForm ? (
            <>
              <X size={18} /> Close form
            </>
          ) : (
            <>
              <Plus size={18} /> Add event
            </>
          )}
        </button>
      </div>

      {showForm && (
        <div className="mb-8">
          <EventForm
            key={editing?.id ?? "new"}
            initial={editing}
            onSaved={() => {
              closeForm();
              void reload();
            }}
            onCancel={closeForm}
          />
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs">
          {error}
        </div>
      )}

      <div
        data-tour="events-table"
        className="bg-[#1a1a1a] rounded-xl border border-[#333333] overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0d0d0d] border-b border-[#333333]">
              <tr>
                {[
                  "Event",
                  "Starts",
                  "Status",
                  "Payment",
                  "Registered",
                  "Links",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[10px] font-semibold text-[#7a7270] uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#333333]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#7a7270]" />
                  </td>
                </tr>
              ) : events.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-8 text-center text-[#7a7270] text-sm"
                  >
                    No events yet. Click &quot;Add event&quot; to create one.
                  </td>
                </tr>
              ) : (
                events.map((e) => {
                  const s = computedStatus(e);
                  return (
                    <tr key={e.id} className="hover:bg-[#2a2a2a]">
                      <td className="px-4 py-4 max-w-[260px]">
                        <p className="font-medium text-white truncate">
                          {e.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-[#7a7270]">
                          <span>{e.category}</span>
                          {e.is_featured && (
                            <Star className="w-3 h-3 text-[#c9a84c] fill-[#c9a84c]" />
                          )}
                          {(e.speakers_data?.length ?? 0) > 0 && (
                            <span className="inline-flex items-center gap-0.5">
                              <User className="w-3 h-3" />
                              {e.speakers_data?.length}
                            </span>
                          )}
                          {(e.flyers?.length ?? 0) > 0 && (
                            <span className="inline-flex items-center gap-0.5">
                              <ImageIcon className="w-3 h-3" />
                              {e.flyers?.length}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-xs text-[#b8b0a8] whitespace-nowrap">
                        {e.starts_at
                          ? new Date(e.starts_at).toLocaleString(undefined, {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })
                          : "Not scheduled"}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColor(s)}`}
                        >
                          {statusLabel(s)}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-xs">
                        {e.payment_required ? (
                          <span className="inline-flex items-center gap-1 text-[#c9a84c]">
                            <CreditCard className="w-3 h-3" />
                            {e.payment_amount != null
                              ? formatMoney(
                                  e.payment_amount,
                                  e.payment_currency ?? "NGN",
                                )
                              : "Set"}
                          </span>
                        ) : (
                          <span className="text-[#7a7270]">Free</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-xs text-[#b8b0a8] whitespace-nowrap">
                        {e.registered}/{e.capacity}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 text-xs">
                          <Link
                            href={`/events/${e.slug}`}
                            target="_blank"
                            className="text-[#7a7270] hover:text-[#c9a84c]"
                            title="View public page"
                          >
                            <ExternalLink size={14} />
                          </Link>
                          <Link
                            href={`/admin/registrations/${e.id}`}
                            className="text-[#7a7270] hover:text-[#c9a84c]"
                            title="View registrations"
                          >
                            <Users size={14} />
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openEdit(e)}
                            className="p-1.5 text-[#7a7270] hover:text-[#c9a84c] hover:bg-[#c9a84c]/20 rounded transition"
                            title="Edit"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => del(e.id)}
                            className="p-1.5 text-[#7a7270] hover:text-red-400 hover:bg-red-500/20 rounded transition"
                            title="Delete"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
