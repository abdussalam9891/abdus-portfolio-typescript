"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * A statement whose words light up one by one as it scrolls through the
 * viewport — faint grey to full black, scrubbed to scroll position rather than
 * played on a timer, so the reader sets the pace.
 */
export function ScrollFillText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const words = text.split(" ");

  if (reduced) {
    return (
      <p ref={ref} className={`heading-display ${className}`}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} aria-label={text} className={`heading-display ${className}`}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span aria-hidden="true" style={{ opacity }}>
      {children}
    </motion.span>
  );
}
