"use client";

import { Loader2, Sparkles } from "lucide-react";
import {
  MAX_SCORE,
  MAX_TOTAL,
  SCORE_CRITERIA,
  totalScore,
  type AutoScore,
} from "@/lib/scoring";

export function AutoScorePanel({
  autoScore,
  scoring,
  onScore,
  onUse,
}: {
  autoScore: AutoScore | null;
  scoring: boolean;
  onScore: () => void;
  onUse: (scores: AutoScore["scores"]) => void;
}) {
  return (
    <div className="space-y-3 border-b border-[#333333] pb-4">
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="text-sm font-bold text-white">Automatic score</h4>
        {autoScore && (
          <p className="text-sm text-[#b8b0a8]">
            <strong className="text-lg text-[#c9a84c]">
              {totalScore(autoScore.scores)}
            </strong>{" "}
            / {MAX_TOTAL}
          </p>
        )}
      </div>

      {autoScore ? (
        <>
          <p className="text-sm text-[#d0c8c0] leading-relaxed">
            {autoScore.summary}
          </p>
          <dl className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
            {SCORE_CRITERIA.map(({ key, label }) => (
              <div key={key} className="flex gap-1.5">
                <dt className="text-[#b8b0a8]">{label}</dt>
                <dd className="font-semibold text-white">
                  {autoScore.scores[key]} / {MAX_SCORE}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-[#b8b0a8]">
            AI can get this wrong. Read the answers before you decide.
          </p>
        </>
      ) : (
        <p className="text-xs text-[#b8b0a8]">
          This application hasn&apos;t been scored automatically yet.
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {autoScore && (
          <button
            onClick={() => onUse(autoScore.scores)}
            className="px-3 py-2 text-xs font-semibold text-[#c9a84c] border border-[#c9a84c]/40 hover:bg-[#c9a84c]/10 rounded-lg transition"
          >
            Copy to your score
          </button>
        )}
        <button
          onClick={onScore}
          disabled={scoring}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#b8b0a8] border border-[#333333] hover:border-[#c9a84c] rounded-lg transition disabled:opacity-50"
        >
          {scoring ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Sparkles size={14} />
          )}
          {scoring
            ? "Scoring..."
            : autoScore
              ? "Score again"
              : "Score automatically"}
        </button>
      </div>
    </div>
  );
}
