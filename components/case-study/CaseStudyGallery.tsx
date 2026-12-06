"use client";

import { motion } from "framer-motion";
import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import { useReducedMotion } from "@/lib/reduced-motion";
import { fadeUp } from "@/lib/motion";
import { DEFAULT_DESKTOP_ASPECT, type CaseStudy } from "@/content/case-studies";

/**
 * Every screenshot of the project, uncropped, in device frames: desktop
 * captures full width one under another (each fades up as it arrives),
 * then any phone captures side by side.
 */
export function CaseStudyGallery({
  images,
  liveUrl,
}: {
  images: CaseStudy["images"];
  liveUrl?: string;
}) {
  const reduced = useReducedMotion();
  const desktop = images.filter((image) => image.device !== "phone");
  const phones = images.filter((image) => image.device === "phone");

  return (
    <section className="border-t border-line px-6 md:px-10 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl border border-line bg-surface px-4 py-8 sm:px-8 md:px-12 md:py-14">
        {images.length === 0 && (
          <p className="py-16 text-center text-xs uppercase tracking-wide text-subtle">
            Screenshots coming soon
          </p>
        )}

        <div className="flex flex-col gap-8 md:gap-12">
          {desktop.map((image) => (
            <motion.div
              key={image.src}
              initial={reduced ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
            >
              <BrowserFrame
                image={image}
                url={liveUrl}
                aspect={image.aspect ?? DEFAULT_DESKTOP_ASPECT}
                sizes="(min-width: 1024px) 900px, 92vw"
              />
              <p className="mt-3 text-center text-xs text-subtle">{image.alt}</p>
            </motion.div>
          ))}
        </div>

        {phones.length > 0 && (
          <div className={`flex flex-wrap justify-center gap-6 md:gap-10 ${desktop.length ? "mt-12" : ""}`}>
            {phones.map((image) => (
              <PhoneFrame
                key={image.src}
                image={image}
                sizes="(min-width: 768px) 260px, 60vw"
                className="w-[60%] max-w-[260px] sm:w-[220px]"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
