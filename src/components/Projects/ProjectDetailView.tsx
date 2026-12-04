"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  ExternalLink,
  Github,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { MaskedLineReveal } from "@/components/animations/MaskedLineReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface ProjectDetailViewProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const reducedMotion = useReducedMotionSafe();

  return (
    <main className="relative min-h-screen pt-28 pb-24">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Top Back Navigation */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#8f9bc0]/15 pb-6">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#8f9bc0] transition-colors hover:text-[#22d3ee]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Selected Work</span>
          </Link>

          <span
            className="font-mono-micro text-xs tracking-[0.26em]"
            style={{ color: project.accentPrimary }}
          >
            CASE STUDY — {project.number}
          </span>
        </div>

        {/* Title & Category Header */}
        <div className="space-y-5">
          <p
            className="text-[11px] font-medium uppercase tracking-[0.28em]"
            style={{ color: project.accentPrimary }}
          >
            {project.category}
          </p>

          <SplitTextReveal
            as="h1"
            text={project.title}
            mode="words"
            triggerOnView={false}
            className="font-serif-editorial text-5xl font-light leading-[1.02] text-[#f2f5ff] sm:text-7xl"
          />

          {project.achievement && (
            <div className="inline-flex items-center gap-2.5 border border-[#d4af37]/50 bg-[#070d22] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[#d4af37]">
              <Award className="h-4 w-4" />
              <span>{project.achievement}</span>
            </div>
          )}

          <MaskedLineReveal delay={0.18} triggerOnView={false}>
            <p className="max-w-3xl text-lg leading-relaxed text-[#9aa6c8] sm:text-xl">
              {project.description}
            </p>
          </MaskedLineReveal>
        </div>

        {/* Visual Showcase Stage (Screenshots if provided, else bespoke abstract artwork) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
          className="iridescent-border mt-12 overflow-hidden bg-[#070d22]"
        >
          {project.media.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
              {project.media.map((item) => (
                <figure key={item.src} className="space-y-2">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={1200}
                    height={800}
                    className="h-auto w-full border border-[#8f9bc0]/20 object-cover"
                  />
                  <figcaption className="font-mono-micro text-[11px] text-[#8f9bc0]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="relative h-[320px] w-full sm:h-[440px]">
              <ProjectArtwork
                variant={project.artworkVariant}
                accentPrimary={project.accentPrimary}
                accentSecondary={project.accentSecondary}
                isActive
                title={project.title}
              />
              <div className="absolute right-6 bottom-5 z-20 border border-[#8f9bc0]/25 bg-[#040814]/80 px-3 py-1.5 font-mono-micro text-[10px] uppercase tracking-[0.22em] text-[#8f9bc0] backdrop-blur-md">
                Original Abstract Artwork &mdash; Media Configurable
              </div>
            </div>
          )}
        </motion.div>

        {/* Project Links & Stack Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-y border-[#8f9bc0]/15 py-6">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[#8f9bc0]/25 bg-[#070d22] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#eef2ff]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <MagneticButton
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8f9bc0]/35 bg-[#070d22] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#f2f5ff] hover:border-[#22d3ee]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            ) : (
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 border border-[#8f9bc0]/20 bg-[#050a18] px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#8f9bc0] transition-colors hover:border-[#d4af37]/50 hover:text-[#f2f5ff]"
              >
                <Github className="h-3.5 w-3.5 text-[#d4af37]" />
                <span>Request Repository Access</span>
              </Link>
            )}

            {project.liveUrl ? (
              <MagneticButton
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#22d3ee]/60 bg-[#0b1432] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#f2f5ff] hover:bg-[#13214f]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#22d3ee]" />
                <span>Live Demo</span>
              </MagneticButton>
            ) : (
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 border border-[#8f9bc0]/20 bg-[#050a18] px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#8f9bc0] transition-colors hover:border-[#22d3ee]/50 hover:text-[#f2f5ff]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#22d3ee]" />
                <span>Request Live Walkthrough</span>
              </Link>
            )}
          </div>
        </div>

        {/* Case Study Editorial Breakdown */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <section className="space-y-3 border-l border-[#8f9bc0]/25 pl-6">
              <h2 className="font-mono-micro text-[11px] uppercase tracking-[0.26em] text-[#22d3ee]">
                01 / Problem Statement
              </h2>
              <p className="text-base leading-[1.85] text-[#9aa6c8]">
                {project.problem}
              </p>
            </section>

            <section className="space-y-3 border-l border-[#8f9bc0]/25 pl-6">
              <h2 className="font-mono-micro text-[11px] uppercase tracking-[0.26em] text-[#e84393]">
                02 / Solution Architecture
              </h2>
              <p className="text-base leading-[1.85] text-[#9aa6c8]">
                {project.solution}
              </p>
            </section>

            <section className="space-y-3 border-l border-[#d4af37]/45 pl-6">
              <h2 className="font-mono-micro text-[11px] uppercase tracking-[0.26em] text-[#d4af37]">
                03 / My Contribution
              </h2>
              <p className="text-base leading-[1.85] text-[#eef2ff]">
                {project.contribution}
              </p>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-[#8f9bc0]/20 bg-[#070d22]/85 p-8">
              <h2 className="font-mono-micro text-[11px] uppercase tracking-[0.26em] text-[#d4af37]">
                Core Capabilities &amp; Features
              </h2>
              <ul className="mt-6 space-y-4">
                {project.features.map((feature, idx) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 border-b border-[#8f9bc0]/12 pb-4 text-sm leading-relaxed text-[#eef2ff] last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono-micro mt-0.5 text-[10px] text-[#22d3ee]">
                      0{idx + 1}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Next / Previous Project Sequential Navigation */}
        <nav
          aria-label="Project sequential navigation"
          className="mt-24 grid grid-cols-1 gap-px border border-[#8f9bc0]/20 bg-[#8f9bc0]/15 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col justify-between bg-[#040814] p-7 transition-colors hover:bg-[#070d22]"
          >
            <span className="inline-flex items-center gap-2 font-mono-micro text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous Project
            </span>
            <p className="font-serif-editorial mt-3 text-3xl font-light text-[#f2f5ff] group-hover:text-[#22d3ee]">
              {prevProject.title}
            </p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end justify-between bg-[#040814] p-7 text-right transition-colors hover:bg-[#070d22]"
          >
            <span className="inline-flex items-center gap-2 font-mono-micro text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <p className="font-serif-editorial mt-3 text-3xl font-light text-[#f2f5ff] group-hover:text-[#22d3ee]">
              {nextProject.title}
            </p>
          </Link>
        </nav>
      </div>
    </main>
  );
}
