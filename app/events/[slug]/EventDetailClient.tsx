"use client";
import { useCallback, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Sparkles,
  Loader2,
  CheckCircle,
  Radio,
  MessageCircle,
  ExternalLink,
  CreditCard,
  Mail,
  AlertCircle,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { EventCountdown } from "@/components/ui/EventCountdown";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { AddToCalendar } from "@/components/ui/AddToCalendar";
import { FlyerGallery } from "@/components/ui/FlyerGallery";
import { Speakers } from "@/components/ui/Speakers";
import { PaymentBlock } from "@/components/ui/PaymentBlock";
import { getPaymentInfo } from "@/types/db";
import type { DbEvent } from "@/types/db";
import { whatsappLink, whatsappReceiptUrl } from "@/lib/whatsapp";
import {
  computedStatus,
  formatEventDate,
  formatEventRange,
  formatMoney,
  isRegistrationOpen,
  statusLabel,
  statusColor,
} from "@/lib/events";

type Phase =
  | "idle"
  | "registered_free"
  | "registered_pay_pending"
  | "registered_paid"
  | "registered_rejected";

type StoredRegistration = {
  payment_status?: unknown;
  payment_reference?: unknown;
  meeting_access_token?: unknown;
  full_name?: unknown;
};

interface ApiRegistration {
  payment_status?: string;
  payment_reference?: string | null;
  meeting_access_token?: string | null;
}

const asString = (value: unknown): string | null =>
  typeof value === "string" && value ? value : null;

function getServerSnapshot() {
  return null;
}

function parseStoredRegistration(
  raw: string | null,
): StoredRegistration | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    return typeof value === "object" && value !== null && !Array.isArray(value)
      ? (value as StoredRegistration)
      : null;
  } catch {
    return null;
  }
}

function phaseFor(status: unknown, reference: string | null): Phase {
  switch (status) {
    case "pending":
      return reference ? "registered_pay_pending" : "idle";
    case "verified":
      return "registered_paid";
    case "not_required":
      return "registered_free";
    case "rejected":
      return "registered_rejected";
    default:
      return "idle";
  }
}

function WhatsAppButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#25D366] hover:bg-[#1EBE5A] text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-[#25D366]/20 active:scale-95"
    >
      <MessageCircle className="w-5 h-5" />
      {children}
    </a>
  );
}

