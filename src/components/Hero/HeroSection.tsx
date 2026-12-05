"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 42% at 2% 48%, rgba(28,48,122,0.34), transparent 72%), radial-gradient(ellipse 44% 46% at 96% 18%, rgba(34,211,238,0.12), transparent 72%)",
        }}
      />
    ),
  }
);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionSafe();
  const [identityIndex, setIdentityIndex] = useState(0);

  // Subtle mouse-responsive spatial parallax for centerpiece & corner markers
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  // Scroll-driven cinematic aperture exit
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const centerScrollY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const centerScrollOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const centerScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setIdentityIndex(
        (prev) => (prev + 1) % personalData.supportingIdentity.length
      );
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 18);
    mouseY.set(ny * 14);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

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
      ref={heroRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8"
    >
      {/* Full-Bleed Flowing Iridescent Ribbon, Traveling Pulses & Aperture Rings */}
      <div className="pointer-events-none absolute inset-0 z-0 h-full w-full">
        <HeroCanvas />
      </div>

      {/* Architectural Outer Frame Container */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.992 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.85, ease: EDITORIAL_EASE }}
        className="relative z-20 mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-[1380px] flex-col justify-between px-6 sm:px-10 lg:px-14"
      >
        <div className="relative flex flex-1 flex-col justify-between border border-[#8f9bc0]/18 px-6 py-7 sm:px-10 sm:py-9 lg:px-14 lg:py-10">
          {/* Animated Architectural Corner Registration Marks */}
          <span
            className="pointer-events-none absolute -top-[1px] -left-[1px] h-3 w-3 border-t border-l border-[#d4af37]/75"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -top-[1px] -right-[1px] h-3 w-3 border-t border-r border-[#22d3ee]/75"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3 w-3 border-b border-l border-[#22d3ee]/75"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -right-[1px] -bottom-[1px] h-3 w-3 border-r border-b border-[#e84393]/75"
            aria-hidden="true"
          />

          {/* Top Corner Micro-Labels */}
          <div className="flex items-start justify-between gap-4">
            <MaskedLineReveal delay={1.0} triggerOnView={false}>
              <div className="space-y-1.5">
                <p className="font-mono-micro text-[10px] uppercase tracking-[0.28em] text-[#d4af37]">
                  Edition &mdash; 2026
                </p>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#9aa6c8] sm:text-[11px]">
                  {personalData.supportingIdentity.map((role, idx) => {
                    const isHighlighted = idx === identityIndex;
                    return (
                      <span key={role} className="inline-flex items-center gap-2">
                        <span
                          className={`transition-colors duration-500 ${
                            isHighlighted ? "text-[#f2f5ff]" : "text-[#8f9bc0]/75"
                          }`}
                        >
                          {role}
                        </span>
                        {idx < personalData.supportingIdentity.length - 1 && (
                          <span className="text-[#5f6c94]">/</span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </MaskedLineReveal>

            <MaskedLineReveal delay={1.08} triggerOnView={false}>
              <div className="hidden space-y-1.5 text-right sm:block">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9aa6c8] sm:text-[11px]">
                  {personalData.education.degree}
                </p>
                <p className="font-mono-micro text-[10px] uppercase tracking-[0.28em] text-[#22d3ee]">
                  {personalData.education.shortInstitution}
                </p>
              </div>
            </MaskedLineReveal>
          </div>

          {/* Center-Stage Editorial Name & Tagline with Mouse + Scroll Parallax */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    x: smoothX,
                    y: centerScrollY,
                    opacity: centerScrollOpacity,
                    scale: centerScrollScale,
                  }
            }
            className="my-auto flex flex-col items-center py-10 text-center will-change-transform"
          >
            {/* Kinetic Frosted Discipline Pill with Iridescent Shimmer */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 1.02, ease: EDITORIAL_EASE }}
              className="relative mb-6 inline-flex items-center gap-3 overflow-hidden border border-[#8f9bc0]/25 bg-[#040814]/70 px-4 py-1.5 backdrop-blur-md"
            >
              {!reducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#22d3ee]/20 to-transparent skew-x-[-20deg]"
                  animate={{ x: ["0%", "420%"] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    ease: "easeInOut",
                  }}
                />
              )}
              <motion.span
                animate={
                  reducedMotion
                    ? undefined
                    : { scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }
                }
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
              />
              <span className="relative text-[10px] font-medium uppercase tracking-[0.28em] text-[#f2f5ff]">
                Computer Engineering &amp; AI/ML
              </span>
            </motion.div>

            <motion.div style={reducedMotion ? undefined : { y: smoothY }}>
              <SplitTextReveal
                as="h1"
                text={personalData.displayName}
                mode="chars"
                delay={1.08}
                stagger={0.032}
                triggerOnView={false}
                className="font-serif-editorial text-4xl font-light leading-[0.98] tracking-[0.18em] text-[#f2f5ff] drop-shadow-[0_12px_36px_rgba(2,6,20,0.92)] sm:text-6xl sm:tracking-[0.22em] md:text-7xl lg:text-[6.25rem]"
              />

              <MaskedLineReveal delay={1.3} triggerOnView={false} className="mt-5">
                <p className="font-serif-editorial text-xl italic tracking-wide text-[#f2f5ff]/92 sm:text-3xl md:text-[2.15rem]">
                  {personalData.headline}
                </p>
              </MaskedLineReveal>

              {/* Subtle Kinetic Role Ticker */}
              <div className="mt-5 flex h-5 items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personalData.supportingIdentity[identityIndex]}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="font-mono-micro text-[10px] uppercase tracking-[0.34em] text-[#d4af37]/85"
                  >
                    {personalData.supportingIdentity[identityIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Editorial Bar: Intro Copy, CTA & Circular Scroll Indicator */}
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <MaskedLineReveal delay={1.38} triggerOnView={false} className="max-w-md">
              <p className="border-l border-[#d4af37]/55 pl-4 text-xs leading-relaxed text-[#9aa6c8] sm:text-sm">
                {personalData.introduction}
              </p>
            </MaskedLineReveal>

            <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end">
              <MagneticButton
                onClick={scrollToWork}
                className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#8f9bc0]/35 bg-[#040814]/75 px-6 py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#f2f5ff] backdrop-blur-md transition-all duration-300 hover:border-[#22d3ee] hover:bg-[#0b1432] hover:shadow-[0_0_24px_rgba(34,211,238,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-[#22d3ee] via-[#7c5cff] to-[#e84393] transition-transform duration-500 group-hover:scale-x-100"
                />
                <span>Explore Selected Work</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#22d3ee] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <button
                type="button"
                onClick={scrollToAbout}
                aria-label="Scroll to About section"
                className="group inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#8f9bc0] transition-colors hover:text-[#f2f5ff]"
              >
                <span>Scroll</span>
                <motion.span
                  animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4af37]/45 transition-colors group-hover:border-[#22d3ee]"
                >
                  <ArrowDown className="h-3.5 w-3.5 text-[#d4af37] transition-colors group-hover:text-[#22d3ee]" />
                </motion.span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
