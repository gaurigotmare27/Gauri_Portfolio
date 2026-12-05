"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  ExternalLink,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { EditorialLabel } from "@/components/ui/EditorialLabel";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const reducedMotion = useReducedMotionSafe();

  const activeProject = projectsData[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? projectsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === projectsData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="work"
      className="relative z-20 mx-auto max-w-[1380px] border-t border-[#8f9bc0]/15 px-6 py-28 sm:px-10 md:py-36 lg:px-14"
    >
      {/* Header Row with Navigation Controls */}
      <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="space-y-5">
          <EditorialLabel index="03" label="Selected Works" />
          <SplitTextReveal
            as="h2"
            text="Projects engineered with intent."
            mode="words"
            stagger={0.045}
            className="font-serif-editorial text-4xl font-light leading-[1.08] text-[#f2f5ff] sm:text-5xl md:text-6xl"
          />
        </div>

        {/* Navigation Arrows & Numeric Indicator */}
        <div className="flex items-center gap-5">
          <div className="font-mono-micro text-xs tracking-[0.24em] text-[#8f9bc0]">
            <span className="text-[#f2f5ff]">{activeProject.number}</span>
            <span className="mx-2 text-[#5f6c94]">/</span>
            <span>0{projectsData.length}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center border border-[#8f9bc0]/25 bg-[#070d22] text-[#f2f5ff] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center border border-[#8f9bc0]/25 bg-[#070d22] text-[#f2f5ff] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Expanding Horizontal Rectangular Project Panels (Inspired by Reference Video) */}
      <div className="hidden lg:flex lg:h-[560px] lg:w-full lg:gap-3">
        {projectsData.map((project, index) => {
          const isActive = index === activeIndex;

          return (
            <motion.article
              key={project.id}
              layout={!reducedMotion}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              style={{
                flex: isActive ? 3.35 : 1,
                perspective: "1200px",
              }}
              className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden border transition-colors duration-500 ${
                isActive
                  ? "border-[#8f9bc0]/45 bg-[#070d22]"
                  : "border-[#8f9bc0]/18 bg-[#050a18] hover:border-[#8f9bc0]/35"
              }`}
            >
              {/* Unique Abstract Artwork Layer */}
              <div className="absolute inset-0 z-0">
                <ProjectArtwork
                  variant={project.artworkVariant}
                  accentPrimary={project.accentPrimary}
                  accentSecondary={project.accentSecondary}
                  isActive={isActive}
                  title={project.title}
                />
              </div>

              {/* Top Metadata Bar */}
              <div className="relative z-10 flex items-start justify-between p-6">
                <span
                  className="font-mono-micro text-xs tracking-[0.26em]"
                  style={{ color: project.accentPrimary }}
                >
                  {project.number}
                </span>

                {project.achievement && (
                  <span
                    className={`inline-flex items-center gap-1.5 border border-[#d4af37]/45 bg-[#040814]/80 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-[#d4af37] backdrop-blur-md transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Award className="h-3 w-3" />
                    3rd Position — AI Hackathon 2026
                  </span>
                )}
              </div>

              {/* Bottom Content Area */}
              <div className="relative z-10 p-6">
                {!isActive ? (
                  /* Compact Inactive State */
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
                      {project.category}
                    </p>
                    <h3 className="font-serif-editorial text-2xl font-light leading-tight text-[#f2f5ff] transition-transform duration-300 group-hover:translate-x-1">
                      {project.title}
                    </h3>
                  </div>
                ) : (
                  /* Expanded Active Panel */
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={project.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="border-t border-[#8f9bc0]/20 bg-[#040814]/78 p-6 backdrop-blur-md"
                    >
                      <p
                        className="text-[10px] font-medium uppercase tracking-[0.26em]"
                        style={{ color: project.accentPrimary }}
                      >
                        {project.category}
                      </p>

                      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                        <h3 className="font-serif-editorial text-3xl font-light text-[#f2f5ff] xl:text-4xl">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="group/live inline-flex items-center gap-2 border border-[#22d3ee]/60 bg-[#0b1432]/85 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f2f5ff] transition-all duration-300 hover:border-[#22d3ee] hover:text-[#22d3ee] hover:shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                            >
                              <ExternalLink className="h-3.5 w-3.5 text-[#22d3ee]" />
                              <span>View Live Project</span>
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="group/src inline-flex items-center gap-2 border border-[#7c5cff]/55 bg-[#070d22]/85 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#eef2ff] transition-all duration-300 hover:border-[#22d3ee] hover:text-[#22d3ee] hover:shadow-[0_0_16px_rgba(124,92,255,0.2)]"
                            >
                              <GitHubIcon className="h-3.5 w-3.5" />
                              <span>View Source Code</span>
                              <ArrowUpRight className="h-3 w-3 transition-transform group-hover/src:translate-x-0.5 group-hover/src:-translate-y-0.5" />
                            </a>
                          )}
                          <Link
                            href={`/projects/${project.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="group/link inline-flex items-center gap-2 border border-[#8f9bc0]/35 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#f2f5ff] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </Link>
                        </div>
                      </div>

                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9aa6c8]">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="border border-[#8f9bc0]/20 bg-[#0b1432]/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#eef2ff]"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Tablet & Mobile Project Showcase (Clean Interactive Panels) */}
      <div className="space-y-4 lg:hidden">
        <div className="grid grid-cols-4 gap-2">
          {projectsData.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`border py-2.5 text-center font-mono-micro text-xs tracking-[0.2em] transition-colors ${
                  isSelected
                    ? "border-[#22d3ee] bg-[#0b1432] text-[#f2f5ff]"
                    : "border-[#8f9bc0]/20 bg-[#050a18] text-[#8f9bc0]"
                }`}
              >
                {project.number}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={activeProject.id}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="overflow-hidden border border-[#8f9bc0]/30 bg-[#070d22]"
          >
            <div className="relative h-64 w-full sm:h-80">
              <ProjectArtwork
                variant={activeProject.artworkVariant}
                accentPrimary={activeProject.accentPrimary}
                accentSecondary={activeProject.accentSecondary}
                isActive
                title={activeProject.title}
              />
              <span
                className="font-mono-micro absolute top-4 left-4 z-10 text-xs tracking-[0.26em]"
                style={{ color: activeProject.accentPrimary }}
              >
                {activeProject.number}
              </span>
            </div>

            <div className="space-y-4 p-6">
              <p
                className="text-[10px] font-medium uppercase tracking-[0.24em]"
                style={{ color: activeProject.accentPrimary }}
              >
                {activeProject.category}
              </p>

              <h3 className="font-serif-editorial text-3xl font-light text-[#f2f5ff]">
                {activeProject.title}
              </h3>

              {activeProject.achievement && (
                <div className="inline-flex items-center gap-2 border border-[#d4af37]/40 bg-[#040814]/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#d4af37]">
                  <Award className="h-3.5 w-3.5" />
                  <span>{activeProject.achievement}</span>
                </div>
              )}

              <p className="text-sm leading-relaxed text-[#9aa6c8]">
                {activeProject.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {activeProject.highlights.map((h) => (
                  <span
                    key={h}
                    className="border border-[#8f9bc0]/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#eef2ff]"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {activeProject.liveUrl && (
                  <MagneticButton
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#22d3ee]/60 bg-[#0b1432] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f2f5ff]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#22d3ee]" />
                    <span>View Live Project</span>
                  </MagneticButton>
                )}
                {activeProject.githubUrl && (
                  <MagneticButton
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#7c5cff]/55 bg-[#070d22] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#eef2ff]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-[#22d3ee]" />
                    <span>View Source Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                )}
                <MagneticButton
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-2 border border-[#8f9bc0]/40 bg-[#050a18] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#f2f5ff]"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#22d3ee]" />
                </MagneticButton>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Bottom Project Indicator Rail */}
      <div className="mt-8 hidden items-center justify-between border-t border-[#8f9bc0]/15 pt-5 lg:flex">
        <div className="flex items-center gap-8">
          {projectsData.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex items-center gap-3 text-left transition-colors ${
                  isActive ? "text-[#f2f5ff]" : "text-[#5f6c94] hover:text-[#8f9bc0]"
                }`}
              >
                <span
                  className={`h-[2px] transition-all duration-300 ${
                    isActive ? "w-8 bg-[#22d3ee]" : "w-3 bg-[#8f9bc0]/30"
                  }`}
                />
                <span className="font-mono-micro text-[10px] tracking-[0.22em]">
                  {project.number}
                </span>
                <span className="text-xs uppercase tracking-[0.2em]">
                  {project.title}
                </span>
              </button>
            );
          })}
        </div>

        <Link
          href={`/projects/${activeProject.slug}`}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#d4af37] transition-colors hover:text-[#f2f5ff]"
        >
          <span>Inspect {activeProject.title}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
