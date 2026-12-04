"use client";

import { useState } from "react";
import { Plus, Trash2, Copy, Check } from "lucide-react";
import type { DbEvent, Speaker } from "@/types/db";
import { slugify, formatMoney } from "@/lib/events";
import { ImageUpload } from "@/components/admin/ImageUpload";

function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  const off = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - off).toISOString().slice(0, 16);
}

const emptySpeaker = (): Speaker => ({
  name: "",
  title: "",
  bio: "",
  photo: "",
  socials: {},
});

export function EventForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial: DbEvent | null;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    title: initial?.title ?? "",
    tagline: initial?.tagline ?? "",
    description: initial?.description ?? "",
    category: initial?.category ?? "Learn",
    starts_at: toLocalInput(initial?.starts_at ?? null),
    ends_at: toLocalInput(initial?.ends_at ?? null),
    venue: initial?.venue ?? "Virtual",
    price: initial?.price ?? "Free",
    capacity: initial?.capacity ?? 500,
    flyer_url: initial?.flyer_url ?? "",
    whatsapp_url: initial?.whatsapp_url ?? "",
    is_featured: initial?.is_featured ?? false,
    tags: (initial?.tags ?? []).join(", "),
    override_status: initial?.override_status ?? "",
    // meeting link
    meeting_url: initial?.meeting_url ?? "",
    meeting_notes: initial?.meeting_notes ?? "",
    // payment
    payment_required: initial?.payment_required ?? false,
    payment_bank_name: initial?.payment_bank_name ?? "",
    payment_account_name: initial?.payment_account_name ?? "",
    payment_account_number: initial?.payment_account_number ?? "",
    payment_amount: initial?.payment_amount ?? ("" as number | ""),
    payment_currency: initial?.payment_currency ?? "NGN",
    payment_instructions: initial?.payment_instructions ?? "",
  });

  const [flyers, setFlyers] = useState<string[]>(
    initial?.flyers && initial.flyers.length > 0
      ? initial.flyers
      : initial?.flyer_url
        ? [initial.flyer_url]
        : [""],
  );
  const [speakers, setSpeakers] = useState<Speaker[]>(
    initial?.speakers_data?.length ? initial.speakers_data : [],
  );
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const addFlyer = () => setFlyers((f) => [...f, ""]);
  const removeFlyer = (i: number) =>
    setFlyers((f) => f.filter((_, idx) => idx !== i));
  const updateFlyer = (i: number, v: string) =>
    setFlyers((f) => f.map((x, idx) => (idx === i ? v : x)));
  const addUploadedFlyers = (urls: string[]) =>
    setFlyers((f) => [...f.filter((x) => x.trim()), ...urls]);

  const addSpeaker = () => setSpeakers((s) => [...s, emptySpeaker()]);
  const removeSpeaker = (i: number) =>
    setSpeakers((s) => s.filter((_, idx) => idx !== i));
  const updateSpeaker = (i: number, patch: Partial<Speaker>) =>
    setSpeakers((s) =>
      s.map((sp, idx) => (idx === i ? { ...sp, ...patch } : sp)),
    );
  const updateSpeakerSocial = (
    i: number,
    key: keyof NonNullable<Speaker["socials"]>,
    v: string,
  ) =>
    setSpeakers((s) =>
      s.map((sp, idx) =>
        idx === i
          ? { ...sp, socials: { ...(sp.socials || {}), [key]: v } }
          : sp,
      ),
    );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr("");
    try {
      const cleanFlyers = flyers.map((f) => f.trim()).filter(Boolean);
      const primaryFlyer = form.flyer_url.trim() || cleanFlyers[0] || "";

      const r = await fetch("/api/admin/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: initial?.id,
          slug: initial?.slug,
          ...form,
          payment_amount:
            form.payment_amount === "" ? null : Number(form.payment_amount),
          flyer_url: primaryFlyer,
          flyers: cleanFlyers,
          speakers_data: speakers.filter((s) => s.name.trim()),
          starts_at: new Date(form.starts_at).toISOString(),
          ends_at: form.ends_at ? new Date(form.ends_at).toISOString() : null,
          tags: form.tags
            ? form.tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
            : [],
          override_status: form.override_status || null,
        }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed");
      onSaved();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed");
    } finally {
      setSaving(false);
    }
  };

  const field =
    "w-full px-4 py-2.5 bg-[#0d0d0d] border border-[#333333] rounded-lg focus:ring-2 focus:ring-[#c9a84c] outline-none text-white text-sm";
  const label =
    "block text-xs font-semibold text-[#b8b0a8] mb-1.5 uppercase tracking-wider";
  const previewSlug = form.title ? slugify(form.title) : "your-event-slug";

  return (
    <form
      onSubmit={submit}
      className="bg-[#1a1a1a] rounded-xl border border-[#333333] p-6 space-y-6"
    >
      <Section title="Basics">
        <div className="grid md:grid-cols-2 gap-4">
          <Field className="md:col-span-2" label="Title *">
            <input
              required
              className={field}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </Field>
          <Field className="md:col-span-2" label="Slug (auto)">
            <code className="block px-4 py-2.5 bg-[#0d0d0d] border border-[#333333] rounded-lg text-xs text-[#c9a84c]">
              /events/{initial?.slug ?? previewSlug}
            </code>
          </Field>
          <Field className="md:col-span-2" label="Tagline">
            <input
              className={field}
              placeholder="Ex: Make your break count"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </Field>
          <Field className="md:col-span-2" label="Description">
            <textarea
              rows={4}
              className={field}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </Field>
        </div>
      </Section>

      <Section title="Logistics">
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Category">
            <select
              className={field}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Learn</option>
              <option>Earn</option>
              <option>Lead</option>
            </select>
          </Field>
          <Field label="Venue">
            <input
              className={field}
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
            />
          </Field>
          <Field label="Starts at *">
            <input
              required
              type="datetime-local"
              className={field}
              value={form.starts_at}
              onChange={(e) => setForm({ ...form, starts_at: e.target.value })}
            />
          </Field>
          <Field label="Ends at">
            <input
              type="datetime-local"
              className={field}
              value={form.ends_at}
              onChange={(e) => setForm({ ...form, ends_at: e.target.value })}
            />
          </Field>
          <Field label="Price (display)">
            <input
              className={field}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </Field>
          <Field label="Capacity">
            <input
              type="number"
              className={field}
              value={form.capacity}
              onChange={(e) =>
                setForm({ ...form, capacity: Number(e.target.value) })
              }
            />
          </Field>
          <Field label="WhatsApp URL">
            <input
              className={field}
              value={form.whatsapp_url}
              onChange={(e) =>
                setForm({ ...form, whatsapp_url: e.target.value })
              }
            />
          </Field>
          <Field label="Tags (comma-separated)">
            <input
              className={field}
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />
          </Field>
          <Field label="Override status">
            <select
              className={field}
              value={form.override_status}
              onChange={(e) =>
                setForm({ ...form, override_status: e.target.value })
              }
            >
              <option value="">Auto (based on dates)</option>
              <option value="draft">Draft</option>
              <option value="upcoming">Upcoming</option>
              <option value="live">Live</option>
              <option value="past">Past</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </Field>
          <label className="flex items-center gap-2 md:col-span-2 mt-1">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) =>
                setForm({ ...form, is_featured: e.target.checked })
              }
            />
            <span className="text-sm text-[#b8b0a8]">
              Feature this event (hero, popup, home register)
            </span>
          </label>
        </div>
      </Section>

      <Section title="Meeting link">
        <Field label="Meeting URL (only sent to paid registrants)">
          <input
            className={field}
            placeholder="https://meet.google.com/..."
            value={form.meeting_url}
            onChange={(e) => setForm({ ...form, meeting_url: e.target.value })}
          />
        </Field>
        <div className="mt-4">
          <Field label="Notes (shown in the access email)">
            <textarea
              rows={2}
              className={field}
              value={form.meeting_notes}
              onChange={(e) =>
                setForm({ ...form, meeting_notes: e.target.value })
              }
            />
          </Field>
        </div>
        <p className="text-[10px] text-[#7a7270] mt-2">
          Never shown publicly. Sent only via a tokenized link after payment is
          verified.
        </p>
      </Section>

      <Section title="Payment">
        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            checked={form.payment_required}
            onChange={(e) =>
              setForm({ ...form, payment_required: e.target.checked })
            }
          />
          <span className="text-sm text-[#b8b0a8]">
            Require payment for this event
          </span>
        </label>

        {form.payment_required && (
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Bank name">
                <input
                  className={field}
                  placeholder="Ex: GTBank"
                  value={form.payment_bank_name}
                  onChange={(e) =>
                    setForm({ ...form, payment_bank_name: e.target.value })
                  }
                />
              </Field>
              <Field label="Account name">
                <input
                  className={field}
                  placeholder="Ex: NextWave Global"
                  value={form.payment_account_name}
                  onChange={(e) =>
                    setForm({ ...form, payment_account_name: e.target.value })
                  }
                />
              </Field>
              <Field label="Account number">
                <input
                  className={field}
                  placeholder="0123456789"
                  value={form.payment_account_number}
                  onChange={(e) =>
                    setForm({ ...form, payment_account_number: e.target.value })
                  }
                />
              </Field>
              <Field label="Amount">
                <input
                  type="number"
                  step="0.01"
                  className={field}
                  placeholder="5000"
                  value={form.payment_amount}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      payment_amount:
                        e.target.value === "" ? "" : Number(e.target.value),
                    })
                  }
                />
              </Field>
              <Field label="Currency">
                <select
                  className={field}
                  value={form.payment_currency}
                  onChange={(e) =>
                    setForm({ ...form, payment_currency: e.target.value })
                  }
                >
                  <option>NGN</option>
                  <option>USD</option>
                  <option>GBP</option>
                  <option>EUR</option>
                </select>
              </Field>
            </div>
            <Field label="Instructions (shown to registrants)">
              <textarea
                rows={2}
                className={field}
                placeholder="Ex: Send payment and upload receipt to WhatsApp."
                value={form.payment_instructions}
                onChange={(e) =>
                  setForm({ ...form, payment_instructions: e.target.value })
                }
              />
            </Field>

            <PaymentPreview
              bank={form.payment_bank_name}
              name={form.payment_account_name}
              number={form.payment_account_number}
              amount={
                form.payment_amount === "" ? null : Number(form.payment_amount)
              }
              currency={form.payment_currency}
            />
          </div>
        )}
      </Section>

      <Section title="Media">
        <Field label="Primary flyer">
          <div className="flex gap-2 items-start">
            <input
              className={field}
              placeholder="Upload an image, or paste a URL"
              value={form.flyer_url}
              onChange={(e) => setForm({ ...form, flyer_url: e.target.value })}
            />
            <ImageUpload
              label="Upload"
              onUploaded={(urls) =>
                setForm((prev) => ({ ...prev, flyer_url: urls[0] }))
              }
            />
          </div>
          {form.flyer_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={form.flyer_url}
              alt="Primary flyer preview"
              className="mt-3 h-40 w-32 object-cover rounded-lg border border-[#333333]"
            />
          )}
        </Field>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
            <span className={label} style={{ marginBottom: 0 }}>
              Flyer gallery ({flyers.filter((f) => f.trim()).length})
            </span>
            <div className="flex items-start gap-3">
              <ImageUpload
                multiple
                label="Upload images"
                onUploaded={addUploadedFlyers}
              />
              <button
                type="button"
                onClick={addFlyer}
                className="px-1 py-2.5 text-xs text-[#c9a84c] hover:text-[#a8873a] font-semibold flex items-center gap-1"
              >
                <Plus size={14} /> Add URL
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {flyers.map((f, i) => (
              <div key={i} className="flex gap-2 items-center">
                <span className="text-[10px] text-[#7a7270] w-6 shrink-0">
                  #{i + 1}
                </span>
                {f.trim() && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={f}
                    alt=""
                    className="h-10 w-8 object-cover rounded border border-[#333333] shrink-0"
                  />
                )}
                <input
                  className={field}
                  placeholder="/events/speaker-1.jpg or a URL"
                  value={f}
                  onChange={(e) => updateFlyer(i, e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => removeFlyer(i)}
                  disabled={flyers.length === 1}
                  className="p-2 text-[#7a7270] hover:text-red-400 hover:bg-red-500/20 rounded transition disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Speakers">
        <div className="flex items-center justify-between mb-2">
          <span className={label} style={{ marginBottom: 0 }}>
            {speakers.length} speaker{speakers.length === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            onClick={addSpeaker}
            className="text-xs text-[#c9a84c] hover:text-[#a8873a] font-semibold flex items-center gap-1"
          >
            <Plus size={14} /> Add speaker
          </button>
        </div>

        {speakers.length === 0 ? (
          <p className="text-xs text-[#7a7270] italic py-2">
            No speakers added. Optional.
          </p>
        ) : (
          <div className="space-y-3">
            {speakers.map((sp, i) => (
              <div
                key={i}
                className="bg-[#0d0d0d] border border-[#333333] rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#c9a84c]">
                    Speaker #{i + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeSpeaker(i)}
                    className="p-1 text-[#7a7270] hover:text-red-400 hover:bg-red-500/20 rounded transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <Field label="Name *">
                    <input
                      className={field}
                      value={sp.name}
                      onChange={(e) =>
                        updateSpeaker(i, { name: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Title / Role">
                    <input
                      className={field}
                      value={sp.title ?? ""}
                      onChange={(e) =>
                        updateSpeaker(i, { title: e.target.value })
                      }
                    />
                  </Field>
                  <Field className="md:col-span-2" label="Bio">
                    <textarea
                      rows={2}
                      className={field}
                      value={sp.bio ?? ""}
                      onChange={(e) =>
                        updateSpeaker(i, { bio: e.target.value })
                      }
                    />
                  </Field>
                  <Field className="md:col-span-2" label="Photo">
                    <div className="flex gap-2 items-start">
                      <input
                        className={field}
                        placeholder="Upload an image, or paste a URL"
                        value={sp.photo ?? ""}
                        onChange={(e) =>
                          updateSpeaker(i, { photo: e.target.value })
                        }
                      />
                      <ImageUpload
                        label="Upload"
                        onUploaded={(urls) =>
                          updateSpeaker(i, { photo: urls[0] })
                        }
                      />
                    </div>
                  </Field>
                  <Field label="LinkedIn">
                    <input
                      className={field}
                      value={sp.socials?.linkedin ?? ""}
                      onChange={(e) =>
                        updateSpeakerSocial(i, "linkedin", e.target.value)
                      }
                    />
                  </Field>
                  <Field label="X (Twitter)">
                    <input
                      className={field}
                      value={sp.socials?.x ?? ""}
                      onChange={(e) =>
                        updateSpeakerSocial(i, "x", e.target.value)
                      }
                    />
                  </Field>
                  <Field label="WhatsApp">
                    <input
                      className={field}
                      value={sp.socials?.whatsapp ?? ""}
                      onChange={(e) =>
                        updateSpeakerSocial(i, "whatsapp", e.target.value)
                      }
                    />
                  </Field>
                  <Field label="Website">
                    <input
                      className={field}
                      value={sp.socials?.website ?? ""}
                      onChange={(e) =>
                        updateSpeakerSocial(i, "website", e.target.value)
                      }
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {err && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {err}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-lg disabled:opacity-50"
        >
          {saving ? "Saving..." : initial ? "Update Event" : "Create Event"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 bg-[#0d0d0d] hover:bg-[#2a2a2a] text-[#b8b0a8] border border-[#333333] rounded-lg font-semibold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

/* helpers */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="border border-[#333333] rounded-lg p-4">
      <legend className="px-2 text-xs font-bold uppercase tracking-widest text-[#c9a84c]">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-[#b8b0a8] mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}

function PaymentPreview({
  bank,
  name,
  number,
  amount,
  currency,
}: {
  bank: string;
  name: string;
  number: string;
  amount: number | null;
  currency: string;
}) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (label: string, value: string) => {
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(null), 1500);
    });
  };

  if (!bank && !name && !number && amount == null) return null;

  const rows: Array<{ label: string; value: string }> = [
    { label: "Bank", value: bank },
    { label: "Account name", value: name },
    { label: "Account number", value: number },
    {
      label: "Amount",
      value: amount != null ? formatMoney(amount, currency) : "",
    },
  ].filter((r) => r.value);

  return (
    <div className="bg-[#0d0d0d] border border-[#c9a84c]/30 rounded-lg p-4">
      <p className="text-[10px] uppercase tracking-widest text-[#c9a84c] font-bold mb-3">
        Registrant preview
      </p>
      <div className="space-y-2">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="text-[#7a7270] text-xs">{r.label}</span>
            <button
              type="button"
              onClick={() => copy(r.label, r.value)}
              className="flex items-center gap-2 text-white hover:text-[#c9a84c] transition group"
              title="Click to copy"
            >
              <span className="font-mono">{r.value}</span>
              {copied === r.label ? (
                <Check size={14} className="text-green-400" />
              ) : (
                <Copy
                  size={14}
                  className="text-[#7a7270] group-hover:text-[#c9a84c]"
                />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
