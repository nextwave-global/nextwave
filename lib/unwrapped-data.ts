export interface UnwrappedEvent {
  id: string;
  title: string;
  month: string;
  category: "Learn" | "Earn" | "Lead";
  format?: string;
  highlight: string;
  attendees?: number;
}

export interface UnwrappedBuild {
  id: "academy" | "library";
  label: string;
  title: string;
  status: string;
  note: string;
}

export interface UnwrappedMilestone {
  label: string;
  value: string;
  note: string;
}

export interface PublicUnwrappedData {
  year: number;
  tagline: string;
  heroSubline: string;
  eventsHosted: number;
  registrationsLabel: string;
  communityHighlights: UnwrappedMilestone[];
  builds: UnwrappedBuild[];
  peakMoment: {
    month: string;
    title: string;
    caption: string;
  };
  pillarSplit: Array<{
    pillar: "Learn" | "Earn" | "Lead";
    percent: number;
    accent: string;
    description: string;
  }>;
  events: UnwrappedEvent[];
  closingMessage: string;
  nextYearTeaser: string;
}

export type AdminSlug =
  | "samson"
  | "paul"
  | "kenny"
  | "queen-abigail"
  | "george"
  | "olamide"
  | "joan";

export interface AdminHonoree {
  slug: AdminSlug;
  name: string;
  displayTitle: string;
  monogram: string;
  isRoyal?: boolean;
  archetype: string;
  crownLabel: string;
  accentHex: string;
  accentSoft: string;
  glowRgba: string;
  openingWhisper: string;
  blushHeadline: string;
  loveNote: string;
  signatureStat: {
    value: string;
    label: string;
  };
  contributions: string[];
  superpowers: string[];
  blushToasts: string[];
}

export const PUBLIC_UNWRAPPED_2026: PublicUnwrappedData = {
  year: 2026,
  tagline: "Four events. Academy and Library built. One solid year.",
  heroSubline:
    "From January to December, we hosted four events, built the NextWave Academy, built the digital Library, and kept students learning, earning, and leading together.",
  eventsHosted: 4,
  registrationsLabel: "Growing global community",
  communityHighlights: [
    {
      label: "Academy Built",
      value: "LIVE",
      note: "NextWave Academy built to help students learn practical, hands-on skills.",
    },
    {
      label: "Library Built",
      value: "Open",
      note: "A free digital library built to keep useful resources easy to reach beyond the classroom.",
    },
    {
      label: "Certificates",
      value: "Free",
      note: "Milestones recognized without paywalls.",
    },
  ],
  builds: [
    {
      id: "academy",
      label: "Academy Built",
      title: "NextWave Academy",
      status: "Built in 2026",
      note: "Our own learning platform built this year for structured courses and real, practical skills.",
    },
    {
      id: "library",
      label: "Library Built",
      title: "NextWave Library",
      status: "Built in 2026",
      note: "A dedicated digital library built this year so students can find curated resources anytime for free.",
    },
  ],
  peakMoment: {
    month: "January to December 2026",
    title: "Four sessions and two major builds",
    caption:
      "A full year of showing up - from Starting Tech with Limited Resources in March to Survive and Thrive in December, while building both the NextWave Academy and the digital Library along the way.",
  },
  pillarSplit: [
    {
      pillar: "Learn",
      percent: 50,
      accent: "#f0d98c",
      description: "Starting Tech with Limited Resources and Build with Break.",
    },
    {
      pillar: "Lead",
      percent: 25,
      accent: "#40a878",
      description: "Leadership in Action.",
    },
    {
      pillar: "Earn",
      percent: 25,
      accent: "#c9a84c",
      description: "Survive and Thrive.",
    },
  ],
  events: [
    {
      id: "starting-tech-limited-resources",
      title: "Starting Tech with Limited Resources",
      month: "March 25",
      category: "Learn",
      highlight:
        "Our first event of 2026, kicking off the year on March 25 for students getting started in tech.",
    },
    {
      id: "leadership-in-action",
      title: "Leadership in Action",
      month: "July 18",
      category: "Lead",
      highlight:
        "Our second event of the year, held on July 18, centered on stepping up and leading by example.",
    },
    {
      id: "build-with-break",
      title: "Build with Break",
      month: "September 18",
      category: "Learn",
      highlight:
        "Our third gathering of 2026, bringing the community back together on September 18.",
    },
    {
      id: "survive-and-thrive",
      title: "Survive and Thrive",
      month: "December 18",
      category: "Earn",
      highlight:
        "Our final event of the year, closing out the 2026 run on December 18.",
    },
  ],
  closingMessage:
    "If you registered, joined a session, explored the Academy or Library, invited a friend, or shared a resource, thank you for being part of 2026.",
  nextYearTeaser: "That's all for now, see you next year.",
};

