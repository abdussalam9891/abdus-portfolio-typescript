"use client";

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { RevealText } from "@/components/motion/RevealText";
import { ExpandPanel } from "@/components/motion/ExpandPanel";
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
  return (
    <ExpandPanel
      id="work"
      className="section-dark mx-2 scroll-mt-20 rounded-[28px] px-6 py-24 md:mx-4 md:rounded-[36px] md:px-10 md:py-32"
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

        <div className={`${showHeader ? "mt-16" : ""} flex flex-col gap-24 md:gap-36`}>
          {caseStudies.map((caseStudy, index) => (
            <article
              key={caseStudy.slug}
              className="group grid items-center gap-8 md:grid-cols-12 md:gap-12"
            >
              <Link
                href={`/work/${caseStudy.slug}`}
                aria-label={`Read the ${caseStudy.clientName} case study`}
                className={`block md:col-span-7 ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <ProjectVisual caseStudy={caseStudy} priority={index === 0} />
              </Link>

              <div className="md:col-span-5">
                <p className="eyebrow">
                  <span className="mr-3 font-mono text-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {caseStudy.category.replace(" / ", ", ")}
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

                <p className="mt-6 text-sm text-subtle">
                  Built with {listJoin(caseStudy.techStack.slice(0, 4))}.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium">
                  <Link
                    href={`/work/${caseStudy.slug}`}
                    className="link-underline inline-flex items-center gap-1.5 text-foreground"
                  >
                    Read the case study
                    <FiArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  {caseStudy.liveUrl && (
                    <a
                      href={caseStudy.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                    >
                      Visit {new URL(caseStudy.liveUrl).host.replace(/^www\./, "")}
                      <FiArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </ExpandPanel>
  );
}

/** "A, B and C" — reads like a sentence instead of a row of pills. */
function listJoin(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
