export interface SocialLinkConfig {
  id: "linkedin" | "github" | "email" | "resume";
  label: string;
  href: string;
  external: boolean;
  downloadName?: string;
  configured: boolean;
  hint: string;
}

/**
 * Configure your live profile URLs via environment variables
 * (NEXT_PUBLIC_LINKEDIN_URL, NEXT_PUBLIC_GITHUB_URL) or directly below.
 * Never leave placeholder fake URLs in production.
 */
const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "";
const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL ?? "";
const resumePath =
  process.env.NEXT_PUBLIC_RESUME_URL ?? "/Gauri_Gotmare_Resume.pdf";

export const socialLinks: SocialLinkConfig[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: linkedinUrl,
    external: true,
    configured: Boolean(linkedinUrl),
    hint: "Configure NEXT_PUBLIC_LINKEDIN_URL or edit src/data/socialLinks.ts",
  },
  {
    id: "github",
    label: "GitHub",
    href: githubUrl,
    external: true,
    configured: Boolean(githubUrl),
    hint: "Configure NEXT_PUBLIC_GITHUB_URL or edit src/data/socialLinks.ts",
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:gaurigotmare08@gmail.com",
    external: false,
    configured: true,
    hint: "gaurigotmare08@gmail.com",
  },
  {
    id: "resume",
    label: "Resume PDF",
    href: resumePath,
    external: false,
    downloadName: "Gauri_Gotmare_Resume.pdf",
    configured: true,
    hint: "Download Resume PDF",
  },
];

export const contactEndpoints = {
  /**
   * Optional Formspree / Web3Forms / custom webhook endpoint.
   * When unset, the contact form submits to the built-in Next.js /api/contact route
   * and offers a verified mailto fallback.
   */
  formEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
};
