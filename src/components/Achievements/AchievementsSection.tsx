"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Sparkles, Users } from "lucide-react";
import { achievementsData, leadershipData } from "@/data/achievements";
import { EditorialLabel } from "@/components/ui/EditorialLabel";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EDITORIAL_EASE, viewportReveal } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function AchievementsSection() {
  const reducedMotion = useReducedMotionSafe();
  const featuredAwards = achievementsData.filter((a) => a.featured);
  const participations = achievementsData.filter((a) => !a.featured);

  return (
    <section
      id="achievements"
      className="relative z-20 mx-auto max-w-[1380px] border-t border-[#8f9bc0]/15 px-6 py-28 sm:px-10 md:py-36 lg:px-14"
    >
      <div className="mb-14 space-y-5">
        <EditorialLabel index="05" label="Honors, Hackathons & Leadership" />
        <SplitTextReveal
          as="h2"
          text="Building under pressure & recognition."
          mode="words"
          stagger={0.04}
          className="font-serif-editorial max-w-2xl text-4xl font-light leading-[1.08] text-[#f2f5ff] sm:text-5xl"
        />
      </div>

      {/* Distinctive Featured Presentations for Winning Awards */}
      <div className="mb-14 space-y-6">
        {featuredAwards.map((award, idx) => (
          <motion.div
            key={award.id}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportReveal}
            whileHover={reducedMotion ? undefined : { y: -3 }}
            transition={{
              duration: 0.85,
              delay: idx * 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="group iridescent-border relative overflow-hidden bg-[#070d22]/90 p-8 sm:p-12"
          >
            {/* Periodic Subtle Iridescent Shimmer */}
            {!reducedMotion && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#22d3ee]/8 to-transparent"
                animate={{ x: ["0%", "420%"] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  repeatDelay: 3.5,
                  delay: idx * 1.2,
                  ease: "easeInOut",
                }}
              />
            )}
            {/* Ambient radial glow */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{
                background: `radial-gradient(circle, ${award.accent} 0%, #7c5cff 45%, transparent 75%)`,
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div
                className={`space-y-4 ${
                  award.project ? "lg:col-span-8" : "lg:col-span-9"
                }`}
              >
                <div
                  className="inline-flex items-center gap-2.5 border bg-[#040814]/80 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.26em]"
                  style={{
                    borderColor: `${award.accent}80`,
                    color: award.accent,
                  }}
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>{award.badge}</span>
                </div>

                <h3 className="font-serif-editorial text-3xl font-light leading-tight text-[#f2f5ff] sm:text-5xl">
                  {award.title}
                </h3>

                <p
                  className="text-xs font-medium uppercase tracking-[0.24em]"
                  style={{ color: award.accent }}
                >
                  {award.event}
                  {award.team ? ` — ${award.team}` : ""}
                  {award.date ? ` — ${award.date}` : ""}
                </p>

                <p className="max-w-2xl text-sm leading-relaxed text-[#9aa6c8] sm:text-base">
                  {award.summary}
                </p>
              </div>

              {award.project && award.projectSlug ? (
                <div className="flex flex-col items-start gap-4 border-t border-[#8f9bc0]/20 pt-6 lg:col-span-4 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="lg:text-right">
                    <p className="font-mono-micro text-[10px] uppercase tracking-[0.26em] text-[#8f9bc0]">
                      Awarded Project
                    </p>
                    <p className="font-serif-editorial mt-1 text-3xl italic text-[#f2f5ff]">
                      {award.project}
                    </p>
                  </div>

                  <MagneticButton
                    href={`/projects/${award.projectSlug}`}
                    className="inline-flex items-center gap-2.5 border border-[#d4af37]/60 bg-[#040814] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#f2f5ff] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                  >
                    <span>View {award.project} Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#d4af37]" />
                  </MagneticButton>
                </div>
              ) : (
                <div className="flex flex-col items-start border-t border-[#8f9bc0]/20 pt-6 lg:col-span-3 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <span className="font-mono-micro text-[10px] uppercase tracking-[0.26em] text-[#8f9bc0]">
                    Honor {award.index}
                  </span>
                  <p
                    className="font-serif-editorial mt-1 text-4xl font-light tracking-wide"
                    style={{ color: award.accent }}
                  >
                    1st Place
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hackathon Participation Ledger */}
      <div className="grid grid-cols-1 gap-px bg-[#8f9bc0]/15 md:grid-cols-3">
        {participations.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportReveal}
            whileHover={reducedMotion ? undefined : { y: -4 }}
            transition={{
              duration: 0.65,
              delay: idx * 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="group relative flex flex-col justify-between overflow-hidden bg-[#040814] p-8 transition-colors duration-500 hover:bg-[#070d22]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[1px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              style={{ backgroundColor: item.accent }}
            />
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-micro text-[11px] tracking-[0.24em]"
                  style={{ color: item.accent }}
                >
                  {item.index}
                </span>
                <Sparkles
                  className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                  style={{ color: item.accent }}
                />
              </div>

              <h3 className="font-serif-editorial mt-5 text-2xl font-light text-[#f2f5ff]">
                {item.title}
              </h3>

              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#8f9bc0]">
                {item.event}
              </p>
            </div>

            <p className="mt-6 border-t border-[#8f9bc0]/15 pt-5 text-sm leading-relaxed text-[#8f9bc0]">
              {item.summary}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Leadership & Responsibility Editorial Ledger */}
      <div className="mt-14 space-y-6">
        <div className="flex items-center gap-3 border-b border-[#8f9bc0]/18 pb-4">
          <Users className="h-4 w-4 text-[#22d3ee]" />
          <h3 className="text-xs font-medium uppercase tracking-[0.26em] text-[#f2f5ff]">
            Leadership &amp; Responsibility
          </h3>
        </div>

        {leadershipData.map((entry, idx) => (
          <motion.div
            key={entry.id}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportReveal}
            transition={{
              duration: 0.7,
              delay: idx * 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="grid grid-cols-1 gap-8 border border-[#8f9bc0]/18 bg-[#050a18]/85 p-8 lg:grid-cols-12 lg:items-start"
          >
            <div className="space-y-2 lg:col-span-5">
              <span className="font-mono-micro text-[10px] uppercase tracking-[0.26em] text-[#22d3ee]">
                {entry.organization}
              </span>
              <h4 className="font-serif-editorial text-2xl font-light text-[#f2f5ff] sm:text-3xl">
                {entry.role}
              </h4>
            </div>

            <ul className="space-y-3 border-t border-[#8f9bc0]/15 pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {entry.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#9aa6c8]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Subtle quick-link back to Work */}
      <div className="mt-10 flex justify-end">
        <Link
          href="#work"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#8f9bc0] transition-colors hover:text-[#22d3ee]"
        >
          <span>Explore all four builds</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
