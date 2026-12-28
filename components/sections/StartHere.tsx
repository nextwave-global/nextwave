import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SITE } from "@/lib/site";

const PATHS: {
  title: string;
  body: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}[] = [
  {
    title: "Attend an event",
    body: "See what's coming up and save your spot.",
    href: "/events",
    icon: CalendarDays,
  },
  {
    title: "Read for free",
    body: "Open guides and books from the library.",
    href: "/library",
    icon: BookOpen,
  },
  {
    title: "Learn a skill",
    body: "Take a course at the NextWave Academy.",
    href: SITE.academyUrl,
    icon: GraduationCap,
    external: true,
  },
  {
    title: "Join the team",
    body: "Apply for a role and build real experience.",
    href: "/careers",
    icon: Users,
  },
];

const rowClass =
  "group flex h-full items-start gap-4 rounded-2xl p-4 sm:p-5 hover:bg-[#1a1a1a] transition-colors";

export default function StartHere() {
  return (
    <section
      aria-labelledby="start-heading"
      className="py-14 md:py-20 px-4 sm:px-6 bg-[#0d0d0d] border-t border-[#222222]"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          id="start-heading"
          className="text-2xl md:text-3xl font-bold text-white mb-6"
        >
          What would you like to do?
        </h2>
        <ul className="grid sm:grid-cols-2 gap-2 -mx-4 sm:-mx-5">
          {PATHS.map(({ title, body, href, icon: Icon, external }) => {
            const content = (
              <>
                <Icon
                  aria-hidden="true"
                  className="w-6 h-6 mt-0.5 shrink-0 text-[#c9a84c]"
                />
                <span className="flex-1">
                  <span className="block font-bold text-white group-hover:text-[#c9a84c] transition-colors">
                    {title}
                  </span>
                  <span className="block text-sm text-[#b8b0a8] mt-0.5">
                    {body}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-5 h-5 mt-0.5 shrink-0 text-[#7a7270] group-hover:text-[#c9a84c] group-hover:translate-x-1 transition"
                />
              </>
            );
            return (
              <li key={title}>
                {external ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={rowClass}
                  >
                    {content}
                  </a>
                ) : (
                  <Link href={href} className={rowClass}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
