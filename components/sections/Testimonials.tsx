import { ChevronDown, MessageSquareQuote } from "lucide-react";
import { StarRating } from "@/components/ui/StarRating";
import {
  TestimonialForm,
  type EventOption,
} from "@/components/ui/TestimonialForm";
import type { PublicTestimonial } from "@/types/db";

export default function Testimonials({
  testimonials,
  events,
}: {
  testimonials: PublicTestimonial[];
  events: EventOption[];
}) {
  return (
    <section
      id="testimonials"
      className="py-12 md:py-24 px-4 sm:px-6 bg-[#0d0d0d]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 text-[#c9a84c] text-xs font-bold uppercase tracking-widest bg-[#c9a84c]/10 px-4 py-2 rounded-full mb-4 border border-[#c9a84c]/20">
            <MessageSquareQuote size={14} />
            <span>Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-3 text-white">
            Hear from the <span className="text-[#c9a84c]">community</span>
          </h2>
          <p className="text-[#7a7270] max-w-2xl mx-auto text-sm md:text-base">
            Real words from students who have learned, earned and led with us.
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className={`flex flex-col bg-[#1a1a1a] rounded-2xl p-6 border ${
                  t.isFeatured ? "border-[#c9a84c]/50" : "border-[#333333]"
                }`}
              >
                <StarRating rating={t.rating} />
                <blockquote className="text-[#b8b0a8] text-sm leading-relaxed mt-3 mb-5 flex-1 whitespace-pre-line">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3 pt-4 border-t border-[#333333]">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#c9a84c]/15 text-[#c9a84c] font-bold flex items-center justify-center shrink-0"
                  >
                    {t.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-white text-sm font-semibold truncate">
                      {t.name}
                    </span>
                    {(t.role || t.eventTitle) && (
                      <span className="block text-[11px] text-[#7a7270] truncate">
                        {[t.role, t.eventTitle].filter(Boolean).join(" · ")}
                      </span>
                    )}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-[#7a7270] mb-14">
            No testimonials yet. Be the first to share yours below.
          </p>
        )}

        <details className="group max-w-2xl mx-auto bg-[#1a1a1a] border border-[#333333] rounded-2xl open:border-[#c9a84c]/40">
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none p-5 md:p-6 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block text-lg md:text-xl font-bold text-white">
                Share your experience
              </span>
              <span className="block text-sm text-[#7a7270] mt-0.5">
                Been to one of our events? Tell us what it meant to you.
              </span>
            </span>
            <ChevronDown className="w-5 h-5 text-[#c9a84c] shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-6 md:px-8 md:pb-8">
            <TestimonialForm events={events} />
          </div>
        </details>
      </div>
    </section>
  );
}
