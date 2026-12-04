export type ArtworkVariant =
  | "crystalline-archive"
  | "biosphere-flux"
  | "neural-prism"
  | "beacon-pulse";

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  achievement?: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  contribution: string;
  artworkVariant: ArtworkVariant;
  accentPrimary: string;
  accentSecondary: string;
  /** Configurable repository URL (set via env or directly here when ready) */
  githubUrl: string;
  /** Configurable live deployment URL (set via env or directly here when ready) */
  liveUrl: string;
  /** Optional array of local screenshot/demo paths inside /public/projects/ */
  media: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const projectsData: ProjectItem[] = [
  {
    id: "research-repository",
    number: "01",
    slug: "research-repository",
    title: "Research Repository",
    category: "Full-Stack Web Application",
    description:
      "A centralized platform for organizing departmental research papers, projects, publications and academic resources.",
    highlights: [
      "Structured resource organization",
      "Role-based functionality",
      "Improved content accessibility",
    ],
    problem:
      "Departmental research papers, student projects, and academic publications are often scattered across disconnected folders and personal drives, making discovery and reuse difficult for students and faculty.",
    solution:
      "Designed and engineered a unified full-stack repository that categorizes academic artifacts under a clear taxonomy with role-based permissions for submission, review, and retrieval.",
    features: [
      "Structured categorization for research papers, projects, and publications",
      "Role-based functionality separating contributor, reviewer, and reader workflows",
      "Streamlined search and filtering to improve academic content accessibility",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL"],
    contribution:
      "Led the full-stack architecture, data modeling for academic records, role-based access workflows, and responsive interface design.",
    artworkVariant: "crystalline-archive",
    accentPrimary: "#22d3ee",
    accentSecondary: "#7c5cff",
    githubUrl: process.env.NEXT_PUBLIC_PROJECT_RESEARCH_GITHUB ?? "",
    liveUrl: process.env.NEXT_PUBLIC_PROJECT_RESEARCH_LIVE ?? "",
    media: [],
  },
  {
    id: "ecoverse",
    number: "02",
    slug: "ecoverse",
    title: "EcoVerse",
    category: "AI for Climate Change",
    description:
      "An interactive web platform focused on climate awareness and actionable environmental solutions.",
    highlights: [
      "Interactive climate awareness experience",
      "AI-driven concepts",
      "Accessible environmental information",
    ],
    problem:
      "Climate data and sustainability guidance are frequently locked inside dense scientific reports, creating a barrier between awareness and everyday environmental action.",
    solution:
      "Built an interactive web experience that pairs clear environmental storytelling with AI-driven concepts so users can explore climate impacts and practical steps intuitively.",
    features: [
      "Interactive climate awareness modules designed for clarity and engagement",
      "AI-driven concepts connecting environmental indicators with actionable guidance",
      "Accessible information hierarchy tailored for broad public understanding",
    ],
    technologies: ["JavaScript", "React.js", "HTML", "CSS", "AI / ML Concepts"],
    contribution:
      "Designed the interactive frontend experience, structured the climate knowledge pathways, and integrated AI-oriented conceptual workflows.",
    artworkVariant: "biosphere-flux",
    accentPrimary: "#00e5ff",
    accentSecondary: "#ff8c42",
    githubUrl: process.env.NEXT_PUBLIC_PROJECT_ECOVERSE_GITHUB ?? "",
    liveUrl: process.env.NEXT_PUBLIC_PROJECT_ECOVERSE_LIVE ?? "",
    media: [],
  },
  {
    id: "video-note-extractor",
    number: "03",
    slug: "video-note-extractor",
    title: "Video Note Extractor",
    category: "AI + Full-Stack Development",
    description:
      "An AI-powered application that converts YouTube videos and uploaded audio/video files into structured learning materials.",
    highlights: [
      "Automatic notes and timelines",
      "Tasks and mind maps",
      "Quizzes and flashcards",
      "RAG-powered chat",
      "Clickable timestamp citations",
    ],
    problem:
      "Long-form educational videos and recorded lectures contain dense knowledge that is slow to review, index, and turn into active study materials.",
    solution:
      "Created an end-to-end AI and full-stack application that ingests YouTube links or uploaded audio/video media and synthesizes multi-format study outputs grounded in exact timestamps.",
    features: [
      "Automated structured notes and chronological topic timelines",
      "Actionable task extraction and conceptual mind maps",
      "Auto-generated quizzes and flashcards for active recall",
      "RAG-powered conversational Q&A grounded in transcript context",
      "Clickable timestamp citations linking answers directly to video moments",
    ],
    technologies: ["Python", "Next.js", "React.js", "Node.js", "RAG / AI"],
    contribution:
      "Architected the ingestion-to-synthesis pipeline, structured note/mind-map/quiz views, and timestamp-linked RAG chat interface.",
    artworkVariant: "neural-prism",
    accentPrimary: "#e84393",
    accentSecondary: "#22d3ee",
    githubUrl: process.env.NEXT_PUBLIC_PROJECT_VIDEO_GITHUB ?? "",
    liveUrl: process.env.NEXT_PUBLIC_PROJECT_VIDEO_LIVE ?? "",
    media: [],
  },
  {
    id: "lifeline-ai",
    number: "04",
    slug: "lifeline-ai",
    title: "LifeLine AI",
    category: "AI-Powered Emergency Detection and Response Coordination",
    description:
      "An AI-assisted emergency detection and response coordination concept connecting emergency identification with response orchestration.",
    highlights: [
      "Citizen-facing workflow",
      "Emergency-authority coordination",
      "AI-assisted emergency identification",
    ],
    achievement:
      "Third Position at AI Hackathon 2026 – AI in India, AI for India, with Team RUDRA_4",
    problem:
      "During critical emergencies, fragmented reporting channels and delayed triage slow down coordination between citizens in distress and responding authorities.",
    solution:
      "Conceptualized and prototyped an AI-assisted emergency detection and orchestration system bridging rapid citizen reporting with structured emergency-authority response workflows.",
    features: [
      "Streamlined citizen-facing emergency reporting and intake workflow",
      "AI-assisted emergency identification to surface critical context rapidly",
      "Coordinated handoff and visibility for emergency response authorities",
    ],
    technologies: ["Python", "Next.js", "React.js", "AI / ML", "Full-Stack"],
    contribution:
      "Collaborated within Team RUDRA_4 to design the citizen-to-authority orchestration flow, AI-assisted detection concept, and rapid hackathon prototype.",
    artworkVariant: "beacon-pulse",
    accentPrimary: "#ff6b6b",
    accentSecondary: "#d4af37",
    githubUrl: process.env.NEXT_PUBLIC_PROJECT_LIFELINE_GITHUB ?? "",
    liveUrl: process.env.NEXT_PUBLIC_PROJECT_LIFELINE_LIVE ?? "",
    media: [],
  },
];
