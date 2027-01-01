"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowUpRight, FileText } from "lucide-react";
import {
  certificationsData,
  type CertificateCategory,
} from "@/data/certifications";
import { EditorialLabel } from "@/components/ui/EditorialLabel";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { EDITORIAL_EASE, viewportReveal } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const CATEGORIES: ("All" | CertificateCategory)[] = [
  "All",
  "Internship Certificate",
  "Certification",
  "Job Simulation",
];

export function CertificatesSection() {
  const reducedMotion = useReducedMotionSafe();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertificateCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? certificationsData
      : certificationsData.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="certificates"
      className="relative z-20 mx-auto max-w-[1380px] border-t border-[#8f9bc0]/15 px-6 py-28 sm:px-10 md:py-36 lg:px-14"
    >
      <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="space-y-5">
          <EditorialLabel index="04" label="Certificates & Licenses" />
          <SplitTextReveal
            as="h2"
            text="Verified credentials & simulations."
            mode="words"
            stagger={0.04}
            className="font-serif-editorial max-w-2xl text-4xl font-light leading-[1.08] text-[#f2f5ff] sm:text-5xl"
          />
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative border px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors ${
                  active
                    ? "border-[#22d3ee]/60 text-[#f2f5ff]"
                    : "border-[#8f9bc0]/20 text-[#8f9bc0] hover:border-[#8f9bc0]/45 hover:text-[#f2f5ff]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cert-tab-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 -z-10 bg-[#0b1432]"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 gap-px bg-[#8f9bc0]/15 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportReveal}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="group relative flex flex-col justify-between overflow-hidden bg-[#040814] p-7 transition-colors duration-500 hover:bg-[#070f28]"
            >
              {/* Diagonal Sheen Sweep */}
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-[#22d3ee]/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[340%]"
                />
              )}
              {/* Hover Top Accent Hairline */}
              <span
                className="absolute inset-x-0 top-0 h-[1px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: cert.accent }}
              />

              <div>
                {/* Miniature Editorial Document Header */}
                <div className="mb-6 flex items-center justify-between border-b border-[#8f9bc0]/15 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 items-center justify-center border border-[#8f9bc0]/25 bg-[#070d22] transition-colors duration-300 group-hover:border-[#22d3ee]/60"
                      aria-hidden="true"
                    >
                      <FileText
                        className="h-3.5 w-3.5"
                        style={{ color: cert.accent }}
                      />
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8f9bc0]">
                      {cert.category}
                    </span>
                  </div>
                  <span
                    className="font-mono-micro text-[10px] tracking-[0.24em]"
                    style={{ color: cert.accent }}
                  >
                    {cert.index}
                  </span>
                </div>

                <p className="font-mono-micro text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
                  {cert.issuer}
                </p>

                <h3 className="font-serif-editorial mt-2 text-2xl font-light leading-snug text-[#f2f5ff] transition-colors duration-300 group-hover:text-[#22d3ee]">
                  {cert.title}
                </h3>

                {cert.needsVerification && cert.verificationNote && (
                  <div className="mt-4 flex items-start gap-2 border border-[#ff8c42]/40 bg-[#ff8c42]/10 p-3 text-[11px] leading-relaxed text-[#ffd6ba]">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff8c42]" />
                    <span>{cert.verificationNote}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-[#8f9bc0]/15 pt-5">
                {cert.certificateUrl ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${cert.title} certificate from ${cert.issuer} (opens in new tab)`}
                    className="group/btn inline-flex items-center gap-2.5 border border-[#8f9bc0]/30 bg-[#070d22]/80 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#eef2ff] transition-all duration-300 hover:border-[#22d3ee] hover:text-[#22d3ee] hover:shadow-[0_0_18px_rgba(34,211,238,0.16)]"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#22d3ee] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 font-mono-micro text-[10px] uppercase tracking-[0.2em] text-[#ff8c42]">
                    Awaiting Confirmed Certificate Link
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
