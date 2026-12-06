import type { Metadata } from "next";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Work — Abdus Salam",
  description:
    "Case studies from client and product work — B2B sites, e-commerce, and solo-built products, shipped end to end.",
};

export default function WorkPage() {
  return (
    <main className="flex-1">
      <header className="px-6 md:px-10 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Work</p>
          <h1 className="heading-display mt-4 text-5xl md:text-7xl max-w-4xl">
            Client sites and products, <em>shipped end to end.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {caseStudies.length} projects — freelance client work and solo-built
            products. Each one is live; open the case study for the problem, the
            approach and the stack.
          </p>
        </div>
      </header>
      <WorkShowcase caseStudies={caseStudies} showHeader={false} />
    </main>
  );
}
