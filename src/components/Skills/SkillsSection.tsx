"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  marqueeTechnologies,
  skillCategories,
  softSkillsData,
  type SkillCategory,
} from "@/data/skills";
import { EditorialLabel } from "@/components/ui/EditorialLabel";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { EDITORIAL_EASE, viewportReveal } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function SkillsSection() {
  const reducedMotion = useReducedMotionSafe();
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const visibleCategories: SkillCategory[] =
    activeCategoryId === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategoryId);

  return (
    <section
      id="skills"
      className="relative z-20 border-t border-[#8f9bc0]/15 py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-5">
            <EditorialLabel index="02" label="Technical Craft & Stack" />
            <SplitTextReveal
              as="h2"
              text="Tools, languages & engineering foundations."
              mode="words"
              stagger={0.04}
              className="font-serif-editorial max-w-2xl text-4xl font-light leading-[1.08] text-[#f2f5ff] sm:text-5xl"
            />
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by discipline"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryId === "all"}
              onClick={() => setActiveCategoryId("all")}
              className={`relative border px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors ${
                activeCategoryId === "all"
                  ? "border-[#22d3ee]/60 text-[#f2f5ff]"
                  : "border-[#8f9bc0]/20 text-[#8f9bc0] hover:border-[#8f9bc0]/45 hover:text-[#f2f5ff]"
              }`}
            >
              {activeCategoryId === "all" && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 -z-10 bg-[#0b1432]"
                />
              )}
              All Disciplines
            </button>
            {skillCategories.map((cat) => {
              const isSelected = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`relative border px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors ${
                    isSelected
                      ? "border-[#22d3ee]/60 text-[#f2f5ff]"
                      : "border-[#8f9bc0]/20 text-[#8f9bc0] hover:border-[#8f9bc0]/45 hover:text-[#f2f5ff]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 -z-10 bg-[#0b1432]"
                    />
                  )}
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Dual-Track Typography Marquee */}
      <div
        className="marquee-track relative my-12 overflow-hidden border-y border-[#8f9bc0]/15 bg-[#050a1b]/70 py-5"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap">
          {[...marqueeTechnologies, ...marqueeTechnologies].map((tech, idx) => (
            <span key={`m1-${idx}`} className="inline-flex items-center gap-8">
              <span className="font-serif-editorial text-2xl font-light tracking-wide text-[#f2f5ff]/85 transition-colors hover:text-[#22d3ee] sm:text-3xl">
                {tech}
              </span>
              <span className="h-1 w-1 rotate-45 bg-[#d4af37]/70" />
            </span>
          ))}
        </div>

        <div className="mt-3 flex w-max animate-marquee-right items-center gap-8 whitespace-nowrap">
          {[
            ...marqueeTechnologies.slice().reverse(),
            ...marqueeTechnologies.slice().reverse(),
          ].map((tech, idx) => (
            <span key={`m2-${idx}`} className="inline-flex items-center gap-8">
              <span className="font-mono-micro text-[11px] uppercase tracking-[0.28em] text-[#8f9bc0]/75 transition-colors hover:text-[#e84393]">
                {tech}
              </span>
              <span className="h-[1px] w-4 bg-[#8f9bc0]/30" />
            </span>
          ))}
        </div>
      </div>

      {/* Animated Category Composition Grid */}
      <div className="mx-auto mt-14 max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryId}
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 gap-px bg-[#8f9bc0]/15 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportReveal}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group relative flex flex-col justify-between overflow-hidden bg-[#040814] p-8 transition-colors duration-500 hover:bg-[#070f28]"
              >
                {/* Hover Diagonal Shimmer */}
                {!reducedMotion && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-[#22d3ee]/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[340%]"
                  />
                )}
                {/* Top Accent Hairline */}
                <span
                  className="absolute inset-x-0 top-0 h-[1px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ backgroundColor: category.accent }}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-micro text-[11px] tracking-[0.24em]"
                      style={{ color: category.accent }}
                    >
                      {category.index}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#5f6c94]">
                      {category.items.length} items
                    </span>
                  </div>

                  <h3 className="font-serif-editorial mt-5 text-3xl font-light text-[#f2f5ff]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8f9bc0]">
                    {category.subtitle}
                  </p>
                </div>

                {/* Animated Technology Labels (No Percentage Bars) */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {category.items.map((item, itemIdx) => (
                    <motion.span
                      key={item}
                      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportReveal}
                      transition={{
                        duration: 0.45,
                        delay: itemIdx * 0.04,
                        ease: EDITORIAL_EASE,
                      }}
                      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
                      className="border border-[#8f9bc0]/20 bg-[#0b1432]/65 px-3 py-1.5 text-xs tracking-wide text-[#eef2ff] transition-colors duration-300 group-hover:border-[#8f9bc0]/35 hover:border-[#22d3ee]/70 hover:text-[#22d3ee]"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Soft Skills Architectural Ledger */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportReveal}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mt-10 border border-[#8f9bc0]/18 bg-[#050a18]/85 p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono-micro text-[11px] tracking-[0.24em]"
                  style={{ color: softSkillsData.accent }}
                >
                  {softSkillsData.index}
                </span>
                <span className="h-[1px] w-6 bg-[#d4af37]/45" />
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
                  {softSkillsData.subtitle}
                </span>
              </div>
              <h3 className="font-serif-editorial text-3xl font-light text-[#f2f5ff]">
                {softSkillsData.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:max-w-2xl lg:justify-end">
              {softSkillsData.items.map((skill, sIdx) => (
                <motion.span
                  key={skill}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportReveal}
                  transition={{
                    duration: 0.45,
                    delay: sIdx * 0.045,
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
                  className="border border-[#d4af37]/25 bg-[#070d22]/85 px-3.5 py-1.5 text-xs tracking-wide text-[#eef2ff] transition-colors duration-300 hover:border-[#22d3ee]/70 hover:text-[#22d3ee]"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
