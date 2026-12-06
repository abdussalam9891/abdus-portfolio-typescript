import type { Metadata } from "next";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { caseStudies } from "@/content/case-studies";
import { RevealText } from "@/components/motion/RevealText";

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
          <RevealText
            as="h1"
            trigger="mount"
            text="Client sites and products,"
            muted="shipped end to end."
            className="mt-4 max-w-5xl text-5xl md:text-8xl"
          />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {caseStudies.length} projects — hotels, schools, a gym, B2B companies,
            e-commerce and solo-built products. Each one is live; open the case
            study for the problem, the approach, the stack and more screenshots.
          </p>
        </div>
      </header>
      <WorkShowcase caseStudies={caseStudies} showHeader={false} />
    </main>
  );
}
