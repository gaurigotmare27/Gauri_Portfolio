export type CertificateCategory =
  | "Internship Certificate"
  | "Certification"
  | "Job Simulation";

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  /** Exact Google Drive URL extracted from resume */
  sourceUrl: string;
  /** Google Drive preview URL for inline document viewing, or null when unconfirmed */
  certificateUrl: string | null;
  /** Flagged when the source resume contains a duplicate link needing confirmation */
  needsVerification?: boolean;
  verificationNote?: string;
  accent: string;
}

export const certificationsData: CertificateItem[] = [
  {
    id: "eduskills-android-cert",
    index: "01",
    title: "Google for Android Developer Virtual Internship",
    issuer: "EduSkills",
    category: "Internship Certificate",
    sourceUrl:
      "https://drive.google.com/file/d/1AAY5Qyb99gZpCb9G8_dWZASlo28iKWEj/view?usp=sharing",
    certificateUrl:
      "https://drive.google.com/file/d/1AAY5Qyb99gZpCb9G8_dWZASlo28iKWEj/preview",
    accent: "#22d3ee",
  },
  {
    id: "eduskills-mern-cert",
    index: "02",
    title: "MERN Full Stack Development Virtual Internship",
    issuer: "EduSkills",
    category: "Internship Certificate",
    sourceUrl:
      "https://drive.google.com/file/d/1FSICLpwUy7tmH4q_zAFfy6IvURJVyZDF/view?usp=sharing",
    certificateUrl:
      "https://drive.google.com/file/d/1FSICLpwUy7tmH4q_zAFfy6IvURJVyZDF/preview",
    accent: "#e84393",
  },
  {
    id: "infosys-ml-cert",
    index: "03",
    title: "Explore Machine Learning Using Python",
    issuer: "Infosys Springboard",
    category: "Certification",
    sourceUrl:
      "https://drive.google.com/file/d/1SKtUTUGiw5Z3sgmql57FhdKPsnTN9M3n/view",
    certificateUrl:
      "https://drive.google.com/file/d/1SKtUTUGiw5Z3sgmql57FhdKPsnTN9M3n/preview",
    accent: "#7c5cff",
  },
  {
    id: "walmart-swe-cert",
    index: "04",
    title: "Software Engineering Job Simulation",
    issuer: "Walmart Global Tech",
    category: "Job Simulation",
    sourceUrl:
      "https://drive.google.com/file/d/1AxItEz1jX7OGrhji1nO-R2qH1amc0tkk/view?usp=drive_link",
    certificateUrl:
      "https://drive.google.com/file/d/1AxItEz1jX7OGrhji1nO-R2qH1amc0tkk/preview",
    accent: "#22d3ee",
  },
  {
    id: "deloitte-tech-cert",
    index: "05",
    title: "Technology Job Simulation",
    issuer: "Deloitte",
    category: "Job Simulation",
    sourceUrl:
      "https://drive.google.com/file/d/1_8CbhXzKF7LF5U7aRmHTN8r3ViUsftSl/view",
    certificateUrl:
      "https://drive.google.com/file/d/1_8CbhXzKF7LF5U7aRmHTN8r3ViUsftSl/preview",
    accent: "#ff8c42",
  },
  {
    id: "coursera-ai-ethics-cert",
    index: "06",
    title: "Ethics in AI",
    issuer: "Coursera",
    category: "Certification",
    sourceUrl:
      "https://drive.google.com/file/d/1bA_Wkvs3qQddW57mNDbvQGT0Pw5ORFZK/view",
    certificateUrl:
      "https://drive.google.com/file/d/1bA_Wkvs3qQddW57mNDbvQGT0Pw5ORFZK/preview",
    accent: "#d4af37",
  },
];
