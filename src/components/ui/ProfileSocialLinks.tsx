"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { socialProfileUrls } from "@/data/socialLinks";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface ProfileSocialLinksProps {
  variant?: "icon" | "editorial";
  className?: string;
}

const PROFILES = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: socialProfileUrls.linkedin,
    icon: LinkedInIcon,
    accentClass: "hover:border-[#22d3ee]/70 hover:text-[#22d3ee]",
    glowClass: "hover:shadow-[0_0_18px_rgba(34,211,238,0.18)]",
  },
  {
    id: "github",
    label: "GitHub",
    href: socialProfileUrls.github,
    icon: GitHubIcon,
    accentClass: "hover:border-[#7c5cff]/75 hover:text-[#a78bfa]",
    glowClass: "hover:shadow-[0_0_18px_rgba(124,92,255,0.2)]",
  },
] as const;

export function ProfileSocialLinks({
  variant = "editorial",
  className = "",
}: ProfileSocialLinksProps) {
  const reducedMotion = useReducedMotionSafe();

  if (variant === "icon") {
    return (
      <div className={`inline-flex items-center gap-2.5 ${className}`}>
        {PROFILES.map((profile) => {
          const Icon = profile.icon;
          return (
            <motion.a
              key={profile.id}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Gauri Gotmare on ${profile.label} (opens in new tab)`}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2 }}
              className={`inline-flex h-9 w-9 items-center justify-center border border-[#8f9bc0]/25 bg-[#050a18]/75 text-[#8f9bc0] transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22d3ee] ${profile.accentClass} ${profile.glowClass}`}
            >
              <Icon className="h-4 w-4" />
            </motion.a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {PROFILES.map((profile) => {
        const Icon = profile.icon;
        return (
          <motion.a
            key={profile.id}
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${profile.label} profile (opens in new tab)`}
            whileHover={reducedMotion ? undefined : { y: -2 }}
            transition={{ duration: 0.2 }}
            className={`group inline-flex items-center gap-2.5 border border-[#8f9bc0]/25 bg-[#050a18]/80 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#eef2ff] transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22d3ee] ${profile.accentClass} ${profile.glowClass}`}
          >
            <Icon className="h-3.5 w-3.5 text-[#8f9bc0] transition-colors group-hover:text-current" />
            <span>{profile.label}</span>
            <ArrowUpRight className="h-3 w-3 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </motion.a>
        );
      })}
    </div>
  );
}
