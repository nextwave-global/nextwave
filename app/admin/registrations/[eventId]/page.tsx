"use client";

import { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Loader2, Search, Users } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface Reg {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: string;
  createdAt: string;
}

export default function EventRegistrationsPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = use(params);
  const [regs, setRegs] = useState<Reg[]>([]);
  const [eventTitle, setEventTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/admin/registrations/by-event/${eventId}`,
          { cache: "no-store" },
        );
        const data = await res.json();
        setRegs(data.registrations ?? []);
        setEventTitle(data.event?.title ?? "");
      } finally {
        setLoading(false);
      }
    })();
  }, [eventId]);

  const filtered = useMemo(() => {
    if (!search) return regs;
    const q = search.toLowerCase();
    return regs.filter(
      (r) =>
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q),
    );
  }, [regs, search]);

  const exportCSV = () => {
    const rows = [
      ["Name", "Email", "Phone", "Status", "Registered"],
      ...filtered.map((r) => [
        r.fullName,
        r.email,
        r.phone ?? "",
        r.status,
        new Date(r.createdAt).toLocaleString(),
      ]),
    ];
    const csv = rows
      .map((row) =>
        row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `registrations-${eventTitle || eventId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell
      title={eventTitle || "Event registrations"}
      subtitle={`${regs.length} registration${regs.length === 1 ? "" : "s"}`}
    >
      <Link
        href="/admin/events"
        className="inline-flex items-center gap-1.5 text-xs text-[#7a7270] hover:text-[#c9a84c] mb-4"
      >
        <ArrowLeft size={14} /> Back to events
      </Link>

      <div className="bg-[#1a1a1a] rounded-xl border border-[#333333] p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7270]"
            size={16}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or email"
            className="w-full pl-9 pr-4 py-2.5 bg-[#0d0d0d] border border-[#333333] rounded-lg focus:ring-2 focus:ring-[#c9a84c] outline-none text-white text-sm"
          />
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#c9a84c] text-[#0d0d0d] rounded-lg hover:bg-[#a8873a] font-semibold text-sm"
        >
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="bg-[#1a1a1a] rounded-xl border border-[#333333] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0d0d0d] border-b border-[#333333]">
              <tr>
                {["Name", "Email", "Phone", "Status", "Registered"].map((h) => (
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
                  <td colSpan={5} className="px-6 py-8 text-center">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#7a7270]" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-[#7a7270] text-sm"
                  >
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    No registrations yet.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-[#2a2a2a]">
                    <td className="px-4 py-3 text-sm text-white font-medium">
                      {r.fullName}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8]">
                      {r.email}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8]">
                      {r.phone || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          r.status === "confirmed"
                            ? "bg-green-500/20 text-green-400"
                            : r.status === "cancelled"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-yellow-500/20 text-yellow-400"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8] whitespace-nowrap">
                      {new Date(r.createdAt).toLocaleString()}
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
