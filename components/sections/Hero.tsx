"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/motion/RevealText";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { SpinBadge } from "@/components/motion/SpinBadge";
import { useReducedMotion } from "@/lib/reduced-motion";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { CONTACT } from "@/lib/contact";

/*
 * Written to avoid the generic "AI landing page" hero: no badge pill above
 * the H1, no stat-banner row, no two equal buttons. The headline is a
 * sentence that could only be about Abdus — the kinds of clients he has
 * actually built for and where they are (all in /content).
 */
export function Hero() {
  const reduced = useReducedMotion();

  return (
    <motion.section
      className="px-6 md:px-10 pt-14 pb-6 md:pt-24 md:pb-10"
      initial={reduced ? "visible" : "hidden"}
      animate="visible"
      variants={staggerChildren}
    >
      <div className="mx-auto grid max-w-6xl items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-8">
          <motion.p variants={fadeUp} className="text-sm text-muted">
            Abdus Salam, full-stack developer in New Delhi
          </motion.p>

          <RevealText
            as="h1"
            trigger="mount"
            text="I build websites for hotels, schools, gyms and growing businesses,"
            muted="from Gaya to Delhi."
            className="mt-6 text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.4rem]"
          />

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
          >
            Ten sites and apps live so far. I design them, write the code, and
            set up the domain, hosting and email myself, so you deal with one
            person from the first call to launch day.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={CONTACT.whatsappHref} icon={FaWhatsapp}>
              Message me on WhatsApp
            </Button>
            <Link
              href="#work"
              className="link-underline text-sm font-medium text-foreground"
            >
              See the work
            </Link>
            <Link
              href="/files/Abdus_Salam_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-muted transition-colors hover:text-foreground"
            >
              Resume (PDF)
            </Link>
          </motion.div>
        </div>

        <figure className="relative hidden md:col-span-4 md:block">
          <SpinBadge
            text="Available for projects · Design · Build · Launch ·"
            className="absolute -left-14 bottom-16 z-10"
          />
          <RevealMedia
            trigger="mount"
            radius={18}
            delay={0.25}
            className="relative aspect-[4/5] rounded-[18px]"
          >
            <Image
              src="/images/about/abdus-salam.png"
              alt="Portrait of Abdus Salam"
              fill
              sizes="(min-width: 768px) 30vw, 0px"
              className="object-cover"
              priority
            />
          </RevealMedia>
          <figcaption className="mt-3 text-xs text-subtle">
            That&apos;s me. I answer the WhatsApp myself.
          </figcaption>
        </figure>
      </div>
    </motion.section>
  );
}
