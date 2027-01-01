"use client";

import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function CursorSpotlight() {
  const reducedMotion = useReducedMotionSafe();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 160, damping: 28, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 160, damping: 28, mass: 0.5 });

  const background = useMotionTemplate`radial-gradient(460px circle at ${x}px ${y}px, rgba(34, 211, 238, 0.065), rgba(124, 92, 255, 0.035) 42%, transparent 72%)`;

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY, reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <motion.div
      style={{ background }}
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-500"
      aria-hidden="true"
    />
  );
}
