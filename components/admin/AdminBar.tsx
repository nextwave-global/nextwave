"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Shield } from "lucide-react";

const subscribe = () => () => {};
const getSnapshot = () => document.cookie.split("; ").includes("nw-admin=1");
const getServerSnapshot = () => false;

export function AdminBar() {
  const isAdmin = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const pathname = usePathname();

  if (!isAdmin || pathname.startsWith("/admin")) return null;

  return (
    <Link
      href="/admin"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a]/90 border border-[#c9a84c]/40 text-[#c9a84c] text-xs font-bold shadow-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition"
    >
      <Shield size={14} /> Admin
    </Link>
  );
}
