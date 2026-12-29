import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { RoleCard } from "@/components/careers/RoleCard";
import { CAREER_ROLES } from "@/data/careers";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join the team",
  description:
    "Open roles at NextWave Global. Pick a role, answer one short assessment and apply online.",
  alternates: { canonical: "/careers" },
};

const STEPS = [
  {
    title: "Pick a role",
    body: "Read what the role involves and what you'll gain from it.",
  },
  {
    title: "Answer the assessment",
    body: "Each role has one practical scenario. Show us how you think.",
  },
  {
    title: "Send your application",
    body: "We confirm by email that we've received it, then our team reviews it.",
  },
];

export default function CareersPage() {
  // Open roles first, otherwise keep the order from the data file
  const roles = [...CAREER_ROLES].sort(
    (a, b) => Number(b.open) - Number(a.open),
  );

  return (
    <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-20">
        <header className="max-w-2xl mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            Join the <span className="text-[#c9a84c]">team</span>
          </h1>
          <p className="text-[#b8b0a8] leading-relaxed">
            Help us empower students, and build real experience while you do it.
            Choose the role that fits you to see the details and apply.
          </p>
        </header>

        <section aria-labelledby="roles-heading" className="mb-16">
          <h2 id="roles-heading" className="text-2xl font-bold text-white mb-6">
            Roles
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {roles.map((role) => (
              <RoleCard key={role.slug} role={role} />
            ))}
          </div>
        </section>

        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="text-2xl font-bold text-white mb-6">
            How to apply
          </h2>
          <ol className="grid md:grid-cols-3 gap-6 md:gap-8">
            {STEPS.map(({ title, body }, i) => (
              <li key={title} className="border-t border-[#333333] pt-4">
                <h3 className="font-bold text-white">
                  <span className="text-[#c9a84c]">{i + 1}.</span> {title}
                </h3>
                <p className="mt-1 text-sm text-[#b8b0a8] leading-relaxed">
                  {body}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-[#b8b0a8]">
            Have a question first? Email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-[#c9a84c] hover:underline break-all"
            >
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </div>

      <Footer />
    </main>
  );
}
