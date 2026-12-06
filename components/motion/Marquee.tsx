"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * Oversized display-type strip. It drifts on its own (CSS) and is also pushed
 * sideways by page scroll, so it speeds up as you scroll past — the big
 * marquee from imperialmilestone.com. Edges fade out through a mask.
 */
export function Marquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);
  const line = items.join("  ·  ") + "  ·  ";

  return (
    <div
      ref={ref}
      aria-label={items.join(", ")}
      role="img"
      className="overflow-hidden py-10 md:py-16 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"
    >
      <motion.div style={reduced ? undefined : { x }}>
        <div
          className="marquee-track heading-display whitespace-nowrap text-[3.5rem] leading-none text-foreground/90 md:text-[8rem]"
          style={{ ["--marquee-duration" as string]: "60s" }}
          aria-hidden="true"
        >
          <span className="pr-[0.3em]">{line}</span>
          <span className="pr-[0.3em]">{line}</span>
        </div>
      </motion.div>
    </div>
  );
}
