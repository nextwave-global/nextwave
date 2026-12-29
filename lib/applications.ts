import { getRole } from "@/data/careers";

/** Shared by the application form and the API so the rules never drift. */

export const LEVELS = [
  "100 level",
  "200 level",
  "300 level",
  "400 level",
  "500 level",
  "600 level",
  "Postgraduate",
  "Graduate",
  "Other",
] as const;

export const AVAILABILITY = [
  "Less than 5 hours a week",
  "5 to 10 hours a week",
  "10 to 15 hours a week",
  "More than 15 hours a week",
] as const;

export const LIMITS = {
  short: 120,
  motivation: { min: 50, max: 1500 },
  assessment: { min: 100, max: 8000 },
  experience: 1500,
  portfolio: 600,
} as const;

export interface ApplicationInput {
  roleSlug: string;
  fullName: string;
  email: string;
  phone: string;
  university: string;
  course: string;
  level: string;
  experience: string;
  motivation: string;
  assessment: string;
  portfolio: string;
  availability: string;
}

export type ApplicationErrors = Partial<Record<keyof ApplicationInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

/** Trims everything and ignores unknown fields. */
export function parseApplication(body: unknown): ApplicationInput {
  const b = (
    typeof body === "object" && body !== null ? body : {}
  ) as Record<string, unknown>;
  return {
    roleSlug: text(b.roleSlug),
    fullName: text(b.fullName),
    email: text(b.email).toLowerCase(),
    phone: text(b.phone),
    university: text(b.university),
    course: text(b.course),
    level: text(b.level),
    experience: text(b.experience),
    motivation: text(b.motivation),
    assessment: text(b.assessment),
    portfolio: text(b.portfolio),
    availability: text(b.availability),
  };
}

/** Returns one message per invalid field; an empty object means it's valid. */
export function validateApplication(a: ApplicationInput): ApplicationErrors {
  const errors: ApplicationErrors = {};

  if (!getRole(a.roleSlug)?.open) {
    errors.roleSlug = "Choose a role that is open for applications.";
  }
  if (a.fullName.length < 2) errors.fullName = "Enter your full name.";
  if (!EMAIL_RE.test(a.email)) errors.email = "Enter a valid email address.";

  const digits = a.phone.replace(/\D/g, "").length;
  if (digits < 7 || digits > 15) {
    errors.phone = "Enter a valid phone or WhatsApp number.";
  }
  if (a.university.length < 2) errors.university = "Enter your university.";
  if (a.course.length < 2) errors.course = "Enter your course of study.";

  for (const field of [
    "fullName",
    "email",
    "phone",
    "university",
    "course",
  ] as const) {
    if (a[field].length > LIMITS.short) {
      errors[field] = `Keep this under ${LIMITS.short} characters.`;
    }
  }

  if (!LEVELS.some((level) => level === a.level)) {
    errors.level = "Choose your current level.";
  }
  if (!AVAILABILITY.some((option) => option === a.availability)) {
    errors.availability = "Choose your weekly availability.";
  }

  for (const field of ["motivation", "assessment"] as const) {
    const { min, max } = LIMITS[field];
    if (a[field].length < min) {
      errors[field] = `Write at least ${min} characters.`;
    } else if (a[field].length > max) {
      errors[field] = `Keep this under ${max} characters.`;
    }
  }
  for (const field of ["experience", "portfolio"] as const) {
    if (a[field].length > LIMITS[field]) {
      errors[field] = `Keep this under ${LIMITS[field]} characters.`;
    }
  }

  return errors;
}
