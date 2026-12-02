"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  TrendingUp,
  Crown,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Users,
  GraduationCap,
  Rocket,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const ACADEMY_URL =
  process.env.NEXT_PUBLIC_ACADEMY_URL ??
  "https://nextwaveglobalacademy.vercel.app/";

const PILLARS = [
  {
    title: "Learn",
    desc: "Structured courses in tech, business, and personal development.",
    icon: BookOpen,
  },
  {
    title: "Earn",
    desc: "Turn skills into income through freelancing, projects, and jobs.",
    icon: TrendingUp,
  },
  {
    title: "Lead",
    desc: "Build the presence to influence teams and communities.",
    icon: Crown,
  },
] as const;

const TRACKS = [
  {
    title: "Copywriting & Lead Generation",
    desc: "Write copy that converts and build systems that bring in qualified leads.",
    icon: PenTool,
  },
  {
    title: "Mobile Video Editing",
    desc: "Shoot, cut, and publish scroll-stopping videos entirely from your phone.",
    icon: Video,
  },
  {
    title: "Brand Designing",
    desc: "Create logos, visuals, and brand identities that stand out.",
    icon: Palette,
  },
  {
    title: "Social Media Management",
    desc: "Grow, schedule, and monetize social accounts for brands and clients.",
    icon: Share2,
  },
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
};

export default function AcademyClient() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Pillars />
      <Tracks />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden">
      <Glow />
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <StatusPill />
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-[1.05] mb-6 text-white"
        >
          NextWave <span className="text-[#c9a84c]">Academy</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-base sm:text-lg md:text-xl text-[#b8b0a8] mb-8 max-w-2xl mx-auto"
        >
          A structured path from curious to capable — Learn, Earn, and Lead.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <a
            href={ACADEMY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full transition-all hover:shadow-lg hover:shadow-[#c9a84c]/25 active:scale-95 touch-manipulation min-h-[48px]"
          >
            <GraduationCap className="w-5 h-5" />
            Enter the Academy
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#7a7270] mt-10"
        >
          <Feature icon={CheckCircle} label="Live courses" />
          <Divider />
          <Feature icon={Users} label="Global community" />
          <Divider />
          <Feature icon={GraduationCap} label="Certificates on completion" />
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- Pillars ---------- */

function Pillars() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="The Model"
          title={
            <>
              Three <span className="text-[#c9a84c]">Pillars</span>
            </>
          }
          subtitle="The same principles, now in a structured academy format."
        />
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              {...fadeUp}
              transition={{ delay: i * 0.08 }}
              className="group bg-[#0d0d0d] rounded-2xl p-6 md:p-8 border border-[#333333] hover:border-[#c9a84c] transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <p.icon className="w-7 h-7 text-[#c9a84c]" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">
                {p.title}
              </h3>
              <p className="text-[#7a7270] leading-relaxed text-sm md:text-base">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Tracks ---------- */

function Tracks() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Curriculum"
          title={
            <>
              What you&apos;ll <span className="text-[#c9a84c]">master</span>
            </>
          }
          subtitle="Four focused tracks, from curious to capable."
          icon={Sparkles}
        />
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {TRACKS.map((t, i) => (
            <motion.div
              key={t.title}
              {...fadeUp}
              transition={{ delay: i * 0.06 }}
              className="flex gap-4 bg-[#1a1a1a] border border-[#333333] rounded-xl p-5 hover:border-[#c9a84c]/50 transition-all"
            >
              <div className="w-11 h-11 rounded-lg bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center shrink-0">
                <t.icon className="w-5 h-5 text-[#c9a84c]" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">{t.title}</h4>
                <p className="text-sm text-[#7a7270]">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */

function FinalCTA() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-[#1a1a1a]">
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
          Ready when you are
        </h3>
        <p className="text-[#7a7270] mb-8 text-sm md:text-base">
          No forms. No queues. Head straight to the academy and start learning.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={ACADEMY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full transition-all touch-manipulation"
          >
            <GraduationCap className="w-5 h-5" />
            Enter the Academy
          </a>
          <Link
            href="/library"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0d0d0d] hover:bg-[#2a2a2a] text-white font-bold rounded-full border border-[#333333] hover:border-[#c9a84c] transition-all touch-manipulation"
          >
            <BookOpen className="w-5 h-5" />
            Browse the Library
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Small building blocks ---------- */

function Glow() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#c9a84c]/5 rounded-full blur-3xl" />
    </div>
  );
}

function StatusPill() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-full border border-green-500/30 mb-6"
    >
      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      <span className="text-xs font-bold uppercase tracking-widest">Live</span>
    </motion.div>
  );
}

function Feature({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <span className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-[#c9a84c]" />
      {label}
    </span>
  );
}

function Divider() {
  return <span className="w-px h-4 bg-[#333333]" />;
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  icon: Icon,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 text-[#c9a84c] text-xs font-bold uppercase tracking-widest mb-3">
        {Icon && <Icon className="w-4 h-4" />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-3">
        {title}
      </h2>
      <p className="text-[#7a7270] max-w-2xl mx-auto text-sm md:text-base">
        {subtitle}
      </p>
    </div>
  );
}
