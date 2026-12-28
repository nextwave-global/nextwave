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
  {
    slug: "head-of-publicity",
    title: "Head of Publicity",
    team: "Publicity",
    open: true,
    isLeadership: true,
    summary: "Lead the publicity team and keep our message consistent on every platform.",
    about: [
      "The Head of Publicity oversees NextWave Global's communication and publicity activities, ensuring that our initiatives, programs and stories reach the right audience. This person leads the publicity team and ensures consistency in how NextWave communicates its vision across platforms.",
    ],
    responsibilities: [
      "Develop publicity strategies for NextWave initiatives and campaigns.",
      "Coordinate and supervise the social media managers.",
      "Plan publicity timelines and delegate responsibilities.",
      "Ensure consistent messaging across all platforms.",
      "Monitor publicity performance and identify areas for improvement.",
      "Collaborate with other teams to promote initiatives effectively.",
    ],
    requirements: [
      "Strong communication and organizational skills.",
      "Ability to lead and coordinate a team.",
      "Understanding of digital marketing and publicity.",
      "Strategic thinking and problem-solving ability.",
      "Ability to work with deadlines and take initiative.",
      "Previous leadership or publicity experience is an advantage.",
    ],
    gains: [
      "Leadership and team management experience.",
      "Campaign planning and execution experience.",
      "Strategic communication skills.",
      "Experience coordinating a brand's communication operations.",
      "Opportunity to build a strong leadership portfolio.",
    ],
    becoming: [
      "A strategic communications leader capable of building teams, developing campaigns, managing brand perception and turning organizational visions into messages that move people.",
    ],
    assessment: {
      scenario: [
        "NextWave Global is preparing to launch a new initiative across three university campuses. You are responsible for leading the publicity team.",
        "How would you develop and coordinate a publicity strategy that creates awareness, attracts the right audience and ensures all social media platforms communicate a consistent message?",
        "Explain how you would delegate responsibilities, monitor performance and handle a team member who consistently misses deadlines.",
      ],
    },
  },
];

export function getRole(slug: string): CareerRole | undefined {
  return CAREER_ROLES.find((role) => role.slug === slug);
}
