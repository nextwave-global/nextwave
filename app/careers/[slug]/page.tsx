import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AssessmentBrief } from "@/components/careers/AssessmentBrief";
import { CAREER_ROLES, getRole, type CareerRole } from "@/data/careers";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CAREER_ROLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = getRole((await params).slug);
  if (!role) return { title: "Role not found" };
  return {
    title: role.title,
    description: role.summary,
    alternates: { canonical: `/careers/${role.slug}` },
  };
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-[#b8b0a8] text-sm md:text-base leading-relaxed"
          >
            <Check
              aria-hidden="true"
              className="w-4 h-4 mt-1 shrink-0 text-[#c9a84c]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ApplyAction({ role }: { role: CareerRole }) {
  if (!role.open) {
    return (
      <p className="text-sm text-[#b8b0a8]">
        Applications for this role are closed.{" "}
        <Link href="/careers" className="text-[#c9a84c] hover:underline">
          See other roles
        </Link>
      </p>
    );
  }
  return (
    <Link
      href={`/careers/apply?role=${role.slug}`}
      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full transition-all active:scale-95"
    >
      Apply for this role <ArrowRight className="w-4 h-4" />
    </Link>
  );
}

export default async function RolePage({ params }: Props) {
  const role = getRole((await params).slug);
  if (!role) notFound();

  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-20">
        <Link
          href="/careers"
          className="inline-flex min-h-10 items-center gap-2 text-sm text-[#b8b0a8] hover:text-[#c9a84c] transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> All roles
        </Link>

        <header className="mb-12">
          <p className="text-sm font-semibold text-[#c9a84c] mb-2">
            {role.team}
            {role.isLeadership && " · Leadership position"}
          </p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5">
            {role.title}
          </h1>
          <div className="space-y-4 text-[#b8b0a8] leading-relaxed mb-8">
            {role.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ApplyAction role={role} />
        </header>

        <div className="space-y-12">
          <ListSection title="Responsibilities" items={role.responsibilities} />
          <ListSection title="Requirements" items={role.requirements} />
          <ListSection title="What you'll gain" items={role.gains} />

          <section>
            <h2 className="text-xl font-bold text-white mb-4">
              Who you&apos;ll become
            </h2>
            <div className="space-y-4 text-lg text-white leading-relaxed">
              {role.becoming.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="bg-[#1a1a1a] border border-[#c9a84c]/30 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-white mb-1">Assessment</h2>
            <p className="text-sm text-[#b8b0a8] mb-5">
              You&apos;ll answer this in the application form, so take a moment
              to think it through.
            </p>
            <div className="border-t border-[#333333] pt-5 mb-7">
              <AssessmentBrief role={role} />
            </div>
            <ApplyAction role={role} />
          </section>
        </div>
      </article>

      <Footer />
    </main>
  );
}
