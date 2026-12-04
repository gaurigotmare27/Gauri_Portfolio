"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { personalData } from "@/data/personal";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { MaskedLineReveal } from "@/components/animations/MaskedLineReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-[#8f9bc0]/15 bg-[#0b1432]/40 blur-sm" />
      </div>
    ),
  }
);

export function HeroSection() {
  const reducedMotion = useReducedMotionSafe();

  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const scrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-24 pb-10"
    >
      {/* Fine Architectural Frame Lines */}
      <div
        className="pointer-events-none absolute inset-x-6 top-20 bottom-8 hidden border border-[#8f9bc0]/10 sm:inset-x-10 lg:inset-x-14 lg:block"
        aria-hidden="true"
      />

      {/* Central Iridescent 3D Sculpture Canvas */}
      <div className="pointer-events-auto absolute inset-0 z-10 flex items-center justify-center">
        <div className="h-[460px] w-full max-w-[780px] sm:h-[560px] lg:h-[660px]">
          <HeroCanvas />
        </div>
      </div>

      {/* Subtle Floating Micro-Labels (Top Corners) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1380px] items-start justify-between px-6 pt-4 sm:px-10 lg:px-14">
        <MaskedLineReveal delay={1.05} triggerOnView={false}>
          <div className="space-y-1">
            <p className="font-mono-micro text-[10px] uppercase tracking-[0.28em] text-[#d4af37]">
              Edition — 2026
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8f9bc0]">
              {personalData.supportingIdentity.join("  /  ")}
            </p>
          </div>
        </MaskedLineReveal>

        <MaskedLineReveal delay={1.15} triggerOnView={false}>
          <div className="hidden text-right sm:block">
            <p className="font-mono-micro text-[10px] uppercase tracking-[0.28em] text-[#22d3ee]">
              {personalData.education.shortInstitution}
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8f9bc0]">
              {personalData.education.degree}
            </p>
          </div>
        </MaskedLineReveal>
      </div>

      {/* Center-Stage Editorial Name & Headline Composition */}
      <div className="pointer-events-none relative z-20 mx-auto my-auto flex w-full max-w-[1380px] flex-col items-center px-6 text-center sm:px-10 lg:px-14">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.0, ease: EDITORIAL_EASE }}
          className="mb-4 inline-flex items-center gap-3 border border-[#8f9bc0]/20 bg-[#040814]/55 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#f2f5ff]">
            Computer Engineering &amp; AI/ML
          </span>
        </motion.div>

        <SplitTextReveal
          as="h1"
          text={personalData.displayName}
          mode="chars"
          delay={1.08}
          stagger={0.032}
          triggerOnView={false}
          className="font-serif-editorial text-5xl font-light leading-[0.95] tracking-[0.12em] text-[#f2f5ff] drop-shadow-[0_12px_36px_rgba(4,8,20,0.9)] sm:text-7xl md:text-8xl lg:text-[7.2rem]"
        />

        <MaskedLineReveal delay={1.32} triggerOnView={false} className="mt-5">
          <p className="font-serif-editorial text-2xl italic tracking-wide text-[#f2f5ff]/90 sm:text-3xl md:text-4xl">
            {personalData.headline}
          </p>
        </MaskedLineReveal>
      </div>

      {/* Bottom Editorial Bar: Intro Copy, CTA & Scroll Indicator */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-6 px-6 pb-2 sm:px-10 md:flex-row md:items-end lg:px-14">
        <MaskedLineReveal delay={1.4} triggerOnView={false} className="max-w-md">
          <p className="border-l border-[#d4af37]/50 pl-4 text-sm leading-relaxed text-[#9aa6c8] backdrop-blur-[2px] sm:text-[15px]">
            {personalData.introduction}
          </p>
        </MaskedLineReveal>

        <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end">
          <MagneticButton
            onClick={scrollToWork}
            className="group inline-flex items-center gap-3 border border-[#8f9bc0]/30 bg-[#070d22]/80 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#f2f5ff] backdrop-blur-md transition-colors duration-300 hover:border-[#22d3ee] hover:bg-[#0b1432]"
          >
            <span>Explore Selected Work</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#22d3ee] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <button
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#8f9bc0] transition-colors hover:text-[#f2f5ff]"
          >
            <span>Scroll</span>
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-7 w-7 items-center justify-center border border-[#8f9bc0]/25 transition-colors group-hover:border-[#d4af37]"
            >
              <ArrowDown className="h-3 w-3 text-[#d4af37]" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
