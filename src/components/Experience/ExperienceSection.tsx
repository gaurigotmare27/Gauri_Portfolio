"use client";

import { motion } from "framer-motion";
import { Briefcase, Award } from "lucide-react";
import {
  certificationsData,
  internshipsData,
  type ExperienceEntry,
} from "@/data/experience";
import { EditorialLabel } from "@/components/ui/EditorialLabel";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { EDITORIAL_EASE, viewportReveal } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

function TimelineLedger({
  heading,
  icon,
  entries,
}: {
  heading: string;
  icon: "internship" | "certification";
  entries: ExperienceEntry[];
}) {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 border-b border-[#8f9bc0]/20 pb-4">
        {icon === "internship" ? (
          <Briefcase className="h-4 w-4 text-[#22d3ee]" />
        ) : (
          <Award className="h-4 w-4 text-[#d4af37]" />
        )}
        <h3 className="text-xs font-medium uppercase tracking-[0.26em] text-[#f2f5ff]">
          {heading}
        </h3>
      </div>

      <div className="relative space-y-8 pl-7 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-[1px] before:bg-gradient-to-b before:from-[#22d3ee]/60 before:via-[#8f9bc0]/25 before:to-transparent">
        {entries.map((entry, idx) => (
          <motion.div
            key={entry.id}
            initial={reducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportReveal}
            transition={{
              duration: 0.65,
              delay: idx * 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="group relative border-b border-[#8f9bc0]/12 pb-7 last:border-b-0 last:pb-0"
          >
            {/* Animated Timeline Marker */}
            <span
              className="absolute top-1.5 -left-7 flex h-3 w-3 items-center justify-center bg-[#040814]"
              aria-hidden="true"
            >
              <span
                className="h-2 w-2 rotate-45 border transition-transform duration-300 group-hover:scale-125"
                style={{
                  borderColor: entry.accent,
                  backgroundColor: `${entry.accent}33`,
                }}
              />
            </span>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span
                className="font-mono-micro text-[10px] uppercase tracking-[0.26em]"
                style={{ color: entry.accent }}
              >
                {entry.organization}
              </span>
              <span className="font-mono-micro text-[10px] tracking-[0.22em] text-[#5f6c94]">
                {entry.index}
              </span>
            </div>

            <h4 className="font-serif-editorial mt-2 text-2xl font-light text-[#f2f5ff] transition-colors duration-300 group-hover:text-[#22d3ee] sm:text-[1.65rem]">
              {entry.title}
            </h4>

            <p className="mt-2 text-sm leading-relaxed text-[#8f9bc0]">
              {entry.focus}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-20 mx-auto max-w-[1380px] border-t border-[#8f9bc0]/15 px-6 py-28 sm:px-10 md:py-36 lg:px-14"
    >
      <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="space-y-5">
          <EditorialLabel index="04" label="Experience & Credentials" />
          <SplitTextReveal
            as="h2"
            text="Virtual internships & continuous learning."
            mode="words"
            stagger={0.04}
            className="font-serif-editorial max-w-2xl text-4xl font-light leading-[1.08] text-[#f2f5ff] sm:text-5xl"
          />
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-[#8f9bc0]">
          Hands-on engineering simulations, full-stack &amp; mobile tracks, and
          responsible AI foundations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
        <TimelineLedger
          heading="Virtual Internships"
          icon="internship"
          entries={internshipsData}
        />
        <TimelineLedger
          heading="Certifications & Simulations"
          icon="certification"
          entries={certificationsData}
        />
      </div>
    </section>
  );
}
