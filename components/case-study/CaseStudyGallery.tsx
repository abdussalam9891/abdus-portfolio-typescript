"use client";

import { motion } from "framer-motion";
import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import { useReducedMotion } from "@/lib/reduced-motion";
import { fadeUp } from "@/lib/motion";
import type { CaseStudy } from "@/content/case-studies";

// Natural size of desktop captures — keep in sync with ProjectVisual.
const DESKTOP_ASPECTS: Record<string, string> = {
  "/images/work/reisagri/hero.webp": "1385 / 544",
};

/**
 * Screenshots in device frames, uncropped. Phone captures sit side by side
 * in phone bezels; a desktop capture gets a full-width browser frame. The
 * old version forced everything into 16:10 boxes, which cut tall phone
 * screenshots down to a strip.
 */
export function CaseStudyGallery({
  images,
  liveUrl,
}: {
  images: CaseStudy["images"];
  liveUrl?: string;
}) {
  const reduced = useReducedMotion();
  const desktop = images.filter((image) => image.device === "desktop");
  const phones = images.filter((image) => image.device !== "desktop");

  return (
    <motion.section
      className="px-6 md:px-10 py-12 border-t border-line"
      initial={reduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
    >
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-line bg-surface px-6 py-12 md:px-12 md:py-16">
        {images.length === 0 && (
          <p className="py-16 text-center text-xs uppercase tracking-wide text-subtle">
            Screenshots coming soon
          </p>
        )}

        {desktop.map((image) => (
          <BrowserFrame
            key={image.src}
            image={image}
            url={liveUrl}
            aspect={DESKTOP_ASPECTS[image.src] ?? "16 / 10"}
            sizes="(min-width: 1024px) 900px, 90vw"
            className="mx-auto max-w-4xl"
          />
        ))}

        {phones.length > 0 && (
          <div className={`flex flex-wrap justify-center gap-6 md:gap-10 ${desktop.length ? "mt-12" : ""}`}>
            {phones.map((image) => (
              <PhoneFrame
                key={image.src}
                image={image}
                sizes="(min-width: 768px) 300px, 70vw"
                className="w-[70%] max-w-[300px] sm:w-[260px]"
              />
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
