"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

gsap.registerPlugin(ScrollTrigger);

export function GsapScrollOrchestrator() {
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const parallaxEls = gsap.utils.toArray<HTMLElement>("[data-gsap-parallax]");
      parallaxEls.forEach((el) => {
        const speed = Number(el.dataset.gsapParallax ?? "24");
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      const ruleEls = gsap.utils.toArray<HTMLElement>("[data-gsap-rule]");
      ruleEls.forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return null;
}
