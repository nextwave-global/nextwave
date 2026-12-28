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
  {
    slug: "project-manager",
    title: "Project Manager",
    team: "Operations",
    open: true,
    summary: "Turn ideas into well-run initiatives, even when resources are limited.",
    about: [
      "The Project Manager is responsible for turning NextWave Global's ideas into actionable initiatives while ensuring that projects are properly planned, coordinated and executed.",
      "This person must be resourceful and strategic, capable of finding alternative ways to achieve organizational goals when resources are limited. They will work closely with the CEO to identify challenges, develop practical solutions and ensure that initiatives do not stall because of financial or operational constraints.",
    ],
    responsibilities: [
      "Develop project plans, timelines and execution strategies.",
      "Coordinate the planning and implementation of NextWave initiatives.",
      "Monitor project progress and ensure team members fulfil their responsibilities.",
      "Identify potential challenges and develop practical solutions.",
      "Explore cost-effective alternatives when project funding is unavailable.",
      "Identify opportunities for partnerships, collaborations, sponsorships and in-kind support.",
      "Recommend ways to reduce operational costs without compromising quality.",
      "Monitor resource allocation and ensure available resources are used effectively.",
      "Provide regular project updates and reports to leadership.",
    ],
    requirements: [
      "Strong organizational and project management skills.",
      "Strategic thinking and problem-solving abilities.",
      "Resourcefulness and ability to work with limited resources.",
      "Ability to identify opportunities and develop practical solutions.",
      "Good communication and team coordination skills.",
      "Initiative, accountability and attention to detail.",
      "Ability to make decisions based on available resources.",
    ],
    gains: [
      "Practical project and operations management experience.",
      "Strategic thinking and resource management skills.",
      "Experience coordinating teams and organizational initiatives.",
      "Exposure to partnership development and resource mobilization.",
      "Experience solving real organizational challenges.",
      "Opportunity to work closely with organizational leadership.",
    ],
    becoming: [
      "A resourceful project leader who knows how to turn ideas into reality, manage limited resources, solve operational challenges and make things happen even when the odds are not favourable.",
      "Someone who understands that the absence of funding should inspire better strategy, not automatically bring progress to a halt.",
    ],
    assessment: {
      scenario: [
        "NextWave Global wants to organize a student development initiative across three university campuses. However, the organization currently has limited funds and cannot afford all the expenses associated with executing the initiative.",
        "You have been appointed Project Manager.",
        "How would you approach this situation to ensure the initiative can still happen without placing unnecessary financial pressure on the organization?",
      ],
      points: [
        "How you would identify which expenses are essential and which can be eliminated.",
        "How you would explore alternative resources, partnerships and collaborations.",
        "How you would organize the team and distribute responsibilities.",
        "What creative strategies you would introduce to achieve the initiative's objectives with limited funding.",
      ],
    },
  },
  {
    slug: "x-social-media-manager",
    title: "X Social Media Manager",
    team: "Publicity",
    open: true,
    summary: "Run our X account, start conversations and grow an engaged audience.",
    about: [
      "The X Social Media Manager is responsible for managing NextWave Global's presence on X, creating conversations around student development, opportunities, innovation and other relevant topics while growing an engaged audience.",
    ],
    responsibilities: [
      "Develop and publish engaging tweets.",
      "Create content calendars and maintain posting consistency.",
      "Participate in relevant conversations and trending discussions.",
      "Engage with followers, communities and relevant accounts.",
      "Promote NextWave programs and initiatives.",
      "Monitor engagement and identify content opportunities.",
    ],
    requirements: [
      "Excellent writing and communication skills.",
      "Understanding of how X works.",
      "Creativity and ability to develop engaging content.",
      "Awareness of relevant conversations and trends.",
      "Consistency and willingness to experiment.",
      "Previous experience managing an X account is an advantage.",
    ],
    gains: [
      "Social media management experience.",
      "Stronger copywriting and communication skills.",
      "Understanding of audience psychology and online conversations.",
      "Experience growing and managing a brand account.",
      "A portfolio of real-world social media campaigns.",
    ],
    becoming: [
      "A digital communicator who knows how to capture attention, start meaningful conversations, build an audience and make a brand relevant in the digital space.",
    ],
    assessment: {
      scenario: [
        "NextWave Global wants to build a stronger presence on X and become a recognizable voice in conversations around student development, innovation and opportunities.",
        "Develop five tweet ideas for NextWave Global that could attract students, encourage conversations and grow our audience.",
        "Explain the thinking behind your content ideas and how you would encourage engagement.",
      ],
    },
  },
  {
    slug: "instagram-social-media-manager",
    title: "Instagram Social Media Manager",
    team: "Publicity",
    open: true,
    summary: "Tell our story visually through posts, reels and stories.",
    about: [
      "The Instagram Social Media Manager manages NextWave Global's Instagram presence through visual storytelling, strategic content creation and audience engagement. The goal is to make our initiatives discoverable, relatable and engaging.",
    ],
    responsibilities: [
      "Develop and execute Instagram content strategies.",
      "Create content calendars for posts, reels and stories.",
      "Collaborate with the graphics and video teams.",
      "Manage audience engagement and interactions.",
      "Promote NextWave initiatives and activities.",
      "Monitor account performance and growth.",
    ],
    requirements: [
      "Understanding of Instagram and its content formats.",
      "Creativity and visual storytelling ability.",
      "Good communication and writing skills.",
      "Understanding of content trends and audience engagement.",
      "Ability to plan and maintain consistency.",
      "Experience managing an Instagram account is an advantage.",
    ],
    gains: [
      "Practical Instagram management experience.",
      "Content strategy and storytelling skills.",
      "Understanding of brand positioning and audience growth.",
      "Experience coordinating creative campaigns.",
      "A portfolio demonstrating your social media management abilities.",
    ],
    becoming: [
      "A social media strategist capable of transforming an ordinary brand page into an engaging digital community that attracts attention, builds trust and communicates value.",
    ],
    assessment: {
      scenario: [
        "NextWave Global wants its Instagram page to become a platform where students discover opportunities, connect with our initiatives and understand the impact we are creating.",
        "Develop a one-week Instagram content plan containing at least four content ideas.",
        "Explain the formats you would use (Reels, carousels, stories, etc.), the messages you want to communicate and how you would encourage audience interaction.",
      ],
    },
  },
  {
    slug: "community-manager",
    title: "Community Manager",
    team: "Community",
    open: true,
    summary: "Help members feel connected, informed and motivated to take part.",
    about: [
      "The Community Manager is responsible for building, managing and nurturing the NextWave Global community. This person ensures that members feel connected, informed, involved and motivated to participate in our initiatives.",
    ],
    responsibilities: [
      "Manage NextWave Global's community platforms.",
      "Welcome and onboard new members.",
      "Encourage meaningful conversations and participation.",
      "Communicate important updates and opportunities.",
      "Organize engagement activities and community initiatives.",
      "Gather feedback and understand members' needs.",
      "Maintain a healthy and welcoming community environment.",
    ],
    requirements: [
      "Strong interpersonal and communication skills.",
      "Good organizational and people-management abilities.",
      "Patience, emotional intelligence and problem-solving skills.",
      "Ability to encourage participation and build relationships.",
      "Proactiveness and consistency.",
      "Previous community management experience is an advantage.",
    ],
    gains: [
      "Community-building and management experience.",
      "People management and leadership skills.",
      "Conflict resolution and problem-solving abilities.",
      "Experience managing a growing student network.",
      "Opportunities to build meaningful relationships.",
    ],
    becoming: [
      "A community builder capable of bringing people together, nurturing relationships, creating belonging and turning a group of individuals into a thriving community.",
    ],
    assessment: {
      scenario: [
        "NextWave Global has a community of 400 students, but only a small percentage actively participate in discussions and programs.",
        "You have been appointed Community Manager.",
        "What would you do during your first 30 days to increase participation, create a stronger sense of belonging and make members see genuine value in remaining part of the community?",
        "Give us at least three practical initiatives you would implement.",
      ],
    },
  },
  {
    slug: "event-moderator",
    title: "Event Moderator",
    team: "Events & Experience",
    open: true,
    summary: "Host our events, guide the conversation and keep audiences involved.",
    about: [
      "The Event Moderator facilitates NextWave Global's online and physical events, ensuring smooth conversations, active audience participation and memorable learning experiences.",
    ],
    responsibilities: [
      "Moderate online and physical events.",
      "Introduce speakers and facilitate discussions.",
      "Engage participants and manage audience interactions.",
      "Maintain event flow and timing.",
      "Prepare questions and discussion points.",
      "Handle unexpected situations professionally.",
      "Collaborate with the event team before and during programs.",
    ],
    requirements: [
      "Strong verbal communication and public speaking skills.",
      "Confidence in addressing an audience.",
      "Good listening and interpersonal skills.",
      "Ability to think quickly and adapt.",
      "Time management and organizational skills.",
      "Professionalism and willingness to prepare.",
    ],
    gains: [
      "Public speaking and presentation experience.",
      "Event facilitation and coordination skills.",
      "Confidence engaging diverse audiences.",
      "Experience interacting with professionals and speakers.",
      "Improved communication and leadership abilities.",
    ],
    becoming: [
      "A confident communicator capable of commanding a room, facilitating meaningful conversations and creating experiences that audiences remember.",
    ],
    assessment: {
      scenario: [
        "You are moderating a NextWave Global virtual event with an invited speaker.",
        "Midway through the event, the speaker begins giving lengthy answers, audience engagement drops and the event starts running behind schedule.",
        "How would you handle the situation professionally without making the speaker uncomfortable or losing the audience's attention?",
        "Explain the steps you would take.",
      ],
    },
  },
  {
    slug: "video-editor",
    title: "Video Editor",
    team: "Creative",
    open: true,
    summary: "Turn raw footage into videos that show what NextWave is about.",
    about: [
      "The Video Editor is responsible for transforming raw footage, ideas and stories into engaging video content that communicates NextWave Global's activities, initiatives and impact.",
    ],
    responsibilities: [
      "Edit promotional and social media videos.",
      "Produce event highlights and recap videos.",
      "Create engaging short-form video content.",
      "Incorporate appropriate music, transitions, captions and effects.",
      "Collaborate with the publicity and creative teams.",
      "Ensure video content aligns with NextWave's brand identity.",
      "Deliver quality content within agreed timelines.",
    ],
    requirements: [
      "Proficiency in video editing tools such as CapCut, Premiere Pro or DaVinci Resolve.",
      "Understanding of video storytelling and pacing.",
      "Creativity and attention to detail.",
      "Ability to work with raw footage and creative briefs.",
      "Willingness to learn and improve.",
      "Previous editing experience or samples of work are an advantage.",
    ],
    gains: [
      "Practical video production experience.",
      "Storytelling and editing skills.",
      "Opportunity to build a creative portfolio.",
      "Experience producing content for an established initiative.",
      "Collaboration experience with a creative and communications team.",
    ],
    becoming: [
      "A visual storyteller capable of turning ordinary footage into compelling stories that capture attention, communicate emotion and make people connect with a brand.",
    ],
    assessment: {
      scenario: [
        "NextWave Global has footage from a recent student event. The footage includes speakers, audience reactions, learning sessions and interactions among participants.",
        "You have been asked to turn the footage into a 60-second promotional video that makes people who missed the event wish they had attended.",
        "Explain how you would structure the video, the opening hook you would use, the editing style, music direction and closing message.",
      ],
      note: "You may also submit a previous editing sample.",
    },
  },
];

export function getRole(slug: string): CareerRole | undefined {
  return CAREER_ROLES.find((role) => role.slug === slug);
}
