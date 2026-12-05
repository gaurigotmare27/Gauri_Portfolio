"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { personalData } from "@/data/personal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { ProfileSocialLinks } from "@/components/ui/ProfileSocialLinks";

export function Footer() {
  const reducedMotion = useReducedMotionSafe();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative z-20 border-t border-[#8f9bc0]/15 bg-[#030712]">
      <div
        data-gsap-rule
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#22d3ee]/45 to-transparent"
      />
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-8 px-6 py-12 sm:px-10 md:flex-row md:items-center lg:px-14">
        <div className="space-y-1.5">
          <p className="font-serif-editorial text-2xl font-light tracking-wide text-[#f2f5ff]">
            {personalData.displayName}
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8f9bc0]">
            {personalData.education.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
          <Link href="/#about" className="transition-colors hover:text-[#f2f5ff]">
            About
          </Link>
          <Link href="/#work" className="transition-colors hover:text-[#f2f5ff]">
            Work
          </Link>
          <Link
            href="/#certificates"
            className="transition-colors hover:text-[#f2f5ff]"
          >
            Experience
          </Link>
          <Link
            href="/#contact"
            className="transition-colors hover:text-[#f2f5ff]"
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <ProfileSocialLinks variant="icon" />
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 border border-[#8f9bc0]/25 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0] transition-colors hover:border-[#d4af37] hover:text-[#f2f5ff]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#d4af37] transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      <div className="border-t border-[#8f9bc0]/10 py-5 text-center text-[10px] uppercase tracking-[0.24em] text-[#5f6c94]">
        &copy; {new Date().getFullYear()} {personalData.name} &mdash; Crafted in Midnight Navy &amp; Iridescence
      </div>
    </footer>
  );
}