export default function EventDetailClient({ event }: { event: DbEvent }) {
  const status = computedStatus(event);
  const regOpen = isRegistrationOpen(event);
  const seatsLeft = Math.max(0, event.capacity - event.registered);
  const payment = getPaymentInfo(event);
  const amountLabel =
    payment.amount != null
      ? formatMoney(payment.amount, payment.currency)
      : event.price;

  // Build flyer list: use flyers gallery, fall back to single flyer_url
  const flyers = (() => {
    if (event.flyers && event.flyers.length > 0) return event.flyers;
    const single = event.flyer_url || event.image;
    return single ? [single] : [];
  })();

  const speakers = event.speakers_data ?? [];

  const [form, setForm] = useState({ fullName: "", email: "", phone: "" });
  const [submit, setSubmit] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState(""); // error text
  const [notice, setNotice] = useState(""); // info from the server
  const [phase, setPhase] = useState<Phase>("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [joinToken, setJoinToken] = useState<string | null>(null);
  const [registeredName, setRegisteredName] = useState<string | null>(null);

  const storageKey = event.slug ? `nw_reg_${event.slug}` : null;
  const subscribeToStorage = useCallback(
    (onStoreChange: () => void) => {
      if (!storageKey || typeof window === "undefined") return () => {};
      const handleStorage = (storageEvent: StorageEvent) => {
        if (storageEvent.key === storageKey || storageEvent.key === null) {
          onStoreChange();
        }
      };
      window.addEventListener("storage", handleStorage);
      return () => window.removeEventListener("storage", handleStorage);
    },
    [storageKey],
  );
  const getStorageSnapshot = useCallback(() => {
    if (!storageKey) return null;
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }, [storageKey]);
  const stored = parseStoredRegistration(
    useSyncExternalStore(
      subscribeToStorage,
      getStorageSnapshot,
      getServerSnapshot,
    ),
  );

  // This browser already registered: never show the form again
  const restoredPhase = phaseFor(
    stored?.payment_status,
    asString(stored?.payment_reference),
  );
  const displayPhase = phase === "idle" ? restoredPhase : phase;
  const displayReference = reference ?? asString(stored?.payment_reference);
  const displayJoinToken = joinToken ?? asString(stored?.meeting_access_token);
  const displayName = registeredName ?? asString(stored?.full_name);

  const receiptUrl = whatsappReceiptUrl({
    fullName: displayName,
    eventTitle: event.title,
    reference: displayReference,
    amount: amountLabel,
  });
  const rejectedHelpUrl = whatsappLink(
    `Hi NextWave Global, my payment for ${event.title} was marked as rejected.${
      displayReference ? `\nReference: ${displayReference}` : ""
    }\nPlease help.`,
  );

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmit("loading");
    setMessage("");
    try {
      const res = await fetch("/api/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, eventId: event.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      const reg: ApiRegistration = data.registration ?? {};
      const name = form.fullName.trim();

      if (storageKey) {
        try {
          localStorage.setItem(
            storageKey,
            JSON.stringify({ ...reg, full_name: name }),
          );
        } catch {}
      }

      setRegisteredName(name);
      setReference(reg.payment_reference ?? null);
      setJoinToken(reg.meeting_access_token ?? null);
      setPhase(phaseFor(reg.payment_status, reg.payment_reference ?? null));
      setNotice(
        data.emailSent === false && !data.alreadyRegistered
          ? "You're registered, but we couldn't send your confirmation email. Message us on WhatsApp if you need your details."
          : data.message || "You're registered!",
      );
      setSubmit("success");
      setForm({ fullName: "", email: "", phone: "" });
    } catch (err) {
      setSubmit("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const noticeBox = notice ? (
    <div className="mb-4 p-3 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-lg text-xs text-[#e8d9a8] flex gap-2">
      <AlertCircle className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
      <p>{notice}</p>
    </div>
  ) : null;

  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-16">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-[#b8b0a8] hover:text-[#c9a84c] transition text-sm font-medium mb-6 touch-manipulation"
        >
          <ArrowLeft className="w-4 h-4" /> All events
        </Link>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: flyers + details */}
          <div className="fade-up lg:col-span-3 space-y-6">
            {flyers.length > 0 && (
              <div className="relative">
                <FlyerGallery images={flyers} alt={event.title} />
                <div className="absolute top-3 left-3 z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${statusColor(status)} backdrop-blur-sm bg-black/40`}
                  >
                    {status === "live" && (
                      <Radio className="w-2.5 h-2.5 animate-pulse" />
                    )}
                    {statusLabel(status)}
                  </span>
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="bg-[#c9a84c]/10 text-[#c9a84c] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {event.category}
                </span>
                {event.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#1a1a1a] text-[#7a7270] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-[#333333]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {event.title}
              </h1>
              {event.tagline && (
                <p className="text-[#c9a84c] font-medium text-base mb-3">
                  {event.tagline}
                </p>
              )}
              <p className="text-[#b8b0a8] leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            {speakers.length > 0 && <Speakers speakers={speakers} />}

            <div className="bg-[#1a1a1a] border border-[#333333] rounded-2xl p-5 grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#c9a84c] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold">
                    Date
                  </p>
                  <p className="text-sm text-white">
                    {formatEventDate(
                      event.starts_at,
                      event.timezone ?? undefined,
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#c9a84c] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold">
                    Time
                  </p>
                  <p className="text-sm text-white">
                    {formatEventRange(
                      event.starts_at,
                      event.ends_at,
                      event.timezone ?? undefined,
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c9a84c] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold">
                    Venue
                  </p>
                  <p className="text-sm text-white">{event.venue}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-[#c9a84c] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold">
                    Capacity
                  </p>
                  <p className="text-sm text-white">
                    {seatsLeft > 0
                      ? `${seatsLeft} of ${event.capacity} seats left`
                      : "Waitlist only"}
                  </p>
                </div>
              </div>
            </div>

            {event.starts_at && status === "upcoming" && (
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold mb-2">
                  Starts in
                </p>
                <EventCountdown target={event.starts_at} />
              </div>
            )}

            <div className="space-y-3">
              {status !== "past" && <AddToCalendar event={event} />}
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold mb-2">
                  Share this event
                </p>
                <ShareButtons event={event} />
              </div>
            </div>
          </div>

          {/* Right: registration */}
          <div
            className="fade-up lg:col-span-2 lg:sticky lg:top-24 self-start"
            style={{ animationDelay: "100ms" }}
          >
            <div className="bg-[#1a1a1a] border border-[#333333] rounded-2xl p-6">
              {displayPhase === "registered_pay_pending" && (
                <div>
                  {noticeBox}
                  <div className="flex items-center gap-2 mb-3">
                    <CreditCard className="w-4 h-4 text-[#c9a84c]" />
                    <h3 className="text-lg font-bold text-white">
                      Complete payment
                    </h3>
                  </div>
                  <p className="text-sm text-[#b8b0a8] mb-4">
                    Your spot is reserved. Transfer the amount below and use
                    your reference so we can match your payment.
                  </p>

                  <div className="bg-[#0d0d0d] border border-[#333333] rounded-lg p-3 mb-3">
                    <p className="text-[10px] uppercase text-[#7a7270] font-semibold">
                      Your reference
                    </p>
                    <p className="text-sm text-[#c9a84c] font-mono break-all">
                      {displayReference}
                    </p>
                  </div>

                  <PaymentBlock payment={payment} />

                  <div className="mt-5 space-y-2">
                    <WhatsAppButton href={receiptUrl}>
                      Send receipt on WhatsApp
                    </WhatsAppButton>
                    <p className="text-[11px] text-[#7a7270] text-center">
                      After paying, send your receipt with your reference so we
                      can verify you faster.
                    </p>
                  </div>

                  <p className="text-xs text-[#7a7270] mt-4">
                    Once we confirm your payment, we&apos;ll email your personal
                    meeting link.
                  </p>
                </div>
              )}

              {displayPhase === "registered_paid" && (
                <div className="text-center py-4">
                  {noticeBox}
                  <CheckCircle className="w-10 h-10 text-green-400 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">
                    You&apos;re in!
                  </h3>
                  {displayJoinToken ? (
                    <>
                      <p className="text-sm text-[#b8b0a8] mb-6">
                        Your payment is confirmed. Use the button below to join.
                      </p>
                      <a
                        href={`/api/meeting/${displayJoinToken}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all touch-manipulation"
                      >
                        <ExternalLink className="w-4 h-4" /> Join meeting
                      </a>
                    </>
                  ) : (
                    <p className="text-sm text-[#b8b0a8] flex items-start justify-center gap-2 text-left">
                      <Mail className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
                      Your payment is confirmed. Check your email (and spam
                      folder) for your meeting link.
                    </p>
                  )}
                </div>
              )}

              {displayPhase === "registered_free" && (
                <div className="text-center py-4">
                  {noticeBox}
                  <CheckCircle className="w-10 h-10 text-[#c9a84c] mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">
                    You&apos;re in! 🎉
                  </h3>
                  {displayJoinToken ? (
                    <p className="text-sm text-[#b8b0a8] mb-4">
                      You&apos;re registered! Your link is below, and we&apos;ve
                      emailed it too.
                    </p>
                  ) : (
                    <p className="text-sm text-[#b8b0a8] mb-4 flex items-start justify-center gap-2 text-left">
                      <Mail className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
                      You&apos;re registered. Check your email (and spam folder)
                      for your meeting link.
                    </p>
                  )}
                  <div className="flex flex-col items-center gap-3">
                    {displayJoinToken && (
                      <a
                        href={`/api/meeting/${displayJoinToken}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all touch-manipulation"
                      >
                        <ExternalLink className="w-4 h-4" /> Join meeting
                      </a>
                    )}
                    {event.whatsapp_url && (
                      <a
                        href={event.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c]/10 font-bold rounded-full text-sm transition-all touch-manipulation"
                      >
                        <MessageCircle className="w-4 h-4" /> Join WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              )}

              {displayPhase === "registered_rejected" && (
                <div>
                  {noticeBox}
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <h3 className="text-lg font-bold text-white">
                      Payment not verified
                    </h3>
                  </div>
                  <p className="text-sm text-[#b8b0a8] mb-5">
                    We couldn&apos;t verify your payment for this event. Send us
                    your receipt on WhatsApp and we&apos;ll sort it out.
                  </p>
                  <WhatsAppButton href={rejectedHelpUrl}>
                    Message us on WhatsApp
                  </WhatsAppButton>
                </div>
              )}

              {displayPhase === "idle" && (
                <>
                  {!regOpen ? (
                    <div className="text-center py-6">
                      <Users className="w-10 h-10 text-[#7a7270] mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2">
                        {status === "past"
                          ? "Event Ended"
                          : "Registration Closed"}
                      </h3>
                      <p className="text-sm text-[#b8b0a8] mb-6">
                        {status === "past"
                          ? "Browse other upcoming events."
                          : "Registration is not currently open."}
                      </p>
                      <Link
                        href="/events"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all touch-manipulation"
                      >
                        All Events
                      </Link>
                    </div>
                  ) : (
                    <>
                      {payment.required && (
                        <div className="mb-4 p-3 bg-[#c9a84c]/5 border border-[#c9a84c]/20 rounded-lg flex gap-2">
                          <CreditCard className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
                          <p className="text-xs text-[#b8b0a8]">
                            This event requires payment. You&apos;ll get bank
                            details and a reference after registering.
                          </p>
                        </div>
                      )}
                      <div className="mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-green-500/20 text-green-400 border-green-500/30">
                          <Sparkles className="w-2.5 h-2.5" /> Open for
                          registration
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        Register Now
                      </h3>
                      <p className="text-sm text-[#7a7270] mb-6">
                        {payment.required
                          ? "Takes 20 seconds to reserve your spot."
                          : "Free and takes 20 seconds."}{" "}
                        <Link
                          href="/help#register"
                          className="text-[#c9a84c] hover:underline"
                        >
                          How it works
                        </Link>
                      </p>
                      <form onSubmit={onSubmit} className="space-y-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#b8b0a8] mb-1.5 uppercase tracking-wider">
                            Full Name <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={form.fullName}
                            onChange={onChange}
                            placeholder="Your full name"
                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#333333] rounded-xl focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 outline-none text-white placeholder:text-[#7a7270] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#b8b0a8] mb-1.5 uppercase tracking-wider">
                            Email <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={form.email}
                            onChange={onChange}
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#333333] rounded-xl focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 outline-none text-white placeholder:text-[#7a7270] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#b8b0a8] mb-1.5 uppercase tracking-wider">
                            WhatsApp{" "}
                            <span className="text-[#7a7270] text-[10px] normal-case">
                              (optional)
                            </span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={onChange}
                            placeholder="+234 800 000 0000"
                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#333333] rounded-xl focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 outline-none text-white placeholder:text-[#7a7270] text-sm"
                          />
                        </div>
                        {submit === "error" && (
                          <div
                            role="alert"
                            className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs"
                          >
                            {message}
                          </div>
                        )}
                        <button
                          type="submit"
                          disabled={submit === "loading"}
                          className="w-full py-4 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 touch-manipulation active:scale-95"
                        >
                          {submit === "loading" ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              Registering...
                            </>
                          ) : (
                            <>Complete Registration</>
                          )}
                        </button>
                      </form>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
