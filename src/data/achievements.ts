export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  event: string;
  team?: string;
  project?: string;
  badge: string;
  featured: boolean;
  accent: string;
  summary: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: "ai-hackathon-2026",
    index: "01",
    title: "Third Position — AI Hackathon 2026",
    event: "AI in India – AI for India",
    team: "Team RUDRA_4",
    project: "LifeLine AI",
    badge: "3rd Place Award",
    featured: true,
    accent: "#d4af37",
    summary:
      "Recognized with Third Position for building LifeLine AI, an AI-assisted emergency detection and response coordination concept built collaboratively with Team RUDRA_4.",
  },
  {
    id: "sih-participation",
    index: "02",
    title: "Smart India Hackathon",
    event: "National Innovation Hackathon Participation",
    badge: "Participant",
    featured: false,
    accent: "#22d3ee",
    summary:
      "Collaborated in a team environment to ideate and engineer practical technology solutions targeting real-world problem statements.",
  },
  {
    id: "pccoe-hackathon",
    index: "03",
    title: "Pimpri Chinchwad College of Engineering Hackathon",
    event: "Inter-Collegiate Hackathon Participation",
    badge: "Participant",
    featured: false,
    accent: "#e84393",
    summary:
      "Built and pitched rapid functional prototypes under competitive time constraints with collaborative engineering focus.",
  },
  {
    id: "vit-mauritius-hackathon",
    index: "04",
    title: "VIT Mauritius Hackathon",
    event: "International Hackathon Participation",
    badge: "Participant",
    featured: false,
    accent: "#ff8c42",
    summary:
      "Participated in cross-border collaborative problem-solving, translating conceptual ideas into interactive software prototypes.",
  },
];

export interface LeadershipItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  highlights: string[];
}

export const leadershipData: LeadershipItem[] = [
  {
    id: "technical-event-team",
    index: "01",
    role: "Technical / Event Team Member",
    organization: "Department & Student Technical Activities",
    highlights: [
      "Coordinated with peers to plan and execute technical and departmental events.",
      "Contributed to team coordination, communication, and smooth execution of student-led activities.",
    ],
  },
];
