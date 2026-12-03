"use client";

import { useState } from "react";
import { CheckCircle, Loader2, Send, Star } from "lucide-react";

export interface EventOption {
  id: string;
  title: string;
}

const inputClass =
  "w-full px-4 py-3 bg-[#0d0d0d] border border-[#333333] rounded-xl focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 outline-none text-white placeholder:text-[#7a7270] text-sm";
const labelClass =
  "block text-xs font-semibold text-[#b8b0a8] mb-1.5 uppercase tracking-wider";

const MAX_QUOTE = 600;

export function TestimonialForm({ events }: { events: EventOption[] }) {
  const [form, setForm] = useState({
    name: "",
    role: "",
    email: "",
    eventId: "",
    quote: "",
    website: "", // honeypot
  });
  const [rating, setRating] = useState(5);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rating }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit");
      setState("success");
      setMessage(data.message || "Thank you!");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (state === "success") {
    return (
      <div className="text-center py-6">
        <CheckCircle className="w-10 h-10 text-[#c9a84c] mx-auto mb-3" />
        <h4 className="text-xl font-bold text-white mb-2">Thank you!</h4>
        <p className="text-sm text-[#b8b0a8]">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            Name <span className="text-red-400">*</span>
          </label>
          <input
            name="name"
            required
            maxLength={80}
            value={form.name}
            onChange={onChange}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            Role / School{" "}
            <span className="text-[#7a7270] text-[10px] normal-case tracking-normal">
              (optional)
            </span>
          </label>
          <input
            name="role"
            maxLength={80}
            value={form.role}
            onChange={onChange}
            placeholder="e.g. 300L Computer Science, OAU"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            Email <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={onChange}
            placeholder="you@example.com"
            className={inputClass}
          />
          <p className="text-[10px] text-[#7a7270] mt-1">
            Never shown publicly.
          </p>
        </div>
        {events.length > 0 && (
          <div>
            <label className={labelClass}>
              Event you attended{" "}
              <span className="text-[#7a7270] text-[10px] normal-case tracking-normal">
                (optional)
              </span>
            </label>
            <select
              name="eventId"
              value={form.eventId}
              onChange={onChange}
              className={inputClass}
            >
              <option value="">Select an event</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label className={labelClass}>Rating</label>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n === 1 ? "" : "s"}`}
              onClick={() => setRating(n)}
              className="p-1 transition-transform active:scale-90"
            >
              <Star
                size={26}
                className={
                  n <= rating
                    ? "fill-[#c9a84c] text-[#c9a84c]"
                    : "text-[#333333]"
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>
          Your testimonial <span className="text-red-400">*</span>
        </label>
        <textarea
          name="quote"
          required
          rows={4}
          minLength={20}
          maxLength={MAX_QUOTE}
          value={form.quote}
          onChange={onChange}
          placeholder="What did you get out of NextWave Global?"
          className={inputClass}
        />
        <p className="text-[10px] text-[#7a7270] mt-1 text-right">
          {form.quote.length}/{MAX_QUOTE}
        </p>
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {state === "error" && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs">
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="w-full py-4 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 active:scale-95"
      >
        {state === "loading" ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Share my experience <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
