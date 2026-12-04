"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Globe, LayoutDashboard, LogOut } from "lucide-react";

export function SignedInPanel() {
  const router = useRouter();

  const signOut = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh(); // re-renders the page, which now shows the login form
  };

  return (
    <div className="w-full max-w-sm bg-[#1a1a1a] border border-[#333333] rounded-2xl p-6 sm:p-8 space-y-4 text-center">
      <h1 className="text-2xl font-bold text-white">You&apos;re signed in</h1>
      <p className="text-xs text-[#7a7270]">Where to?</p>

      <Link
        href="/admin"
        className="w-full py-3.5 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-xl transition flex items-center justify-center gap-2"
      >
        <LayoutDashboard size={16} /> Admin dashboard
      </Link>
      <Link
        href="/"
        className="w-full py-3.5 bg-[#0d0d0d] hover:bg-[#2a2a2a] border border-[#333333] hover:border-[#c9a84c] text-white font-semibold rounded-xl transition flex items-center justify-center gap-2"
      >
        <Globe size={16} className="text-[#c9a84c]" /> Public site
      </Link>
      <button
        onClick={signOut}
        className="flex items-center justify-center gap-2 mx-auto text-xs text-red-400 hover:text-red-300 transition pt-1"
      >
        <LogOut size={13} /> Sign out
      </button>
    </div>
  );
}
