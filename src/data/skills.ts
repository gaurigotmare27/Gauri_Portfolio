export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accent: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    subtitle: "Core Languages & Logic",
    accent: "#22d3ee",
    items: ["C", "Python", "Java", "JavaScript"],
  },
  {
    id: "web-development",
    index: "02",
    title: "Web Development",
    subtitle: "Full-Stack Interfaces & APIs",
    accent: "#e84393",
    items: ["HTML", "CSS", "React.js", "Next.js", "Node.js", "Express.js"],
  },
  {
    id: "databases",
    index: "03",
    title: "Databases",
    subtitle: "Relational Storage & Querying",
    accent: "#ff8c42",
    items: ["PostgreSQL", "SQL"],
  },
  {
    id: "ai-ml",
    index: "04",
    title: "AI / ML",
    subtitle: "Machine Learning & Responsible Systems",
    accent: "#7c5cff",
    items: [
      "Fundamentals of Machine Learning",
      "Responsible AI",
      "Data-Centric AI",
      "Explainable AI (XAI)",
      "AI Ethics",
      "Trustworthy AI",
    ],
  },
  {
    id: "tools",
    index: "05",
    title: "Tools",
    subtitle: "Workflow, Analytics & Experimentation",
    accent: "#d4af37",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "MATLAB",
      "Google Colab",
      "Antigravity",
      "Power BI",
      "MS Excel",
    ],
  },
  {
    id: "core-concepts",
    index: "06",
    title: "Core Concepts",
    subtitle: "Computer Science Foundations",
    accent: "#ff6b6b",
    items: [
      "Data Structures",
      "Object-Oriented Programming (OOP)",
      "DBMS",
      "Software Engineering",
      "Computer Architecture",
    ],
  },
];

export const softSkillsData = {
  index: "07",
  title: "Soft Skills",
  subtitle: "Collaboration, Communication & Execution",
  accent: "#d4af37",
  items: [
    "Problem Solving",
    "Team Collaboration",
    "Communication",
    "Leadership",
    "Adaptability",
    "Event Coordination",
    "Creative Thinking",
  ],
};

export const marqueeTechnologies: string[] = skillCategories.flatMap(
  (category) => category.items
);
