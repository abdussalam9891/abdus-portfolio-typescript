"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { LiveSiteLink } from "@/components/ui/LiveSiteLink";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { RevealText } from "@/components/motion/RevealText";
import { useReducedMotion } from "@/lib/reduced-motion";
import { fadeUp } from "@/lib/motion";
import type { CaseStudy } from "@/content/case-studies";

interface WorkShowcaseProps {
  caseStudies: CaseStudy[];
  /** The section header — off on /work, which has its own page title. */
  showHeader?: boolean;
}

/**
 * Home page project list: one large card per project, visual and text side
 * by side, alternating. Each card carries what a client actually wants to
 * know before clicking — what it is, what Abdus did, the result, the stack.
 * Demo logins and caveats live on the case study page, not here.
 */
export function WorkShowcase({ caseStudies, showHeader = true }: WorkShowcaseProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="work"
      className={`scroll-mt-24 px-6 md:px-10 ${showHeader ? "py-24 md:py-32" : "pb-24 md:pb-32"}`}
    >
      <div className="mx-auto max-w-6xl">
        {showHeader && (
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <RevealText
              text="Real projects,"
              muted="live and in use."
              className="mt-4 max-w-3xl text-5xl md:text-7xl"
            />
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            All projects
            <FiArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
        )}

        <div className={`${showHeader ? "mt-16" : ""} flex flex-col gap-20 md:gap-28`}>
          {caseStudies.map((caseStudy, index) => (
            <motion.article
              key={caseStudy.slug}
              className="group grid items-center gap-8 md:grid-cols-12 md:gap-12"
              initial={reduced ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
            >
              <Link
                href={`/work/${caseStudy.slug}`}
                aria-label={`Read the ${caseStudy.clientName} case study`}
                className={`block md:col-span-7 ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <ProjectVisual caseStudy={caseStudy} priority={index === 0} />
              </Link>

              <div className="md:col-span-5">
                <p className="eyebrow flex items-center gap-3">
                  <span className="font-mono text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                  {caseStudy.category}
                </p>
                <h3 className="heading-display mt-4 text-4xl md:text-6xl">
                  <Link href={`/work/${caseStudy.slug}`} className="hover:text-muted transition-colors">
                    {caseStudy.clientName}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {caseStudy.oneLiner}
                </p>

                <dl className="mt-6 grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-2">
                  {caseStudy.role && (
                    <div>
                      <dt className="text-subtle">Role</dt>
                      <dd className="mt-1 text-foreground">{caseStudy.role}</dd>
                    </div>
                  )}
                  <div className={caseStudy.role ? "" : "sm:col-span-2"}>
                    <dt className="text-subtle">Result</dt>
                    <dd className="mt-1 text-foreground">{caseStudy.outcome}</dd>
                  </div>
                </dl>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {caseStudy.techStack.slice(0, 5).map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line px-2.5 py-1 text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/work/${caseStudy.slug}`}
                    className="btn-premium btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"
                  >
                    Case study
                    <FiArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  {caseStudy.liveUrl && (
                    <LiveSiteLink href={caseStudy.liveUrl} clientName={caseStudy.clientName} />
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
