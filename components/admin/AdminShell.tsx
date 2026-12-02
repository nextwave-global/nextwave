"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  LogOut,
  LayoutDashboard,
  CalendarDays,
} from "lucide-react";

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

  const logout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <header className="bg-[#1a1a1a] border-b border-[#333333] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/admin"
              className="font-bold text-white whitespace-nowrap hover:text-[#c9a84c] transition"
            >
              NextWave <span className="text-[#c9a84c]">Admin</span>
            </Link>
            <nav className="hidden sm:flex items-center gap-1">
              <NavItem
                href="/admin"
                icon={LayoutDashboard}
                label="Registrations"
              />
              <NavItem
                href="/admin/events"
                icon={CalendarDays}
                label="Events"
              />
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 px-3 py-2 text-xs text-[#b8b0a8] hover:text-[#c9a84c] hover:bg-[#c9a84c]/10 rounded-lg transition"
              title="Open public site"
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
        <div className="sm:hidden border-t border-[#333333] px-4 py-2 flex gap-1">
          <NavItem href="/admin" icon={LayoutDashboard} label="Registrations" />
          <NavItem href="/admin/events" icon={CalendarDays} label="Events" />
        </div>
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
    </div>
  );
}

function NavItem({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ size?: number }>;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#b8b0a8] hover:text-[#c9a84c] hover:bg-[#c9a84c]/10 rounded-lg transition"
    >
      <Icon size={14} />
      {label}
    </Link>
  );
}
