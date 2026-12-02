"use client";

import { SocialIcon } from "react-social-icons";
import {
  Mail,
  MapPin,
  ArrowUp,
  Sparkles,
  BookOpen,
  GraduationCap,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

const ACADEMY_URL =
  process.env.NEXT_PUBLIC_ACADEMY_URL ??
  "https://nextwaveglobalacademy.vercel.app/";

export default function Footer() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0d0d0d] border-t border-[#333333] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Top: brand + connect */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-10">
          {/* Brand */}
          <div className="min-w-0">
            <Link href="/" className="inline-block mb-4">
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight text-white">
                Nextwave <span className="text-[#c9a84c]">Global</span>
              </h3>
            </Link>
            <p className="text-[#7a7270] max-w-sm mb-6 leading-relaxed text-sm">
              Equipping students with the knowledge, skills, and mindset to
              thrive academically and professionally.
            </p>
            <div className="flex flex-wrap items-center gap-3 footer-icon-row">
              <SocialIcon
                url="https://www.linkedin.com/company/nextwave-g/"
                bgColor="#0077B5"
                fgColor="#FFFFFF"
                style={{ height: 44, width: 44 }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextWave Global on LinkedIn"
              />
              <SocialIcon
                url="https://t.me/+NdjMKKMF6rNjNjBk"
                bgColor="#0088CC"
                fgColor="#FFFFFF"
                style={{ height: 44, width: 44 }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextWave Global on Telegram"
              />
              <SocialIcon
                url="https://www.instagram.com/next_waveglobal/"
                bgColor="#E4405F"
                fgColor="#FFFFFF"
                style={{ height: 44, width: 44 }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextWave Global on Instagram"
              />
            </div>
          </div>

          {/* Connect */}
          <div className="min-w-0 md:justify-self-end md:w-full md:max-w-md">
            <h4 className="font-bold mb-4 text-xs uppercase tracking-widest text-[#c9a84c]">
              Connect With Us
            </h4>
            <ul className="space-y-4 text-[#7a7270] text-sm font-medium">
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3">
                <Mail size={16} className="mt-0.5 text-[#c9a84c] shrink-0" />
                <a
                  href="mailto:nextwaveglobalinfo@gmail.com"
                  className="min-w-0 hover:text-[#c9a84c] transition break-words [overflow-wrap:anywhere]"
                >
                  nextwaveglobalinfo@gmail.com
                </a>
              </li>
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-[#c9a84c] shrink-0" />
                <span>Virtual &amp; Physical Events</span>
              </li>
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3">
                <Sparkles
                  size={16}
                  className="mt-0.5 text-[#c9a84c] shrink-0"
                />
                <span className="text-[#c9a84c] font-bold italic">
                  Learn. Earn. Lead.
                </span>
              </li>
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3">
                <GraduationCap
                  size={16}
                  className="mt-0.5 text-[#c9a84c] shrink-0"
                />
                <a
                  href={ACADEMY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c9a84c] transition inline-flex items-center gap-1"
                >
                  Visit the Academy
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3">
                <BookOpen
                  size={16}
                  className="mt-0.5 text-[#c9a84c] shrink-0"
                />
                <Link
                  href="/library"
                  className="hover:text-[#c9a84c] transition"
                >
                  Visit Our Library
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#333333] pt-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="text-center md:text-left text-[11px] font-medium leading-relaxed tracking-[0.08em] text-[#7a7270]">
            © {new Date().getFullYear()} Nextwave Global. All rights reserved.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <nav
              aria-label="Footer navigation"
              className="grid w-full grid-cols-2 justify-items-center gap-x-8 gap-y-1 text-[11px] font-semibold uppercase tracking-wider text-[#7a7270] sm:w-auto sm:flex sm:items-center sm:gap-6"
            >
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="inline-flex min-h-11 items-center hover:text-[#c9a84c] transition touch-manipulation"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("programs")}
                className="inline-flex min-h-11 items-center hover:text-[#c9a84c] transition touch-manipulation"
              >
                Programs
              </button>
              <Link
                href="/events"
                className="inline-flex min-h-11 items-center hover:text-[#c9a84c] transition touch-manipulation"
              >
                Events
              </Link>
              <Link
                href="/library"
                className="inline-flex min-h-11 items-center hover:text-[#c9a84c] transition touch-manipulation"
              >
                Library
              </Link>
            </nav>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex h-11 w-11 items-center justify-center bg-[#1a1a1a] hover:bg-[#c9a84c] rounded-full transition-colors touch-manipulation shrink-0"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 text-[#b8b0a8]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
