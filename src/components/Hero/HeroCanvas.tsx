"use client";

import { Component, Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { IridescentRibbonShaderPlane } from "./IridescentRibbonBackdrop";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { CINEMATIC_EASE } from "@/lib/motion";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function RibbonCssFallback() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `
          radial-gradient(ellipse 45% 42% at 2% 48%, rgba(28, 48, 122, 0.45), transparent 72%),
          radial-gradient(ellipse 44% 46% at 96% 18%, rgba(34, 211, 238, 0.16), transparent 72%),
          radial-gradient(ellipse 36% 32% at 92% 84%, rgba(232, 67, 147, 0.22), transparent 70%),
          radial-gradient(ellipse 32% 26% at 4% 86%, rgba(212, 175, 55, 0.14), transparent 72%)
        `,
      }}
      aria-hidden="true"
    />
  );
}

const STAR_NODES = [
  { cx: 140, cy: 170, r: 1.3, delay: 0.2, color: "#8f9bc0" },
  { cx: 310, cy: 290, r: 1.6, delay: 0.9, color: "#f2f5ff" },
  { cx: 430, cy: 135, r: 1.2, delay: 1.5, color: "#22d3ee" },
  { cx: 560, cy: 245, r: 1.4, delay: 0.4, color: "#8f9bc0" },
  { cx: 740, cy: 185, r: 1.2, delay: 1.1, color: "#f2f5ff" },
  { cx: 930, cy: 175, r: 1.6, delay: 0.7, color: "#f2f5ff" },
  { cx: 1090, cy: 245, r: 1.3, delay: 1.8, color: "#22d3ee" },
  { cx: 1240, cy: 160, r: 1.2, delay: 0.6, color: "#22d3ee" },
  { cx: 1350, cy: 520, r: 1.3, delay: 1.3, color: "#f2f5ff" },
  { cx: 318, cy: 585, r: 2.0, delay: 0.5, color: "#7c5cff" },
  { cx: 550, cy: 625, r: 1.7, delay: 1.2, color: "#22d3ee" },
  { cx: 880, cy: 645, r: 1.3, delay: 0.8, color: "#8f9bc0" },
  { cx: 1220, cy: 615, r: 1.5, delay: 1.6, color: "#e84393" },
  { cx: 210, cy: 685, r: 1.2, delay: 1.0, color: "#d4af37" },
];

export function HeroCanvas() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Transparent Flowing WebGL Silk Ribbon Stage */}
      <WebGLErrorBoundary fallback={<RibbonCssFallback />}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 1], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <Suspense fallback={null}>
            <IridescentRibbonShaderPlane reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>

      {/* Kinetic Celestial Aperture Rings, Traveling Light Pulses & Starlight Field */}
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="arc-cyan-magenta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.44" />
            <stop offset="50%" stopColor="#7c5cff" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#e84393" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="arc-cyan-gold" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.38" />
            <stop offset="60%" stopColor="#8f9bc0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="aperture-halo" cx="50%" cy="50%" r="50%">
            <stop offset="65%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="92%" stopColor="#7c5cff" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Center Halo */}
        <circle cx="720" cy="410" r="290" fill="url(#aperture-halo)" />

        {/* Counter-Rotating Precision Astrolabe Aperture Rings */}
        <motion.g
          style={{ transformOrigin: "720px 410px" }}
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 84, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="720"
            cy="410"
            r="268"
            fill="none"
            stroke="rgba(143, 155, 192, 0.14)"
            strokeWidth="0.8"
            strokeDasharray="3 12"
          />
          <circle cx="988" cy="410" r="2.5" fill="#22d3ee" fillOpacity="0.7" />
          <circle cx="452" cy="410" r="2" fill="#d4af37" fillOpacity="0.7" />
        </motion.g>

        <motion.g
          style={{ transformOrigin: "720px 410px" }}
          animate={reducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="720"
            cy="410"
            r="224"
            fill="none"
            stroke="rgba(34, 211, 238, 0.12)"
            strokeWidth="0.75"
            strokeDasharray="48 160 18 160"
          />
          <circle cx="720" cy="186" r="2" fill="#e84393" fillOpacity="0.75" />
        </motion.g>

        {/* Sweeping Orbital Curves (Entrance Draw-In) */}
        <motion.path
          d="M -60 220 C 120 480, 460 720, 1480 420"
          fill="none"
          stroke="url(#arc-cyan-magenta)"
          strokeWidth="1"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.7, ease: CINEMATIC_EASE }}
        />

        {/* Traveling Light Pulse gliding along Curve 1 */}
        {!reducedMotion && (
          <motion.path
            d="M -60 220 C 120 480, 460 720, 1480 420"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="90 1900"
            animate={{ strokeDashoffset: [1990, -200] }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              ease: "linear",
              delay: 1.8,
            }}
            opacity={0.75}
          />
        )}

        <motion.path
          d="M 460 -40 C 560 320, 960 440, 1490 120"
          fill="none"
          stroke="url(#arc-cyan-gold)"
          strokeWidth="0.9"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.0, delay: 0.85, ease: CINEMATIC_EASE }}
        />

        {/* Traveling Gold/Magenta Pulse gliding along Curve 2 */}
        {!reducedMotion && (
          <motion.path
            d="M 460 -40 C 560 320, 960 440, 1490 120"
            fill="none"
            stroke="#d4af37"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="70 1750"
            animate={{ strokeDashoffset: [-180, 1820] }}
            transition={{
              duration: 8.8,
              repeat: Infinity,
              ease: "linear",
              delay: 2.1,
            }}
            opacity={0.7}
          />
        )}

        <motion.path
          d="M 630 850 C 780 540, 1140 420, 1490 610"
          fill="none"
          stroke="url(#arc-cyan-magenta)"
          strokeWidth="0.95"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.9, delay: 1.0, ease: CINEMATIC_EASE }}
        />

        {!reducedMotion && (
          <motion.path
            d="M 630 850 C 780 540, 1140 420, 1490 610"
            fill="none"
            stroke="#e84393"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="65 1500"
            animate={{ strokeDashoffset: [1565, -160] }}
            transition={{
              duration: 6.8,
              repeat: Infinity,
              ease: "linear",
              delay: 2.4,
            }}
            opacity={0.72}
          />
        )}

        <motion.path
          d="M -80 620 C 260 540, 920 790, 1480 690"
          fill="none"
          stroke="rgba(143, 155, 192, 0.16)"
          strokeWidth="0.75"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.1, delay: 1.1, ease: CINEMATIC_EASE }}
        />

        {/* Crisp Luminous Starlight Nodes */}
        {STAR_NODES.map((star, idx) => (
          <motion.circle
            key={idx}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill={star.color}
            initial={reducedMotion ? { opacity: 0.75 } : { opacity: 0.2 }}
            animate={
              reducedMotion
                ? undefined
                : {
                    opacity: [0.22, 0.92, 0.22],
                    scale: [1, 1.38, 1],
                  }
            }
            transition={{
              duration: 3.4 + (idx % 4) * 0.9,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
