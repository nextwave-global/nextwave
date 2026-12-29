"use client";

import { useState } from "react";
import { AutoScorePanel } from "@/components/admin/AutoScorePanel";
import {
  MAX_NOTE,
  MAX_SCORE,
  MAX_TOTAL,
  SCORE_CRITERIA,
  totalScore,
  type Scores,
} from "@/lib/scoring";
import type { AdminApplication } from "@/types/admin";

const POINTS = Array.from({ length: MAX_SCORE + 1 }, (_, n) => n);

export function ScorePanel({
  application,
  busy,
  scoring,
  onSave,
  onAutoScore,
}: {
  application: AdminApplication;
  busy: boolean;
  scoring: boolean;
  onSave: (scores: Scores, reviewNote: string) => void;
  onAutoScore: () => void;
}) {
  const savedNote = application.reviewNote ?? "";
  const [scores, setScores] = useState<Scores>(application.scores);
  const [note, setNote] = useState(savedNote);

  const total = totalScore(scores);
  const changed =
    note.trim() !== savedNote ||
    SCORE_CRITERIA.some(({ key }) => scores[key] !== application.scores[key]);

  return (
    <section
      aria-label={`Score for ${application.fullName}`}
      className="bg-[#0d0d0d] border border-[#333333] rounded-xl p-4 space-y-4"
    >
      <AutoScorePanel
        autoScore={application.autoScore}
        scoring={scoring}
        onScore={onAutoScore}
        onUse={setScores}
      />

      <div className="flex items-baseline justify-between gap-3">
        <h4 className="text-sm font-bold text-white">Your score</h4>
        <p className="text-sm text-[#b8b0a8]">
          {total === null ? (
            "Score all three to get a total"
          ) : (
            <>
              <strong className="text-lg text-[#c9a84c]">{total}</strong> /{" "}
              {MAX_TOTAL}
            </>
          )}
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        {SCORE_CRITERIA.map(({ key, label }) => (
          <label key={key} className="block text-xs text-[#b8b0a8]">
            {label}
            <select
              value={scores[key] ?? ""}
              onChange={(e) =>
                setScores((prev) => ({
                  ...prev,
                  [key]: e.target.value === "" ? null : Number(e.target.value),
                }))
              }
              className="mt-1 w-full px-3 py-2 bg-[#1a1a1a] border border-[#333333] rounded-lg text-sm text-white"
            >
              <option value="">Not scored</option>
              {POINTS.map((n) => (
                <option key={n} value={n}>
                  {n} / {MAX_SCORE}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <label className="block text-xs text-[#b8b0a8]">
        Private note (only admins see this)
        <textarea
          rows={2}
          maxLength={MAX_NOTE}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="mt-1 w-full px-3 py-2 bg-[#1a1a1a] border border-[#333333] rounded-lg text-sm text-white"
        />
      </label>

      <button
        onClick={() => onSave(scores, note.trim())}
        disabled={busy || !changed}
        className="px-4 py-2 text-xs font-bold bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] rounded-lg transition disabled:opacity-40"
      >
        {busy ? "Saving..." : changed ? "Save score" : "Saved"}
      </button>
    </section>
  );
}
