"use client";

import { useState } from "react";
import { Loader2, Mail } from "lucide-react";
import { formatEventDate, formatEventTime } from "@/lib/events";
import { INTERVIEW_LIMITS, parseInterview } from "@/lib/interviews";
import type { AdminApplication } from "@/types/admin";

const controlClass =
  "mt-1 w-full px-3 py-2 bg-[#1a1a1a] border border-[#333333] rounded-lg text-sm text-white placeholder:text-[#8a827b] [color-scheme:dark]";

const EMPTY = { date: "", time: "", place: "", message: "" };

const when = (iso: string) => `${formatEventDate(iso)}, ${formatEventTime(iso)}`;

export function InterviewInvite({
  application,
  onSent,
}: {
  application: AdminApplication;
  onSent: (sent: { interviewAt: string; interviewSentAt: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const { fullName, email, interviewAt, interviewSentAt } = application;

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const parsed = parseInterview(form);
    if ("error" in parsed) {
      setError(parsed.error);
      return;
    }

    setSending(true);
    setError("");
    try {
      const res = await fetch(
        `/api/admin/applications/${application.id}/interview`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not send the email");
      onSent(data);
      setForm(EMPTY);
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the email");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      aria-label={`Interview with ${fullName}`}
      className="bg-[#0d0d0d] border border-[#333333] rounded-xl p-4 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-white">Interview</h4>
          <p role="status" className="text-xs text-[#b8b0a8] mt-0.5">
            {interviewAt && interviewSentAt
              ? `Invited for ${when(interviewAt)} (Lagos time). Email sent ${when(interviewSentAt)}.`
              : "No invitation sent yet."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#c9a84c] border border-[#c9a84c]/40 hover:bg-[#c9a84c]/10 rounded-lg transition"
        >
          <Mail size={14} />
          {open
            ? "Cancel"
            : interviewSentAt
              ? "Send a new invitation"
              : "Invite to interview"}
        </button>
      </div>

      {open && (
        <form onSubmit={onSubmit} noValidate className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs text-[#b8b0a8]">
              Date
              <input
                type="date"
                name="date"
                required
                value={form.date}
                onChange={onChange}
                className={controlClass}
              />
            </label>
            <label className="block text-xs text-[#b8b0a8]">
              Time (Lagos)
              <input
                type="time"
                name="time"
                required
                value={form.time}
                onChange={onChange}
                className={controlClass}
              />
            </label>
          </div>
          <label className="block text-xs text-[#b8b0a8]">
            Meeting link or place
            <input
              name="place"
              required
              maxLength={INTERVIEW_LIMITS.place}
              value={form.place}
              onChange={onChange}
              placeholder="https://meet.google.com/..."
              className={controlClass}
            />
          </label>
          <label className="block text-xs text-[#b8b0a8]">
            Message (optional)
            <textarea
              name="message"
              rows={3}
              maxLength={INTERVIEW_LIMITS.message}
              value={form.message}
              onChange={onChange}
              placeholder="Anything they should prepare or know"
              className={controlClass}
            />
          </label>
          {error && (
            <p role="alert" className="text-xs text-red-400">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={sending}
            className="inline-flex max-w-full items-center gap-2 px-4 py-2 text-xs font-bold bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] rounded-lg transition disabled:opacity-50"
          >
            {sending && <Loader2 size={14} className="animate-spin" />}
            <span className="break-all text-left">
              {sending ? "Sending..." : `Send to ${email}`}
            </span>
          </button>
        </form>
      )}
    </section>
  );
}
