"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle, Loader2, Trash2, Users, XCircle } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

type RegistrationStatus = "confirmed" | "cancelled" | "waitlisted";

interface EventSummary {
  id: string;
  title: string;
  starts_at: string | null;
  capacity: number;
  registered: number;
}

interface EventRegistration {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: RegistrationStatus;
  createdAt: string;
}

interface EventRegistrationsResponse {
  event: EventSummary | null;
  registrations: EventRegistration[];
  error?: string;
}

export default function EventRegistrationsPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const [event, setEvent] = useState<EventSummary | null>(null);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch(
          `/api/admin/registrations/by-event/${eventId}`,
          { signal: controller.signal },
        );
        const data: EventRegistrationsResponse = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to load registrations");
        }
        setEvent(data.event);
        setRegistrations(data.registrations ?? []);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Failed to load registrations",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void load();
    return () => controller.abort();
  }, [eventId]);

  const updateStatus = async (
    registrationId: string,
    status: RegistrationStatus,
  ) => {
    const response = await fetch(`/api/admin/registrations/${registrationId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      const data = await response.json();
      alert(data.error || "Failed to update registration");
      return;
    }
    setRegistrations((current) =>
      current.map((registration) =>
        registration.id === registrationId
          ? { ...registration, status }
          : registration,
      ),
    );
  };

  const deleteRegistration = async (registrationId: string) => {
    if (!confirm("Delete this registration?")) return;
    const response = await fetch(
      `/api/admin/registrations?id=${registrationId}`,
      { method: "DELETE" },
    );
    if (!response.ok) {
      const data = await response.json();
      alert(data.error || "Failed to delete registration");
      return;
    }
    setRegistrations((current) =>
      current.filter((registration) => registration.id !== registrationId),
    );
  };

  return (
    <AdminShell
      title={event?.title ?? "Event registrations"}
      subtitle={`${registrations.length} registration${registrations.length === 1 ? "" : "s"}`}
    >
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-sm text-[#b8b0a8] hover:text-[#c9a84c] mb-5"
      >
        <Users size={15} /> All registrations
      </Link>

      <div className="bg-[#1a1a1a] rounded-xl border border-[#333333] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0d0d0d] border-b border-[#333333]">
              <tr>
                {["Name", "Email", "Phone", "Registered", "Status", "Actions"].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="px-4 py-3 text-left text-[10px] font-semibold text-[#7a7270] uppercase tracking-wider"
                    >
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#333333]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#7a7270]" />
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-red-400">
                    {error}
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-8 text-center text-[#7a7270] text-sm"
                  >
                    No registrations for this event.
                  </td>
                </tr>
              ) : (
                registrations.map((registration) => (
                  <tr key={registration.id} className="hover:bg-[#2a2a2a]">
                    <td className="px-4 py-3 text-sm font-medium text-white">
                      {registration.fullName}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8]">
                      {registration.email}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8]">
                      {registration.phone || "Not provided"}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#b8b0a8] whitespace-nowrap">
                      {new Date(registration.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-xs text-white capitalize">
                      {registration.status}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {registration.status !== "confirmed" && (
                          <button
                            onClick={() =>
                              void updateStatus(registration.id, "confirmed")
                            }
                            className="p-1.5 text-green-400 hover:bg-green-500/20 rounded"
                            title="Confirm"
                          >
                            <CheckCircle size={15} />
                          </button>
                        )}
                        {registration.status !== "cancelled" && (
                          <button
                            onClick={() =>
                              void updateStatus(registration.id, "cancelled")
                            }
                            className="p-1.5 text-red-400 hover:bg-red-500/20 rounded"
                            title="Cancel"
                          >
                            <XCircle size={15} />
                          </button>
                        )}
                        <button
                          onClick={() => void deleteRegistration(registration.id)}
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
