"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  decimals = 2,
  duration = 1.4,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotionSafe();
  const [display, setDisplay] = useState(target.toFixed(decimals));

  useEffect(() => {
    if (!inView || reducedMotion) {
      setDisplay(target.toFixed(decimals));
      return;
    }

    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(latest.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [decimals, duration, inView, reducedMotion, target]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
