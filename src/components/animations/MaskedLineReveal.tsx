"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE, viewportReveal } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface MaskedLineRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  triggerOnView?: boolean;
}

export function MaskedLineReveal({
  children,
  delay = 0,
  duration = 0.82,
  className = "",
  triggerOnView = true,
}: MaskedLineRevealProps) {
  const reducedMotion = useReducedMotionSafe();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 34, opacity: 0, filter: "blur(6px)" }}
        {...(triggerOnView
          ? {
              whileInView: { y: 0, opacity: 1, filter: "blur(0px)" },
              viewport: viewportReveal,
            }
          : {
              animate: { y: 0, opacity: 1, filter: "blur(0px)" },
            })}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
