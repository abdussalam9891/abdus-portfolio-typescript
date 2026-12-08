"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { QUOTES } from "@/content/quotes";
import { quoteSwap } from "@/lib/motion";
import { useReducedMotion } from "@/lib/reduced-motion";

const INTERVAL_MS = 8000;

/**
 * Quote above the footer links, cycling through content/quotes.ts. All
 * quotes share one grid cell, so the block is as tall as the longest and
 * nothing below it moves on a swap. With reduced motion it holds still on
 * the first quote. Rotation pauses while the tab is hidden.
 */
export function FooterQuote() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setIndex((i) => (i + 1) % QUOTES.length);
      }
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduced]);

  const active = reduced ? 0 : index;

  return (
    <div className="grid border-b border-line pb-14 mb-14">
      {QUOTES.map((quote, i) => {
        const isActive = i === active;
        return (
          <motion.figure
            key={quote.text}
            aria-hidden={!isActive}
            initial={false}
            animate={isActive ? "shown" : "hidden"}
            variants={reduced ? undefined : quoteSwap}
            className={`col-start-1 row-start-1 max-w-3xl ${
              isActive ? "" : "pointer-events-none"
            }`}
            style={reduced && !isActive ? { visibility: "hidden" } : undefined}
          >
            <blockquote className="heading-display text-2xl leading-snug md:text-3xl">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm text-muted">
              {quote.author}
            </figcaption>
          </motion.figure>
        );
      })}
    </div>
  );
}
