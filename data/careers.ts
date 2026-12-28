export interface CareerRole {
  /** Used in the URL and saved with each application. Don't change it later. */
  slug: string;
  title: string;
  team: string;
  /** Set to false to stop taking applications; the page stays up. */
  open: boolean;
  isLeadership?: boolean;
  /** One line for cards and search results */
  summary: string;
  about: string[];
  responsibilities: string[];
  requirements: string[];
  gains: string[];
  becoming: string[];
  assessment: {
    scenario: string[];
    /** Specific points the answer should cover */
    points?: string[];
    note?: string;
  };
}

export const CAREER_ROLES: CareerRole[] = [
];

export function getRole(slug: string): CareerRole | undefined {
  return CAREER_ROLES.find((role) => role.slug === slug);
}
