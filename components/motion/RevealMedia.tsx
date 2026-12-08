"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/reduced-motion";
import { mediaReveal, mediaRevealInner, type MediaRevealCustom } from "@/lib/motion";

interface RevealMediaProps {
  children: ReactNode;
  className?: string;
  /** Corner radius of the frame, in px, so the clip stays rounded. */
  radius?: number;
  /** Seconds to wait before the curtain opens. */
  delay?: number;
  /** "mount" plays on load (hero); "view" plays when scrolled into view. */
  trigger?: "mount" | "view";
}

/**
 * Curtain reveal for an image: the frame wipes open from the bottom while
 * the picture inside settles from a slight zoom. With reduced motion it
 * renders the image in place.
 */
export function RevealMedia({
  children,
  className = "",
  radius = 0,
  delay = 0,
  trigger = "view",
}: RevealMediaProps) {
  const reduced = useReducedMotion();
  const custom: MediaRevealCustom = { radius, delay };
  const play =
    trigger === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: { once: true, amount: 0.25 } };

  return (
    // The observed box stays unclipped: IntersectionObserver counts an
    // element's own clip-path, so a fully clipped target never "enters view".
    <motion.div className={className} initial={reduced ? "visible" : "hidden"} {...play}>
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[inherit]"
        variants={mediaReveal}
        custom={custom}
      >
        <motion.div className="relative h-full w-full" variants={mediaRevealInner} custom={custom}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
