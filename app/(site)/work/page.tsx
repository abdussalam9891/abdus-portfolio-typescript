import type { Metadata } from "next";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { caseStudies } from "@/content/case-studies";
import { RevealText } from "@/components/motion/RevealText";

export const metadata: Metadata = {
  title: "Work · Abdus Salam",
  description:
    "Hotels, schools, a gym, B2B companies, an online store and a price tracker: ten projects, all live.",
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
            {caseStudies.length} projects: hotels, schools, a gym, B2B companies,
            an online store and a couple of things I built for myself. All of
            them are live. Each case study has the brief, what I built and more
            screenshots.
          </p>
        </div>
      </header>
      <WorkShowcase caseStudies={caseStudies} showHeader={false} />
    </main>
  );
}
