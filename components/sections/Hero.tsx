"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";
import { FiArrowDown, FiDownload } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/motion/RevealText";
import { SpinBadge } from "@/components/motion/SpinBadge";
import { CountUp } from "@/components/motion/CountUp";
import { useReducedMotion } from "@/lib/reduced-motion";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { CONTACT } from "@/lib/contact";
import { caseStudies } from "@/content/case-studies";

// Every figure here is derived from /content or is a plain description —
// no invented metrics (see CLAUDE.md).
const FACTS: { value: number | string; label: string }[] = [
  { value: caseStudies.length, label: "Projects shipped and live" },
  {
    value: 6,
    label: "Industries: hospitality, education, fitness, trade, travel, manufacturing",
  },
  { value: "A–Z", label: "Design, build, domain, hosting and SEO — one person" },
];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <motion.section
      className="px-6 md:px-10 pt-16 pb-8 md:pt-24 md:pb-12"
      initial={reduced ? "visible" : "hidden"}
      animate="visible"
      variants={staggerChildren}
    >
      <div className="mx-auto grid max-w-6xl items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-8">
          <motion.p variants={fadeUp} className="eyebrow flex items-center gap-2.5">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-bright opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent-bright" />
            </span>
            Available for new projects · New Delhi, India
          </motion.p>

          <RevealText
            as="h1"
            trigger="mount"
            text="Websites and web apps, designed, built and launched"
            muted="end to end."
            className="mt-8 text-[2.9rem] sm:text-6xl md:text-7xl lg:text-[6rem]"
          />

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
          >
            I&apos;m Abdus Salam, a full-stack developer. I take businesses from
            an idea to a fast, live site — design, development, hosting, domain,
            DNS and SEO, handled in one place by the person who wrote the code.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
            <Button href={CONTACT.whatsappHref} icon={FaWhatsapp}>
              Start a project
            </Button>
            <Button href="#work" variant="ghost" icon={FiArrowDown}>
              See the work
            </Button>
            <Link
              href="/files/Abdus_Salam_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline ml-2 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              <FiDownload className="size-4" aria-hidden="true" />
              Resume
            </Link>
          </motion.div>
        </div>

        <motion.figure variants={fadeUp} className="relative hidden md:col-span-4 md:block">
          <SpinBadge
            text="Available for projects · Design · Build · Launch ·"
            className="absolute -left-14 bottom-16 z-10"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface">
            <Image
              src="/images/about/abdus-salam.png"
              alt="Portrait of Abdus Salam"
              fill
              sizes="(min-width: 768px) 30vw, 0px"
              className="object-cover grayscale-[15%]"
              priority
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs text-subtle">
            <span>Abdus Salam</span>
            <span>Full-stack developer</span>
          </figcaption>
        </motion.figure>
      </div>

      <motion.dl
        variants={fadeUp}
        className="mx-auto mt-20 grid max-w-6xl gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3"
      >
        {FACTS.map((fact) => (
          <div key={fact.label} className="bg-background p-6 md:p-8">
            <dt className="sr-only">{fact.label}</dt>
            <dd className="heading-display text-6xl">
              {typeof fact.value === "number" ? <CountUp value={fact.value} /> : fact.value}
            </dd>
            <dd className="mt-2 text-sm text-muted">{fact.label}</dd>
          </div>
        ))}
      </motion.dl>
    </motion.section>
  );
}
