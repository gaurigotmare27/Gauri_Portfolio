export interface ExperienceEntry {
  id: string;
  index: string;
  kind: "Internship" | "Certification";
  organization: string;
  title: string;
  focus: string;
  accent: string;
  /** Optional configurable verification URL */
  credentialUrl?: string;
}

export const internshipsData: ExperienceEntry[] = [
  {
    id: "eduskills-android",
    index: "01",
    kind: "Internship",
    organization: "EduSkills",
    title: "Google for Android Developer Virtual Internship",
    focus: "Mobile architecture, Android fundamentals, and application engineering workflows.",
    accent: "#22d3ee",
  },
  {
    id: "eduskills-mern",
    index: "02",
    kind: "Internship",
    organization: "EduSkills",
    title: "MERN Full Stack Development Virtual Internship",
    focus: "End-to-end web application development across MongoDB, Express, React, and Node.js.",
    accent: "#e84393",
  },
];

export const certificationsData: ExperienceEntry[] = [
  {
    id: "infosys-ml",
    index: "01",
    kind: "Certification",
    organization: "Infosys Springboard",
    title: "Explore Machine Learning Using Python",
    focus: "Applied ML concepts, model workflows, and Python-based experimentation.",
    accent: "#7c5cff",
  },
  {
    id: "walmart-swe",
    index: "02",
    kind: "Certification",
    organization: "Walmart Global Tech",
    title: "Software Engineering Job Simulation",
    focus: "Software design, data structures, and enterprise engineering problem-solving.",
    accent: "#22d3ee",
  },
  {
    id: "deloitte-tech",
    index: "03",
    kind: "Certification",
    organization: "Deloitte",
    title: "Technology Job Simulation",
    focus: "Technology consulting, system thinking, and real-world solution delivery.",
    accent: "#ff8c42",
  },
  {
    id: "coursera-ai-ethics",
    index: "04",
    kind: "Certification",
    organization: "Coursera",
    title: "Ethics in AI",
    focus: "Responsible AI principles, fairness, transparency, and trustworthy systems.",
    accent: "#d4af37",
  },
];
