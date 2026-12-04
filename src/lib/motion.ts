import type { Transition } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const CINEMATIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const editorialTransition = (delay = 0, duration = 0.85): Transition => ({
  duration,
  delay,
  ease: EDITORIAL_EASE,
});

export const springMagnetic: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 22,
  mass: 0.6,
};

export const viewportReveal = {
  once: true,
  amount: 0.18 as const,
};
