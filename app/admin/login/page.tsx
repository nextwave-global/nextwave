"use client";

import { useState } from "react";
import { Globe, LayoutDashboard, Loader2 } from "lucide-react";

type Destination = "dashboard" | "site";

const inputClass =
  "w-full px-4 py-3 bg-[#0d0d0d] border border-[#333333] rounded-xl focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 outline-none text-white text-sm";

const DESTINATIONS: { id: Destination; label: string; icon: typeof Globe }[] = [
  { id: "dashboard", label: "Admin dashboard", icon: LayoutDashboard },
  { id: "site", label: "Public site", icon: Globe },
];

export default function AdminLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [destination, setDestination] = useState<Destination>("dashboard");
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
        body: JSON.stringify({ ...form, destination, next }),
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
    <main className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-[#1a1a1a] border border-[#333333] rounded-2xl p-6 space-y-4"
      >
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-white">
            NextWave <span className="text-[#c9a84c]">Admin</span>
          </h1>
          <p className="text-xs text-[#7a7270] mt-1">Sign in to continue</p>
        </div>

        <input
          className={inputClass}
          placeholder="Username"
          autoComplete="username"
          required
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          className={inputClass}
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold mb-2">
            After signing in, go to
          </p>
          <div className="grid grid-cols-2 gap-2">
            {DESTINATIONS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDestination(id)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition ${
                  destination === id
                    ? "bg-[#c9a84c] text-[#0d0d0d] border-[#c9a84c]"
                    : "bg-[#0d0d0d] text-[#b8b0a8] border-[#333333] hover:border-[#c9a84c]/50"
                }`}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs">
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
    </main>
  );
}
