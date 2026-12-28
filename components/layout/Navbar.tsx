"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { ChristmasGarland } from "../holiday/ChristmasGaland";
import { SantaHat } from "../holiday/SantaHat";
import { useHolidayPhase } from "@/hooks/useHoliday";
import { isCurrentPage, NAV_LINKS } from "@/lib/navigation";
import { SITE } from "@/lib/site";

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 border border-green-500/30 px-1.5 py-0.5 text-[9px] font-bold text-green-400 tracking-widest">
      <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
      LIVE
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const phase = useHolidayPhase();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll and close on Escape
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled || open
            ? "bg-[#0d0d0d]/95 border-b border-[#333333]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition"
            onClick={() => setOpen(false)}
          >
            <span className="relative inline-flex shrink-0">
              <Image
                src="/logo.png"
                alt=""
                width={40}
                height={40}
                className="w-9 h-9 md:w-10 md:h-10"
                priority
              />
              {phase === "christmas" && <SantaHat />}
            </span>
            <span className="text-lg md:text-xl font-bold tracking-tighter text-white">
              NextWave{" "}
              <span className="text-[#c9a84c] font-medium">Global</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-[#b8b0a8]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={
                  isCurrentPage(pathname, link.href) ? "page" : undefined
                }
                className="py-2 border-b-2 border-transparent hover:text-[#c9a84c] transition-colors aria-[current=page]:text-[#c9a84c] aria-[current=page]:border-[#c9a84c]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={SITE.academyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#c9a84c]/40 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Academy
              <LiveBadge />
            </a>
          </div>

          <button
            className="lg:hidden text-[#b8b0a8] hover:text-[#c9a84c] transition p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {phase && !open && <ChristmasGarland />}
      </nav>

      {open && (
        <div className="lg:hidden fixed inset-x-0 top-16 md:top-20 bottom-0 z-40 bg-[#0d0d0d] overflow-y-auto">
          <div className="flex flex-col gap-1 p-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={
                  isCurrentPage(pathname, link.href) ? "page" : undefined
                }
                className="py-4 px-4 text-sm font-semibold uppercase tracking-widest text-[#b8b0a8] hover:text-[#c9a84c] hover:bg-[#1a1a1a] rounded-xl transition aria-[current=page]:text-[#c9a84c] aria-[current=page]:bg-[#1a1a1a]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={SITE.academyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 py-4 px-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#c9a84c] border border-[#c9a84c]/40 rounded-xl"
            >
              <GraduationCap className="w-4 h-4" /> Academy
              <span className="ml-auto">
                <LiveBadge />
              </span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
