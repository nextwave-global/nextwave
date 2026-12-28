/**
 * Keeps an unfinished application on the applicant's own device, so a refresh
 * or a closed tab doesn't lose a long assessment answer.
 */

const KEY = "nw_application_draft";

export interface ApplicationDraft {
  fields: Record<string, string>;
  /** Assessment answers by role, so switching roles never mixes them up */
  answers: Record<string, string>;
}

function stringRecord(value: unknown): Record<string, string> {
  if (typeof value !== "object" || value === null) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    ),
  );
}

export function loadDraft(): ApplicationDraft {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return {
      fields: stringRecord(saved?.fields),
      answers: stringRecord(saved?.answers),
    };
  } catch {
    return { fields: {}, answers: {} };
  }
}

export function saveDraft(draft: ApplicationDraft): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Private browsing or full storage: the form still works without a draft
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
