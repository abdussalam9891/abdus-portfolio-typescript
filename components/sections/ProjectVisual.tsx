"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import { useReducedMotion } from "@/lib/reduced-motion";
import { DEFAULT_DESKTOP_ASPECT, type CaseStudy } from "@/content/case-studies";

/**
 * The visual half of a project card: the site's desktop capture in a browser
 * frame, with a phone capture overlapping the corner when the project has
 * one. The frames drift at different speeds as the card scrolls past
 * (parallax), so the panel reads as having depth.
 */
export function ProjectVisual({
  caseStudy,
  priority = false,
}: {
  caseStudy: CaseStudy;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yDesktop = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const yPhone = useTransform(scrollYProgress, [0, 1], [90, -60]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.06, 1]);

  const desktop = caseStudy.images.find((image) => image.device !== "phone");
  const phone = caseStudy.images.find((image) => image.device === "phone");

  return (
    <div
      ref={ref}
      className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-line bg-surface"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgb(255_255_255/0.08),transparent_70%)]"
        style={reduced ? undefined : { scale }}
      />

      {!desktop && !phone ? (
        <div className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-wide text-subtle">
          Screenshot coming soon
        </div>
      ) : null}

      {desktop && (
        <motion.div
          className={`absolute ${phone ? "left-[6%] right-[16%]" : "inset-x-[7%]"} top-[13%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2`}
          style={reduced ? undefined : { y: yDesktop }}
        >
          <BrowserFrame
            image={desktop}
            url={caseStudy.liveUrl}
            aspect={desktop.aspect ?? DEFAULT_DESKTOP_ASPECT}
            sizes="(min-width: 768px) 55vw, 90vw"
            priority={priority}
          />
        </motion.div>
      )}

      {phone && (
        <motion.div
          className={`absolute ${desktop ? "right-[5%] top-[30%] w-[22%]" : "left-1/2 top-[9%] w-[38%] -translate-x-1/2"}`}
          style={reduced ? undefined : { y: yPhone }}
        >
          <PhoneFrame image={phone} sizes="(min-width: 768px) 15vw, 30vw" priority={priority} />
        </motion.div>
      )}
    </div>
  );
}
