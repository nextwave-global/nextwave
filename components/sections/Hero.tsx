"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0 },
  },
};
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

const ACADEMY_URL =
  process.env.NEXT_PUBLIC_ACADEMY_URL ??
  "https://nextwaveglobalacademy.vercel.app/";

interface FeaturedEvent {
  title: string;
  date: string;
  slug: string;
}

export default function Hero({ featured }: { featured: FeaturedEvent | null }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "NextWave Global",
            url: process.env.NEXT_PUBLIC_BASE_URL,
            logo: `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/logo.png`,
            sameAs: [
              "https://www.linkedin.com/company/nextwave-g/",
              "https://www.instagram.com/next_waveglobal/",
              "https://t.me/+NdjMKKMF6rNjNjBk",
            ],
            contactPoint: {
              "@type": "ContactPoint",
              email: "nextwaveglobalinfo@gmail.com",
              contactType: "customer support",
            },
          }),
        }}
      />
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="min-h-screen flex items-center justify-center px-4 sm:px-6 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at center, #1a1a1a 0%, #0d0d0d 100%)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_30%_25%,rgba(201,168,76,0.07),transparent_55%)]" />

        <div className="max-w-5xl mx-auto text-center relative z-10 py-12">
          <motion.div variants={item} className="mb-6">
            <a
              href={ACADEMY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500/10 hover:bg-green-500/20 text-green-400 px-4 py-2 rounded-full border border-green-500/30 transition-colors group"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Academy is live. Start learning
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[1.05] mb-6"
          >
            <span className="text-white">LEARN.</span>
            <br className="sm:hidden" />
            <span className="text-[#c9a84c]">EARN.</span>
            <br className="sm:hidden" />
            <span className="text-white">LEAD.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-base sm:text-lg md:text-xl text-[#b8b0a8] mb-10 max-w-2xl mx-auto px-4"
          >
            Empowering students worldwide to thrive beyond the classroom. Our
            academy is now live.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap"
          >
            <a
              href={ACADEMY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full transition-all hover:shadow-lg hover:shadow-[#c9a84c]/25 active:scale-95 touch-manipulation min-h-[48px]"
            >
              <GraduationCap className="w-5 h-5" />
              Go to Academy
            </a>
            <Link
              href="/library"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white font-bold rounded-full transition-all border border-[#333333] hover:border-[#c9a84c] active:scale-95 touch-manipulation min-h-[48px]"
            >
              <BookOpen className="w-5 h-5 text-[#c9a84c]" />
              Visit Our Library
            </Link>
          </motion.div>
          {featured && (
            <motion.div variants={item} className="mt-6">
              <Link
                href={`/events/${featured.slug}`}
                className="inline-flex items-center gap-3 px-6 py-3 bg-transparent hover:bg-[#c9a84c]/10 text-[#c9a84c] font-semibold rounded-full border border-[#c9a84c]/40 hover:border-[#c9a84c] transition-all active:scale-95 touch-manipulation text-sm group"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="line-clamp-1">
                  {featured.title}: {featured.date}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          )}

          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-[#7a7270]"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Live Events
            </span>
            <span className="w-px h-4 bg-[#333333]" />
            <span>🎓 Free Certificates</span>
            <span className="w-px h-4 bg-[#333333]" />
            <span>🌍 Global Community</span>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
