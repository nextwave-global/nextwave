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
  | "kenny"
  | "olamide"
  | "joan"
  | "paul"
  | "queen-abigail";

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
 * 2026 Nextwave Global records (or pass live rows from `lib/events-server.ts`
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
    title: "The moment Nextwave stopped feeling small",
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

/**
 * TODO: Personalize each honoree's `contributions`, `signatureStat`, and
 * `loveNote` with their real 2026 wins before sending out the private links.
 */
export const ADMIN_TEAM_2026: AdminHonoree[] = [
  {
    slug: "samson",
    name: "Samson",
    displayTitle: "Chief Executive Officer",
    monogram: "S",
    isRoyal: true,
    archetype: "The North Star",
    crownLabel: "Founder's Crest · 2026",
    accentHex: "#f0d98c",
    accentSoft: "rgba(240, 217, 140, 0.14)",
    glowRgba: "rgba(240, 217, 140, 0.28)",
    openingWhisper:
      "The vision started with a spark—and you refused to let it dim.",
    blushHeadline:
      "You turned a bold dream into a room people actually belong in.",
    loveNote:
      "Every big push this year carried your fingerprint. When things got loud, uncertain, or ambitious, you held the standard high and kept everyone believing the wave was worth riding. Thank you for leading with both courage and heart.",
    signatureStat: {
      value: "CEO",
      label: "Steering every wave in 2026",
    },
    contributions: [
      "TODO: Key executive decision or partnership Samson unlocked in 2026",
      "TODO: Flagship event, Academy push, or vision milestone he drove",
      "TODO: How he rallied and backed the team behind the scenes",
    ],
    superpowers: [
      "Big-Picture Clarity",
      "Fearless Momentum",
      "Heart-First Leadership",
    ],
    blushToasts: [
      "Heavy is the crown, effortless is the grace.",
      "Chief Energy Officer confirmed.",
      "The room always locks in when Samson speaks.",
    ],
  },
  {
    slug: "kenny",
    name: "Kenny",
    displayTitle: "Core Admin Team",
    monogram: "K",
    archetype: "The Quiet Powerhouse",
    crownLabel: "Impact Laureate · 2026",
    accentHex: "#7db4ff",
    accentSoft: "rgba(125, 180, 255, 0.14)",
    glowRgba: "rgba(125, 180, 255, 0.24)",
    openingWhisper:
      "Not everyone sees the scaffolding—everyone feels how solid it is.",
    blushHeadline: "You made hard things look calmly handled all year long.",
    loveNote:
      "Some people chase applause; others make sure the whole ship actually sails. Kenny, your reliability turned chaos into rhythm more times than anyone even noticed—and the team breathes easier simply knowing you're on it.",
    signatureStat: {
      value: "100%",
      label: "Dependable energy (TODO: swap stat)",
    },
    contributions: [
      "TODO: Specific ops, logistics, or event role Kenny owned in 2026",
      "TODO: Behind-the-scenes crisis saved or process improved",
      "TODO: Community or team support milestone Kenny delivered",
    ],
    superpowers: [
      "Zero-Drama Execution",
      "Unshakable Consistency",
      "Clutch Timing",
    ],
    blushToasts: [
      "Okay Kenny, stop carrying the standard so effortlessly.",
      "Certified pillar of the squad.",
      "Flowers delivered. Well deserved.",
    ],
  },
  {
    slug: "olamide",
    name: "Olamide",
    displayTitle: "Core Admin Team",
    monogram: "O",
    archetype: "The Spark Plug",
    crownLabel: "Momentum Award · 2026",
    accentHex: "#49c991",
    accentSoft: "rgba(73, 201, 145, 0.14)",
    glowRgba: "rgba(73, 201, 145, 0.24)",
    openingWhisper:
      "A plan is just text until the right energy brings it alive.",
    blushHeadline: "You brought the warmth and momentum that kept 2026 moving.",
    loveNote:
      "Whenever energy needed a lift or an idea needed someone brave enough to run with it, you were right there. Olamide, thank you for showing up bright, sharp, and relentlessly ready—Nextwave genuinely feels lighter because of you.",
    signatureStat: {
      value: "24/7",
      label: "Momentum & morale (TODO: swap stat)",
    },
    contributions: [
      "TODO: Campaign, outreach, or engagement win Olamide spearheaded",
      "TODO: Specific event moment or coordination win from 2026",
      "TODO: Standout initiative that elevated the Nextwave brand",
    ],
    superpowers: ["Infectious Energy", "Fast Follow-Through", "People Magnet"],
    blushToasts: [
      "Literally impossible not to smile on this slide.",
      "Olamide turned effort into pure art this year.",
      "Standing ovation in the group chat.",
    ],
  },
  {
    slug: "joan",
    name: "Joan",
    displayTitle: "Core Admin Team",
    monogram: "J",
    archetype: "The Heart & Polish",
    crownLabel: "Excellence Seal · 2026",
    accentHex: "#f0a0b8",
    accentSoft: "rgba(240, 160, 184, 0.14)",
    glowRgba: "rgba(240, 160, 184, 0.24)",
    openingWhisper:
      "People forget slides—they never forget how cared for they felt.",
    blushHeadline:
      "You gave Nextwave the softness, care, and sharp taste it needed.",
    loveNote:
      "The tiny details nobody remembers to check? You caught them. The people who needed to feel seen? You made sure they did. Joan, thank you for pouring real thought and excellence into everything that carries your name.",
    signatureStat: {
      value: "10/10",
      label: "Care & craftsmanship (TODO: swap stat)",
    },
    contributions: [
      "TODO: Content, design, comms, or student care win Joan led in 2026",
      "TODO: Specific event detail or attendee experience she elevated",
      "TODO: The moment her touch transformed a good project into a great one",
    ],
    superpowers: ["Detail Obsession", "Warm Presence", "High Taste"],
    blushToasts: [
      "Effortlessly iconic, zero notes.",
      "The detail queen strikes again.",
      "Okay, pause and smile—we mean every word.",
    ],
  },
  {
    slug: "paul",
    name: "Paul",
    displayTitle: "Core Admin Team",
    monogram: "P",
    archetype: "The Backbone",
    crownLabel: "Builder's Honor · 2026",
    accentHex: "#f0b059",
    accentSoft: "rgba(240, 176, 89, 0.14)",
    glowRgba: "rgba(240, 176, 89, 0.24)",
    openingWhisper:
      "Strong foundations don't ask for spotlights—they just hold everything up.",
    blushHeadline: "When it was time to actually build, you never flinched.",
    loveNote:
      "Big seasons expose who talks and who ships. Paul, thank you for being someone the entire team could lean on—calm under pressure, generous with your strength, and committed to finishing strong every single time.",
    signatureStat: {
      value: "LOCKED",
      label: "All year in 2026 (TODO: swap stat)",
    },
    contributions: [
      "TODO: Technical, operational, or coordination win Paul delivered",
      "TODO: Problem he solved before it ever reached the audience",
      "TODO: Key project or event deliverable he owned end-to-end",
    ],
    superpowers: ["Steady Under Fire", "Problem Solver", "All-In Loyalty"],
    blushToasts: [
      "Built different. Confirmed.",
      "Silent MVP energy right here.",
      "Salute to a real one.",
    ],
  },
  {
    slug: "queen-abigail",
    name: "Queen Abigail",
    displayTitle: "Core Admin Team",
    monogram: "QA",
    isRoyal: true,
    archetype: "The Reign & Grace",
    crownLabel: "Royal Crest · 2026",
    accentHex: "#c3a3ff",
    accentSoft: "rgba(195, 163, 255, 0.14)",
    glowRgba: "rgba(195, 163, 255, 0.26)",
    openingWhisper:
      "Royalty isn't just a title—it's the standard you bring into every space.",
    blushHeadline: "You turned poise, brilliance, and warmth into a signature.",
    loveNote:
      "Every time you stepped in, the room rose a level. Queen Abigail, thank you for carrying elegance and dedication side by side—guiding, showing up with grace, and reminding all of us what excellence looks like up close.",
    signatureStat: {
      value: "ROYAL",
      label: "Presence all season (TODO: swap stat)",
    },
    contributions: [
      "TODO: Leadership, moderation, or community milestone she led in 2026",
      "TODO: Key event or initiative she represented and elevated",
      "TODO: How her poise and care shaped the Nextwave culture",
    ],
    superpowers: [
      "Unmatched Poise",
      "Gracious Authority",
      "Elevated Standards",
    ],
    blushToasts: [
      "All rise—the crown fits cleanly.",
      "Grace, brilliance, and unmatched energy.",
      "Truly royalty inside and out.",
    ],
  },
];

export function findAdminBySlug(slug: string | null): AdminHonoree | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  return (
    ADMIN_TEAM_2026.find(
      (a) => a.slug === normalized || a.name.toLowerCase() === normalized,
    ) ?? null
  );
}
