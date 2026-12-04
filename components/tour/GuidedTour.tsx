"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { TourStep } from "@/lib/tours";

const PAD = 8;
const RETRY_MS = 150;
const MAX_RETRIES = 20;

function findTarget(target?: string): HTMLElement | null {
  return target
    ? document.querySelector<HTMLElement>(`[data-tour="${target}"]`)
    : null;
}

export function GuidedTour({
  steps,
  onClose,
}: {
  steps: TourStep[];
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const step = steps[index];
  const isLast = index === steps.length - 1;

  // Keyboard: Esc closes, arrows move
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") {
        setIndex((i) => Math.min(steps.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, steps.length]);

  useEffect(() => {
    nextRef.current?.focus();
  }, [index]);

  // Locate the target, scroll it into view and keep the spotlight on it
  useEffect(() => {
    let frame = 0;
    let interval = 0;

    const measure = () => {
      frame = 0;
      const el = findTarget(step.target);
      setRect(el ? el.getBoundingClientRect() : null);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const el = findTarget(step.target);
    if (el) {
      el.scrollIntoView({ block: "center", behavior: "auto" });
      schedule();
    } else if (step.target) {
      // The target may still be loading: retry briefly, then fall back
      schedule();
      let tries = 0;
      interval = window.setInterval(() => {
        const found = findTarget(step.target);
        tries += 1;
        if (found || tries >= MAX_RETRIES) {
          window.clearInterval(interval);
          found?.scrollIntoView({ block: "center", behavior: "auto" });
          schedule();
        }
      }, RETRY_MS);
    } else {
      schedule();
    }

    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, {
      passive: true,
      capture: true,
    });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearInterval(interval);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, { capture: true });
    };
  }, [step]);

  // Keep the card out of the way of the highlighted element
  const cardAtTop = rect
    ? rect.top + rect.height / 2 > window.innerHeight * 0.55
    : false;

  return (
    <>
      {/* Blocks clicks on the page while the tour is open */}
      <div className="fixed inset-0 z-[90]" aria-hidden="true" />

      {rect ? (
        <div
          aria-hidden="true"
          className="fixed z-[95] rounded-xl border-2 border-[#c9a84c] pointer-events-none transition-all duration-200 shadow-[0_0_0_9999px_rgba(0,0,0,0.78)]"
          style={{
            top: rect.top - PAD,
            left: rect.left - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[95] bg-black/80 pointer-events-none"
        />
      )}

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        className={`fixed z-[110] left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-md bg-[#1a1a1a] border border-[#c9a84c]/40 rounded-2xl p-5 shadow-2xl ${
          rect ? (cardAtTop ? "top-4" : "bottom-4") : "top-1/2 -translate-y-1/2"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="tour-title" className="text-base font-bold text-white">
            {step.title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close guide"
            className="p-1 -mr-1 -mt-1 text-[#7a7270] hover:text-white transition"
          >
            <X size={16} />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#b8b0a8] leading-relaxed whitespace-pre-line">
          {step.body}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div
            className="flex items-center gap-1.5"
            role="img"
            aria-label={`Step ${index + 1} of ${steps.length}`}
          >
            {steps.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-[#c9a84c]" : "w-1.5 bg-[#333333]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {!isLast && (
              <button
                onClick={onClose}
                className="px-3 py-2 text-xs font-semibold text-[#7a7270] hover:text-white transition"
              >
                Skip
              </button>
            )}
            {index > 0 && (
              <button
                onClick={() => setIndex((i) => i - 1)}
                className="px-4 py-2 text-xs font-semibold text-[#b8b0a8] border border-[#333333] hover:border-[#c9a84c] rounded-lg transition"
              >
                Back
              </button>
            )}
            <button
              ref={nextRef}
              onClick={() => (isLast ? onClose() : setIndex((i) => i + 1))}
              className="px-4 py-2 text-xs font-bold bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] rounded-lg transition"
            >
              {isLast ? "Done" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
