export interface UnwrappedEvent {
  id: string;
  title: string;
  month: string; // e.g. "March"
  category: "Learn" | "Earn" | "Lead";
  format: string; // e.g. "Live Webinar", "Workshop", "Summit"
  highlight: string;
  attendees?: number;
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
  | "olamide";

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

/**
 * TODO: Replace the 6 sample event entries and numbers below with your exact
 * 2026 NextWave Global records (or pass live rows from `lib/events-server.ts`
 * into `<PublicUnwrappedClient data={...} />`).
 */
export const PUBLIC_UNWRAPPED_2026: PublicUnwrappedData = {
  year: 2026,
  tagline: "Six rooms. Countless breakthroughs.",
  heroSubline:
    "Twelve months of turning ambition into real momentum—with students showing up from everywhere to learn, earn, and lead.",
  eventsHosted: 6,
  registrationsLabel: "Growing global community",
  communityHighlights: [
    {
      label: "Free Library",
      value: "Always Open",
      note: "Resources curated to stay practical beyond the classroom.",
    },
    {
      label: "Skills Academy",
      value: "LIVE",
      note: "Turning curiosity into hands-on career leverage.",
    },
    {
      label: "Certificates",
      value: "Free",
      note: "Every milestone earned, recognized without paywalls.",
    },
  ],
  peakMoment: {
    month: "2026 Highlight",
    title: "The moment NextWave stopped feeling small",
    caption:
      "TODO: Swap this with your single loudest event, turnout record, or Academy launch milestone of 2026.",
  },
  pillarSplit: [
    {
      pillar: "Learn",
      percent: 42,
      accent: "#f0d98c",
      description: "Live sessions, guides, and practical skill-building.",
    },
    {
      pillar: "Earn",
      percent: 28,
      accent: "#c9a84c",
      description: "Career clarity, readiness, and real opportunities.",
    },
    {
      pillar: "Lead",
      percent: 30,
      accent: "#40a878",
      description: "Ownership, mentorship, and showing up for others.",
    },
  ],
  events: [
    {
      id: "ev-1",
      title: "Event 01 — Replace with real 2026 title",
      month: "Q1",
      category: "Learn",
      format: "Live Session",
      highlight:
        "TODO: Add one crisp line about what made this session special.",
    },
    {
      id: "ev-2",
      title: "Event 02 — Replace with real 2026 title",
      month: "Q1",
      category: "Lead",
      format: "Workshop",
      highlight: "TODO: Highlight a standout speaker, moment, or student win.",
    },
    {
      id: "ev-3",
      title: "Event 03 — Replace with real 2026 title",
      month: "Q2",
      category: "Earn",
      format: "Career Lab",
      highlight: "TODO: Add key takeaway or turnout number.",
    },
    {
      id: "ev-4",
      title: "Event 04 — Replace with real 2026 title",
      month: "Q3",
      category: "Learn",
      format: "Masterclass",
      highlight: "TODO: Note the energy in the chat or feedback.",
    },
    {
      id: "ev-5",
      title: "Event 05 — Replace with real 2026 title",
      month: "Q3",
      category: "Lead",
      format: "Community Townhall",
      highlight: "TODO: Share the milestone announced here.",
    },
    {
      id: "ev-6",
      title: "Event 06 — Replace with real 2026 title",
      month: "Q4",
      category: "Earn",
      format: "Year-End Special",
      highlight: "TODO: Cap off the 6-event run of 2026.",
    },
  ],
  closingMessage:
    "If you registered, asked a question in the chat, invited a friend, or shared a certificate—you were the pulse of 2026.",
  nextYearTeaser: "2027 is already warming up. Bigger rooms. Deeper impact.",
};

export const ADMIN_TEAM_2026: AdminHonoree[] = [
  {
    slug: "samson",
    name: "Akinwole Samson",
    displayTitle: "Chief Executive Officer",
    monogram: "AS",
    isRoyal: true,
    archetype: "The Brain Behind It",
    crownLabel: "CEO & Visionary · 2026",
    accentHex: "#f0d98c",
    accentSoft: "rgba(240, 217, 140, 0.14)",
    glowRgba: "rgba(240, 217, 140, 0.28)",
    openingWhisper:
      "Every wave starts with a dedicated heart and a clear mind behind it.",
    blushHeadline:
      "You are the brain behind NextWave—and the heart holding it together.",
    loveNote:
      "Dedicated, loving, and relentlessly committed to the mission—Akinwole Samson is the CEO and brain behind NextWave Global. Through every plan, push, and milestone, your leadership and care set the tone for the entire team.",
    signatureStat: {
      value: "CEO",
      label: "Brain & heart behind NextWave",
    },
    contributions: [
      "Guides the vision and direction as the brain behind NextWave Global",
      "Leads with genuine dedication and care for both the team and students",
      "Keeps the mission steady and worth building toward all year",
    ],
    superpowers: ["Visionary Mind", "Dedicated Leadership", "Loving Heart"],
    blushToasts: [
      "Heavy is the crown, effortless is the care.",
      "CEO energy with real heart behind it.",
      "The wave exists because you kept steering it.",
    ],
  },
  {
    slug: "paul",
    name: "Adewole Paul",
    displayTitle: "Head of Community",
    monogram: "AP",
    archetype: "The Community Voice",
    crownLabel: "Head of Community · 2026",
    accentHex: "#49c991",
    accentSoft: "rgba(73, 201, 145, 0.14)",
    glowRgba: "rgba(73, 201, 145, 0.24)",
    openingWhisper: "The timeline never goes quiet when Paul is on duty.",
    blushHeadline:
      "You kept the channel active, connected, and growing post after post.",
    loveNote:
      "Responsible for driving community engagement, keeping members connected and consistently growing our channel followers. His efforts have helped strengthen our community and keep the NextWave spirit alive.",
    signatureStat: {
      value: "LIVE",
      label: "Keeping the community connected",
    },
    contributions: [
      "Drives daily community engagement and keeps members connected",
      "Shows up consistently with post after post to maintain momentum",
      "Grows channel followers and keeps the NextWave spirit alive",
    ],
    superpowers: ["Consistent Posting", "Community Glue", "Channel Growth"],
    blushToasts: [
      "Paul probably already has the next post drafted.",
      "Keeping the NextWave spirit loud all year.",
      "Certified backbone of the community feed.",
    ],
  },
  {
    slug: "kenny",
    name: "Agbaje Kehinde",
    displayTitle: "Head of Administration",
    monogram: "AK",
    archetype: "The Coordinator",
    crownLabel: "Head of Administration · 2026",
    accentHex: "#7db4ff",
    accentSoft: "rgba(125, 180, 255, 0.14)",
    glowRgba: "rgba(125, 180, 255, 0.24)",
    openingWhisper:
      "Nobody misses a meeting when Kenny has your DM on speed dial.",
    blushHeadline:
      "You kept the team organised, accountable, and politely reminded in their DMs.",
    loveNote:
      "The person helping to keep the administrative team organised and accountable. From keeping fellow admins in check to consistently reaching out and following up, he has played an important role in maintaining internal coordination.",
    signatureStat: {
      value: "DMs",
      label: "Meeting notices sent (ask George)",
    },
    contributions: [
      "Sets meetings and keeps the administrative team organised and accountable",
      "Consistently reaches out and disturbs DMs with meeting notices until everyone replies",
      "Maintains internal coordination (and reliably tests George Goodluck's patience 😅)",
    ],
    superpowers: [
      "Accountability Engine",
      "Relentless Follow-Up",
      "DM Reminder Specialist",
    ],
    blushToasts: [
      "Checking DMs just in case Kenny scheduled another meeting.",
      "Official trigger of George Goodluck's deep sigh.",
      "The team stays coordinated because of you.",
    ],
  },
  {
    slug: "queen-abigail",
    name: "Queen Abigail",
    displayTitle: "Head of Events",
    monogram: "QA",
    isRoyal: true,
    archetype: "The Anchor",
    crownLabel: "Head of Events · 2026",
    accentHex: "#c3a3ff",
    accentSoft: "rgba(195, 163, 255, 0.14)",
    glowRgba: "rgba(195, 163, 255, 0.26)",
    openingWhisper:
      "Every room needs someone who decides the moment, calls the speakers, and holds the mic.",
    blushHeadline:
      "You decided what went live, brought the speakers in, and anchored the rooms.",
    loveNote:
      "From planning and hosting to moderating events, she has helped bring NextWave programmes to life. Her contribution has been instrumental in creating spaces where students can learn, connect and grow.",
    signatureStat: {
      value: "HOST",
      label: "Anchor of NextWave events",
    },
    contributions: [
      "Decides which events to run and shapes programmes for students",
      "Reaches out directly to speakers to bring strong voices into every session",
      "Plans, hosts, moderates, and anchors NextWave events end to end",
    ],
    superpowers: [
      "Speaker Outreach",
      "Programme Vision",
      "Natural Event Anchor",
    ],
    blushToasts: [
      "All rise—the anchor has the floor.",
      "Turning event ideas into rooms worth showing up for.",
      "Grace, presence, and complete command of the stage.",
    ],
  },
  {
    slug: "george",
    name: "Fabunmi George",
    displayTitle: "Technical Head",
    monogram: "FG",
    archetype: "The Architect",
    crownLabel: "Technical Head · 2026",
    accentHex: "#f0b059",
    accentSoft: "rgba(240, 176, 89, 0.14)",
    glowRgba: "rgba(240, 176, 89, 0.24)",
    openingWhisper:
      "Not a social guy, zero small talk, hates meetings—and still builds the entire foundation anyway.",
    blushHeadline:
      "You built the entire site and infrastructure—and still showed up to the meetings you dreaded.",
    loveNote:
      "The mind behind the technical side of NextWave. He built and manages our website, helping establish and maintain our digital presence as we continue to grow.",
    signatureStat: {
      value: "TECH",
      label: "Site, infra & reluctant meetings",
    },
    contributions: [
      "Built the entire NextWave website and core technical infrastructure",
      "Manages and maintains the platform powering NextWave's digital presence",
      "Hates attending meetings with a passion—still attends either way after Kenny's DMs",
    ],
    superpowers: [
      "Ships The Whole Stack",
      "Zero-Small-Talk Focus",
      "Attends Meetings Anyway",
    ],
    blushToasts: [
      "Totally not fun to be with, yet somehow indispensable.",
      "Kenny just sent another meeting notice—deep breath.",
      "The site runs because George shipped.",
    ],
  },
  {
    slug: "olamide",
    name: "Olamide",
    displayTitle: "Core Admin Team",
    monogram: "O",
    archetype: "The Helping Hand",
    crownLabel: "Community Support · 2026",
    accentHex: "#f0a0b8",
    accentSoft: "rgba(240, 160, 184, 0.14)",
    glowRgba: "rgba(240, 160, 184, 0.24)",
    openingWhisper:
      "Sometimes the biggest lift comes from stepping in quietly with the right word.",
    blushHeadline:
      "Always a helping hand—and ready with steady advice for the community.",
    loveNote:
      "Whenever the team needs an extra pair of hands or the community needs perspective, Olamide shows up. Thank you for lending dependable support and sharing thoughtful advice directly with members all year long.",
    signatureStat: {
      value: "GUIDE",
      label: "Advice & helping hands",
    },
    contributions: [
      "Steps in as a reliable helping hand whenever the team or community needs support",
      "Offers grounded, practical advice directly to community members",
      "Brings calm, steady backing that makes NextWave feel welcoming",
    ],
    superpowers: ["Helping Hand", "Thoughtful Advice", "Steady Support"],
    blushToasts: [
      "Ask Olamide—calm advice is on standby.",
      "Every community needs someone this generous.",
      "Quietly making things lighter for everyone.",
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
  "fabunmi george": "george",
  "george goodluck": "george",
  fabunmi: "george",
  olamide: "olamide",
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
