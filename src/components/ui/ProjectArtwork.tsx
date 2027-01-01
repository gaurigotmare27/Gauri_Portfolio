"use client";

import { motion } from "framer-motion";
import type { ArtworkVariant } from "@/data/projects";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface ProjectArtworkProps {
  variant: ArtworkVariant;
  accentPrimary: string;
  accentSecondary: string;
  isActive?: boolean;
  title: string;
}

export function ProjectArtwork({
  variant,
  accentPrimary,
  accentSecondary,
  isActive = false,
  title,
}: ProjectArtworkProps) {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#050b1e]"
      aria-label={`${title} abstract editorial artwork`}
    >
      {/* Atmospheric multi-stop fluid gradient surface */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: isActive ? "scale(1.06)" : "scale(1)",
          background: `
            radial-gradient(circle at 26% 24%, ${accentPrimary}36 0%, transparent 56%),
            radial-gradient(circle at 76% 74%, ${accentSecondary}38 0%, transparent 58%),
            linear-gradient(145deg, #040814 0%, #0b1434 52%, #060b1d 100%)
          `,
        }}
      />

      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(143,155,192,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(143,155,192,0.12) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Bespoke animated geometric/iridescent vector composition per project */}
      <motion.svg
        viewBox="0 0 600 460"
        className="relative z-10 h-full w-full"
        animate={
          reducedMotion
            ? undefined
            : {
                scale: isActive ? 1.05 : 1,
                rotate: isActive ? 1.2 : 0,
              }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <linearGradient
            id={`irid-${variant}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={accentPrimary} stopOpacity="0.9" />
            <stop offset="50%" stopColor="#e84393" stopOpacity="0.55" />
            <stop offset="100%" stopColor={accentSecondary} stopOpacity="0.9" />
          </linearGradient>

          <radialGradient id={`core-${variant}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#f2f5ff" stopOpacity="0.82" />
            <stop offset="32%" stopColor={accentPrimary} stopOpacity="0.72" />
            <stop offset="75%" stopColor={accentSecondary} stopOpacity="0.38" />
            <stop offset="100%" stopColor="#040814" stopOpacity="0.1" />
          </radialGradient>
        </defs>

        {variant === "crystalline-archive" && (
          <g>
            {/* Rotating archival index rings */}
            <motion.circle
              cx="300"
              cy="230"
              r="142"
              fill="none"
              stroke="rgba(212,175,55,0.34)"
              strokeWidth="0.9"
              strokeDasharray="4 6"
              style={{ transformOrigin: "300px 230px" }}
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              cx="300"
              cy="230"
              r="102"
              fill="none"
              stroke={`url(#irid-${variant})`}
              strokeWidth="1.2"
              strokeDasharray="24 14"
              style={{ transformOrigin: "300px 230px" }}
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
            />
            <motion.polygon
              points="300,72 442,190 388,364 212,364 158,190"
              fill={`url(#core-${variant})`}
              fillOpacity="0.22"
              stroke={`url(#irid-${variant})`}
              strokeWidth="1.4"
              style={{ transformOrigin: "300px 230px" }}
              animate={reducedMotion ? undefined : { scale: [1, 1.03, 1] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <polygon
              points="300,118 398,205 360,322 240,322 202,205"
              fill="rgba(11,20,50,0.55)"
              stroke="rgba(242,245,255,0.32)"
              strokeWidth="1"
            />
            <line
              x1="158"
              y1="190"
              x2="442"
              y2="190"
              stroke="rgba(34,211,238,0.45)"
              strokeWidth="0.8"
            />
            <line
              x1="300"
              y1="72"
              x2="300"
              y2="364"
              stroke="rgba(212,175,55,0.38)"
              strokeWidth="0.8"
            />
            <motion.rect
              x="252"
              y="182"
              width="96"
              height="96"
              style={{ transformOrigin: "300px 230px" }}
              animate={
                reducedMotion ? { rotate: 45 } : { rotate: [45, 135, 45] }
              }
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              fill={`url(#irid-${variant})`}
              fillOpacity="0.34"
              stroke="#f2f5ff"
              strokeOpacity="0.48"
            />
          </g>
        )}

        {variant === "biosphere-flux" && (
          <g>
            {/* Orbital climate flux ribbons and breathing biosphere core */}
            <motion.ellipse
              cx="300"
              cy="230"
              rx="188"
              ry="72"
              style={{ transformOrigin: "300px 230px" }}
              animate={
                reducedMotion ? { rotate: -18 } : { rotate: [-18, -10, -18] }
              }
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              fill="none"
              stroke={`url(#irid-${variant})`}
              strokeWidth="1.4"
            />
            <motion.ellipse
              cx="300"
              cy="230"
              rx="170"
              ry="96"
              style={{ transformOrigin: "300px 230px" }}
              animate={
                reducedMotion ? { rotate: 22 } : { rotate: [22, 30, 22] }
              }
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              fill="none"
              stroke="rgba(212,175,55,0.36)"
              strokeWidth="0.9"
            />
            <motion.circle
              cx="300"
              cy="230"
              r="98"
              fill={`url(#core-${variant})`}
              fillOpacity="0.58"
              style={{ transformOrigin: "300px 230px" }}
              animate={reducedMotion ? undefined : { scale: [1, 1.045, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M110,260 C190,175 270,305 345,215 C415,135 460,245 505,180"
              fill="none"
              stroke="#00e5ff"
              strokeWidth="1.5"
              strokeOpacity="0.72"
              animate={reducedMotion ? undefined : { y: [-4, 4, -4] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M95,292 C185,220 265,330 355,248 C435,175 465,280 515,215"
              fill="none"
              stroke="#ff8c42"
              strokeWidth="1.2"
              strokeOpacity="0.65"
              animate={reducedMotion ? undefined : { y: [4, -4, 4] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="426"
              cy="152"
              r="9"
              fill="#ff8c42"
              fillOpacity="0.85"
              animate={
                reducedMotion
                  ? undefined
                  : { cy: [152, 142, 152], scale: [1, 1.2, 1] }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="176"
              cy="306"
              r="6"
              fill="#00e5ff"
              fillOpacity="0.85"
              animate={
                reducedMotion
                  ? undefined
                  : { cy: [306, 316, 306], scale: [1, 1.25, 1] }
              }
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        )}

        {variant === "neural-prism" && (
          <g>
            {/* Pulsing audio/video harmonic bars & timestamp constellation */}
            {Array.from({ length: 15 }, (_, idx) => {
              const x = 148 + idx * 22;
              const h = Math.abs(38 + Math.sin(idx * 0.72) * 58 + (idx % 3) * 18);
              return (
                <motion.rect
                  key={idx}
                  x={x}
                  y={230 - h / 2}
                  width="6"
                  height={h}
                  style={{ transformOrigin: `${x + 3}px 230px` }}
                  animate={
                    reducedMotion
                      ? undefined
                      : { scaleY: [0.75, 1.2, 0.75] }
                  }
                  transition={{
                    duration: 1.8 + (idx % 5) * 0.25,
                    delay: idx * 0.08,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  fill={`url(#irid-${variant})`}
                  fillOpacity={0.35 + (idx % 4) * 0.14}
                />
              );
            })}
            <polygon
              points="210,120 410,230 210,340"
              fill="rgba(232,67,147,0.16)"
              stroke={`url(#irid-${variant})`}
              strokeWidth="1.4"
            />
            <motion.circle
              cx="210"
              cy="120"
              r="5"
              fill="#22d3ee"
              animate={reducedMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <motion.circle
              cx="410"
              cy="230"
              r="7"
              fill="#e84393"
              animate={reducedMotion ? undefined : { scale: [1, 1.3, 1] }}
              transition={{ duration: 2.6, repeat: Infinity }}
            />
            <circle cx="210" cy="340" r="5" fill="#d4af37" />
            <line
              x1="96"
              y1="382"
              x2="504"
              y2="382"
              stroke="rgba(242,245,255,0.22)"
              strokeWidth="1"
            />
            <motion.circle
              cx="268"
              cy="382"
              r="4.5"
              fill="#22d3ee"
              animate={reducedMotion ? undefined : { cx: [180, 420, 180] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx="358" cy="382" r="4" fill="#e84393" />
          </g>
        )}

        {variant === "beacon-pulse" && (
          <g>
            {/* Expanding emergency telemetry radar waves */}
            {[46, 84, 124, 166].map((r, idx) => (
              <motion.circle
                key={r}
                cx="300"
                cy="230"
                r={r}
                fill="none"
                stroke={idx % 2 === 0 ? "#ff6b6b" : "#d4af37"}
                strokeOpacity={0.58 - idx * 0.11}
                strokeWidth={idx === 0 ? 1.6 : 1}
                strokeDasharray={idx === 2 ? "6 6" : undefined}
                style={{ transformOrigin: "300px 230px" }}
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        scale: [0.96, 1.06, 0.96],
                        opacity: [0.45, 0.9, 0.45],
                      }
                }
                transition={{
                  duration: 2.8 + idx * 0.45,
                  delay: idx * 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
            <motion.circle
              cx="300"
              cy="230"
              r="30"
              fill={`url(#core-${variant})`}
              fillOpacity="0.9"
              style={{ transformOrigin: "300px 230px" }}
              animate={reducedMotion ? undefined : { scale: [1, 1.12, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <line
              x1="300"
              y1="44"
              x2="300"
              y2="416"
              stroke="rgba(212,175,55,0.28)"
              strokeWidth="0.9"
            />
            <line
              x1="112"
              y1="230"
              x2="488"
              y2="230"
              stroke="rgba(255,107,107,0.28)"
              strokeWidth="0.9"
            />
            <path
              d="M170,130 L300,230 L438,148"
              fill="none"
              stroke="#22d3ee"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <motion.circle
              cx="170"
              cy="130"
              r="5"
              fill="#22d3ee"
              animate={reducedMotion ? undefined : { scale: [1, 1.35, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <motion.circle
              cx="438"
              cy="148"
              r="5"
              fill="#d4af37"
              animate={reducedMotion ? undefined : { scale: [1, 1.35, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: 0.4 }}
            />
          </g>
        )}
      </motion.svg>

      {/* Top/Bottom editorial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040814]/90 via-transparent to-[#040814]/35" />
    </div>
  );
}
