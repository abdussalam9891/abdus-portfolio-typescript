"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowDownRight } from "react-icons/fi";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * Circular text badge that turns as the page scrolls — the rotating seal
 * from imperialmilestone.com. Decorative: the same words appear in the hero
 * as plain text, so it is hidden from assistive tech.
 */
export function SpinBadge({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 2000], [0, 360]);

  return (
    <div
      aria-hidden="true"
      className={`flex size-32 items-center justify-center rounded-full border border-line bg-background/80 backdrop-blur md:size-36 ${className || "relative"}`}
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full"
        style={reduced ? undefined : { rotate }}
      >
        <defs>
          <path id="spin-badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-muted text-[8.4px] uppercase tracking-[0.32em]">
          <textPath href="#spin-badge-circle">{text}</textPath>
        </text>
      </motion.svg>
      <span className="flex size-10 items-center justify-center rounded-full bg-accent-bright text-[#06110a]">
        <FiArrowDownRight className="size-5" />
      </span>
    </div>
  );
}
