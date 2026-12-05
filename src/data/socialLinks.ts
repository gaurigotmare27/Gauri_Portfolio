export interface SocialLinkConfig {
  id: "linkedin" | "github" | "email" | "resume";
  label: string;
  href: string;
  external: boolean;
  downloadName?: string;
}

export const socialProfileUrls = {
  linkedin: "https://www.linkedin.com/in/gauri-gotmare-00b423338/",
  github: "https://github.com/gaurigotmare27",
  email: "mailto:gaurigotmare08@gmail.com",
  resume: "/Gauri_Gotmare_Resume.pdf",
} as const;

export const socialLinks: SocialLinkConfig[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: socialProfileUrls.linkedin,
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: socialProfileUrls.github,
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: socialProfileUrls.email,
    external: false,
  },
  {
    id: "resume",
    label: "Resume PDF",
    href: socialProfileUrls.resume,
    external: false,
    downloadName: "Gauri_Gotmare_Resume.pdf",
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
