import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { getRole } from "@/data/careers";

export const metadata: Metadata = {
  title: "Apply to join the team",
  description: "Apply for a role at NextWave Global.",
  alternates: { canonical: "/careers/apply" },
};

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string | string[] }>;
}) {
  const { role: slug } = await searchParams;
  const role = typeof slug === "string" ? getRole(slug) : undefined;

  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-20">
        <Link
          href={role ? `/careers/${role.slug}` : "/careers"}
          className="inline-flex min-h-10 items-center gap-2 text-sm text-[#b8b0a8] hover:text-[#c9a84c] transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          {role ? "Back to the role" : "All roles"}
        </Link>
        <h1 className="text-4xl font-black tracking-tight text-white mb-3">
          Apply to join the team
        </h1>
        <p className="text-[#b8b0a8] mb-10">
          Three short sections. Everything is required unless it says optional.
        </p>

        <ApplicationForm
          key={role?.slug ?? ""}
          initialRole={role?.open ? role.slug : ""}
        />
      </div>

      <Footer />
    </main>
  );
}
