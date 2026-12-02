"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Download,
  Trash2,
  CheckCircle,
  XCircle,
  Loader2,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: string;
  createdAt: string;
  event: { id: string; title: string; date: string };
}

export default function AdminDashboard() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [eventFilter, setEventFilter] = useState("all");

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      try {
        const url = `/api/admin/registrations${
          statusFilter !== "all" ? `?status=${statusFilter}` : ""
        }`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to load registrations");
        const data = await res.json();
        setRegistrations(data.registrations || []);
      } catch (e) {
        if ((e as Error).name !== "AbortError") console.error(e);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [statusFilter]);

  const events = useMemo(() => {
    const map = new Map<string, string>();
    registrations.forEach((r) => {
      if (r.event?.id && r.event?.title) map.set(r.event.id, r.event.title);
    });
    return Array.from(map.entries()).map(([id, title]) => ({ id, title }));
  }, [registrations]);

  const filtered = useMemo(
    () =>
      registrations.filter((r) => {
        if (eventFilter !== "all" && r.event.id !== eventFilter) return false;
        if (!search) return true;
        const q = search.toLowerCase();
        return (
          r.fullName.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.event.title.toLowerCase().includes(q)
        );
      }),
    [registrations, search, eventFilter],
  );

  const deleteRegistration = async (id: string) => {
    if (!confirm("Delete this registration?")) return;
    const res = await fetch(`/api/admin/registrations?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setRegistrations((rs) => rs.filter((r) => r.id !== id));
    } else {
      const data = await res.json();
      alert(data.error || "Failed to delete");
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    const res = await fetch(`/api/admin/registrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      setRegistrations((rs) =>
        rs.map((r) => (r.id === id ? { ...r, status: newStatus } : r)),
      );
    } else {
      const data = await res.json();
      alert(data.error || "Failed to update");
    }
  };

  const exportCSV = () => {
    const headers = ["Name", "Email", "Phone", "Event", "Date", "Status"];
    const rows = filtered.map((r) => [
      r.fullName,
      r.email,
      r.phone || "N/A",
      r.event.title,
      new Date(r.createdAt).toLocaleDateString(),
      r.status,
    ]);
    downloadCSV(
      [headers, ...rows],
      `registrations-${new Date().toISOString().split("T")[0]}.csv`,
    );
  };

  return (
    <AdminShell
      title="Registrations"
      subtitle={`${filtered.length} of ${registrations.length} registration${
        registrations.length === 1 ? "" : "s"
      }`}
    >
      <div className="bg-[#1a1a1a] rounded-xl border border-[#333333] p-4 mb-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative sm:col-span-2">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7270]"
              size={16}
            />
            <input
              type="text"
              placeholder="Search name, email, or event"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#0d0d0d] border border-[#333333] rounded-lg focus:ring-2 focus:ring-[#c9a84c] outline-none text-white text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 bg-[#0d0d0d] border border-[#333333] rounded-lg text-white text-sm"
          >
            <option value="all">All statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
            <option value="waitlisted">Waitlisted</option>
          </select>
          <select
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            className="px-3 py-2.5 bg-[#0d0d0d] border border-[#333333] rounded-lg text-white text-sm"
          >
            <option value="all">All events</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-end mt-3">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-[#c9a84c] text-[#0d0d0d] rounded-lg hover:bg-[#a8873a] transition font-semibold text-sm"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-[#1a1a1a] rounded-xl border border-[#333333] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0d0d0d] border-b border-[#333333]">
              <tr>
                {[
                  "Name",
                  "Email",
                  "Event",
                  "Registered",
                  "Status",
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
                  <td colSpan={6} className="px-6 py-8 text-center">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#7a7270]" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-8 text-center text-[#7a7270] text-sm"
                  >
                    No registrations match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((reg) => (
                  <tr key={reg.id} className="hover:bg-[#2a2a2a]">
                    <td className="px-4 py-3 font-medium text-white text-sm">
                      {reg.fullName}
                      {reg.phone && (
                        <div className="text-[10px] text-[#7a7270]">
                          {reg.phone}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8]">
                      {reg.email}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <Link
                        href={`/admin/registrations/${reg.event.id}`}
                        className="text-white hover:text-[#c9a84c] inline-flex items-center gap-1"
                      >
                        {reg.event.title}
                        <Users size={11} />
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8] whitespace-nowrap">
                      {new Date(reg.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={reg.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {reg.status !== "confirmed" && (
                          <button
                            onClick={() => updateStatus(reg.id, "confirmed")}
                            className="p-1.5 text-green-400 hover:bg-green-500/20 rounded"
                            title="Confirm"
                          >
                            <CheckCircle size={15} />
                          </button>
                        )}
                        {reg.status !== "cancelled" && (
                          <button
                            onClick={() => updateStatus(reg.id, "cancelled")}
                            className="p-1.5 text-red-400 hover:bg-red-500/20 rounded"
                            title="Cancel"
                          >
                            <XCircle size={15} />
                          </button>
                        )}
                        <button
                          onClick={() => deleteRegistration(reg.id)}
                          className="p-1.5 text-[#7a7270] hover:text-red-400 hover:bg-red-500/20 rounded"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "confirmed"
      ? "bg-green-500/20 text-green-400"
      : status === "cancelled"
        ? "bg-red-500/20 text-red-400"
        : "bg-yellow-500/20 text-yellow-400";
  return (
    <span
      className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cls}`}
    >
      {status}
    </span>
  );
}

function downloadCSV(rows: (string | number)[][], filename: string) {
  const csv = rows
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
}
