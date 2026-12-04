"use client";

import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface SplitTextRevealProps {
  text: string;
  mode?: "chars" | "words";
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  triggerOnView?: boolean;
}

export function SplitTextReveal({
  text,
  mode = "words",
  delay = 0,
  stagger = 0.045,
  duration = 0.78,
  className = "",
  as = "div",
  triggerOnView = true,
}: SplitTextRevealProps) {
  const reducedMotion = useReducedMotionSafe();
  const MotionTag = motion[as];

  if (reducedMotion) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const tokens =
    mode === "chars"
      ? text.split("").map((char) => (char === " " ? "\u00A0" : char))
      : text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: {
      y: "110%",
      opacity: 0,
      rotateX: 28,
    },
    visible: {
      y: "0%",
      opacity: 1,
      rotateX: 0,
      transition: {
        duration,
        ease: EDITORIAL_EASE,
      },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      {...(triggerOnView
        ? { whileInView: "visible", viewport: { once: true, amount: 0.2 } }
        : { animate: "visible" })}
      aria-label={text}
    >
      {tokens.map((token, index) => (
        <span
          key={`${token}-${index}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ perspective: "600px" }}
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={itemVariants}
          >
            {token}
            {mode === "words" && index < tokens.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
