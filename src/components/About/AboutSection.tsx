"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { personalData } from "@/data/personal";
import { EditorialLabel } from "@/components/ui/EditorialLabel";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { MaskedLineReveal } from "@/components/animations/MaskedLineReveal";
import { ParallaxWrapper } from "@/components/animations/ParallaxWrapper";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { EDITORIAL_EASE, viewportReveal } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { ProfileSocialLinks } from "@/components/ui/ProfileSocialLinks";

export function AboutSection() {
  const reducedMotion = useReducedMotionSafe();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const numericCgpa = Number.parseFloat(personalData.education.cgpa) || 8.87;

  return (
    <section
      id="about"
      className="relative z-20 mx-auto max-w-[1380px] border-t border-[#8f9bc0]/15 px-6 py-28 sm:px-10 md:py-36 lg:px-14"
    >
      {/* Top Section Index Row */}
      <div className="mb-14 flex flex-wrap items-center justify-between gap-4">
        <EditorialLabel index="01" label="Editorial Monograph — About" />
        <span className="font-mono-micro text-[10px] uppercase tracking-[0.26em] text-[#5f6c94]">
          Nagpur, India
        </span>
      </div>

      {/* Asymmetric 12-Column Editorial Composition */}
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Oversized Statement + Interactive 3D Monograph Plate */}
        <div className="lg:col-span-5">
          <SplitTextReveal
            as="h2"
            text="Crafting software with curiosity, depth & precision."
            mode="words"
            stagger={0.04}
            className="font-serif-editorial text-4xl font-light leading-[1.08] tracking-tight text-[#f2f5ff] sm:text-5xl"
          />

          {/* Interactive 3D Tilt Monograph Plate */}
          <ParallaxWrapper offset={22} className="mt-12">
            <div style={{ perspective: "1000px" }}>
              <motion.div
                ref={cardRef}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={reducedMotion ? undefined : { rotateX, rotateY }}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportReveal}
                transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                className="group iridescent-border relative overflow-hidden bg-[#070d22]/85 p-7 will-change-transform sm:p-8"
              >
                {/* Animated Shimmer Sweep on Hover */}
                {!reducedMotion && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#22d3ee]/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[340%]"
                  />
                )}

                {/* Decorative architectural corner marks */}
                <span className="absolute top-3 left-3 h-2 w-2 border-t border-l border-[#d4af37]/70 transition-all duration-300 group-hover:h-3 group-hover:w-3" />
                <span className="absolute right-3 bottom-3 h-2 w-2 border-r border-b border-[#22d3ee]/70 transition-all duration-300 group-hover:h-3 group-hover:w-3" />

                <div className="flex items-center justify-between border-b border-[#8f9bc0]/15 pb-4">
                  <span className="font-mono-micro text-[10px] uppercase tracking-[0.28em] text-[#d4af37]">
                    Academic Foundation
                  </span>
                  <span className="font-mono-micro text-[10px] tracking-[0.2em] text-[#22d3ee]">
                    {personalData.education.period}
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <p className="font-serif-editorial text-2xl font-normal text-[#f2f5ff]">
                      {personalData.education.degree}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#8f9bc0]">
                      {personalData.education.institution}
                    </p>
                  </div>

                  <div
                    data-gsap-rule
                    className="h-[1px] w-full bg-gradient-to-r from-[#22d3ee]/45 via-[#e84393]/35 to-[#d4af37]/45"
                  />

                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-[11px] uppercase tracking-[0.24em] text-[#8f9bc0]">
                      Cumulative CGPA
                    </span>
                    <AnimatedCounter
                      target={numericCgpa}
                      decimals={2}
                      className="font-serif-editorial text-4xl font-light tracking-wide text-[#f2f5ff]"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </ParallaxWrapper>
        </div>

        {/* Right Column: Editorial Story (No Boxed Card) */}
        <div className="flex flex-col justify-between lg:col-span-7 lg:pl-8">
          <div className="space-y-8 border-l border-[#8f9bc0]/20 pl-6 sm:pl-10">
            {personalData.aboutStory.map((paragraph, index) => (
              <MaskedLineReveal key={index} delay={0.08 * index}>
                <p
                  className={
                    index === 0
                      ? "font-serif-editorial text-2xl font-light leading-[1.45] text-[#f2f5ff] sm:text-[1.75rem]"
                      : index === personalData.aboutStory.length - 1
                        ? "font-serif-editorial text-2xl italic leading-relaxed text-[#22d3ee] sm:text-3xl"
                        : "text-base leading-[1.85] text-[#9aa6c8] sm:text-[17px]"
                  }
                >
                  {paragraph}
                </p>
              </MaskedLineReveal>
            ))}
          </div>

          {/* Editorial Focus Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#8f9bc0]/15 pt-8 sm:grid-cols-3">
            {[
              {
                num: "I",
                label: "Full-Stack Engineering",
                detail: "End-to-end web architecture & interfaces",
              },
              {
                num: "II",
                label: "Artificial Intelligence",
                detail: "Explainable, ethical & applied ML workflows",
              },
              {
                num: "III",
                label: "Hackathon Collaboration",
                detail: "Rapid ideation into working products",
              },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.num}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportReveal}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1 * i,
                  ease: EDITORIAL_EASE,
                }}
                className="group relative space-y-2 pb-3"
              >
                <span className="font-mono-micro text-[10px] tracking-[0.24em] text-[#d4af37]">
                  {pillar.num}
                </span>
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#f2f5ff] transition-colors group-hover:text-[#22d3ee]">
                  {pillar.label}
                </h3>
                <p className="text-xs leading-relaxed text-[#8f9bc0]">
                  {pillar.detail}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-[#22d3ee] to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#8f9bc0]/15 pt-7">
            <span className="font-mono-micro text-[10px] uppercase tracking-[0.26em] text-[#8f9bc0]">
              Developer Profiles
            </span>
            <ProfileSocialLinks variant="editorial" />
          </div>
        </div>
      </div>
    </section>
  );
}
