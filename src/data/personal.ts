export interface EducationInfo {
  degree: string;
  institution: string;
  shortInstitution: string;
  period: string;
  cgpa: string;
}

export interface PersonalProfile {
  name: string;
  displayName: string;
  initials: string;
  headline: string;
  supportingIdentity: string[];
  introduction: string;
  aboutStory: string[];
  education: EducationInfo;
  contact: {
    heading: string;
    supportingText: string;
    email: string;
    phone: string;
    location: string;
  };
}

export const personalData: PersonalProfile = {
  name: "Gauri Gotmare",
  displayName: "GAURI GOTMARE",
  initials: "GG",
  headline: "Building ideas into experiences.",
  supportingIdentity: ["Developer", "Creator", "Problem Solver"],
  introduction:
    "I'm a Computer Engineering student passionate about software development, AI/ML and building technology that solves real-world problems.",
  aboutStory: [
    "I'm Gauri Gotmare, a Computer Engineering student at St. Vincent Pallotti College of Engineering and Technology, Nagpur.",
    "I enjoy exploring how technology can solve everyday challenges. My journey involves building full-stack applications, experimenting with AI-powered solutions, participating in hackathons and collaborating with teams to turn ideas into working products.",
    "I have a strong interest in software development and am actively expanding my knowledge in Artificial Intelligence and Machine Learning.",
    "I believe in learning technology by actually working on it.",
  ],
  education: {
    degree: "B.Tech Computer Engineering",
    institution:
      "St. Vincent Pallotti College of Engineering and Technology, Nagpur",
    shortInstitution: "SVPCET, Nagpur",
    period: "2024–2028",
    cgpa: "8.83",
  },
  contact: {
    heading: "Let's create something extraordinary.",
    supportingText:
      "I'm always interested in meaningful opportunities, collaborative projects and conversations around technology.",
    email: "gaurigotmare08@gmail.com",
    phone: "8087490119",
    location: "Nagpur, Maharashtra, India",
  },
};
