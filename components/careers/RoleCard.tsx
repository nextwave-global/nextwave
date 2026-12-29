import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CareerRole } from "@/data/careers";

export function RoleCard({ role }: { role: CareerRole }) {
  return (
    <Link
      href={`/careers/${role.slug}`}
      className="group flex flex-col bg-[#1a1a1a] rounded-2xl p-6 border border-[#333333] hover:border-[#c9a84c] transition-colors"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3 text-[11px] font-semibold">
        <span className="text-[#c9a84c]">{role.team}</span>
        {role.isLeadership && (
          <span className="rounded-full bg-[#c9a84c]/15 px-2 py-0.5 text-[#f0d98c]">
            Leadership position
          </span>
        )}
        {!role.open && (
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[#b8b0a8]">
            Closed
          </span>
        )}
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{role.title}</h3>
      <p className="text-sm text-[#b8b0a8] leading-relaxed flex-1">
        {role.summary}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c9a84c]">
        View role
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
