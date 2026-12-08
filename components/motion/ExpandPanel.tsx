"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/reduced-motion";

interface ExpandPanelProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * A black `.section-dark` panel that grows to its full width as it scrolls
 * up into view, the way imperialmilestone.com's dark sections open out.
 * Scrubbed by scroll, not timed, so it never plays on its own.
 */
export function ExpandPanel({ children, className = "", id }: ExpandPanelProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.93, 1]);

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`origin-top ${className}`}
      style={reduced ? undefined : { scale }}
    >
      {children}
    </motion.section>
  );
}
