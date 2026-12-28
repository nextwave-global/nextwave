/** How admins score an application. Shared by the review screen and the API. */
export const SCORE_CRITERIA = [
  { key: "assessment", label: "Assessment response" },
  { key: "experience", label: "Experience and skills" },
  { key: "motivation", label: "Motivation and fit" },
] as const;

export type ScoreKey = (typeof SCORE_CRITERIA)[number]["key"];
export type Scores = Record<ScoreKey, number | null>;

export const MAX_SCORE = 10;
export const MAX_TOTAL = MAX_SCORE * SCORE_CRITERIA.length;
export const MAX_NOTE = 1000;

export function isValidScore(value: unknown): value is number | null {
  return (
    value === null ||
    (typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= MAX_SCORE)
  );
}

/** Null until every criterion is scored, so partial totals never mislead. */
export function totalScore(scores: Scores): number | null {
  let total = 0;
  for (const { key } of SCORE_CRITERIA) {
    const score = scores[key];
    if (score === null) return null;
    total += score;
  }
  return total;
}
