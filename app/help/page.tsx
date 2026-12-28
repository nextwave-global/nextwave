import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  Mail,
  MessageSquareQuote,
  Video,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How to register for NextWave Global events, pay, join the meeting and share your experience.",
  alternates: { canonical: "/help" },
};

const STEPS = [
  {
    icon: CalendarCheck,
    title: "Pick an event and register",
    body: "Open any event, then enter your name and email. Your WhatsApp number is optional. It takes about 20 seconds.",
  },
  {
    icon: Mail,
    title: "Check your email",
    body: "We email you straight away. For free events, your meeting link is in that email. If you can't see it, check your spam or promotions folder.",
  },
  {
    icon: Video,
    title: "Join on the day",
    body: "Use the Join the meeting button from your email, or from the event page on the same device you registered with.",
  },
];

const FAQ = [
  {
    q: "I didn't get my email.",
    a: "Check your spam and promotions folders and make sure you typed your email correctly. If you registered for a paid event, the payment details also appear on the event page right after you register. Still nothing? Email us and we'll sort it out.",
  },
  {
    q: "I paid. When do I get my link?",
    a: "We verify payments by hand, then email your personal meeting link. If you haven't heard from us, email us your payment reference and receipt.",
  },
  {
    q: "Can I register twice with the same email?",
    a: "Each email can register once per event. If you try again, we'll show you your payment details (if you haven't paid yet) or remind you to check your email for your meeting link.",
  },
  {
    q: "Registration is closed or the event is full.",
    a: "Registration closes when an event starts, ends, or reaches capacity. Browse our other events, or follow us on Telegram to hear first about new ones.",
  },
  {
    q: "Can I share my meeting link?",
    a: "Please don't. It's personal to you. Friends can register for themselves using their own email.",
  },
  {
    q: "Is my email shown publicly?",
    a: "No. Only our team can see it. If you share a testimonial, only your name and role are shown.",
  },
  {
    q: "Will I get a reminder?",
    a: "Yes. If you're registered (and your payment is verified, for paid events), we email you a reminder with your meeting link within 24 hours of the event starting.",
  },
  {
    q: "How do I join the NextWave team?",
    a: "Open Careers in the menu, choose a role and tap Apply for this role. You'll answer one short assessment. Your draft is saved on your device, so you can finish it later.",
  },
  {
    q: "How do I send my payment receipt?",
    a: "After you register for a paid event, tap Send receipt on WhatsApp on the event page (or in your email). It opens a chat with us with your name, event and payment reference already filled in. Just attach your receipt.",
  },
];

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-20">
        <p className="text-[#c9a84c] text-xs font-bold uppercase tracking-[0.25em] mb-3">
          Help
        </p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
          How it <span className="text-[#c9a84c]">works</span>
        </h1>
        <p className="text-[#b8b0a8] mb-12">
          Everything you need to register for an event, pay (if it&apos;s a paid
          one) and join.
        </p>

        <section id="register" className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-6">
            Registering in 3 steps
          </h2>
          <ol className="space-y-4">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li
                key={title}
                className="flex gap-4 bg-[#1a1a1a] border border-[#333333] rounded-2xl p-5"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-[#c9a84c]/15 text-[#c9a84c] flex items-center justify-center">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="font-bold text-white">
                    <span className="text-[#c9a84c]">{i + 1}.</span> {title}
                  </h3>
                  <p className="text-sm text-[#b8b0a8] mt-1 leading-relaxed">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/events"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all active:scale-95"
          >
            Browse events <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        <section id="paid" className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <CreditCard className="text-[#c9a84c]" size={22} /> Paid events
          </h2>
          <p className="text-[#b8b0a8] mb-5">
            Some events have a fee. Your spot is reserved the moment you
            register, and you complete the payment afterwards.
          </p>
          <ol className="space-y-3 text-sm text-[#b8b0a8] list-decimal pl-5 leading-relaxed">
            <li>
              Register for the event. You&apos;ll see the bank details and your
              personal <strong className="text-white">payment reference</strong>
              , and we email them to you too.
            </li>
            <li>
              Transfer the amount and put your reference in the transfer
              description so we can match your payment.
            </li>
            <li>
              We verify your payment, then email your personal meeting link.
            </li>
          </ol>
        </section>

        <section id="testimonial" className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <MessageSquareQuote className="text-[#c9a84c]" size={22} /> Share
            your experience
          </h2>
          <p className="text-[#b8b0a8]">
            Been to one of our events? Scroll to the testimonials section on the{" "}
            <Link
              href="/#testimonials"
              className="text-[#c9a84c] hover:underline"
            >
              homepage
            </Link>{" "}
            and tap <em>Share your experience</em>. Our team reviews every
            testimonial before it appears on the site.
          </p>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-6">
            Common questions
          </h2>
          <div className="space-y-3">
            {FAQ.map(({ q, a }) => (
              <details
                key={q}
                className="group bg-[#1a1a1a] border border-[#333333] rounded-xl open:border-[#c9a84c]/40"
              >
                <summary className="cursor-pointer list-none p-4 flex items-center justify-between gap-3 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden="true"
                    className="text-[#c9a84c] transition-transform group-open:rotate-45 text-lg leading-none"
                  >
                    +
                  </span>
                </summary>
                <p className="px-4 pb-4 text-sm text-[#b8b0a8] leading-relaxed">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="bg-[#1a1a1a] border border-[#c9a84c]/30 rounded-2xl p-6 text-center">
          <h2 className="text-lg font-bold text-white mb-1">Still stuck?</h2>
          <p className="text-sm text-[#b8b0a8] mb-4">
            Email us and include your name and the event.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 text-[#c9a84c] font-semibold hover:underline break-all"
          >
            <Mail size={16} /> {SITE.email}
          </a>
        </div>
      </div>

      <Footer />
    </main>
  );
}
