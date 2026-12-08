"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/reduced-motion";
import { wordReveal, wordRevealContainer } from "@/lib/motion";

interface RevealTextProps {
  /** The bright part of the heading. */
  text: string;
  /** Optional dimmer tail, e.g. "live and in use." */
  muted?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** "mount" plays on load (hero); "view" plays when scrolled into view. */
  trigger?: "mount" | "view";
}

/**
 * Display heading whose words rise out of a mask one after another. The full
 * sentence is exposed once to assistive tech via aria-label; the animated
 * word spans are hidden from it so screen readers don't read word by word.
 */
export function RevealText({
  text,
  muted,
  as = "h2",
  className = "",
  trigger = "view",
}: RevealTextProps) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  const words = [
    ...text.split(" ").map((w) => ({ w, dim: false })),
    ...(muted ? muted.split(" ").map((w) => ({ w, dim: true })) : []),
  ];

  const play =
    trigger === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: { once: true, margin: "-40px" } };

  return (
    <Tag
      aria-label={muted ? `${text} ${muted}` : text}
      className={`heading-display ${className}`}
      initial={reduced ? "visible" : "hidden"}
      variants={wordRevealContainer}
      {...play}
    >
      {words.map(({ w, dim }, i) => (
        <Fragment key={i}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top"
          >
            <motion.span
              className={`inline-block origin-bottom-left will-change-transform ${dim ? "muted" : ""}`}
              variants={wordReveal}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
