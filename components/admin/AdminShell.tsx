"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  ExternalLink,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Users,
  type LucideIcon,
} from "lucide-react";
import { GuidedTour } from "@/components/tour/GuidedTour";
import { hasSeenTour, markTourSeen, tourForPath } from "@/lib/tours";

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/admin", label: "Registrations", icon: LayoutDashboard },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquare },
  { href: "/admin/applications", label: "Applications", icon: Users },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") {
    return pathname === "/admin" || pathname.startsWith("/admin/registrations");
  }
  return pathname.startsWith(href);
}

export function AdminShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const tour = tourForPath(pathname);
  const tourId = tour?.id;
  const [tourOpen, setTourOpen] = useState(false);

  // First visit to each admin page: start its tour automatically
  useEffect(() => {
    if (!tourId || hasSeenTour(tourId)) return;
    const timer = setTimeout(() => setTourOpen(true), 700);
    return () => clearTimeout(timer);
  }, [tourId]);

  const closeTour = () => {
    if (tourId) markTourSeen(tourId);
    setTourOpen(false);
  };

  const logout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <header className="bg-[#1a1a1a] border-b border-[#333333] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link
            href="/admin"
            className="font-bold text-white whitespace-nowrap hover:text-[#c9a84c] transition"
          >
            NextWave <span className="text-[#c9a84c]">Admin</span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            {tour && (
              <button
                onClick={() => setTourOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs text-[#b8b0a8] hover:text-[#c9a84c] hover:bg-[#c9a84c]/10 rounded-lg transition"
              >
                <HelpCircle size={14} />
                <span className="hidden sm:inline">Guide</span>
              </button>
            )}
            <Link
              href="/"
              data-tour="admin-site"
              className="flex items-center gap-1.5 px-3 py-2 text-xs text-[#b8b0a8] hover:text-[#c9a84c] hover:bg-[#c9a84c]/10 rounded-lg transition"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">View site</span>
            </Link>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
        <nav
          data-tour="admin-nav"
          className="max-w-7xl mx-auto px-4 sm:px-6 pb-2 flex gap-1 overflow-x-auto"
        >
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
                isActive(pathname, href)
                  ? "bg-[#c9a84c]/15 text-[#c9a84c]"
                  : "text-[#b8b0a8] hover:text-[#c9a84c] hover:bg-[#c9a84c]/10"
              }`}
            >
              <Icon size={14} /> {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white">{title}</h1>
          {subtitle && (
            <p className="text-[#7a7270] mt-1 text-sm">{subtitle}</p>
          )}
        </div>
        {children}
      </main>

      {tourOpen && tour && (
        <GuidedTour key={tour.id} steps={tour.steps} onClose={closeTour} />
      )}
    </div>
  );
}
