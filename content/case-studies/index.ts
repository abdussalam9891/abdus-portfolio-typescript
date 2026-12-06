import type { CaseStudy } from "./types";
import { reisagri } from "./reisagri";
import { romanEnterprises } from "./roman-enterprises";
import { bharatbhramana } from "./bharatbhramana";
import { dropwatch } from "./dropwatch";
import { gemoraStorefront } from "./gemora-storefront";
import { gemoraDashboard } from "./gemora-dashboard";

export type { CaseStudy };

// Order is display order, strongest first. The home page shows the
// `featured` ones (client work leads — that is who the home page is for);
// /work shows all of them.
export const caseStudies: CaseStudy[] = [
  gemoraDashboard,
  reisagri,
  romanEnterprises,
  bharatbhramana,
  gemoraStorefront,
  dropwatch,
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((caseStudy) => caseStudy.featured);
}
