import { BookOpen, Crown, Quote, Sparkles, TrendingUp } from "lucide-react";

const PILLARS = [
  {
    title: "Learn",
    desc: "Equip students with the knowledge, skills, and mindset to thrive.",
    icon: BookOpen,
    tint: "from-blue-500/20 to-blue-600/10",
  },
  {
    title: "Earn",
    desc: "Help students monetize skills, access opportunities, and build independence.",
    icon: TrendingUp,
    tint: "from-green-500/20 to-green-600/10",
  },
  {
    title: "Lead",
    desc: "Inspire leadership, initiative, and community impact among young people.",
    icon: Crown,
    tint: "from-[#c9a84c]/20 to-[#c9a84c]/10",
  },
] as const;

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 px-4 sm:px-6 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center mb-12 md:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-[#c9a84c] text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Our story</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white">
              From a WhatsApp channel to a{" "}
              <span className="text-[#c9a84c]">movement</span>
            </h2>
            <p className="text-[#b8b0a8] mb-4 text-sm md:text-base leading-relaxed">
              NextWave Global started as a small WhatsApp channel sharing
              personal development insights to help students grow holistically.
            </p>
            <p className="text-[#b8b0a8] text-sm md:text-base leading-relaxed">
              Seeing the impact of initiatives like Scholar Reboot inspired us
              to expand into a full academy.
            </p>
          </div>

          <figure className="relative bg-[#0d0d0d] p-6 md:p-8 rounded-2xl border border-[#c9a84c]/20">
            <Quote className="w-8 h-8 text-[#c9a84c]/30 absolute -top-3 -left-3" />
            <blockquote className="font-bold text-lg md:text-xl text-white mb-3 italic">
              Inspiring a generation of students who are ready to lead.
            </blockquote>
            <figcaption className="text-[#7a7270] text-sm">
              NextWave Global Team
            </figcaption>
          </figure>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {PILLARS.map(({ title, desc, icon: Icon, tint }) => (
            <div
              key={title}
              className="group bg-[#1a1a1a] rounded-2xl p-6 md:p-8 border border-[#333333] hover:border-[#c9a84c] transition-colors"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tint} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <Icon className="w-7 h-7 text-[#c9a84c]" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 text-white">
                {title}
              </h3>
              <p className="text-[#7a7270] leading-relaxed text-sm md:text-base">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
