import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { CaseStudyGallery } from "@/components/case-study/CaseStudyGallery";
import { CaseStudySection } from "@/components/case-study/CaseStudyContent";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoCredentials } from "@/components/ui/DemoCredentials";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { getSkillIcon } from "@/lib/skill-icons";
import { CONTACT } from "@/lib/contact";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) return {};

  return {
    title: `${caseStudy.clientName} — Case Study`,
    description: caseStudy.oneLiner,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="flex-1">
      <CaseStudyHero caseStudy={caseStudy} />

      <CaseStudySection label="Problem" center>
        <p className="mt-4 text-base sm:text-lg text-muted text-pretty">
          {caseStudy.problem}
        </p>
      </CaseStudySection>

      <CaseStudySection label="Approach" center>
        <p className="mt-4 text-base sm:text-lg text-muted text-pretty">
          {caseStudy.approach}
        </p>
      </CaseStudySection>

      <CaseStudyGallery images={caseStudy.images} liveUrl={caseStudy.liveUrl} />

      <CaseStudySection label="Outcome" center>
        <p className="mt-4 text-base sm:text-lg text-muted text-pretty">
          {caseStudy.outcome}
        </p>
      </CaseStudySection>

      <CaseStudySection label="Tech stack" center>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {caseStudy.techStack.map((tech) => (
            <Badge key={tech} icon={getSkillIcon(tech)}>
              {tech}
            </Badge>
          ))}
        </div>
      </CaseStudySection>

      {caseStudy.liveUrl && (
        <CaseStudySection label="Live link" center>
          <div className="mt-4 flex justify-center">
            <Button href={caseStudy.liveUrl}>Visit {caseStudy.clientName}</Button>
          </div>
          {caseStudy.liveNote && (
            <p className="mx-auto mt-4 max-w-xl text-sm text-subtle text-pretty">
              {caseStudy.liveNote}
            </p>
          )}
          {caseStudy.demoCredentials && (
            <DemoCredentials {...caseStudy.demoCredentials} />
          )}
        </CaseStudySection>
      )}

      <section className="border-t border-line px-6 md:px-10 py-20 md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="heading-display text-4xl md:text-6xl">
            Need something <em>like this?</em>
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Tell me about your project on WhatsApp — I usually reply the same day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={CONTACT.whatsappHref}>Start a project</Button>
            <Button href="/work" variant="ghost">More work</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
