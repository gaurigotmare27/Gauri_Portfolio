"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export function AmbientParticles() {
  const reducedMotion = useReducedMotionSafe();

  const particles = useMemo<Particle[]>(() => {
    const palette = [
      "rgba(34, 211, 238, 0.35)",
      "rgba(212, 175, 55, 0.32)",
      "rgba(232, 67, 147, 0.28)",
      "rgba(143, 155, 192, 0.25)",
    ];
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: ((i * 37 + 11) % 92) + 4,
      y: ((i * 53 + 17) % 88) + 6,
      size: (i % 3) + 1.5,
      duration: 9 + (i % 6) * 2.2,
      delay: (i % 5) * 0.7,
      color: palette[i % palette.length],
    }));
  }, []);

  if (reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute block rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -22, 0],
            opacity: [0.22, 0.75, 0.22],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
