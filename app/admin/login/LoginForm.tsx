"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";

const inputClass =
  "w-full px-4 py-3 bg-[#0d0d0d] border border-[#333333] rounded-xl focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 outline-none text-white placeholder:text-[#7a7270] text-sm";

export function LoginForm() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [openSite, setOpenSite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const next = new URLSearchParams(window.location.search).get("next");
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          destination: openSite ? "site" : "dashboard",
          next,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      // Full navigation so the new session cookie is picked up everywhere
      window.location.assign(data.redirectTo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm">
      <form
        onSubmit={submit}
        className="bg-[#1a1a1a] border border-[#333333] rounded-2xl p-6 sm:p-8 space-y-4"
      >
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-white">
            NextWave <span className="text-[#c9a84c]">Admin</span>
          </h1>
          <p className="text-xs text-[#7a7270] mt-1">
            Sign in to manage events, registrations and testimonials
          </p>
        </div>

        <input
          className={inputClass}
          placeholder="Username"
          autoComplete="username"
          autoFocus
          required
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <div className="relative">
          <input
            className={`${inputClass} pr-12`}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            autoComplete="current-password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-1 top-1/2 -translate-y-1/2 p-2.5 text-[#7a7270] hover:text-[#c9a84c] transition"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        <label className="flex items-center gap-2.5 text-xs text-[#b8b0a8] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={openSite}
            onChange={(e) => setOpenSite(e.target.checked)}
            className="accent-[#c9a84c]"
          />
          Open the public site after signing in
        </label>

        {error && (
          <div
            role="alert"
            className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign in"}
        </button>
      </form>

      <Link
        href="/"
        className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-[#b8b0a8] hover:text-[#c9a84c] transition"
      >
        <ArrowLeft size={14} /> Back to public site
      </Link>
    </div>
  );
}