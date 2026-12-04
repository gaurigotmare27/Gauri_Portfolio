"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CINEMATIC_EASE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function PageIntroOverlay() {
  const reducedMotion = useReducedMotionSafe();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: CINEMATIC_EASE },
          }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.45em", scale: 0.96 }}
            animate={{ opacity: 1, letterSpacing: "0.28em", scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
            className="text-center"
          >
            <p className="font-mono-micro text-[10px] uppercase tracking-[0.35em] text-[#d4af37]/80">
              Portfolio Monograph
            </p>
            <p className="font-serif-editorial mt-2 text-3xl font-light tracking-[0.2em] text-[#f2f5ff] sm:text-4xl">
              GAURI GOTMARE
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: CINEMATIC_EASE }}
              className="mx-auto mt-4 h-[1px] w-40 origin-left bg-gradient-to-r from-[#22d3ee] via-[#e84393] to-[#d4af37]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
