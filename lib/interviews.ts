/** Shared by the invite form and the API so the rules never drift. */

export const INTERVIEW_LIMITS = { place: 300, message: 1000 } as const;

export interface InterviewInput {
  /** ISO time */
  interviewAt: string;
  place: string;
  message: string;
}

// Lagos is UTC+1 all year, so a form value converts without a timezone library
const LAGOS_OFFSET = "+01:00";

/**
 * Checks the form values. `date` and `time` come from date and time inputs and
 * always mean Lagos time, wherever the admin is.
 */
export function parseInterview(
  body: unknown,
  now = Date.now(),
): { input: InterviewInput } | { error: string } {
  const b = (
    typeof body === "object" && body !== null ? body : {}
  ) as Record<string, unknown>;
  const text = (key: string) => {
    const value = b[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const date = text("date");
  const time = text("time");
  const at = new Date(`${date}T${time}:00${LAGOS_OFFSET}`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !/^\d{2}:\d{2}$/.test(time) ||
    Number.isNaN(at.getTime())
  ) {
    return { error: "Choose the interview date and time." };
  }
  if (at.getTime() <= now) {
    return { error: "Choose a time that hasn't passed." };
  }

  const place = text("place");
  const message = text("message");
  if (!place) return { error: "Add the meeting link or place." };
  if (place.length > INTERVIEW_LIMITS.place) {
    return {
      error: `Keep the link or place under ${INTERVIEW_LIMITS.place} characters.`,
    };
  }
  if (message.length > INTERVIEW_LIMITS.message) {
    return {
      error: `Keep the message under ${INTERVIEW_LIMITS.message} characters.`,
    };
  }
  return { input: { interviewAt: at.toISOString(), place, message } };
}
