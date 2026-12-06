import { DeviceScene } from "@/components/sections/DeviceScene";
import type { CaseStudy } from "@/content/case-studies";

/** The visual half of a project card — see DeviceScene. */
export function ProjectVisual({
  caseStudy,
  priority = false,
}: {
  caseStudy: CaseStudy;
  priority?: boolean;
}) {
  return <DeviceScene caseStudy={caseStudy} priority={priority} size="card" />;
}
