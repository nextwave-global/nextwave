"use client";

import { SocialIcon } from "react-social-icons";
import { ArrowUp, Lock, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FooterHolidayLine } from "@/components/holiday/FooterHolidayLine";
import { useChristmasSeason } from "@/hooks/useHoliday";
import { SITE } from "@/lib/site";

const FOOTER_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Events", href: "/events" },
  { label: "Library", href: "/library" },
  { label: "Stories", href: "/#testimonials" },
  { label: "Help", href: "/help" },
];

const SOCIALS = [
  { label: "LinkedIn", url: SITE.socials.linkedin },
  { label: "Telegram", url: SITE.socials.telegram },
  { label: "Instagram", url: SITE.socials.instagram },
];

export default function Footer() {
  const isChristmas = useChristmasSeason();

  return (
    <footer className="border-t border-white/10 bg-[#090909] text-white">
      <div
        className={`mx-auto max-w-6xl px-5 pt-10 sm:px-6 md:pt-12 ${
          isChristmas ? "pb-20" : "pb-10 md:pb-12"
        }`}
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="NextWave Global home"
            >
              <Image
                src="/logo.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <span className="text-xl font-bold tracking-tight">
                NextWave <span className="text-[#c9a84c]">Global</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#aaa39a]">
              Equipping students with the knowledge, skills, and mindset to
              thrive academically and professionally.
            </p>
            <div
              className="mt-4 flex items-center gap-2.5"
              aria-label="Social links"
            >
              {SOCIALS.map((s) => (
                <SocialIcon
                  key={s.label}
                  url={s.url}
                  bgColor="#181818"
                  fgColor="#c9a84c"
                  style={{ height: 38, width: 38 }}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`NextWave Global on ${s.label}`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-[#aaa39a]"
            >
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="inline-flex min-h-10 items-center transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={SITE.academyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center transition-colors hover:text-white"
              >
                Academy
              </a>
            </nav>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2.5 text-sm text-[#aaa39a] transition-colors hover:text-white break-all"
            >
              <Mail size={16} className="shrink-0 text-[#c9a84c]" />
              {SITE.email}
            </a>
          </div>
        </div>

        <FooterHolidayLine />

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#77716a]">
            © {new Date().getFullYear()} NextWave Global. All rights reserved.
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#77716a]">
              Learn · Earn · Lead
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs text-[#77716a] transition-colors hover:text-[#c9a84c]"
            >
              <Lock size={12} /> Admin
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c9a84c] transition hover:border-[#c9a84c]/50 hover:bg-[#c9a84c] hover:text-[#090909]"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
