"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BrowserFrame, PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";
import { useReducedMotion } from "@/lib/reduced-motion";
import { mediaReveal, mediaRevealInner, type MediaRevealCustom } from "@/lib/motion";
import { aspectOf, splitByDevice } from "@/lib/device-images";
import type { CaseStudy } from "@/content/case-studies";

/**
 * A desk-shot of the project on three screens at once: the desktop site in a
 * browser window at the back, a tablet to the right and a phone in front.
 * Each layer drifts at its own speed as the scene scrolls past (parallax),
 * so the screens separate in depth. Works with any subset — desktop only,
 * desktop + phone, or all three.
 */
export function DeviceScene({
  caseStudy,
  priority = false,
  size = "card",
}: {
  caseStudy: CaseStudy;
  priority?: boolean;
  /** "card" for the work list, "hero" for the top of a case study. */
  size?: "card" | "hero";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yMid = useTransform(scrollYProgress, [0, 1], [70, -50]);
  const yFront = useTransform(scrollYProgress, [0, 1], [120, -80]);

  const { desktop, tablet, phone } = splitByDevice(caseStudy.images);
  const hero = size === "hero";
  const vw = hero ? 70 : 45;

  // Layout depends on which screens exist.
  const desktopPos = tablet
    ? "left-[5%] top-[9%] w-[72%]"
    : phone
      ? "left-[6%] top-[12%] w-[76%]"
      : "left-[7%] top-[12%] w-[86%]";
  const tabletPos = "right-[4%] top-[24%] w-[27%]";
  const phonePos = tablet
    ? "right-[27%] top-[40%] w-[15%]"
    : desktop
      ? "right-[5%] top-[28%] w-[21%]"
      : "left-1/2 top-[8%] w-[36%] -translate-x-1/2";

  const style = (y: typeof yBack) => (reduced ? undefined : { y });
  // Curtain reveal: the scene wipes open and its screens settle from a zoom.
  const reveal: MediaRevealCustom = { radius: hero ? 24 : 20, delay: hero ? 0.2 : 0 };

  return (
    // The observed box stays unclipped: IntersectionObserver counts an
    // element's own clip-path, so a fully clipped target never "enters view".
    <motion.div
      ref={ref}
      className={`relative ${
        hero ? "aspect-[16/10] rounded-[24px] md:aspect-[16/9]" : "aspect-[16/11] rounded-[20px]"
      }`}
      initial={reduced ? "visible" : "hidden"}
      {...(hero
        ? { animate: "visible" as const }
        : { whileInView: "visible" as const, viewport: { once: true, amount: 0.2 } })}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[inherit] bg-surface"
        variants={mediaReveal}
        custom={reveal}
      >
        <motion.div className="absolute inset-0" variants={mediaRevealInner} custom={reveal}>
          {desktop && (
            <motion.div className={`absolute ${desktopPos}`} style={style(yBack)}>
              <BrowserFrame
                image={desktop}
                url={caseStudy.liveUrl}
                aspect={aspectOf(desktop)}
                sizes={`(min-width: 768px) ${Math.round(vw * 0.8)}vw, 90vw`}
                priority={priority}
                className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
              />
            </motion.div>
          )}
          {tablet && (
            <motion.div className={`absolute ${tabletPos}`} style={style(yMid)}>
              <TabletFrame
                image={tablet}
                aspect={aspectOf(tablet)}
                sizes={`(min-width: 768px) ${Math.round(vw * 0.3)}vw, 30vw`}
                className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3"
              />
            </motion.div>
          )}
          {phone && (
            <motion.div className={`absolute ${phonePos}`} style={style(yFront)}>
              <PhoneFrame
                image={phone}
                aspect={aspectOf(phone)}
                sizes={`(min-width: 768px) ${Math.round(vw * 0.2)}vw, 25vw`}
                priority={priority}
                className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4"
              />
            </motion.div>
          )}
          {!desktop && !tablet && !phone && (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-subtle">
              Screenshots coming soon
            </div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
