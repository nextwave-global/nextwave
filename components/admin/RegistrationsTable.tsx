"use client";

import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Download,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";
import { useAdminRegistrations } from "@/hooks/useAdminRegistrations";
import type { AdminRegistration } from "@/types/admin";

const PAYMENT_STYLES: Record<AdminRegistration["payment_status"], string> = {
  not_required: "bg-[#2a2a2a] text-[#7a7270] border-[#333333]",
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  verified: "bg-green-500/20 text-green-400 border-green-500/30",
  rejected: "bg-red-500/20 text-red-400 border-red-500/30",
};

const control =
  "px-3 py-2.5 bg-[#0d0d0d] border border-[#333333] rounded-lg text-white text-xs outline-none focus:border-[#c9a84c]";

function exportCsv(rows: AdminRegistration[]) {
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [
    [
      "Name",
      "Email",
      "Phone",
      "Event",
      "Status",
      "Payment",
      "Reference",
      "Registered",
    ],
    ...rows.map((r) => [
      r.fullName,
      r.email,
      r.phone,
      r.event.title,
      r.status,
      r.payment_status,
      r.payment_reference,
      r.createdAt,
    ]),
  ].map((row) => row.map(esc).join(","));

  const url = URL.createObjectURL(
    new Blob([lines.join("\n")], { type: "text/csv" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = `registrations-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function RegistrationsTable({ eventId }: { eventId?: string }) {
  const { rows, setRows, loading, error, refresh } =
    useAdminRegistrations(eventId);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [payment, setPayment] = useState("all");
  const [eventFilter, setEventFilter] = useState("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const events = useMemo(() => {
    const map = new Map<string, string>();
    rows.forEach((r) => {
      if (r.event.id) map.set(r.event.id, r.event.title ?? r.event.id);
    });
    return Array.from(map, ([id, title]) => ({ id, title }));
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (status === "all" || r.status === status) &&
        (payment === "all" || r.payment_status === payment) &&
        (eventFilter === "all" || r.event.id === eventFilter) &&
        (!q ||
          r.fullName.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          (r.payment_reference ?? "").toLowerCase().includes(q)),
    );
  }, [rows, query, status, payment, eventFilter]);

  const stats = useMemo(
    () => ({
      confirmed: rows.filter((r) => r.status === "confirmed").length,
      pending: rows.filter(
        (r) => r.payment_status === "pending" && r.status !== "cancelled",
      ).length,
      verified: rows.filter((r) => r.payment_status === "verified").length,
    }),
    [rows],
  );

  const patchRow = (id: string, patch: Partial<AdminRegistration>) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  async function run(
    row: AdminRegistration,
    request: () => Promise<Response>,
    onOk: (data: Record<string, unknown>) => string,
  ) {
    setBusyId(row.id);
    setToast(null);
    try {
      const res = await request();
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Action failed");
      setToast({ ok: true, text: onOk(data) });
    } catch (err) {
      setToast({
        ok: false,
        text: err instanceof Error ? err.message : "Action failed",
      });
    } finally {
      setBusyId(null);
    }
  }

  const verify = (row: AdminRegistration) =>
    run(
      row,
      () =>
        fetch(`/api/admin/registrations/${row.id}/verify`, { method: "POST" }),
      (data) => {
        patchRow(row.id, { payment_status: "verified" });
        return data.emailSent
          ? `Payment verified. Confirmation sent to ${row.email}.`
          : `Payment verified, but the email failed: ${data.emailError ?? "unknown error"}`;
      },
    );

  const update = (
    row: AdminRegistration,
    body: Partial<Pick<AdminRegistration, "status" | "payment_status">>,
    text: string,
  ) =>
    run(
      row,
      () =>
        fetch(`/api/admin/registrations/${row.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }),
      () => {
        patchRow(row.id, body);
        return text;
      },
    );

  const remove = (row: AdminRegistration) => {
    if (!confirm(`Delete ${row.fullName}? This frees their slot.`)) return;
    return run(
      row,
      () => fetch(`/api/admin/registrations/${row.id}`, { method: "DELETE" }),
      () => {
        setRows((prev) => prev.filter((r) => r.id !== row.id));
        return "Registration deleted. Slot freed.";
      },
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
      <div data-tour="reg-stats" className="grid grid-cols-3 gap-3">
        {[
          { label: "Confirmed", value: stats.confirmed },
          { label: "Awaiting payment", value: stats.pending },
          { label: "Payments verified", value: stats.verified },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-[#1a1a1a] border border-[#333333] rounded-xl p-4"
          >
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div
        data-tour="reg-filters"
        className="bg-[#1a1a1a] border border-[#333333] rounded-xl p-4 flex flex-wrap gap-3 items-center"
      >
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7a7270]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email or reference"
            className={`${control} w-full pl-9`}
          />
        </div>
        {!eventId && (
          <select
            className={control}
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
          >
            <option value="all">All events</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title}
              </option>
            ))}
          </select>
        )}
        <select
          className={control}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">Any status</option>
          <option value="confirmed">Confirmed</option>
          <option value="waitlisted">Waitlisted</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          className={control}
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option value="all">Any payment</option>
          <option value="pending">Pending</option>
          <option value="verified">Verified</option>
          <option value="rejected">Rejected</option>
          <option value="not_required">Not required</option>
        </select>
        <button
          onClick={refresh}
          className={`${control} flex items-center gap-1.5 hover:border-[#c9a84c]`}
        >
          <RefreshCw size={13} /> Refresh
        </button>
        <button
          onClick={() => exportCsv(filtered)}
          className={`${control} flex items-center gap-1.5 hover:border-[#c9a84c]`}
        >
          <Download size={13} /> CSV
        </button>
      </div>

      {(toast || error) && (
        <div
          className={`p-3 rounded-lg text-xs border ${
            toast?.ok
              ? "bg-green-500/10 border-green-500/20 text-green-400"
              : "bg-red-500/10 border-red-500/20 text-red-400"
          }`}
        >
          {toast?.text ?? error}
        </div>
      )}

      <div
        data-tour="reg-table"
        className="bg-[#1a1a1a] border border-[#333333] rounded-xl overflow-x-auto"
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[10px] uppercase tracking-wider text-[#7a7270] border-b border-[#333333]">
              <th className="px-4 py-3">Attendee</th>
              {!eventId && <th className="px-4 py-3">Event</th>}
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={eventId ? 4 : 5}
                  className="px-4 py-10 text-center text-[#7a7270] text-xs"
                >
                  No registrations match these filters.
                </td>
              </tr>
            )}
            {filtered.map((r) => {
              const busy = busyId === r.id;
              return (
                <tr
                  key={r.id}
                  className="border-b border-[#333333]/60 last:border-0 align-top"
                >
                  <td className="px-4 py-3">
                    <p className="text-white font-medium">{r.fullName}</p>
                    <p className="text-xs text-[#7a7270]">{r.email}</p>
                    {r.phone && (
                      <p className="text-xs text-[#7a7270]">{r.phone}</p>
                    )}
                  </td>
                  {!eventId && (
                    <td className="px-4 py-3 text-[#b8b0a8] text-xs">
                      {r.event.title ?? "Unknown"}
                    </td>
                  )}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${PAYMENT_STYLES[r.payment_status]}`}
                    >
                      {r.payment_status.replace("_", " ")}
                    </span>
                    {r.payment_reference && (
                      <p className="text-[10px] font-mono text-[#7a7270] mt-1">
                        {r.payment_reference}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#b8b0a8] capitalize">
                    {r.status}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      {busy && (
                        <Loader2
                          size={16}
                          className="animate-spin text-[#c9a84c] m-2"
                        />
                      )}
                      {!busy && r.payment_status === "pending" && (
                        <>
                          <button
                            title="Verify payment & send meeting link"
                            onClick={() => verify(r)}
                            className="p-2 text-green-400 hover:bg-green-500/10 rounded-lg"
                          >
                            <BadgeCheck size={16} />
                          </button>
                          <button
                            title="Reject payment"
                            onClick={() =>
                              update(
                                r,
                                { payment_status: "rejected" },
                                "Payment rejected.",
                              )
                            }
                            className="p-2 text-yellow-400 hover:bg-yellow-500/10 rounded-lg"
                          >
                            <XCircle size={16} />
                          </button>
                        </>
                      )}
                      {!busy && r.payment_status === "verified" && (
                        <button
                          title="Resend confirmation email"
                          onClick={() => verify(r)}
                          className="p-2 text-[#c9a84c] hover:bg-[#c9a84c]/10 rounded-lg"
                        >
                          <RefreshCw size={16} />
                        </button>
                      )}
                      {!busy && r.status !== "cancelled" && (
                        <button
                          title="Cancel (frees the slot)"
                          onClick={() =>
                            update(
                              r,
                              { status: "cancelled" },
                              "Cancelled. Slot freed.",
                            )
                          }
                          className="p-2 text-[#7a7270] hover:text-yellow-400 hover:bg-yellow-500/10 rounded-lg"
                        >
                          <XCircle size={16} />
                        </button>
                      )}
                      {!busy && (
                        <button
                          title="Delete"
                          onClick={() => remove(r)}
                          className="p-2 text-[#7a7270] hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
