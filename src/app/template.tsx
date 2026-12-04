"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export default function Template({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotionSafe();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(6px)", scale: 0.992 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
