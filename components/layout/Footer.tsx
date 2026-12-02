"use client";

import { SocialIcon } from "react-social-icons";
import {
  Mail,
  MapPin,
  ArrowUp,
  BookOpen,
  GraduationCap,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ACADEMY_URL =
  process.env.NEXT_PUBLIC_ACADEMY_URL ??
  "https://nextwaveglobalacademy.vercel.app/";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090909] text-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 md:py-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 touch-manipulation"
              aria-label="NextWave Global home"
            >
              <Image
                src="/logo.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11"
              />
              <span className="text-xl font-bold tracking-tight">
                Nextwave <span className="text-[#c9a84c]">Global</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#aaa39a]">
              Equipping students with the knowledge, skills, and mindset to
              thrive academically and professionally.
            </p>
            <div className="mt-6 flex items-center gap-3" aria-label="Social links">
              <SocialIcon
                url="https://www.linkedin.com/company/nextwave-g/"
                bgColor="#181818"
                fgColor="#c9a84c"
                style={{ height: 42, width: 42 }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextWave Global on LinkedIn"
              />
              <SocialIcon
                url="https://t.me/+NdjMKKMF6rNjNjBk"
                bgColor="#181818"
                fgColor="#c9a84c"
                style={{ height: 42, width: 42 }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextWave Global on Telegram"
              />
              <SocialIcon
                url="https://www.instagram.com/next_waveglobal/"
                bgColor="#181818"
                fgColor="#c9a84c"
                style={{ height: 42, width: 42 }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextWave Global on Instagram"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#c9a84c]">
              Explore
            </h3>
            <nav
              aria-label="Footer navigation"
              className="mt-5 grid gap-1 text-sm font-medium text-[#aaa39a]"
            >
              <Link
                href="/#about"
                className="inline-flex min-h-11 items-center hover:text-white touch-manipulation"
              >
                About us
              </Link>
              <Link
                href="/#programs"
                className="inline-flex min-h-11 items-center hover:text-white touch-manipulation"
              >
                Programs
              </Link>
              <Link
                href="/events"
                className="inline-flex min-h-11 items-center hover:text-white touch-manipulation"
              >
                Events
              </Link>
              <Link
                href="/library"
                className="inline-flex min-h-11 items-center hover:text-white touch-manipulation"
              >
                Resource library
              </Link>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#c9a84c]">
              Connect
            </h3>
            <div className="mt-5 space-y-4 text-sm text-[#aaa39a]">
              <a
                href="mailto:nextwaveglobalinfo@gmail.com"
                className="grid min-h-11 grid-cols-[20px_minmax(0,1fr)] items-start gap-3 break-words [overflow-wrap:anywhere] hover:text-white touch-manipulation"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#c9a84c]" />
                <span>nextwaveglobalinfo@gmail.com</span>
              </a>
              <p className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#c9a84c]" />
                <span>Virtual &amp; physical events</span>
              </p>
              <a
                href={ACADEMY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="grid min-h-11 grid-cols-[20px_minmax(0,1fr)] items-start gap-3 hover:text-white touch-manipulation"
              >
                <GraduationCap
                  size={17}
                  className="mt-0.5 shrink-0 text-[#c9a84c]"
                />
                <span className="inline-flex items-center gap-1.5">
                  Visit the Academy
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>
              <Link
                href="/library"
                className="grid min-h-11 grid-cols-[20px_minmax(0,1fr)] items-start gap-3 hover:text-white touch-manipulation"
              >
                <BookOpen size={17} className="mt-0.5 shrink-0 text-[#c9a84c]" />
                <span>Browse the library</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-12">
          <p className="text-xs text-[#77716a]">
            © {new Date().getFullYear()} Nextwave Global. All rights reserved.
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#77716a]">
              Learn · Earn · Lead
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c9a84c] transition hover:border-[#c9a84c]/50 hover:bg-[#c9a84c] hover:text-[#090909] touch-manipulation"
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