export const ADMIN_TEAM_2026: AdminHonoree[] = [
  {
    slug: "samson",
    name: "Akinwole Samson",
    displayTitle: "Chief Executive Officer",
    monogram: "AS",
    isRoyal: true,
    archetype: "The Brain Behind It",
    crownLabel: "CEO & Visionary, 2026",
    accentHex: "#f0d98c",
    accentSoft: "rgba(240, 217, 140, 0.14)",
    glowRgba: "rgba(240, 217, 140, 0.28)",
    openingWhisper:
      "Every project starts with someone dedicated enough to keep it going.",
    blushHeadline:
      "You are the brain behind NextWave, and you lead it with real heart.",
    loveNote:
      "Dedicated, loving, and fully invested in the mission. Akinwole Samson is the CEO and the brain behind NextWave Global. Through every plan and milestone this year, his leadership and care set the tone for the entire team.",
    signatureStat: {
      value: "CEO",
      label: "Brain and heart behind NextWave",
    },
    contributions: [
      "Drives the vision and direction as the brain behind NextWave Global",
      "Leads with dedication and genuine care for both the team and students",
      "Keeps the mission focused and moving forward all year",
    ],
    superpowers: ["Visionary Mind", "Dedicated Leadership", "Loving Heart"],
    blushToasts: [
      "Leading with heart is harder than it looks. Respect.",
      "CEO energy with genuine care behind it.",
      "NextWave kept moving because you stayed committed.",
    ],
  },
  {
    slug: "paul",
    name: "Adewole Paul",
    displayTitle: "Head of Community",
    monogram: "AP",
    archetype: "The Community Voice",
    crownLabel: "Head of Community, 2026",
    accentHex: "#49c991",
    accentSoft: "rgba(73, 201, 145, 0.14)",
    glowRgba: "rgba(73, 201, 145, 0.24)",
    openingWhisper: "The feed never stays quiet for long when Paul is around.",
    blushHeadline:
      "You kept the community active, connected, and growing post after post.",
    loveNote:
      "Responsible for driving community engagement, keeping members connected and consistently growing our channel followers. His efforts have helped strengthen our community and keep the NextWave spirit alive.",
    signatureStat: {
      value: "LIVE",
      label: "Keeping members connected",
    },
    contributions: [
      "Drives community engagement and keeps members connected",
      "Shows up consistently with post after post to keep the feed moving",
      "Grows channel followers and keeps the NextWave spirit alive",
    ],
    superpowers: ["Consistent Posting", "Community Glue", "Channel Growth"],
    blushToasts: [
      "Paul probably has the next post ready already.",
      "Keeping the NextWave spirit alive all year.",
      "The community feels active because you keep showing up.",
    ],
  },
  {
    slug: "kenny",
    name: "Agbaje Kehinde",
    displayTitle: "Head of Administration",
    monogram: "AK",
    archetype: "The Coordinator",
    crownLabel: "Head of Administration, 2026",
    accentHex: "#7db4ff",
    accentSoft: "rgba(125, 180, 255, 0.14)",
    glowRgba: "rgba(125, 180, 255, 0.24)",
    openingWhisper:
      "Nobody forgets a meeting when Kenny is already in your DMs.",
    blushHeadline:
      "You kept the team organised, accountable, and very well reminded.",
    loveNote:
      "The person helping to keep the administrative team organised and accountable. From keeping fellow admins in check to consistently reaching out and following up, he has played an important role in maintaining internal coordination.",
    signatureStat: {
      value: "DMs",
      label: "Meeting notices sent (ask George)",
    },
    contributions: [
      "Sets meetings and keeps the administrative team organised and accountable",
      "Reaches out and follows up in everyone's DMs until people actually respond",
      "Keeps internal coordination tight (and tests George Goodluck's patience 😅)",
    ],
    superpowers: [
      "Accountability Engine",
      "Relentless Follow-Up",
      "DM Reminder Specialist",
    ],
    blushToasts: [
      "Checking DMs just in case Kenny dropped another meeting notice.",
      "Official source of George Goodluck's deepest sigh.",
      "Internal coordination stays solid because of you.",
    ],
  },
  {
    slug: "queen-abigail",
    name: "Queen Abigail",
    displayTitle: "Head of Events",
    monogram: "QA",
    isRoyal: true,
    archetype: "The Anchor",
    crownLabel: "Head of Events, 2026",
    accentHex: "#c3a3ff",
    accentSoft: "rgba(195, 163, 255, 0.14)",
    glowRgba: "rgba(195, 163, 255, 0.26)",
    openingWhisper:
      "Every good event needs someone who picks the idea, invites the speakers, and anchors the room.",
    blushHeadline:
      "You decided what events ran, reached out to speakers, and anchored every session.",
    loveNote:
      "From planning and hosting to moderating events, she has helped bring NextWave programmes to life. Her contribution has been instrumental in creating spaces where students can learn, connect and grow.",
    signatureStat: {
      value: "HOST",
      label: "Anchor of NextWave events",
    },
    contributions: [
      "Decides the events to run and shapes programmes for students",
      "Reaches out directly to speakers to bring strong voices onto the lineup",
      "Plans, hosts, moderates, and anchors NextWave events",
    ],
    superpowers: [
      "Speaker Outreach",
      "Programme Vision",
      "Natural Event Anchor",
    ],
    blushToasts: [
      "Turning event ideas into real sessions students show up for.",
      "Speakers reply faster when Abigail is in charge.",
      "Calm, composed, and natural on the mic.",
    ],
  },
  {
    slug: "george",
    name: "George Goodluck",
    displayTitle: "Technical Head",
    monogram: "GG",
    archetype: "The Architect",
    crownLabel: "Technical Head, 2026",
    accentHex: "#f0b059",
    accentSoft: "rgba(240, 176, 89, 0.14)",
    glowRgba: "rgba(240, 176, 89, 0.24)",
    openingWhisper:
      "Not a social guy, hates meetings, and still builds everything that keeps the lights on.",
    blushHeadline:
      "You built the whole site and infrastructure, and still attended the meetings anyway.",
    loveNote:
      "The mind behind the technical side of NextWave. He built and manages our website, helping establish and maintain our digital presence as we continue to grow.",
    signatureStat: {
      value: "TECH",
      label: "Site, infra, and reluctant meetings",
    },
    contributions: [
      "Built the entire NextWave website and core technical infrastructure",
      "Manages and maintains the platform powering NextWave's digital presence",
      "Hates attending meetings, yet still attends either way after Kenny's DMs",
    ],
    superpowers: [
      "Ships The Whole Stack",
      "Focused Builder",
      "Attends Meetings Anyway",
    ],
    blushToasts: [
      "Totally not fun to be with, yet somehow carrying the tech stack.",
      "Another meeting notice from Kenny. Deep breath, George.",
      "The site stays online because you put in the work.",
    ],
  },
  {
    slug: "olamide",
    name: "Olamide",
    displayTitle: "Core Admin Team",
    monogram: "O",
    archetype: "The Helping Hand",
    crownLabel: "Community Support, 2026",
    accentHex: "#f0a0b8",
    accentSoft: "rgba(240, 160, 184, 0.14)",
    glowRgba: "rgba(240, 160, 184, 0.24)",
    openingWhisper:
      "Sometimes the biggest help is showing up quietly with good advice.",
    blushHeadline:
      "Always a helping hand, with honest advice for the community.",
    loveNote:
      "Whenever the team needs an extra hand or the community needs direction, Olamide steps in. Thank you for lending steady support and sharing helpful advice directly with members throughout the year.",
    signatureStat: {
      value: "HELP",
      label: "Support and community advice",
    },
    contributions: [
      "Steps in as a reliable helping hand when the team or community needs support",
      "Gives practical, thoughtful advice directly to community members",
      "Adds steady backing that helps NextWave feel welcoming",
    ],
    superpowers: ["Helping Hand", "Thoughtful Advice", "Steady Support"],
    blushToasts: [
      "Always ready to lend a hand when it matters.",
      "Good advice goes a long way in a growing community.",
      "Quietly making things smoother for everyone.",
    ],
  },
  {
    slug: "joan",
    name: "Adeyemo Joan",
    displayTitle: "Core Admin Team",
    monogram: "AJ",
    archetype: "The Resilience",
    crownLabel: "Community Champion, 2026",
    accentHex: "#5eead4",
    accentSoft: "rgba(94, 234, 212, 0.14)",
    glowRgba: "rgba(94, 234, 212, 0.24)",
    openingWhisper:
      "Showing up when it is easy is nice. Showing up through the challenges is what people remember.",
    blushHeadline:
      "A huge helping hand in the community - especially the fitness walk.",
    loveNote:
      "Adeyemo Joan brought real heart and grit to NextWave Global this year. Whether lending a hand in the community or stepping up for the fitness walk, she still managed to show up despite the challenges.",
    signatureStat: {
      value: "WALK",
      label: "Showed up for the fitness walk",
    },
    contributions: [
      "Lent a huge helping hand across the community throughout 2026",
      "Played a standout role in supporting the fitness walk",
      "Still managed to show up and contribute despite the challenges",
    ],
    superpowers: ["Fitness Walk Hero", "Huge Helping Hand", "Quiet Resilience"],
    blushToasts: [
      "Still showed up despite the challenges. Respect.",
      "The fitness walk wouldn't have been the same without you.",
      "Huge helping hand energy all year long.",
    ],
  },
];

const ADMIN_ALIASES: Record<string, AdminSlug> = {
  samson: "samson",
  "akinwole samson": "samson",
  akinwole: "samson",
  paul: "paul",
  "adewole paul": "paul",
  adewole: "paul",
  kenny: "kenny",
  kehinde: "kenny",
  "agbaje kehinde": "kenny",
  agbaje: "kenny",
  "queen-abigail": "queen-abigail",
  "queen abigail": "queen-abigail",
  abigail: "queen-abigail",
  george: "george",
  "george goodluck": "george",
  olamide: "olamide",
  joan: "joan",
  "adeyemo joan": "joan",
  adeyemo: "joan",
};

export function findAdminBySlug(slug: string | null): AdminHonoree | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  const mappedSlug = ADMIN_ALIASES[normalized];
  if (mappedSlug) {
    return ADMIN_TEAM_2026.find((a) => a.slug === mappedSlug) ?? null;
  }
  return (
    ADMIN_TEAM_2026.find(
      (a) => a.slug === normalized || a.name.toLowerCase() === normalized,
    ) ?? null
  );
}
