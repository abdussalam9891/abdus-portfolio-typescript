import type { Variants } from "framer-motion";

/**
 * Shared Framer Motion variants. Import these everywhere instead of
 * hand-rolling variants per component (see CLAUDE.md coding conventions).
 */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export const staggerChildren: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Crossfade for swapping content in place (e.g. the active preview image in
 * WorkShowcase). Pair with AnimatePresence mode="wait" and a per-item key.
 */
export const crossFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * The footer's rotating quote (FooterQuote). Every quote sits in the same
 * grid cell so the block keeps the height of the longest one; only the
 * active one is "shown".
 */
export const quoteSwap: Variants = {
  hidden: { opacity: 0, y: 8, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 } },
};

/**
 * For chrome that appears and disappears in place — the nav's back button,
 * which is only there off the home page. A short horizontal slide: header
 * controls shouldn't travel the way `fadeUp` does.
 */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * The two curves every reveal on the site shares. EASE_OUT is a long expo
 * tail (fast start, very slow settle), the "agency" feel; EASE_IN_OUT is a
 * quart in-out for things that wipe across, like the media curtain.
 */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/**
 * Masked word reveal for display headings (RevealText): each word sits in an
 * overflow-hidden box and rises into it with a slight tilt that straightens
 * as it lands, the heading entrance used on imperialmilestone.com.
 */
export const wordRevealContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } },
};

export const wordReveal: Variants = {
  hidden: { y: "115%", rotate: 5 },
  visible: {
    y: "0%",
    rotate: 0,
    transition: { duration: 1.15, ease: EASE_OUT },
  },
};

/**
 * Curtain reveal for images and device scenes (RevealMedia, DeviceScene):
 * the frame wipes open from the bottom while its contents settle from a
 * slight zoom. `custom` is { radius, delay } so the clip keeps the frame's
 * rounded corners throughout.
 */
export interface MediaRevealCustom {
  radius: number;
  delay?: number;
}

export const mediaReveal: Variants = {
  hidden: ({ radius }: MediaRevealCustom) => ({
    clipPath: `inset(100% 0% 0% 0% round ${radius}px)`,
  }),
  visible: ({ radius, delay = 0 }: MediaRevealCustom) => ({
    clipPath: `inset(0% 0% 0% 0% round ${radius}px)`,
    transition: { duration: 1.3, ease: EASE_IN_OUT, delay },
  }),
};

export const mediaRevealInner: Variants = {
  hidden: { scale: 1.18 },
  visible: ({ delay = 0 }: MediaRevealCustom) => ({
    scale: 1,
    transition: { duration: 1.8, ease: EASE_OUT, delay },
  }),
};
