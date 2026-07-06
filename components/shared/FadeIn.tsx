"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
}

/**
 * FadeIn — scroll-triggered fade animation.
 * Fires once per element. Respects prefers-reduced-motion.
 */
export function FadeIn({
  children,
  delay = 0,
  className,
  direction = "up",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const shouldReduce = useReducedMotion();

  const directionOffset = {
    up:    { y: 20 },
    down:  { y: -20 },
    left:  { x: 20 },
    right: { x: -20 },
    none:  {},
  }[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...directionOffset }}
      animate={
        isInView || shouldReduce
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...directionOffset }
      }
      transition={{
        duration: 0.5,
        delay: shouldReduce ? 0 : delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
