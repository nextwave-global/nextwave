import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getRole } from "@/data/careers";

export const metadata: Metadata = {
  title: "Application sent",
  robots: { index: false, follow: false },
};

export default async function ApplicationSentPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string | string[] }>;
}) {
  const { role: slug } = await searchParams;
  const role = typeof slug === "string" ? getRole(slug) : undefined;

  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />
      <section className="min-h-[70vh] flex items-center justify-center px-4 pt-28 pb-16 text-center">
        <div className="max-w-md" role="status">
          <CheckCircle className="w-12 h-12 text-[#c9a84c] mx-auto mb-5" />
          <h1 className="text-4xl font-black tracking-tight text-white mb-3">
            Application sent
          </h1>
          <p className="text-[#b8b0a8] leading-relaxed mb-8">
            Thank you for applying
            {role ? ` to be our ${role.title}` : ""}. We&apos;ve saved your
            application and we&apos;re emailing you a confirmation. If you
            can&apos;t see it, check your spam folder.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/events"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all active:scale-95"
            >
              Browse our events
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#333333] hover:border-[#c9a84c] text-white font-semibold rounded-full text-sm transition-all"
            >
              See other roles
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
