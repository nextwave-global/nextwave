import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />
      <section className="min-h-[70vh] flex items-center justify-center px-4 pt-28 pb-16 text-center">
        <div className="max-w-md">
          <Compass className="w-12 h-12 text-[#c9a84c] mx-auto mb-5" />
          <p className="text-[#c9a84c] text-xs font-bold uppercase tracking-[0.25em] mb-2">
            Error 404
          </p>
          <h1 className="text-4xl font-black text-white mb-3">
            Page not found
          </h1>
          <p className="text-[#b8b0a8] mb-8">
            That page doesn&apos;t exist, or the event may have been removed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all active:scale-95"
            >
              Go home
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#333333] hover:border-[#c9a84c] text-white font-semibold rounded-full text-sm transition-all"
            >
              Browse events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
